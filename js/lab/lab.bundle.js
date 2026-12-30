/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var bl=Object.defineProperty;var Vm=Object.getOwnPropertyDescriptor;var Gm=Object.getOwnPropertyNames;var Wm=Object.prototype.hasOwnProperty;var Xm=(i,e)=>{for(var t in e)bl(i,t,{get:e[t],enumerable:!0})},qm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Gm(e))!Wm.call(i,r)&&r!==t&&bl(i,r,{get:()=>e[r],enumerable:!(n=Vm(e,r))||n.enumerable});return i};var jm=i=>qm(bl({},"__esModule",{value:!0}),i);var p2={};Xm(p2,{loadPortraitAsset:()=>Z0,portraitPresentation:()=>hf,sampleTextTargets:()=>Q0,startBMWDrive:()=>_m,startLab:()=>V0,startNow:()=>Rm,startOpening:()=>Nm,startPortrait:()=>X0,startWear:()=>Pm});var Ym=0,Qf=1,Km=2;var Uc=1,_h=2,mr=3,hi=0,on=1,Vt=2,Qi=0,Zs=1,ln=2,ed=3,td=4,Zr=5,ps=100,$m=101,Jm=102,Zm=103,wh=104,Es=200,sr=201,Qm=202,eg=203,nu=204,Xi=205,tg=206,ng=207,ig=208,rg=209,sg=210,og=211,ag=212,cg=213,lg=214,iu=0,ru=1,su=2,io=3,ou=4,au=5,cu=6,lu=7,Mh=0,ug=1,hg=2,Ai=0,Eh=1,Sh=2,Th=3,mi=4,fg=5,Ah=6,Rh=7,nd="attached",dg="detached",Ep=300,ro=301,so=302,uu=303,hu=304,kc=306,qi=1e3,gr=1001,gs=1002,On=1003,Ch=1004;var Ks=1005;var Cn=1006,Wo=1007;var zn=1008;var br=1009,Sp=1010,Tp=1011,Ko=1012,Ph=1013,vs=1014,Wi=1015,Vn=1016,Ih=1017,Lh=1018,oo=1020,Ap=35902,Rp=1021,Cp=1022,Ti=1023,Pp=1024,Ip=1025,Qs=1026,ao=1027,Dh=1028,Fh=1029,Lp=1030,Nh=1031;var Uh=1033,ic=33776,rc=33777,sc=33778,oc=33779,fu=35840,du=35841,pu=35842,mu=35843,gu=36196,vu=37492,xu=37496,bu=37808,yu=37809,_u=37810,wu=37811,Mu=37812,Eu=37813,Su=37814,Tu=37815,Au=37816,Ru=37817,Cu=37818,Pu=37819,Iu=37820,Lu=37821,ac=36492,Du=36494,Fu=36495,Dp=36283,Nu=36284,Uu=36285,ku=36286;var co=2300,lo=2301,yl=2302,id=2400,rd=2401,sd=2402,pg=2500;var Fp=0,zc=1,ha=2,mg=3200,kh=3201;var zh=0,gg=1,Hr="",Ot="srgb",Gn="srgb-linear",Oc="linear",jt="srgb";var Fs=7680;var od=519,vg=512,xg=513,bg=514,Np=515,yg=516,_g=517,wg=518,Mg=519,zu=35044;var ad="300 es",vr=2e3,cc=2001,Wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,eo=Math.PI/180,uo=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function En(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function Eg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Sg(i,e,t){return i!==e?(t-i)/(e-i):0}function Xo(i,e,t){return(1-t)*i+t*e}function Tg(i,e,t,n){return Xo(i,e,1-Math.exp(-t*n))}function Ag(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ig(i,e){return i+Math.random()*(e-i)}function Lg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fg(i){return i*eo}function Ng(i){return i*uo}function Ug(i){return(i&i-1)===0&&i!==0}function kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Og(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gi={DEG2RAD:eo,RAD2DEG:uo,generateUUID:Ri,clamp:En,euclideanModulo:Oh,mapLinear:Eg,inverseLerp:Sg,lerp:Xo,damp:Tg,pingpong:Ag,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Dg,degToRad:Fg,radToDeg:Ng,isPowerOfTwo:Ug,ceilPowerOfTwo:kg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Og,normalize:en,denormalize:Gi},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],b=r[1],x=r[4],y=r[7],S=r[2],M=r[5],E=r[8];return s[0]=o*v+a*b+c*S,s[3]=o*m+a*x+c*M,s[6]=o*p+a*y+c*E,s[1]=l*v+u*b+h*S,s[4]=l*m+u*x+h*M,s[7]=l*p+u*y+h*E,s[2]=f*v+d*b+g*S,s[5]=f*m+d*x+g*M,s[8]=f*p+d*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Pt;function Up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bg(){let i=$o("canvas");return i.style.display="block",i}var ld={};function Vo(i){i in ld||(ld[i]=!0,console.warn(i))}function Hg(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Vg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var kt={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===jt&&(i.r=xr(i.r),i.g=xr(i.g),i.b=xr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===jt&&(i.r=to(i.r),i.g=to(i.g),i.b=to(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hr?Oc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ud=[.64,.33,.3,.6,.15,.06],hd=[.2126,.7152,.0722],fd=[.3127,.329],dd=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt.define({[Gn]:{primaries:ud,whitePoint:fd,transfer:Oc,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:hd,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:ud,whitePoint:fd,transfer:jt,toXYZ:dd,fromXYZ:pd,luminanceCoefficients:hd,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});var Ns,Ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=$o("canvas")),Ns.width=e.width,Ns.height=e.height;let n=Ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xr(t[n]/255)*255):t[n]=xr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wg=0,lc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wl(r[o].image)):s.push(wl(r[o]))}else s=wl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ou.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xg=0,_n=class i extends Wr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gr,r=gr,s=Cn,o=zn,a=Ti,c=br,l=i.DEFAULT_ANISOTROPY,u=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ri(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ep;_n.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(d+1)/2,S=(p+1)/2,M=(u+f)/4,E=(h+v)/4,R=(g+m)/4;return x>y&&x>S?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=M/n,s=E/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=M/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=E/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bu=class extends Wr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new _n(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uc=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hu=class extends _n{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*v,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),M=Math.atan2(S,p*b);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}let y=a*b;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+v*y,m===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(En(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new C,md=new Bn,dn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(s,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),Sa.subVectors(this.max,Fo),Us.subVectors(e.a,Fo),ks.subVectors(e.b,Fo),zs.subVectors(e.c,Fo),Nr.subVectors(ks,Us),Ur.subVectors(zs,ks),as.subVectors(Us,zs);let t=[0,-Nr.z,Nr.y,0,-Ur.z,Ur.y,0,-as.z,as.y,Nr.z,0,-Nr.x,Ur.z,0,-Ur.x,as.z,0,-as.x,-Nr.y,Nr.x,0,-Ur.y,Ur.x,0,-as.y,as.x,0];return!El(t,Us,ks,zs,Sa)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Us,ks,zs,Sa))?!1:(Ta.crossVectors(Nr,Ur),t=[Ta.x,Ta.y,Ta.z],El(t,Us,ks,zs,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},lr=[new C,new C,new C,new C,new C,new C,new C,new C],Bi=new C,Ea=new dn,Us=new C,ks=new C,zs=new C,Nr=new C,Ur=new C,as=new C,Fo=new C,Sa=new C,Ta=new C,cs=new C;function El(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){cs.fromArray(i,s);let a=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var qg=new dn,No=new C,Sl=new C,fi=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(No,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Sl)),this.expandByPoint(No.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ur=new C,Tl=new C,Aa=new C,kr=new C,Al=new C,Ra=new C,Rl=new C,xs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(Tl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=kr.dot(this.direction),c=-kr.dot(Aa),l=kr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tl).addScaledVector(Aa,f),d}intersectSphere(e,t){ur.subVectors(e.center,this.origin);let n=ur.dot(this.direction),r=ur.dot(ur)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,n,r,s){Al.subVectors(t,e),Ra.subVectors(n,e),Rl.crossVectors(Al,Ra);let o=this.direction.dot(Rl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kr.subVectors(this.origin,e);let c=a*this.direction.dot(Ra.crossVectors(kr,Ra));if(c<0)return null;let l=a*this.direction.dot(Al.cross(kr));if(l<0||c+l>o)return null;let u=-a*kr.dot(Rl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Yg)}lookAt(e,t,n){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),zr.crossVectors(n,li),zr.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),zr.crossVectors(n,li)),zr.normalize(),Ca.crossVectors(li,zr),r[0]=zr.x,r[4]=Ca.x,r[8]=li.x,r[1]=zr.y,r[5]=Ca.y,r[9]=li.y,r[2]=zr.z,r[6]=Ca.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],x=n[7],y=n[11],S=n[15],M=r[0],E=r[4],R=r[8],w=r[12],_=r[1],I=r[5],N=r[9],z=r[13],j=r[2],q=r[6],G=r[10],ve=r[14],ee=r[3],Q=r[7],J=r[11],Te=r[15];return s[0]=o*M+a*_+c*j+l*ee,s[4]=o*E+a*I+c*q+l*Q,s[8]=o*R+a*N+c*G+l*J,s[12]=o*w+a*z+c*ve+l*Te,s[1]=u*M+h*_+f*j+d*ee,s[5]=u*E+h*I+f*q+d*Q,s[9]=u*R+h*N+f*G+d*J,s[13]=u*w+h*z+f*ve+d*Te,s[2]=g*M+v*_+m*j+p*ee,s[6]=g*E+v*I+m*q+p*Q,s[10]=g*R+v*N+m*G+p*J,s[14]=g*w+v*z+m*ve+p*Te,s[3]=b*M+x*_+y*j+S*ee,s[7]=b*E+x*I+y*q+S*Q,s[11]=b*R+x*N+y*G+S*J,s[15]=b*w+x*z+y*ve+S*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+p*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=h*m*l-v*f*l+v*c*d-a*m*d-h*c*p+a*f*p,x=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*v*l-g*h*l+g*a*d-o*v*d-u*a*p+o*h*p,S=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,M=t*b+n*x+r*y+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=b*E,e[1]=(v*f*s-h*m*s-v*r*d+n*m*d+h*r*p-n*f*p)*E,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*E,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=x*E,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*E,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*E,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=y*E,e[9]=(g*h*s-u*v*s-g*n*d+t*v*d+u*n*p-t*h*p)*E,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*E,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=S*E,e[13]=(u*v*r-g*h*r+g*n*f-t*v*f-u*n*m+t*h*m)*E,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*E,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,v=o*u,m=o*h,p=a*h,b=c*l,x=c*u,y=c*h,S=n.x,M=n.y,E=n.z;return r[0]=(1-(v+p))*S,r[1]=(d+y)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(d-y)*M,r[5]=(1-(f+p))*M,r[6]=(m+b)*M,r[7]=0,r[8]=(g+x)*E,r[9]=(m-b)*E,r[10]=(1-(f+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Os.set(r[0],r[1],r[2]).length(),o=Os.set(r[4],r[5],r[6]).length(),a=Os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hi.copy(this);let l=1/s,u=1/o,h=1/a;return Hi.elements[0]*=l,Hi.elements[1]*=l,Hi.elements[2]*=l,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=h,Hi.elements[9]*=h,Hi.elements[10]*=h,t.setFromRotationMatrix(Hi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=vr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===vr)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===cc)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=vr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*l,d=(n+r)*u,g,v;if(a===vr)g=(o+s)*h,v=-2*h;else if(a===cc)g=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new C,Hi=new _t,jg=new C(0,0,0),Yg=new C(1,1,1),zr=new C,Ca=new C,li=new C,gd=new _t,vd=new Bn,$n=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kg=0,xd=new C,Bs=new Bn,hr=new _t,Pa=new C,Uo=new C,$g=new C,Jg=new Bn,bd=new C(1,0,0),yd=new C(0,1,0),_d=new C(0,0,1),wd={type:"added"},Zg={type:"removed"},Hs={type:"childadded",child:null},Cl={type:"childremoved",child:null},un=class i extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new $n,n=new Bn,r=new C(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Pt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(Uo,Pa,this.up):hr.lookAt(Pa,Uo,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(hr),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zg),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};un.DEFAULT_UP=new C(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new C,fr=new C,Pl=new C,dr=new C,Vs=new C,Gs=new C,Md=new C,Il=new C,Ll=new C,Dl=new C,Fl=new wt,Nl=new wt,Ul=new wt,Zi=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vi.subVectors(e,t),r.cross(Vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vi.subVectors(r,t),fr.subVectors(n,t),Pl.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(fr),c=Vi.dot(Pl),l=fr.dot(fr),u=fr.dot(Pl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,dr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,dr.x),c.addScaledVector(o,dr.y),c.addScaledVector(a,dr.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Fl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Fl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fl,s.x),o.addScaledVector(Nl,s.y),o.addScaledVector(Ul,s.z),o}static isFrontFacing(e,t,n,r){return Vi.subVectors(n,t),fr.subVectors(e,t),Vi.cross(fr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Vi.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Vs.subVectors(r,n),Gs.subVectors(s,n),Il.subVectors(e,n);let c=Vs.dot(Il),l=Gs.dot(Il);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,r);let u=Vs.dot(Ll),h=Gs.dot(Ll);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Vs,o);Dl.subVectors(e,s);let d=Vs.dot(Dl),g=Gs.dot(Dl);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Gs,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Md.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Md,a);let p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=kt.workingColorSpace){if(e=Oh(e,1),t=En(t,0,1),n=En(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=kl(o,s,e+1/3),this.g=kl(o,s,e),this.b=kl(o,s,e-1/3)}return kt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return kt.fromWorkingColorSpace(Un.copy(this),e),Math.round(En(Un.r*255,0,255))*65536+Math.round(En(Un.g*255,0,255))*256+Math.round(En(Un.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,s=Un.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ot){kt.fromWorkingColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Ia);let n=Xo(Or.h,Ia.h,t),r=Xo(Or.s,Ia.s,t),s=Xo(Or.l,Ia.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ke;Ke.NAMES=kp;var Qg=0,Qn=class extends Wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ri(),this.name="",this.blending=Zs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=Xi,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nu&&(n.blendSrc=this.blendSrc),this.blendDst!==Xi&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==od&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yn=new C,La=new ue,xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zu&&(e.usage=this.usage),e}};var hc=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fc=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ev=0,Si=new _t,zl=new un,Ws=new C,ui=new dn,ko=new dn,Rn=new C,Tt=class i extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?fc:hc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ui.min,ko.min),ui.expandByPoint(Rn),Rn.addVectors(ui.max,ko.max),ui.expandByPoint(Rn)):(ui.expandByPoint(ko.min),ui.expandByPoint(ko.max))}ui.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Rn.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(e,l),Rn.add(Ws)),r=Math.max(r,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;let l=new C,u=new C,h=new C,f=new ue,d=new ue,g=new ue,v=new C,m=new C;function p(R,w,_){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(v),a[w].add(v),a[_].add(v),c[R].add(m),c[w].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let _=b[R],I=_.start,N=_.count;for(let z=I,j=I+N;z<j;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new C,y=new C,S=new C,M=new C;function E(R){S.fromBufferAttribute(r,R),M.copy(S);let w=a[R];x.copy(w),x.sub(S.multiplyScalar(S.dot(w))).normalize(),y.crossVectors(M,w);let I=y.dot(c[R])<0?-1:1;o.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,w=b.length;R<w;++R){let _=b[R],I=_.start,N=_.count;for(let z=I,j=I+N;z<j;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new C,s=new C,o=new C,a=new C,c=new C,l=new C,u=new C,h=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rn.fromBufferAttribute(e,t),Rn.normalize(),e.setXYZ(t,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new xt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new _t,ls=new xs,Da=new fi,Sd=new C,Fa=new C,Na=new C,Ua=new C,Ol=new C,ka=new C,Td=new C,za=new C,Xe=class extends un{constructor(e=new Tt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ka.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Ol.fromBufferAttribute(h,e),o?ka.addScaledVector(Ol,u):ka.addScaledVector(Ol.sub(t),u))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),ls.copy(e.ray).recast(e.near),!(Da.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Da,Sd)===null||ls.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(Ed.copy(s).invert(),ls.copy(e.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=x;y<S;y+=3){let M=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);r=Oa(this,p,e,n,l,u,h,M,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);r=Oa(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=x;y<S;y+=3){let M=y,E=y+1,R=y+2;r=Oa(this,p,e,n,l,u,h,M,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,x=m+1,y=m+2;r=Oa(this,o,e,n,l,u,h,b,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function tv(i,e,t,n,r,s,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===hi,a),c===null)return null;za.copy(a),za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(za);return l<t.near||l>t.far?null:{distance:l,point:za.clone(),object:i}}function Oa(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Fa),i.getVertexPosition(c,Na),i.getVertexPosition(l,Ua);let u=tv(i,e,t,n,Fa,Na,Ua,Td);if(u){let h=new C;Zi.getBarycoord(Td,Fa,Na,Ua,h),r&&(u.uv=Zi.getInterpolatedAttribute(r,a,c,l,h,new ue)),s&&(u.uv1=Zi.getInterpolatedAttribute(s,a,c,l,h,new ue)),o&&(u.normal=Zi.getInterpolatedAttribute(o,a,c,l,h,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};Zi.getNormal(Fa,Na,Ua,f.normal),u.face=f,u.barycoord=h}return u}var gn=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function g(v,m,p,b,x,y,S,M,E,R,w){let _=y/E,I=S/R,N=y/2,z=S/2,j=M/2,q=E+1,G=R+1,ve=0,ee=0,Q=new C;for(let J=0;J<G;J++){let Te=J*I-z;for(let Ge=0;Ge<q;Ge++){let Me=Ge*_-N;Q[v]=Me*b,Q[m]=Te*x,Q[p]=j,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=M>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ge/E),h.push(1-J/R),ve+=1}}for(let J=0;J<R;J++)for(let Te=0;Te<E;Te++){let Ge=f+Te+q*J,Me=f+Te+q*(J+1),O=f+(Te+1)+q*(J+1),ie=f+(Te+1)+q*J;c.push(Ge,Me,ie),c.push(Me,O,ie),ee+=6}a.addGroup(d,ee,w),d+=ee,f+=ve}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ho(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Kn(i){let e={};for(let t=0;t<i.length;t++){let n=ho(i[t]);for(let r in n)e[r]=n[r]}return e}function nv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}var Bh={clone:ho,merge:Kn},iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Qn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iv,this.fragmentShader=rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dc=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=vr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Br=new C,Ad=new ue,Rd=new ue,Yt=class extends dc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,Ad,Rd),t.subVectors(Rd,Ad)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,qs=1,Vu=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Xs,qs,e,t);r.layers=this.layers,this.add(r);let s=new Yt(Xs,qs,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Xs,qs,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Xs,qs,e,t);a.layers=this.layers,this.add(a);let c=new Yt(Xs,qs,e,t);c.layers=this.layers,this.add(c);let l=new Yt(Xs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===vr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pc=class extends _n{constructor(e,t,n,r,s,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gu=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Qi});s.uniforms.tEquirect.value=t;let o=new Xe(r,s),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Cn),new Vu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Bl=new C,sv=new C,ov=new Pt,kn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bl.subVectors(n,t).cross(sv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ov.getNormalMatrix(e),r=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new fi,Ba=new C,Zo=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],b=r[13],x=r[14],y=r[15];if(n[0].setComponents(c-s,f-l,m-d,y-p).normalize(),n[1].setComponents(c+s,f+l,m+d,y+p).normalize(),n[2].setComponents(c+o,f+u,m+g,y+b).normalize(),n[3].setComponents(c-o,f-u,m-g,y-b).normalize(),n[4].setComponents(c-a,f-h,m-v,y-x).normalize(),t===vr)n[5].setComponents(c+a,f+h,m+v,y+x).normalize();else if(t===cc)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Op(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function av(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],v=h[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Mt=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let x=0;x<l;x++){let y=x*h-s;g.push(y,-b,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let x=b+l*p,y=b+l*(p+1),S=b+1+l*(p+1),M=b+1+l*p;d.push(x,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lv=`#ifdef USE_ALPHAHASH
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
#endif`,uv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pv=`#ifdef USE_AOMAP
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
#endif`,mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gv=`#ifdef USE_BATCHING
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
#endif`,vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_v=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Iv=`#define PI 3.141592653589793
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
} // validated`,Lv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kv=`#ifdef USE_GRADIENTMAP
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
}`,$v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qv=`uniform bool receiveShadow;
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
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ix=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sx=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,nb=`#ifdef USE_TRANSMISSION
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ab=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cb=`uniform sampler2D t2D;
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ub=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`#include <common>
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
}`,pb=`#if DEPTH_PACKING == 3200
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
}`,mb=`#define DISTANCE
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
}`,gb=`#define DISTANCE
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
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
}`,yb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,wb=`uniform vec3 diffuse;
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
}`,Mb=`#define LAMBERT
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
}`,Eb=`#define LAMBERT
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
}`,Sb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,Ab=`#define NORMAL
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
}`,Rb=`#define NORMAL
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
}`,Cb=`#define PHONG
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
}`,Pb=`#define PHONG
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
}`,Ib=`#define STANDARD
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
}`,Lb=`#define STANDARD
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
}`,Db=`#define TOON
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
}`,Fb=`#define TOON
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
}`,Nb=`uniform float size;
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
}`,Ub=`uniform vec3 diffuse;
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
}`,kb=`#include <common>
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
}`,zb=`uniform vec3 color;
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
}`,Ob=`uniform float rotation;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:cv,alphahash_pars_fragment:lv,alphamap_fragment:uv,alphamap_pars_fragment:hv,alphatest_fragment:fv,alphatest_pars_fragment:dv,aomap_fragment:pv,aomap_pars_fragment:mv,batching_pars_vertex:gv,batching_vertex:vv,begin_vertex:xv,beginnormal_vertex:bv,bsdfs:yv,iridescence_fragment:_v,bumpmap_pars_fragment:wv,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:Tv,color_fragment:Av,color_pars_fragment:Rv,color_pars_vertex:Cv,color_vertex:Pv,common:Iv,cube_uv_reflection_fragment:Lv,defaultnormal_vertex:Dv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Nv,emissivemap_fragment:Uv,emissivemap_pars_fragment:kv,colorspace_fragment:zv,colorspace_pars_fragment:Ov,envmap_fragment:Bv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Vv,envmap_pars_vertex:Gv,envmap_physical_pars_fragment:ex,envmap_vertex:Wv,fog_vertex:Xv,fog_pars_vertex:qv,fog_fragment:jv,fog_pars_fragment:Yv,gradientmap_pars_fragment:Kv,lightmap_pars_fragment:$v,lights_lambert_fragment:Jv,lights_lambert_pars_fragment:Zv,lights_pars_begin:Qv,lights_toon_fragment:tx,lights_toon_pars_fragment:nx,lights_phong_fragment:ix,lights_phong_pars_fragment:rx,lights_physical_fragment:sx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:cx,lights_fragment_end:lx,logdepthbuf_fragment:ux,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:vx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:bx,morphinstance_vertex:yx,morphcolor_vertex:_x,morphnormal_vertex:wx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Ex,normal_fragment_begin:Sx,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Fx,opaque_fragment:Nx,packing:Ux,premultiplied_alpha_fragment:kx,project_vertex:zx,dithering_fragment:Ox,dithering_pars_fragment:Bx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Wx,shadowmap_vertex:Xx,shadowmask_pars_fragment:qx,skinbase_vertex:jx,skinning_pars_vertex:Yx,skinning_vertex:Kx,skinnormal_vertex:$x,specularmap_fragment:Jx,specularmap_pars_fragment:Zx,tonemapping_fragment:Qx,tonemapping_pars_fragment:eb,transmission_fragment:tb,transmission_pars_fragment:nb,uv_pars_fragment:ib,uv_pars_vertex:rb,uv_vertex:sb,worldpos_vertex:ob,background_vert:ab,background_frag:cb,backgroundCube_vert:lb,backgroundCube_frag:ub,cube_vert:hb,cube_frag:fb,depth_vert:db,depth_frag:pb,distanceRGBA_vert:mb,distanceRGBA_frag:gb,equirect_vert:vb,equirect_frag:xb,linedashed_vert:bb,linedashed_frag:yb,meshbasic_vert:_b,meshbasic_frag:wb,meshlambert_vert:Mb,meshlambert_frag:Eb,meshmatcap_vert:Sb,meshmatcap_frag:Tb,meshnormal_vert:Ab,meshnormal_frag:Rb,meshphong_vert:Cb,meshphong_frag:Pb,meshphysical_vert:Ib,meshphysical_frag:Lb,meshtoon_vert:Db,meshtoon_frag:Fb,points_vert:Nb,points_frag:Ub,shadow_vert:kb,shadow_frag:zb,sprite_vert:Ob,sprite_frag:Bb},it={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Ji={basic:{uniforms:Kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Kn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Kn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Kn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Kn([it.points,it.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Kn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Kn([it.common,it.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Kn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Kn([it.sprite,it.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:Kn([it.common,it.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:Kn([it.lights,it.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};Ji.physical={uniforms:Kn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Ha={r:0,b:0,g:0},hs=new $n,Hb=new _t;function Vb(i,e,t,n,r,s,o){let a=new Ke(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,y=g(b);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,x){let y=g(x);y&&(y.isCubeTexture||y.mapping===kc)?(u===void 0&&(u=new Xe(new gn(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ho(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,M,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hs.copy(x.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(hs)),u.material.toneMapped=kt.getTransfer(y.colorSpace)!==jt,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xe(new Mt(2,2),new gt({name:"BackgroundMaterial",uniforms:ho(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=kt.getTransfer(y.colorSpace)!==jt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,x){b.getRGB(Ha,zp(i)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:m}}function Gb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,I,N,z,j){let q=!1,G=h(z,N,I);s!==G&&(s=G,l(s.object)),q=d(_,z,N,j),q&&g(_,z,N,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(_,I,N,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,N){let z=N.wireframe===!0,j=n[_.id];j===void 0&&(j={},n[_.id]=j);let q=j[I.id];q===void 0&&(q={},j[I.id]=q);let G=q[z];return G===void 0&&(G=f(c()),q[z]=G),G}function f(_){let I=[],N=[],z=[];for(let j=0;j<t;j++)I[j]=0,N[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:_,attributes:{},index:null}}function d(_,I,N,z){let j=s.attributes,q=I.attributes,G=0,ve=N.getAttributes();for(let ee in ve)if(ve[ee].location>=0){let J=j[ee],Te=q[ee];if(Te===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(Te=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(Te=_.instanceColor)),J===void 0||J.attribute!==Te||Te&&J.data!==Te.data)return!0;G++}return s.attributesNum!==G||s.index!==z}function g(_,I,N,z){let j={},q=I.attributes,G=0,ve=N.getAttributes();for(let ee in ve)if(ve[ee].location>=0){let J=q[ee];J===void 0&&(ee==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),ee==="instanceColor"&&_.instanceColor&&(J=_.instanceColor));let Te={};Te.attribute=J,J&&J.data&&(Te.data=J.data),j[ee]=Te,G++}s.attributes=j,s.attributesNum=G,s.index=z}function v(){let _=s.newAttributes;for(let I=0,N=_.length;I<N;I++)_[I]=0}function m(_){p(_,0)}function p(_,I){let N=s.newAttributes,z=s.enabledAttributes,j=s.attributeDivisors;N[_]=1,z[_]===0&&(i.enableVertexAttribArray(_),z[_]=1),j[_]!==I&&(i.vertexAttribDivisor(_,I),j[_]=I)}function b(){let _=s.newAttributes,I=s.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==_[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function x(_,I,N,z,j,q,G){G===!0?i.vertexAttribIPointer(_,I,N,j,q):i.vertexAttribPointer(_,I,N,z,j,q)}function y(_,I,N,z){v();let j=z.attributes,q=N.getAttributes(),G=I.defaultAttributeValues;for(let ve in q){let ee=q[ve];if(ee.location>=0){let Q=j[ve];if(Q===void 0&&(ve==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),ve==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let J=Q.normalized,Te=Q.itemSize,Ge=e.get(Q);if(Ge===void 0)continue;let Me=Ge.buffer,O=Ge.type,ie=Ge.bytesPerElement,Ee=O===i.INT||O===i.UNSIGNED_INT||Q.gpuType===Ph;if(Q.isInterleavedBufferAttribute){let me=Q.data,Se=me.stride,Re=Q.offset;if(me.isInstancedInterleavedBuffer){for(let Le=0;Le<ee.locationSize;Le++)p(ee.location+Le,me.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Le=0;Le<ee.locationSize;Le++)m(ee.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let Le=0;Le<ee.locationSize;Le++)x(ee.location+Le,Te/ee.locationSize,O,J,Se*ie,(Re+Te/ee.locationSize*Le)*ie,Ee)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<ee.locationSize;me++)p(ee.location+me,Q.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<ee.locationSize;me++)m(ee.location+me);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let me=0;me<ee.locationSize;me++)x(ee.location+me,Te/ee.locationSize,O,J,Te*ie,Te/ee.locationSize*me*ie,Ee)}}else if(G!==void 0){let J=G[ve];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(ee.location,J);break;case 3:i.vertexAttrib3fv(ee.location,J);break;case 4:i.vertexAttrib4fv(ee.location,J);break;default:i.vertexAttrib1fv(ee.location,J)}}}}b()}function S(){R();for(let _ in n){let I=n[_];for(let N in I){let z=I[N];for(let j in z)u(z[j].object),delete z[j];delete I[N]}delete n[_]}}function M(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let N in I){let z=I[N];for(let j in z)u(z[j].object),delete z[j];delete I[N]}delete n[_.id]}function E(_){for(let I in n){let N=n[I];if(N[_.id]===void 0)continue;let z=N[_.id];for(let j in z)u(z[j].object),delete z[j];delete N[_.id]}}function R(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Wb(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Ti&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==br&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wi&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:S,maxSamples:M}}function qb(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,a=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let b=s?0:n,x=b*4,y=p.clippingState||null;c.value=y,y=u(g,f,x,d);for(let S=0;S!==x;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function jb(i){let e=new WeakMap;function t(o,a){return a===uu?o.mapping=ro:a===hu&&(o.mapping=so),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uu||a===hu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Gu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ci=class extends dc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,Cd=[.125,.215,.35,.446,.526,.582],ms=20,Hl=new Ci,Pd=new Ke,Vl=null,Gl=0,Wl=0,Xl=!1,ds=(1+Math.sqrt(5))/2,js=1/ds,Id=[new C(-ds,js,0),new C(ds,js,0),new C(-js,0,ds),new C(js,0,ds),new C(0,ds,-js),new C(0,ds,js),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ei=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Gl,Wl),this._renderer.xr.enabled=Xl,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Vn,format:Ti,colorSpace:Gn,depthBuffer:!1},r=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yb(s)),this._blurMaterial=Kb(s,e,t)}return r}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,r){let a=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Pd),u.toneMapping=Ai,u.autoClear=!1;let d=new zt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Xe(new gn,d),v=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,v=!0):(d.color.copy(Pd),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Va(r,b*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ro||e.mapping===so;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Va(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Id[(r-s-1)%Id.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ms-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):ms;m>ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ms}`);let p=[],b=0;for(let E=0;E<ms;++E){let R=E/v,w=Math.exp(-R*R/2);p.push(w),E===0?b+=w:E<m&&(b+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[r],S=3*y*(r>x-$s?r-x+$s:0),M=4*(this._cubeSize-y);Va(t,S,M,3*y,2*y),c.setRenderTarget(t),c.render(h,Hl)}};function Yb(i){let e=[],t=[],n=[],r=i,s=i-$s+1+Cd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-$s?c=Cd[o-i+$s-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let M=0;M<d;M++){let E=M%3*2/3-1,R=M>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];b.set(w,v*g*M),x.set(f,m*g*M);let _=[M,M,M,M,M,M];y.set(_,p*g*M)}let S=new Tt;S.setAttribute("position",new xt(b,v)),S.setAttribute("uv",new xt(x,m)),S.setAttribute("faceIndex",new xt(y,p)),e.push(S),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ld(i,e,t){let n=new cn(i,e,t);return n.texture.mapping=kc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Kb(i,e,t){let n=new Float32Array(ms),r=new C(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Dd(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Fd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function $b(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===uu||c===hu,u=c===ro||c===so;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ei(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new ei(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Vo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Zb(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let x=0,y=b.length;x<y;x+=3){let S=b[x+0],M=b[x+1],E=b[x+2];f.push(S,M,M,E,E,S)}}else if(g!==void 0){let b=g.array;v=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let S=x+0,M=x+1,E=x+2;f.push(S,M,M,E,E,S)}}else return;let m=new(Up(f)?fc:hc)(f,1);m.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Qb(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function e1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function t1(i,e,t){let n=new WeakMap,r=new wt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*h),E=new uc(M,y,S,h);E.type=Wi,E.needsUpdate=!0;let R=x*4;for(let _=0;_<h;_++){let I=m[_],N=p[_],z=b[_],j=y*S*4*_;for(let q=0;q<I.count;q++){let G=q*R;d===!0&&(r.fromBufferAttribute(I,q),M[j+G+0]=r.x,M[j+G+1]=r.y,M[j+G+2]=r.z,M[j+G+3]=0),g===!0&&(r.fromBufferAttribute(N,q),M[j+G+4]=r.x,M[j+G+5]=r.y,M[j+G+6]=r.z,M[j+G+7]=0),v===!0&&(r.fromBufferAttribute(z,q),M[j+G+8]=r.x,M[j+G+9]=r.y,M[j+G+10]=r.z,M[j+G+11]=z.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new ue(y,S)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function n1(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var mc=class extends _n{constructor(e,t,n,r,s,o,a,c,l,u=Qs){if(u!==Qs&&u!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qs&&(n=vs),n===void 0&&u===ao&&(n=oo),super(null,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bp=new _n,Nd=new mc(1,1),Hp=new uc,Vp=new Hu,Gp=new pc,Ud=[],kd=[],zd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function go(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ud[r];if(s===void 0&&(s=new Float32Array(r),Ud[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bc(i,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function i1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function a1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),Tn(t,n)}}function c1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Tn(t,n)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),Tn(t,n)}}function u1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function p1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function x1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=Np,s=Nd):s=Bp,t.setTexture2D(e||s,r)}function b1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Vp,r)}function y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Gp,r)}function _1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Hp,r)}function w1(i){switch(i){case 5126:return i1;case 35664:return r1;case 35665:return s1;case 35666:return o1;case 35674:return a1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return h1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}function M1(i,e){i.uniform1fv(this.addr,e)}function E1(i,e){let t=go(e,this.size,2);i.uniform2fv(this.addr,t)}function S1(i,e){let t=go(e,this.size,3);i.uniform3fv(this.addr,t)}function T1(i,e){let t=go(e,this.size,4);i.uniform4fv(this.addr,t)}function A1(i,e){let t=go(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R1(i,e){let t=go(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C1(i,e){let t=go(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P1(i,e){i.uniform1iv(this.addr,e)}function I1(i,e){i.uniform2iv(this.addr,e)}function L1(i,e){i.uniform3iv(this.addr,e)}function D1(i,e){i.uniform4iv(this.addr,e)}function F1(i,e){i.uniform1uiv(this.addr,e)}function N1(i,e){i.uniform2uiv(this.addr,e)}function U1(i,e){i.uniform3uiv(this.addr,e)}function k1(i,e){i.uniform4uiv(this.addr,e)}function z1(i,e,t){let n=this.cache,r=e.length,s=Bc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bp,s[o])}function O1(i,e,t){let n=this.cache,r=e.length,s=Bc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vp,s[o])}function B1(i,e,t){let n=this.cache,r=e.length,s=Bc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Gp,s[o])}function H1(i,e,t){let n=this.cache,r=e.length,s=Bc(t,r);Sn(n,s)||(i.uniform1iv(this.addr,s),Tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Hp,s[o])}function V1(i){switch(i){case 5126:return M1;case 35664:return E1;case 35665:return S1;case 35666:return T1;case 35674:return A1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return P1;case 35667:case 35671:return I1;case 35668:case 35672:return L1;case 35669:case 35673:return D1;case 5125:return F1;case 36294:return N1;case 36295:return U1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return H1}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=w1(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V1(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function Hd(i,e){i.seq.push(e),i.map[e.id]=e}function G1(i,e,t){let n=i.name,r=n.length;for(ql.lastIndex=0;;){let s=ql.exec(n),o=ql.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Hd(t,l===void 0?new Wu(a,i,e):new Xu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new qu(a),Hd(t,h)),t=h}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);G1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var W1=37297,X1=0;function q1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gd=new Pt;function j1(i){kt._getMatrix(Gd,kt.workingColorSpace,i);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(i)){case Oc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(e),o)}else return r}function Y1(i,e){let t=j1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function K1(i,e){let t;switch(e){case Eh:t="Linear";break;case Sh:t="Reinhard";break;case Th:t="Cineon";break;case mi:t="ACESFilmic";break;case Ah:t="AgX";break;case Rh:t="Neutral";break;case fg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ga=new C;function $1(){kt.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function Z1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Go(i){return i!==""}function Xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(ey,ny)}var ty=new Map;function ny(i,e){let t=Rt[e];if(t===void 0){let n=ty.get(e);if(n!==void 0)t=Rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ju(t)}var iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(iy,ry)}function ry(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mr&&(e="SHADOWMAP_TYPE_VSM"),e}function oy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case kc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ay(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function cy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case ug:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function ly(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function uy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=sy(t),l=oy(t),u=ay(t),h=cy(t),f=ly(t),d=J1(t),g=Z1(s),v=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),p.length>0&&(p+=`
`)):(m=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),p=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?K1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),o=ju(o),o=Xd(o,t),o=qd(o,t),a=ju(a),a=Xd(a,t),a=qd(a,t),o=jd(o),a=jd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,y=b+p+a,S=Vd(r,r.VERTEX_SHADER,x),M=Vd(r,r.FRAGMENT_SHADER,y);r.attachShader(v,S),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(I){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(v).trim(),z=r.getShaderInfoLog(S).trim(),j=r.getShaderInfoLog(M).trim(),q=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,S,M);else{let ve=Wd(r,S,"vertex"),ee=Wd(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+ve+`
`+ee)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||j==="")&&(G=!1);G&&(I.diagnostics={runnable:q,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(S),r.deleteShader(M),R=new no(r,v),w=Q1(r,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,W1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var hy=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function fy(i,e,t,n,r,s,o){let a=new Jo,c=new Yu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,_,I,N,z){let j=N.fog,q=z.geometry,G=w.isMeshStandardMaterial?N.environment:null,ve=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),ee=ve&&ve.mapping===kc?ve.image.height:null,Q=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let J=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=J!==void 0?J.length:0,Ge=0;q.morphAttributes.position!==void 0&&(Ge=1),q.morphAttributes.normal!==void 0&&(Ge=2),q.morphAttributes.color!==void 0&&(Ge=3);let Me,O,ie,Ee;if(Q){let U=Ji[Q];Me=U.vertexShader,O=U.fragmentShader}else Me=w.vertexShader,O=w.fragmentShader,c.update(w),ie=c.getVertexShaderID(w),Ee=c.getFragmentShaderID(w);let me=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Re=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,qe=!!w.map,se=!!w.matcap,de=!!ve,D=!!w.aoMap,We=!!w.lightMap,we=!!w.bumpMap,Ae=!!w.normalMap,fe=!!w.displacementMap,nt=!!w.emissiveMap,ze=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,Y=w.clearcoat>0,X=w.dispersion>0,Z=w.iridescence>0,K=w.sheen>0,xe=w.transmission>0,ke=T&&!!w.anisotropyMap,Pe=Y&&!!w.clearcoatMap,Ie=Y&&!!w.clearcoatNormalMap,ge=Y&&!!w.clearcoatRoughnessMap,pe=Z&&!!w.iridescenceMap,rt=Z&&!!w.iridescenceThicknessMap,Qe=K&&!!w.sheenColorMap,ae=K&&!!w.sheenRoughnessMap,Ce=!!w.specularMap,Ve=!!w.specularColorMap,Je=!!w.specularIntensityMap,B=xe&&!!w.transmissionMap,Ne=xe&&!!w.thicknessMap,ce=!!w.gradientMap,_e=!!w.alphaMap,F=w.alphaTest>0,ne=!!w.alphaHash,De=!!w.extensions,oe=Ai;w.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(oe=i.toneMapping);let le={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Me,fragmentShader:O,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:Ee,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:Re,instancingColor:Re&&z.instanceColor!==null,instancingMorph:Re&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Gn,alphaToCoverage:!!w.alphaToCoverage,map:qe,matcap:se,envMap:de,envMapMode:de&&ve.mapping,envMapCubeUVHeight:ee,aoMap:D,lightMap:We,bumpMap:we,normalMap:Ae,displacementMap:f&&fe,emissiveMap:nt,normalMapObjectSpace:Ae&&w.normalMapType===gg,normalMapTangentSpace:Ae&&w.normalMapType===zh,metalnessMap:ze,roughnessMap:P,anisotropy:T,anisotropyMap:ke,clearcoat:Y,clearcoatMap:Pe,clearcoatNormalMap:Ie,clearcoatRoughnessMap:ge,dispersion:X,iridescence:Z,iridescenceMap:pe,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:Qe,sheenRoughnessMap:ae,specularMap:Ce,specularColorMap:Ve,specularIntensityMap:Je,transmission:xe,transmissionMap:B,thicknessMap:Ne,gradientMap:ce,opaque:w.transparent===!1&&w.blending===Zs&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:F,alphaHash:ne,combine:w.combine,mapUv:qe&&v(w.map.channel),aoMapUv:D&&v(w.aoMap.channel),lightMapUv:We&&v(w.lightMap.channel),bumpMapUv:we&&v(w.bumpMap.channel),normalMapUv:Ae&&v(w.normalMap.channel),displacementMapUv:fe&&v(w.displacementMap.channel),emissiveMapUv:nt&&v(w.emissiveMap.channel),metalnessMapUv:ze&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:ke&&v(w.anisotropyMap.channel),clearcoatMapUv:Pe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(w.sheenRoughnessMap.channel),specularMapUv:Ce&&v(w.specularMap.channel),specularColorMapUv:Ve&&v(w.specularColorMap.channel),specularIntensityMapUv:Je&&v(w.specularIntensityMap.channel),transmissionMapUv:B&&v(w.transmissionMap.channel),thicknessMapUv:Ne&&v(w.thicknessMap.channel),alphaMapUv:_e&&v(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ae||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(qe||_e),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Se,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:qe&&w.map.isVideoTexture===!0&&kt.getTransfer(w.map.colorSpace)===jt,decodeVideoTextureEmissive:nt&&w.emissiveMap.isVideoTexture===!0&&kt.getTransfer(w.emissiveMap.colorSpace)===jt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Vt,flipSided:w.side===on,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function p(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)_.push(I),_.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(b(_,w),x(_,w),_.push(i.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function b(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function x(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let _=g[w.type],I;if(_){let N=Ji[_];I=Bh.clone(N.uniforms)}else I=w.uniforms;return I}function S(w,_){let I;for(let N=0,z=u.length;N<z;N++){let j=u[N];if(j.cacheKey===_){I=j,++I.usedTimes;break}}return I===void 0&&(I=new uy(i,_,w,s),u.push(I)),I}function M(w){if(--w.usedTimes===0){let _=u.indexOf(w);u[_]=u[u.length-1],u.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:R}}function dy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function py(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,g,v,m){let p=o(h,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||py),n.length>1&&n.sort(f||Kd),r.length>1&&r.sort(f||Kd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function my(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new $d,i.set(n,[o])):r>=s.length?(o=new $d,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ke};break;case"SpotLight":t={position:new C,direction:new C,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xy=0;function by(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yy(i){let e=new gy,t=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let r=new C,s=new _t,o=new _t;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,x=0,y=0,S=0,M=0,E=0;l.sort(by);for(let w=0,_=l.length;w<_;w++){let I=l[w],N=I.color,z=I.intensity,j=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*z,h+=N.g*z,f+=N.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);E++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ve=I.shadow,ee=t.get(I);ee.shadowIntensity=ve.intensity,ee.shadowBias=ve.bias,ee.shadowNormalBias=ve.normalBias,ee.shadowRadius=ve.radius,ee.shadowMapSize=ve.mapSize,n.directionalShadow[d]=ee,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=G,d++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=j,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;let ve=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,ve.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[v]=ve.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=ve.intensity,ee.shadowBias=ve.bias,ee.shadowNormalBias=ve.normalBias,ee.shadowRadius=ve.radius,ee.shadowMapSize=ve.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=q,y++}v++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ve=I.shadow,ee=t.get(I);ee.shadowIntensity=ve.intensity,ee.shadowBias=ve.bias,ee.shadowNormalBias=ve.normalBias,ee.shadowRadius=ve.radius,ee.shadowMapSize=ve.mapSize,ee.shadowCameraNear=ve.camera.near,ee.shadowCameraFar=ve.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==x||R.numSpotShadows!==y||R.numSpotMaps!==S||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=x,R.numSpotShadows=y,R.numSpotMaps=S,R.numLightProbes=E,n.version=xy++)}function c(l,u){let h=0,f=0,d=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let x=l[p];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Jd(i){let e=new yy(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function _y(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Jd(i),e.set(r,[a])):s>=o.length?(a=new Jd(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qo=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$u=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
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
}`;function Ey(i,e,t){let n=new Zo,r=new ue,s=new ue,o=new wt,a=new Qo({depthPacking:kh}),c=new $u,l={},u=t.maxTextureSize,h={[hi]:on,[on]:hi,[Vt]:Vt},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:wy,fragmentShader:My}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(M,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Qi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==mr&&this.type===mr,j=p===mr&&this.type!==mr;for(let q=0,G=M.length;q<G;q++){let ve=M[q],ee=ve.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ve,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let Q=ee.getFrameExtents();if(r.multiply(Q),s.copy(ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,ee.mapSize.y=s.y)),ee.map===null||z===!0||j===!0){let Te=this.type!==mr?{minFilter:On,magFilter:On}:{};ee.map!==null&&ee.map.dispose(),ee.map=new cn(r.x,r.y,Te),ee.map.texture.name=ve.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let J=ee.getViewportCount();for(let Te=0;Te<J;Te++){let Ge=ee.getViewport(Te);o.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),N.viewport(o),ee.updateMatrices(ve,Te),n=ee.getFrustum(),y(E,R,ee.camera,ve,this.type)}ee.isPointLightShadow!==!0&&this.type===mr&&b(ee,R),ee.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,_,I)};function b(M,E){let R=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new cn(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,R,d,v,null)}function x(M,E,R,w){let _=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)_=I;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=_.uuid,z=E.uuid,j=l[N];j===void 0&&(j={},l[N]=j);let q=j[z];q===void 0&&(q=_.clone(),j[z]=q,E.addEventListener("dispose",S)),_=q}if(_.visible=E.visible,_.wireframe=E.wireframe,w===mr?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=R}return _}function y(M,E,R,w,_){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&_===mr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let z=e.update(M),j=M.material;if(Array.isArray(j)){let q=z.groups;for(let G=0,ve=q.length;G<ve;G++){let ee=q[G],Q=j[ee.materialIndex];if(Q&&Q.visible){let J=x(M,Q,w,_);M.onBeforeShadow(i,M,E,R,z,J,ee),i.renderBufferDirect(R,null,z,J,M,ee),M.onAfterShadow(i,M,E,R,z,J,ee)}}}else if(j.visible){let q=x(M,j,w,_);M.onBeforeShadow(i,M,E,R,z,q,null),i.renderBufferDirect(R,null,z,q,M,null),M.onAfterShadow(i,M,E,R,z,q,null)}}let N=M.children;for(let z=0,j=N.length;z<j;z++)y(N[z],E,R,w,_)}function S(M){M.target.removeEventListener("dispose",S);for(let R in l){let w=l[R],_=M.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var Sy={[iu]:ru,[su]:cu,[ou]:lu,[io]:au,[ru]:iu,[cu]:su,[lu]:ou,[au]:io};function Ty(i,e){function t(){let B=!1,Ne=new wt,ce=null,_e=new wt(0,0,0,0);return{setMask:function(F){ce!==F&&!B&&(i.colorMask(F,F,F,F),ce=F)},setLocked:function(F){B=F},setClear:function(F,ne,De,oe,le){le===!0&&(F*=oe,ne*=oe,De*=oe),Ne.set(F,ne,De,oe),_e.equals(Ne)===!1&&(i.clearColor(F,ne,De,oe),_e.copy(Ne))},reset:function(){B=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let B=!1,Ne=!1,ce=null,_e=null,F=null;return{setReversed:function(ne){if(Ne!==ne){let De=e.get("EXT_clip_control");Ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);let oe=F;F=null,this.setClear(oe)}Ne=ne},getReversed:function(){return Ne},setTest:function(ne){ne?me(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ne){ce!==ne&&!B&&(i.depthMask(ne),ce=ne)},setFunc:function(ne){if(Ne&&(ne=Sy[ne]),_e!==ne){switch(ne){case iu:i.depthFunc(i.NEVER);break;case ru:i.depthFunc(i.ALWAYS);break;case su:i.depthFunc(i.LESS);break;case io:i.depthFunc(i.LEQUAL);break;case ou:i.depthFunc(i.EQUAL);break;case au:i.depthFunc(i.GEQUAL);break;case cu:i.depthFunc(i.GREATER);break;case lu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ne}},setLocked:function(ne){B=ne},setClear:function(ne){F!==ne&&(Ne&&(ne=1-ne),i.clearDepth(ne),F=ne)},reset:function(){B=!1,ce=null,_e=null,F=null,Ne=!1}}}function r(){let B=!1,Ne=null,ce=null,_e=null,F=null,ne=null,De=null,oe=null,le=null;return{setTest:function(U){B||(U?me(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(U){Ne!==U&&!B&&(i.stencilMask(U),Ne=U)},setFunc:function(U,L,k){(ce!==U||_e!==L||F!==k)&&(i.stencilFunc(U,L,k),ce=U,_e=L,F=k)},setOp:function(U,L,k){(ne!==U||De!==L||oe!==k)&&(i.stencilOp(U,L,k),ne=U,De=L,oe=k)},setLocked:function(U){B=U},setClear:function(U){le!==U&&(i.clearStencil(U),le=U)},reset:function(){B=!1,Ne=null,ce=null,_e=null,F=null,ne=null,De=null,oe=null,le=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,S=null,M=null,E=new Ke(0,0,0),R=0,w=!1,_=null,I=null,N=null,z=null,j=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ve=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(ee)[1]),G=ve>=1):ee.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),G=ve>=2);let Q=null,J={},Te=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Me=new wt().fromArray(Te),O=new wt().fromArray(Ge);function ie(B,Ne,ce,_e){let F=new Uint8Array(4),ne=i.createTexture();i.bindTexture(B,ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ce;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(Ne+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return ne}let Ee={};Ee[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(io),we(!1),Ae(Qf),me(i.CULL_FACE),D(Qi);function me(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Se(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Re(B,Ne){return h[B]!==Ne?(i.bindFramebuffer(B,Ne),h[B]=Ne,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ne),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Le(B,Ne){let ce=d,_e=!1;if(B){ce=f.get(Ne),ce===void 0&&(ce=[],f.set(Ne,ce));let F=B.textures;if(ce.length!==F.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,De=F.length;ne<De;ne++)ce[ne]=i.COLOR_ATTACHMENT0+ne;ce.length=F.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function qe(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let se={[ps]:i.FUNC_ADD,[$m]:i.FUNC_SUBTRACT,[Jm]:i.FUNC_REVERSE_SUBTRACT};se[Zm]=i.MIN,se[wh]=i.MAX;let de={[Es]:i.ZERO,[sr]:i.ONE,[Qm]:i.SRC_COLOR,[nu]:i.SRC_ALPHA,[sg]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[tg]:i.DST_ALPHA,[eg]:i.ONE_MINUS_SRC_COLOR,[Xi]:i.ONE_MINUS_SRC_ALPHA,[rg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[og]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[cg]:i.CONSTANT_ALPHA,[lg]:i.ONE_MINUS_CONSTANT_ALPHA};function D(B,Ne,ce,_e,F,ne,De,oe,le,U){if(B===Qi){v===!0&&(Se(i.BLEND),v=!1);return}if(v===!1&&(me(i.BLEND),v=!0),B!==Zr){if(B!==m||U!==w){if((p!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),p=ps,y=ps),U)switch(B){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.ONE,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case td:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,x=null,S=null,M=null,E.set(0,0,0),R=0,m=B,w=U}return}F=F||Ne,ne=ne||ce,De=De||_e,(Ne!==p||F!==y)&&(i.blendEquationSeparate(se[Ne],se[F]),p=Ne,y=F),(ce!==b||_e!==x||ne!==S||De!==M)&&(i.blendFuncSeparate(de[ce],de[_e],de[ne],de[De]),b=ce,x=_e,S=ne,M=De),(oe.equals(E)===!1||le!==R)&&(i.blendColor(oe.r,oe.g,oe.b,le),E.copy(oe),R=le),m=B,w=!1}function We(B,Ne){B.side===Vt?Se(i.CULL_FACE):me(i.CULL_FACE);let ce=B.side===on;Ne&&(ce=!ce),we(ce),B.blending===Zs&&B.transparent===!1?D(Qi):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let _e=B.stencilWrite;a.setTest(_e),_e&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),nt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function Ae(B){B!==Ym?(me(i.CULL_FACE),B!==I&&(B===Qf?i.cullFace(i.BACK):B===Km?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=B}function fe(B){B!==N&&(G&&i.lineWidth(B),N=B)}function nt(B,Ne,ce){B?(me(i.POLYGON_OFFSET_FILL),(z!==Ne||j!==ce)&&(i.polygonOffset(Ne,ce),z=Ne,j=ce)):Se(i.POLYGON_OFFSET_FILL)}function ze(B){B?me(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+q-1),Q!==B&&(i.activeTexture(B),Q=B)}function T(B,Ne,ce){ce===void 0&&(Q===null?ce=i.TEXTURE0+q-1:ce=Q);let _e=J[ce];_e===void 0&&(_e={type:void 0,texture:void 0},J[ce]=_e),(_e.type!==B||_e.texture!==Ne)&&(Q!==ce&&(i.activeTexture(ce),Q=ce),i.bindTexture(B,Ne||Ee[B]),_e.type=B,_e.texture=Ne)}function Y(){let B=J[Q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ke(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Qe(B){Me.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Me.copy(B))}function ae(B){O.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),O.copy(B))}function Ce(B,Ne){let ce=l.get(Ne);ce===void 0&&(ce=new WeakMap,l.set(Ne,ce));let _e=ce.get(B);_e===void 0&&(_e=i.getUniformBlockIndex(Ne,B.name),ce.set(B,_e))}function Ve(B,Ne){let _e=l.get(Ne).get(B);c.get(Ne)!==_e&&(i.uniformBlockBinding(Ne,_e,B.__bindingPointIndex),c.set(Ne,_e))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,J={},h={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,x=null,y=null,S=null,M=null,E=new Ke(0,0,0),R=0,w=!1,_=null,I=null,N=null,z=null,j=null,Me.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Se,bindFramebuffer:Re,drawBuffers:Le,useProgram:qe,setBlending:D,setMaterial:We,setFlipSided:we,setCullFace:Ae,setLineWidth:fe,setPolygonOffset:nt,setScissorTest:ze,activeTexture:P,bindTexture:T,unbindTexture:Y,compressedTexImage2D:X,compressedTexImage3D:Z,texImage2D:pe,texImage3D:rt,updateUBOMapping:Ce,uniformBlockBinding:Ve,texStorage2D:Ie,texStorage3D:ge,texSubImage2D:K,texSubImage3D:xe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Pe,scissor:Qe,viewport:ae,reset:Je}}function Zd(i,e,t,n){let r=Ay(n);switch(t){case Rp:return i*e;case Pp:return i*e;case Ip:return i*e*2;case Dh:return i*e/r.components*r.byteLength;case Fh:return i*e/r.components*r.byteLength;case Lp:return i*e*2/r.components*r.byteLength;case Nh:return i*e*2/r.components*r.byteLength;case Cp:return i*e*3/r.components*r.byteLength;case Ti:return i*e*4/r.components*r.byteLength;case Uh:return i*e*4/r.components*r.byteLength;case ic:case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:case mu:return Math.max(i,16)*Math.max(e,8)/4;case fu:case pu:return Math.max(i,8)*Math.max(e,8)/2;case gu:case vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _u:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Au:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case Du:case Fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dp:case Nu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uu:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ay(i){switch(i){case br:case Sp:return{byteLength:1,components:1};case Ko:case Tp:case Vn:return{byteLength:2,components:1};case Ih:case Lh:return{byteLength:2,components:4};case vs:case Ph:case Wi:return{byteLength:4,components:1};case Ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ry(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):$o("canvas")}function v(P,T,Y){let X=1,Z=ze(P);if((Z.width>Y||Z.height>Y)&&(X=Y/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(X*Z.width),xe=Math.floor(X*Z.height);h===void 0&&(h=g(K,xe));let ke=T?g(K,xe):h;return ke.width=K,ke.height=xe,ke.getContext("2d").drawImage(P,0,0,K,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+xe+")."),ke}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,Y,X,Z=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=T;if(T===i.RED&&(Y===i.FLOAT&&(K=i.R32F),Y===i.HALF_FLOAT&&(K=i.R16F),Y===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.R8UI),Y===i.UNSIGNED_SHORT&&(K=i.R16UI),Y===i.UNSIGNED_INT&&(K=i.R32UI),Y===i.BYTE&&(K=i.R8I),Y===i.SHORT&&(K=i.R16I),Y===i.INT&&(K=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(K=i.RG32F),Y===i.HALF_FLOAT&&(K=i.RG16F),Y===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RG8UI),Y===i.UNSIGNED_SHORT&&(K=i.RG16UI),Y===i.UNSIGNED_INT&&(K=i.RG32UI),Y===i.BYTE&&(K=i.RG8I),Y===i.SHORT&&(K=i.RG16I),Y===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGB16UI),Y===i.UNSIGNED_INT&&(K=i.RGB32UI),Y===i.BYTE&&(K=i.RGB8I),Y===i.SHORT&&(K=i.RGB16I),Y===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),Y===i.UNSIGNED_INT&&(K=i.RGBA32UI),Y===i.BYTE&&(K=i.RGBA8I),Y===i.SHORT&&(K=i.RGBA16I),Y===i.INT&&(K=i.RGBA32I)),T===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){let xe=Z?Oc:kt.getTransfer(X);Y===i.FLOAT&&(K=i.RGBA32F),Y===i.HALF_FLOAT&&(K=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(K=xe===jt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(P,T){let Y;return P?T===null||T===vs||T===oo?Y=i.DEPTH24_STENCIL8:T===Wi?Y=i.DEPTH32F_STENCIL8:T===Ko&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vs||T===oo?Y=i.DEPTH_COMPONENT24:T===Wi?Y=i.DEPTH_COMPONENT32F:T===Ko&&(Y=i.DEPTH_COMPONENT16),Y}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==On&&P.minFilter!==Cn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){let T=P.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&u.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),_(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Y=P.source,X=f.get(Y);if(X){let Z=X[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(P),Object.keys(X).length===0&&f.delete(Y)}n.remove(P)}function w(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Y=P.source,X=f.get(Y);delete X[T.__cacheKey],o.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Z=0;Z<T.__webglFramebuffer[X].length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[X][Z]);else i.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)i.deleteFramebuffer(T.__webglFramebuffer[X]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=P.textures;for(let X=0,Z=Y.length;X<Z;X++){let K=n.get(Y[X]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(Y[X])}n.remove(P)}let I=0;function N(){I=0}function z(){let P=I;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),I+=1,P}function j(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function q(P,T){let Y=n.get(P);if(P.isVideoTexture&&fe(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(Y,P,T);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function G(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){O(Y,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function ve(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){O(Y,P,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function ee(P,T){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){ie(Y,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let Q={[qi]:i.REPEAT,[gr]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},J={[On]:i.NEAREST,[Ch]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},Te={[vg]:i.NEVER,[Mg]:i.ALWAYS,[xg]:i.LESS,[Np]:i.LEQUAL,[bg]:i.EQUAL,[wg]:i.GEQUAL,[yg]:i.GREATER,[_g]:i.NOTEQUAL};function Ge(P,T){if(T.type===Wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Cn||T.magFilter===Wo||T.magFilter===Ks||T.magFilter===zn||T.minFilter===Cn||T.minFilter===Wo||T.minFilter===Ks||T.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Te[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===On||T.minFilter!==Ks&&T.minFilter!==zn||T.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Me(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));let X=T.source,Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));let K=j(T);if(K!==P.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),Z[K].usedTimes++;let xe=Z[P.__cacheKey];xe!==void 0&&(Z[P.__cacheKey].usedTimes--,xe.usedTimes===0&&w(T)),P.__cacheKey=K,P.__webglTexture=Z[K].texture}return Y}function O(P,T,Y){let X=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=i.TEXTURE_3D);let Z=Me(P,T),K=T.source;t.bindTexture(X,P.__webglTexture,i.TEXTURE0+Y);let xe=n.get(K);if(K.version!==xe.__version||Z===!0){t.activeTexture(i.TEXTURE0+Y);let ke=kt.getPrimaries(kt.workingColorSpace),Pe=T.colorSpace===Hr?null:kt.getPrimaries(T.colorSpace),Ie=T.colorSpace===Hr||ke===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ge=v(T.image,!1,r.maxTextureSize);ge=nt(T,ge);let pe=s.convert(T.format,T.colorSpace),rt=s.convert(T.type),Qe=x(T.internalFormat,pe,rt,T.colorSpace,T.isVideoTexture);Ge(X,T);let ae,Ce=T.mipmaps,Ve=T.isVideoTexture!==!0,Je=xe.__version===void 0||Z===!0,B=K.dataReady,Ne=S(T,ge);if(T.isDepthTexture)Qe=y(T.format===ao,T.type),Je&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,Qe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Qe,ge.width,ge.height,0,pe,rt,null));else if(T.isDataTexture)if(Ce.length>0){Ve&&Je&&t.texStorage2D(i.TEXTURE_2D,Ne,Qe,Ce[0].width,Ce[0].height);for(let ce=0,_e=Ce.length;ce<_e;ce++)ae=Ce[ce],Ve?B&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,pe,rt,ae.data):t.texImage2D(i.TEXTURE_2D,ce,Qe,ae.width,ae.height,0,pe,rt,ae.data);T.generateMipmaps=!1}else Ve?(Je&&t.texStorage2D(i.TEXTURE_2D,Ne,Qe,ge.width,ge.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,pe,rt,ge.data)):t.texImage2D(i.TEXTURE_2D,0,Qe,ge.width,ge.height,0,pe,rt,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ve&&Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Qe,Ce[0].width,Ce[0].height,ge.depth);for(let ce=0,_e=Ce.length;ce<_e;ce++)if(ae=Ce[ce],T.format!==Ti)if(pe!==null)if(Ve){if(B)if(T.layerUpdates.size>0){let F=Zd(ae.width,ae.height,T.format,T.type);for(let ne of T.layerUpdates){let De=ae.data.subarray(ne*F/ae.data.BYTES_PER_ELEMENT,(ne+1)*F/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,ne,ae.width,ae.height,1,pe,De)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ae.width,ae.height,ge.depth,pe,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Qe,ae.width,ae.height,ge.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ae.width,ae.height,ge.depth,pe,rt,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Qe,ae.width,ae.height,ge.depth,0,pe,rt,ae.data)}else{Ve&&Je&&t.texStorage2D(i.TEXTURE_2D,Ne,Qe,Ce[0].width,Ce[0].height);for(let ce=0,_e=Ce.length;ce<_e;ce++)ae=Ce[ce],T.format!==Ti?pe!==null?Ve?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,pe,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Qe,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?B&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ae.width,ae.height,pe,rt,ae.data):t.texImage2D(i.TEXTURE_2D,ce,Qe,ae.width,ae.height,0,pe,rt,ae.data)}else if(T.isDataArrayTexture)if(Ve){if(Je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,Qe,ge.width,ge.height,ge.depth),B)if(T.layerUpdates.size>0){let ce=Zd(ge.width,ge.height,T.format,T.type);for(let _e of T.layerUpdates){let F=ge.data.subarray(_e*ce/ge.data.BYTES_PER_ELEMENT,(_e+1)*ce/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,ge.width,ge.height,1,pe,rt,F)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,pe,rt,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,ge.width,ge.height,ge.depth,0,pe,rt,ge.data);else if(T.isData3DTexture)Ve?(Je&&t.texStorage3D(i.TEXTURE_3D,Ne,Qe,ge.width,ge.height,ge.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,pe,rt,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,ge.width,ge.height,ge.depth,0,pe,rt,ge.data);else if(T.isFramebufferTexture){if(Je)if(Ve)t.texStorage2D(i.TEXTURE_2D,Ne,Qe,ge.width,ge.height);else{let ce=ge.width,_e=ge.height;for(let F=0;F<Ne;F++)t.texImage2D(i.TEXTURE_2D,F,Qe,ce,_e,0,pe,rt,null),ce>>=1,_e>>=1}}else if(Ce.length>0){if(Ve&&Je){let ce=ze(Ce[0]);t.texStorage2D(i.TEXTURE_2D,Ne,Qe,ce.width,ce.height)}for(let ce=0,_e=Ce.length;ce<_e;ce++)ae=Ce[ce],Ve?B&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe,rt,ae):t.texImage2D(i.TEXTURE_2D,ce,Qe,pe,rt,ae);T.generateMipmaps=!1}else if(Ve){if(Je){let ce=ze(ge);t.texStorage2D(i.TEXTURE_2D,Ne,Qe,ce.width,ce.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,rt,ge)}else t.texImage2D(i.TEXTURE_2D,0,Qe,pe,rt,ge);m(T)&&p(X),xe.__version=K.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,Y){if(T.image.length!==6)return;let X=Me(P,T),Z=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let K=n.get(Z);if(Z.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+Y);let xe=kt.getPrimaries(kt.workingColorSpace),ke=T.colorSpace===Hr?null:kt.getPrimaries(T.colorSpace),Pe=T.colorSpace===Hr||xe===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,pe=[];for(let _e=0;_e<6;_e++)!Ie&&!ge?pe[_e]=v(T.image[_e],!0,r.maxCubemapSize):pe[_e]=ge?T.image[_e].image:T.image[_e],pe[_e]=nt(T,pe[_e]);let rt=pe[0],Qe=s.convert(T.format,T.colorSpace),ae=s.convert(T.type),Ce=x(T.internalFormat,Qe,ae,T.colorSpace),Ve=T.isVideoTexture!==!0,Je=K.__version===void 0||X===!0,B=Z.dataReady,Ne=S(T,rt);Ge(i.TEXTURE_CUBE_MAP,T);let ce;if(Ie){Ve&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ce,rt.width,rt.height);for(let _e=0;_e<6;_e++){ce=pe[_e].mipmaps;for(let F=0;F<ce.length;F++){let ne=ce[F];T.format!==Ti?Qe!==null?Ve?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,0,0,ne.width,ne.height,Qe,ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,Ce,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,0,0,ne.width,ne.height,Qe,ae,ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F,Ce,ne.width,ne.height,0,Qe,ae,ne.data)}}}else{if(ce=T.mipmaps,Ve&&Je){ce.length>0&&Ne++;let _e=ze(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ce,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(ge){Ve?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe[_e].width,pe[_e].height,Qe,ae,pe[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ce,pe[_e].width,pe[_e].height,0,Qe,ae,pe[_e].data);for(let F=0;F<ce.length;F++){let De=ce[F].image[_e].image;Ve?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,0,0,De.width,De.height,Qe,ae,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,Ce,De.width,De.height,0,Qe,ae,De.data)}}else{Ve?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Qe,ae,pe[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Ce,Qe,ae,pe[_e]);for(let F=0;F<ce.length;F++){let ne=ce[F];Ve?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,0,0,Qe,ae,ne.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,F+1,Ce,Qe,ae,ne.image[_e])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),K.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ee(P,T,Y,X,Z,K){let xe=s.convert(Y.format,Y.colorSpace),ke=s.convert(Y.type),Pe=x(Y.internalFormat,xe,ke,Y.colorSpace),Ie=n.get(T),ge=n.get(Y);if(ge.__renderTarget=T,!Ie.__hasExternalTextures){let pe=Math.max(1,T.width>>K),rt=Math.max(1,T.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,K,Pe,pe,rt,T.depth,0,xe,ke,null):t.texImage2D(Z,K,Pe,pe,rt,0,xe,ke,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Z,ge.__webglTexture,0,we(T)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Z,ge.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let X=T.depthTexture,Z=X&&X.isDepthTexture?X.type:null,K=y(T.stencilBuffer,Z),xe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=we(T);Ae(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,K,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,P)}else{let X=T.textures;for(let Z=0;Z<X.length;Z++){let K=X[Z],xe=s.convert(K.format,K.colorSpace),ke=s.convert(K.type),Pe=x(K.internalFormat,xe,ke,K.colorSpace),Ie=we(T);Y&&Ae(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Pe,T.width,T.height):Ae(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let Z=X.__webglTexture,K=we(T);if(T.depthTexture.format===Qs)Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(T.depthTexture.format===ao)Ae(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Re(P){let T=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let X=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=X}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Se(T.__webglFramebuffer,P)}else if(Y){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=i.createRenderbuffer(),me(T.__webglDepthbuffer[X],P,!1);else{let Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),me(T.__webglDepthbuffer,P,!1);else{let X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,T,Y){let X=n.get(P);T!==void 0&&Ee(X.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Re(P)}function qe(P){let T=P.texture,Y=n.get(P),X=n.get(T);P.addEventListener("dispose",E);let Z=P.textures,K=P.isWebGLCubeRenderTarget===!0,xe=Z.length>1;if(xe||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=T.version,o.memory.textures++),K){Y.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[ke]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)Y.__webglFramebuffer[ke][Pe]=i.createFramebuffer()}else Y.__webglFramebuffer[ke]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ke=0;ke<T.mipmaps.length;ke++)Y.__webglFramebuffer[ke]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ke=0,Pe=Z.length;ke<Pe;ke++){let Ie=n.get(Z[ke]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ke=0;ke<Z.length;ke++){let Pe=Z[ke];Y.__webglColorRenderbuffer[ke]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ke]);let Ie=s.convert(Pe.format,Pe.colorSpace),ge=s.convert(Pe.type),pe=x(Pe.internalFormat,Ie,ge,Pe.colorSpace,P.isXRRenderTarget===!0),rt=we(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ke])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),me(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,T);for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Ee(Y.__webglFramebuffer[ke][Pe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pe);else Ee(Y.__webglFramebuffer[ke],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ke=0,Pe=Z.length;ke<Pe;ke++){let Ie=Z[ke],ge=n.get(Ie);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),Ge(i.TEXTURE_2D,Ie),Ee(Y.__webglFramebuffer,P,Ie,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,0),m(Ie)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ke=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ke=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ke,X.__webglTexture),Ge(ke,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Ee(Y.__webglFramebuffer[Pe],P,T,i.COLOR_ATTACHMENT0,ke,Pe);else Ee(Y.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ke,0);m(T)&&p(ke),t.unbindTexture()}P.depthBuffer&&Re(P)}function se(P){let T=P.textures;for(let Y=0,X=T.length;Y<X;Y++){let Z=T[Y];if(m(Z)){let K=b(P),xe=n.get(Z).__webglTexture;t.bindTexture(K,xe),p(K),t.unbindTexture()}}}let de=[],D=[];function We(P){if(P.samples>0){if(Ae(P)===!1){let T=P.textures,Y=P.width,X=P.height,Z=i.COLOR_BUFFER_BIT,K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(P),ke=T.length>1;if(ke)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ke){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Pe]);let Ie=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,Y,X,0,0,Y,X,Z,i.NEAREST),c===!0&&(de.length=0,D.length=0,de.push(i.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ke)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Pe]);let Ie=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function we(P){return Math.min(r.maxSamples,P.samples)}function Ae(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function nt(P,T){let Y=P.colorSpace,X=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Gn&&Y!==Hr&&(kt.getTransfer(Y)===jt?(X!==Ti||Z!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=ve,this.setTextureCube=ee,this.rebindTextures=Le,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Ae}function Cy(i,e){function t(n,r=Hr){let s,o=kt.getTransfer(r);if(n===br)return i.UNSIGNED_BYTE;if(n===Ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return i.BYTE;if(n===Tp)return i.SHORT;if(n===Ko)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Wi)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Rp)return i.ALPHA;if(n===Cp)return i.RGB;if(n===Ti)return i.RGBA;if(n===Pp)return i.LUMINANCE;if(n===Ip)return i.LUMINANCE_ALPHA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===Fh)return i.RED_INTEGER;if(n===Lp)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===Uh)return i.RGBA_INTEGER;if(n===ic||n===rc||n===sc||n===oc)if(o===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fu||n===du||n===pu||n===mu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===du)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gu||n===vu||n===xu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gu||n===vu)return o===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===xu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bu||n===yu||n===_u||n===wu||n===Mu||n===Eu||n===Su||n===Tu||n===Au||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_u)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Su)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Au)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ru)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Iu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lu)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===Du||n===Fu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ac)return o===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Du)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dp||n===Nu||n===Uu||n===ku)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Nu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ku)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ju=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Py={type:"move"},qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Py)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new _n,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Wr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,v=new Zu,m=t.getContextAttributes(),p=null,b=null,x=[],y=[],S=new ue,M=null,E=new Yt;E.viewport=new wt;let R=new Yt;R.viewport=new wt;let w=[E,R],_=new Ju,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let ie=x[O];return ie===void 0&&(ie=new qo,x[O]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(O){let ie=x[O];return ie===void 0&&(ie=new qo,x[O]=ie),ie.getGripSpace()},this.getHand=function(O){let ie=x[O];return ie===void 0&&(ie=new qo,x[O]=ie),ie.getHandSpace()};function z(O){let ie=y.indexOf(O.inputSource);if(ie===-1)return;let Ee=x[ie];Ee!==void 0&&(Ee.update(O.inputSource,O.frame,l||o),Ee.dispatchEvent({type:O.type,data:O.inputSource}))}function j(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",q);for(let O=0;O<x.length;O++){let ie=y[O];ie!==null&&(y[O]=null,x[O].disconnect(ie))}I=null,N=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,b=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",j),r.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new cn(d.framebufferWidth,d.framebufferHeight,{format:Ti,type:br,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Ee=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?ao:Qs,Ee=m.stencil?oo:vs);let Se={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new cn(f.textureWidth,f.textureHeight,{format:Ti,type:br,depthTexture:new mc(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(O){for(let ie=0;ie<O.removed.length;ie++){let Ee=O.removed[ie],me=y.indexOf(Ee);me>=0&&(y[me]=null,x[me].disconnect(Ee))}for(let ie=0;ie<O.added.length;ie++){let Ee=O.added[ie],me=y.indexOf(Ee);if(me===-1){for(let Re=0;Re<x.length;Re++)if(Re>=y.length){y.push(Ee),me=Re;break}else if(y[Re]===null){y[Re]=Ee,me=Re;break}if(me===-1)break}let Se=x[me];Se&&Se.connect(Ee)}}let G=new C,ve=new C;function ee(O,ie,Ee){G.setFromMatrixPosition(ie.matrixWorld),ve.setFromMatrixPosition(Ee.matrixWorld);let me=G.distanceTo(ve),Se=ie.projectionMatrix.elements,Re=Ee.projectionMatrix.elements,Le=Se[14]/(Se[10]-1),qe=Se[14]/(Se[10]+1),se=(Se[9]+1)/Se[5],de=(Se[9]-1)/Se[5],D=(Se[8]-1)/Se[0],We=(Re[8]+1)/Re[0],we=Le*D,Ae=Le*We,fe=me/(-D+We),nt=fe*-D;if(ie.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(nt),O.translateZ(fe),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Se[10]===-1)O.projectionMatrix.copy(ie.projectionMatrix),O.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let ze=Le+fe,P=qe+fe,T=we-nt,Y=Ae+(me-nt),X=se*qe/P*ze,Z=de*qe/P*ze;O.projectionMatrix.makePerspective(T,Y,X,Z,ze,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Q(O,ie){ie===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(ie.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;let ie=O.near,Ee=O.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),_.near=R.near=E.near=ie,_.far=R.far=E.far=Ee,(I!==_.near||N!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,N=_.far),E.layers.mask=O.layers.mask|2,R.layers.mask=O.layers.mask|4,_.layers.mask=E.layers.mask|R.layers.mask;let me=O.parent,Se=_.cameras;Q(_,me);for(let Re=0;Re<Se.length;Re++)Q(Se[Re],me);Se.length===2?ee(_,E,R):_.projectionMatrix.copy(E.projectionMatrix),J(O,_,me)};function J(O,ie,Ee){Ee===null?O.matrix.copy(ie.matrixWorld):(O.matrix.copy(Ee.matrixWorld),O.matrix.invert(),O.matrix.multiply(ie.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(ie.projectionMatrix),O.projectionMatrixInverse.copy(ie.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=uo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Te=null;function Ge(O,ie){if(u=ie.getViewerPose(l||o),g=ie,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let me=!1;Ee.length!==_.cameras.length&&(_.cameras.length=0,me=!0);for(let Re=0;Re<Ee.length;Re++){let Le=Ee[Re],qe=null;if(d!==null)qe=d.getViewport(Le);else{let de=h.getViewSubImage(f,Le);qe=de.viewport,Re===0&&(e.setRenderTargetTextures(b,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(b))}let se=w[Re];se===void 0&&(se=new Yt,se.layers.enable(Re),se.viewport=new wt,w[Re]=se),se.matrix.fromArray(Le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(qe.x,qe.y,qe.width,qe.height),Re===0&&(_.matrix.copy(se.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),me===!0&&_.cameras.push(se)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Re=h.getDepthInformation(Ee[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,r.renderState)}}for(let Ee=0;Ee<x.length;Ee++){let me=y[Ee],Se=x[Ee];me!==null&&Se!==void 0&&Se.update(me,ie,l||o)}Te&&Te(O,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Me=new Op;Me.setAnimationLoop(Ge),this.setAnimationLoop=function(O){Te=O},this.dispose=function(){}}},fs=new $n,Dy=new _t;function Fy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(m.envMap.value=x,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(fs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Ny(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,x){let y=x.program;n.uniformBlockBinding(b,y)}function l(b,x){let y=r[b.id];y===void 0&&(g(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(b,S);let M=e.render.frame;s[b.id]!==M&&(f(b),s[b.id]=M)}function u(b){let x=h();b.__bindingPointIndex=x;let y=i.createBuffer(),S=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=r[b.id],y=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,E=y.length;M<E;M++){let R=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,_=R.length;w<_;w++){let I=R[w];if(d(I,M,w,S)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],j=0;for(let q=0;q<z.length;q++){let G=z[q],ve=v(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,N+j,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,j),j+=ve.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,x,y,S){let M=b.value,E=x+"_"+y;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:S[E]=M.clone(),!0;{let R=S[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(b){let x=b.uniforms,y=0,S=16;for(let E=0,R=x.length;E<R;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,I=w.length;_<I;_++){let N=w[_],z=Array.isArray(N.value)?N.value:[N.value];for(let j=0,q=z.length;j<q;j++){let G=z[j],ve=v(G),ee=y%S,Q=ee%ve.boundary,J=ee+Q;y+=Q,J!==0&&S-J<ve.storage&&(y+=S-J),N.__data=new Float32Array(ve.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ve.storage}}}let M=y%S;return M>0&&(y+=S-M),b.__size=y,b.__cache={},this}function v(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var ti=class{constructor(e={}){let{canvas:t=Bg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,S=!1,M=0,E=0,R=null,w=-1,_=null,I=new wt,N=new wt,z=null,j=new Ke(0),q=0,G=t.width,ve=t.height,ee=1,Q=null,J=null,Te=new wt(0,0,G,ve),Ge=new wt(0,0,G,ve),Me=!1,O=new Zo,ie=!1,Ee=!1,me=new _t,Se=new _t,Re=new C,Le=new wt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function de(){return R===null?ee:1}let D=n;function We(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",ne,!1),D===null){let W="webgl2";if(D=We(W,A),D===null)throw We(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let we,Ae,fe,nt,ze,P,T,Y,X,Z,K,xe,ke,Pe,Ie,ge,pe,rt,Qe,ae,Ce,Ve,Je,B;function Ne(){we=new Jb(D),we.init(),Ve=new Cy(D,we),Ae=new Xb(D,we,e,Ve),fe=new Ty(D,we),Ae.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),nt=new e1(D),ze=new dy,P=new Ry(D,we,fe,ze,Ae,Ve,nt),T=new jb(y),Y=new $b(y),X=new av(D),Je=new Gb(D,X),Z=new Zb(D,X,nt,Je),K=new n1(D,Z,X,nt),Qe=new t1(D,Ae,P),ge=new qb(ze),xe=new fy(y,T,Y,we,Ae,Je,ge),ke=new Fy(y,ze),Pe=new my,Ie=new _y(we),rt=new Vb(y,T,Y,fe,K,d,c),pe=new Ey(y,K,Ae),B=new Ny(D,nt,Ae,fe),ae=new Wb(D,we,nt),Ce=new Qb(D,we,nt),nt.programs=xe.programs,y.capabilities=Ae,y.extensions=we,y.properties=ze,y.renderLists=Pe,y.shadowMap=pe,y.state=fe,y.info=nt}Ne();let ce=new Qu(y,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=we.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=we.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(G,ve,!1))},this.getSize=function(A){return A.set(G,ve)},this.setSize=function(A,W,H=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,ve=W,t.width=Math.floor(A*ee),t.height=Math.floor(W*ee),H===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(G*ee,ve*ee).floor()},this.setDrawingBufferSize=function(A,W,H){G=A,ve=W,ee=H,t.width=Math.floor(A*H),t.height=Math.floor(W*H),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,W,H,$){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,W,H,$),fe.viewport(I.copy(Te).multiplyScalar(ee).round())},this.getScissor=function(A){return A.copy(Ge)},this.setScissor=function(A,W,H,$){A.isVector4?Ge.set(A.x,A.y,A.z,A.w):Ge.set(A,W,H,$),fe.scissor(N.copy(Ge).multiplyScalar(ee).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(A){fe.setScissorTest(Me=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(A=!0,W=!0,H=!0){let $=0;if(A){let V=!1;if(R!==null){let Fe=R.texture.format;V=Fe===Uh||Fe===Nh||Fe===Fh}if(V){let Fe=R.texture.type,He=Fe===br||Fe===vs||Fe===Ko||Fe===oo||Fe===Ih||Fe===Lh,tt=rt.getClearColor(),$e=rt.getClearAlpha(),dt=tt.r,St=tt.g,ot=tt.b;He?(g[0]=dt,g[1]=St,g[2]=ot,g[3]=$e,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=dt,v[1]=St,v[2]=ot,v[3]=$e,D.clearBufferiv(D.COLOR,0,v))}else $|=D.COLOR_BUFFER_BIT}W&&($|=D.DEPTH_BUFFER_BIT),H&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Pe.dispose(),Ie.dispose(),ze.dispose(),T.dispose(),Y.dispose(),K.dispose(),Je.dispose(),B.dispose(),xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",te),ce.removeEventListener("sessionend",re),he.stop()};function _e(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=nt.autoReset,W=pe.enabled,H=pe.autoUpdate,$=pe.needsUpdate,V=pe.type;Ne(),nt.autoReset=A,pe.enabled=W,pe.autoUpdate=H,pe.needsUpdate=$,pe.type=V}function ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function De(A){let W=A.target;W.removeEventListener("dispose",De),oe(W)}function oe(A){le(A),ze.remove(A)}function le(A){let W=ze.get(A).programs;W!==void 0&&(W.forEach(function(H){xe.releaseProgram(H)}),A.isShaderMaterial&&xe.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,H,$,V,Fe){W===null&&(W=qe);let He=V.isMesh&&V.matrixWorld.determinant()<0,tt=yt(A,W,H,$,V);fe.setMaterial($,He);let $e=H.index,dt=1;if($.wireframe===!0){if($e=Z.getWireframeAttribute(H),$e===void 0)return;dt=2}let St=H.drawRange,ot=H.attributes.position,Ut=St.start*dt,Jt=(St.start+St.count)*dt;Fe!==null&&(Ut=Math.max(Ut,Fe.start*dt),Jt=Math.min(Jt,(Fe.start+Fe.count)*dt)),$e!==null?(Ut=Math.max(Ut,0),Jt=Math.min(Jt,$e.count)):ot!=null&&(Ut=Math.max(Ut,0),Jt=Math.min(Jt,ot.count));let nn=Jt-Ut;if(nn<0||nn===1/0)return;Je.setup(V,$,tt,H,$e);let Ln,Xt=ae;if($e!==null&&(Ln=X.get($e),Xt=Ce,Xt.setIndex(Ln)),V.isMesh)$.wireframe===!0?(fe.setLineWidth($.wireframeLinewidth*de()),Xt.setMode(D.LINES)):Xt.setMode(D.TRIANGLES);else if(V.isLine){let lt=$.linewidth;lt===void 0&&(lt=1),fe.setLineWidth(lt*de()),V.isLineSegments?Xt.setMode(D.LINES):V.isLineLoop?Xt.setMode(D.LINE_LOOP):Xt.setMode(D.LINE_STRIP)}else V.isPoints?Xt.setMode(D.POINTS):V.isSprite&&Xt.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Xt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Xt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let lt=V._multiDrawStarts,wi=V._multiDrawCounts,Wt=V._multiDrawCount,oi=$e?X.get($e).bytesPerElement:1,Lr=ze.get($).currentProgram.getUniforms();for(let qn=0;qn<Wt;qn++)Lr.setValue(D,"_gl_DrawID",qn),Xt.render(lt[qn]/oi,wi[qn])}else if(V.isInstancedMesh)Xt.renderInstances(Ut,nn,V.count);else if(H.isInstancedBufferGeometry){let lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wi=Math.min(H.instanceCount,lt);Xt.renderInstances(Ut,nn,wi)}else Xt.render(Ut,nn)};function U(A,W,H){A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,et(A,W,H),A.side=hi,A.needsUpdate=!0,et(A,W,H),A.side=Vt):et(A,W,H)}this.compile=function(A,W,H=null){H===null&&(H=A),p=Ie.get(H),p.init(W),x.push(p),H.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==H&&A.traverseVisible(function(V){V.isLight&&V.layers.test(W.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let $=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Fe=V.material;if(Fe)if(Array.isArray(Fe))for(let He=0;He<Fe.length;He++){let tt=Fe[He];U(tt,H,V),$.add(tt)}else U(Fe,H,V),$.add(Fe)}),x.pop(),p=null,$},this.compileAsync=function(A,W,H=null){let $=this.compile(A,W,H);return new Promise(V=>{function Fe(){if($.forEach(function(He){ze.get(He).currentProgram.isReady()&&$.delete(He)}),$.size===0){V(A);return}setTimeout(Fe,10)}we.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let L=null;function k(A){L&&L(A)}function te(){he.stop()}function re(){he.start()}let he=new Op;he.setAnimationLoop(k),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(A){L=A,ce.setAnimationLoop(A),A===null?he.stop():he.start()},ce.addEventListener("sessionstart",te),ce.addEventListener("sessionend",re),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(W),W=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,W,R),p=Ie.get(A,x.length),p.init(W),x.push(p),Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O.setFromProjectionMatrix(Se),Ee=this.localClippingEnabled,ie=ge.init(this.clippingPlanes,Ee),m=Pe.get(A,b.length),m.init(),b.push(m),ce.enabled===!0&&ce.isPresenting===!0){let Fe=y.xr.getDepthSensingMesh();Fe!==null&&Ue(Fe,W,-1/0,y.sortObjects)}Ue(A,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,J),se=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,se&&rt.addToRenderList(m,A),this.info.render.frame++,ie===!0&&ge.beginShadows();let H=p.state.shadowsArray;pe.render(H,A,W),ie===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,V=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Fe=W.cameras;if(V.length>0)for(let He=0,tt=Fe.length;He<tt;He++){let $e=Fe[He];Ye($,V,A,$e)}se&&rt.render(A);for(let He=0,tt=Fe.length;He<tt;He++){let $e=Fe[He];be(m,A,$e,$e.viewport)}}else V.length>0&&Ye($,V,A,W),se&&rt.render(A),be(m,A,W);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,W),Je.resetDefaultState(),w=-1,_=null,x.pop(),x.length>0?(p=x[x.length-1],ie===!0&&ge.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ue(A,W,H,$){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||O.intersectsSprite(A)){$&&Le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Se);let He=K.update(A),tt=A.material;tt.visible&&m.push(A,He,tt,H,Le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||O.intersectsObject(A))){let He=K.update(A),tt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Le.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Le.copy(He.boundingSphere.center)),Le.applyMatrix4(A.matrixWorld).applyMatrix4(Se)),Array.isArray(tt)){let $e=He.groups;for(let dt=0,St=$e.length;dt<St;dt++){let ot=$e[dt],Ut=tt[ot.materialIndex];Ut&&Ut.visible&&m.push(A,He,Ut,H,Le.z,ot)}}else tt.visible&&m.push(A,He,tt,H,Le.z,null)}}let Fe=A.children;for(let He=0,tt=Fe.length;He<tt;He++)Ue(Fe[He],W,H,$)}function be(A,W,H,$){let V=A.opaque,Fe=A.transmissive,He=A.transparent;p.setupLightsView(H),ie===!0&&ge.setGlobalState(y.clippingPlanes,H),$&&fe.viewport(I.copy($)),V.length>0&&Be(V,W,H),Fe.length>0&&Be(Fe,W,H),He.length>0&&Be(He,W,H),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ye(A,W,H,$){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new cn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Vn:br,minFilter:zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[$.id],He=$.viewport||I;Fe.setSize(He.z,He.w);let tt=y.getRenderTarget();y.setRenderTarget(Fe),y.getClearColor(j),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),se&&rt.render(H);let $e=y.toneMapping;y.toneMapping=Ai;let dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ie===!0&&ge.setGlobalState(y.clippingPlanes,$),Be(A,H,$),P.updateMultisampleRenderTarget(Fe),P.updateRenderTargetMipmap(Fe),we.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ot=0,Ut=W.length;ot<Ut;ot++){let Jt=W[ot],nn=Jt.object,Ln=Jt.geometry,Xt=Jt.material,lt=Jt.group;if(Xt.side===Vt&&nn.layers.test($.layers)){let wi=Xt.side;Xt.side=on,Xt.needsUpdate=!0,Oe(nn,H,$,Ln,Xt,lt),Xt.side=wi,Xt.needsUpdate=!0,St=!0}}St===!0&&(P.updateMultisampleRenderTarget(Fe),P.updateRenderTargetMipmap(Fe))}y.setRenderTarget(tt),y.setClearColor(j,q),dt!==void 0&&($.viewport=dt),y.toneMapping=$e}function Be(A,W,H){let $=W.isScene===!0?W.overrideMaterial:null;for(let V=0,Fe=A.length;V<Fe;V++){let He=A[V],tt=He.object,$e=He.geometry,dt=$===null?He.material:$,St=He.group;tt.layers.test(H.layers)&&Oe(tt,W,H,$e,dt,St)}}function Oe(A,W,H,$,V,Fe){A.onBeforeRender(y,W,H,$,V,Fe),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(y,W,H,$,A,Fe),V.transparent===!0&&V.side===Vt&&V.forceSinglePass===!1?(V.side=on,V.needsUpdate=!0,y.renderBufferDirect(H,W,$,V,A,Fe),V.side=hi,V.needsUpdate=!0,y.renderBufferDirect(H,W,$,V,A,Fe),V.side=Vt):y.renderBufferDirect(H,W,$,V,A,Fe),A.onAfterRender(y,W,H,$,V,Fe)}function et(A,W,H){W.isScene!==!0&&(W=qe);let $=ze.get(A),V=p.state.lights,Fe=p.state.shadowsArray,He=V.state.version,tt=xe.getParameters(A,V.state,Fe,W,H),$e=xe.getProgramCacheKey(tt),dt=$.programs;$.environment=A.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(A.isMeshStandardMaterial?Y:T).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,dt===void 0&&(A.addEventListener("dispose",De),dt=new Map,$.programs=dt);let St=dt.get($e);if(St!==void 0){if($.currentProgram===St&&$.lightsStateVersion===He)return at(A,tt),St}else tt.uniforms=xe.getUniforms(A),A.onBeforeCompile(tt,y),St=xe.acquireProgram(tt,$e),dt.set($e,St),$.uniforms=tt.uniforms;let ot=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ot.clippingPlanes=ge.uniform),at(A,tt),$.needsLights=Lt(A),$.lightsStateVersion=He,$.needsLights&&(ot.ambientLightColor.value=V.state.ambient,ot.lightProbe.value=V.state.probe,ot.directionalLights.value=V.state.directional,ot.directionalLightShadows.value=V.state.directionalShadow,ot.spotLights.value=V.state.spot,ot.spotLightShadows.value=V.state.spotShadow,ot.rectAreaLights.value=V.state.rectArea,ot.ltc_1.value=V.state.rectAreaLTC1,ot.ltc_2.value=V.state.rectAreaLTC2,ot.pointLights.value=V.state.point,ot.pointLightShadows.value=V.state.pointShadow,ot.hemisphereLights.value=V.state.hemi,ot.directionalShadowMap.value=V.state.directionalShadowMap,ot.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ot.spotShadowMap.value=V.state.spotShadowMap,ot.spotLightMatrix.value=V.state.spotLightMatrix,ot.spotLightMap.value=V.state.spotLightMap,ot.pointShadowMap.value=V.state.pointShadowMap,ot.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=St,$.uniformsList=null,St}function ct(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=no.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function at(A,W){let H=ze.get(A);H.outputColorSpace=W.outputColorSpace,H.batching=W.batching,H.batchingColor=W.batchingColor,H.instancing=W.instancing,H.instancingColor=W.instancingColor,H.instancingMorph=W.instancingMorph,H.skinning=W.skinning,H.morphTargets=W.morphTargets,H.morphNormals=W.morphNormals,H.morphColors=W.morphColors,H.morphTargetsCount=W.morphTargetsCount,H.numClippingPlanes=W.numClippingPlanes,H.numIntersection=W.numClipIntersection,H.vertexAlphas=W.vertexAlphas,H.vertexTangents=W.vertexTangents,H.toneMapping=W.toneMapping}function yt(A,W,H,$,V){W.isScene!==!0&&(W=qe),P.resetTextureUnits();let Fe=W.fog,He=$.isMeshStandardMaterial?W.environment:null,tt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gn,$e=($.isMeshStandardMaterial?Y:T).get($.envMap||He),dt=$.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,St=!!H.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ot=!!H.morphAttributes.position,Ut=!!H.morphAttributes.normal,Jt=!!H.morphAttributes.color,nn=Ai;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Ln=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Xt=Ln!==void 0?Ln.length:0,lt=ze.get($),wi=p.state.lights;if(ie===!0&&(Ee===!0||A!==_)){let Dn=A===_&&$.id===w;ge.setState($,A,Dn)}let Wt=!1;$.version===lt.__version?(lt.needsLights&&lt.lightsStateVersion!==wi.state.version||lt.outputColorSpace!==tt||V.isBatchedMesh&&lt.batching===!1||!V.isBatchedMesh&&lt.batching===!0||V.isBatchedMesh&&lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&lt.instancing===!1||!V.isInstancedMesh&&lt.instancing===!0||V.isSkinnedMesh&&lt.skinning===!1||!V.isSkinnedMesh&&lt.skinning===!0||V.isInstancedMesh&&lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&lt.instancingMorph===!1&&V.morphTexture!==null||lt.envMap!==$e||$.fog===!0&&lt.fog!==Fe||lt.numClippingPlanes!==void 0&&(lt.numClippingPlanes!==ge.numPlanes||lt.numIntersection!==ge.numIntersection)||lt.vertexAlphas!==dt||lt.vertexTangents!==St||lt.morphTargets!==ot||lt.morphNormals!==Ut||lt.morphColors!==Jt||lt.toneMapping!==nn||lt.morphTargetsCount!==Xt)&&(Wt=!0):(Wt=!0,lt.__version=$.version);let oi=lt.currentProgram;Wt===!0&&(oi=et($,W,V));let Lr=!1,qn=!1,Mi=!1,rn=oi.getUniforms(),ai=lt.uniforms;if(fe.useProgram(oi.program)&&(Lr=!0,qn=!0,Mi=!0),$.id!==w&&(w=$.id,qn=!0),Lr||_!==A){fe.buffers.depth.getReversed()?(me.copy(A.projectionMatrix),Vg(me),Gg(me),rn.setValue(D,"projectionMatrix",me)):rn.setValue(D,"projectionMatrix",A.projectionMatrix),rn.setValue(D,"viewMatrix",A.matrixWorldInverse);let jn=rn.map.cameraPosition;jn!==void 0&&jn.setValue(D,Re.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&rn.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&rn.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,qn=!0,Mi=!0)}if(V.isSkinnedMesh){rn.setOptional(D,V,"bindMatrix"),rn.setOptional(D,V,"bindMatrixInverse");let Dn=V.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),rn.setValue(D,"boneTexture",Dn.boneTexture,P))}V.isBatchedMesh&&(rn.setOptional(D,V,"batchingTexture"),rn.setValue(D,"batchingTexture",V._matricesTexture,P),rn.setOptional(D,V,"batchingIdTexture"),rn.setValue(D,"batchingIdTexture",V._indirectTexture,P),rn.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&rn.setValue(D,"batchingColorTexture",V._colorsTexture,P));let Dr=H.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&Qe.update(V,H,oi),(qn||lt.receiveShadow!==V.receiveShadow)&&(lt.receiveShadow=V.receiveShadow,rn.setValue(D,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ai.envMap.value=$e,ai.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(ai.envMapIntensity.value=W.environmentIntensity),qn&&(rn.setValue(D,"toneMappingExposure",y.toneMappingExposure),lt.needsLights&&ht(ai,Mi),Fe&&$.fog===!0&&ke.refreshFogUniforms(ai,Fe),ke.refreshMaterialUniforms(ai,$,ee,ve,p.state.transmissionRenderTarget[A.id]),no.upload(D,ct(lt),ai,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(no.upload(D,ct(lt),ai,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&rn.setValue(D,"center",V.center),rn.setValue(D,"modelViewMatrix",V.modelViewMatrix),rn.setValue(D,"normalMatrix",V.normalMatrix),rn.setValue(D,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Dn=$.uniformsGroups;for(let jn=0,Ei=Dn.length;jn<Ei;jn++){let Ls=Dn[jn];B.update(Ls,oi),B.bind(Ls,oi)}}return oi}function ht(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Lt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,W,H){ze.get(A.texture).__webglTexture=W,ze.get(A.depthTexture).__webglTexture=H;let $=ze.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=H===void 0,$.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){let H=ze.get(A);H.__webglFramebuffer=W,H.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,H=0){R=A,M=W,E=H;let $=!0,V=null,Fe=!1,He=!1;if(A){let $e=ze.get(A);if($e.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if($e.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if($e.__hasExternalTextures)P.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ot=A.depthTexture;if($e.__boundDepthTexture!==ot){if(ot!==null&&ze.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let dt=A.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(He=!0);let St=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(St[W])?V=St[W][H]:V=St[W],Fe=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?V=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(St)?V=St[H]:V=St,I.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else I.copy(Te).multiplyScalar(ee).floor(),N.copy(Ge).multiplyScalar(ee).floor(),z=Me;if(fe.bindFramebuffer(D.FRAMEBUFFER,V)&&$&&fe.drawBuffers(A,V),fe.viewport(I),fe.scissor(N),fe.setScissorTest(z),Fe){let $e=ze.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,$e.__webglTexture,H)}else if(He){let $e=ze.get(A.texture),dt=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.__webglTexture,H||0,dt)}w=-1},this.readRenderTargetPixels=function(A,W,H,$,V,Fe,He){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(tt=tt[He]),tt){fe.bindFramebuffer(D.FRAMEBUFFER,tt);try{let $e=A.texture,dt=$e.format,St=$e.type;if(!Ae.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-$&&H>=0&&H<=A.height-V&&D.readPixels(W,H,$,V,Ve.convert(dt),Ve.convert(St),Fe)}finally{let $e=R!==null?ze.get(R).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,W,H,$,V,Fe,He){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&He!==void 0&&(tt=tt[He]),tt){let $e=A.texture,dt=$e.format,St=$e.type;if(!Ae.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-$&&H>=0&&H<=A.height-V){fe.bindFramebuffer(D.FRAMEBUFFER,tt);let ot=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.bufferData(D.PIXEL_PACK_BUFFER,Fe.byteLength,D.STREAM_READ),D.readPixels(W,H,$,V,Ve.convert(dt),Ve.convert(St),0);let Ut=R!==null?ze.get(R).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ut);let Jt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hg(D,Jt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ot),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Fe),D.deleteBuffer(ot),D.deleteSync(Jt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,H=0){A.isTexture!==!0&&(Vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-H),V=Math.floor(A.image.width*$),Fe=Math.floor(A.image.height*$),He=W!==null?W.x:0,tt=W!==null?W.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,He,tt,V,Fe),fe.unbindTexture()},this.copyTextureToTexture=function(A,W,H=null,$=null,V=0){A.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],W=arguments[2],V=arguments[3]||0,H=null);let Fe,He,tt,$e,dt,St,ot,Ut,Jt,nn=A.isCompressedTexture?A.mipmaps[V]:A.image;H!==null?(Fe=H.max.x-H.min.x,He=H.max.y-H.min.y,tt=H.isBox3?H.max.z-H.min.z:1,$e=H.min.x,dt=H.min.y,St=H.isBox3?H.min.z:0):(Fe=nn.width,He=nn.height,tt=nn.depth||1,$e=0,dt=0,St=0),$!==null?(ot=$.x,Ut=$.y,Jt=$.z):(ot=0,Ut=0,Jt=0);let Ln=Ve.convert(W.format),Xt=Ve.convert(W.type),lt;W.isData3DTexture?(P.setTexture3D(W,0),lt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),lt=D.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),lt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let wi=D.getParameter(D.UNPACK_ROW_LENGTH),Wt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),oi=D.getParameter(D.UNPACK_SKIP_PIXELS),Lr=D.getParameter(D.UNPACK_SKIP_ROWS),qn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,nn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),D.pixelStorei(D.UNPACK_SKIP_ROWS,dt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,St);let Mi=A.isDataArrayTexture||A.isData3DTexture,rn=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ai=ze.get(A),Dr=ze.get(W),Dn=ze.get(ai.__renderTarget),jn=ze.get(Dr.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Dn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Ei=0;Ei<tt;Ei++)Mi&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,V,St+Ei),A.isDepthTexture?(rn&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ze.get(W).__webglTexture,V,Jt+Ei),D.blitFramebuffer($e,dt,Fe,He,ot,Ut,Fe,He,D.DEPTH_BUFFER_BIT,D.NEAREST)):rn?D.copyTexSubImage3D(lt,V,ot,Ut,Jt+Ei,$e,dt,Fe,He):D.copyTexSubImage2D(lt,V,ot,Ut,Jt+Ei,$e,dt,Fe,He);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else rn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(lt,V,ot,Ut,Jt,Fe,He,tt,Ln,Xt,nn.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(lt,V,ot,Ut,Jt,Fe,He,tt,Ln,nn.data):D.texSubImage3D(lt,V,ot,Ut,Jt,Fe,He,tt,Ln,Xt,nn):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,ot,Ut,Fe,He,Ln,Xt,nn.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,ot,Ut,nn.width,nn.height,Ln,nn.data):D.texSubImage2D(D.TEXTURE_2D,V,ot,Ut,Fe,He,Ln,Xt,nn);D.pixelStorei(D.UNPACK_ROW_LENGTH,wi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Wt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,oi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qn),V===0&&W.generateMipmaps&&D.generateMipmap(lt),fe.unbindTexture()},this.copyTextureToTexture3D=function(A,W,H=null,$=null,V=0){return A.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,$=arguments[1]||null,A=arguments[2],W=arguments[3],V=arguments[4]||0),Vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,H,$,V)},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,fe.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};var pn=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new C,ta=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Qd=new C,ep=new wt,tp=new wt,Uy=new C,np=new _t,Wa=new C,jl=new fi,ip=new _t,Yl=new xs,gc=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nd,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(r),e.ray.intersectsSphere(jl)!==!1&&(ip.copy(r).invert(),Yl.copy(e.ray).applyMatrix4(ip),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new wt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ep.fromBufferAttribute(r.attributes.skinIndex,e),tp.fromBufferAttribute(r.attributes.skinWeight,e),Qd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=tp.getComponent(s);if(o!==0){let a=ep.getComponent(s);np.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Uy.copy(Qd).applyMatrix4(np),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},na=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends _n{constructor(e=null,t=1,n=1,r,s,o,a,c,l=On,u=On,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new _t,ky=new _t,vc=class i{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ky;rp.multiplyMatrices(a,t[s]),rp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xr(t,e,e,Ti,Wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new na),this.bones.push(o),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},er=class extends xt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new _t,sp=new _t,Xa=[],op=new dn,zy=new _t,zo=new Xe,Oo=new fi,ji=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),op.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Oo.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(n),e.ray.intersectsSphere(Oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ys),sp.multiplyMatrices(n,Ys),zo.matrixWorld=sp,zo.raycast(e,Xa);for(let o=0,a=Xa.length;o<a;o++){let c=Xa[o];c.instanceId=s,c.object=this,t.push(c)}Xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(r*this.count),r,this.count,Dh,Wi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bs=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xc=new C,bc=new C,ap=new _t,Bo=new xs,qa=new fi,Kl=new C,cp=new C,fo=class extends un{constructor(e=new Tt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)xc.fromBufferAttribute(t,r-1),bc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=xc.distanceTo(bc);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),qa.radius+=s,e.ray.intersectsSphere(qa)===!1)return;ap.copy(r).invert(),Bo.copy(e.ray).applyMatrix4(ap);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),b=u.getX(v+1),x=ja(this,e,Bo,c,p,b);x&&t.push(x)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=ja(this,e,Bo,c,v,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=ja(this,e,Bo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=ja(this,e,Bo,c,g-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ja(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(xc.fromBufferAttribute(o,r),bc.fromBufferAttribute(o,s),t.distanceSqToSegment(xc,bc,Kl,cp)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Kl);if(!(c<e.near||c>e.far))return{distance:c,point:cp.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var lp=new C,up=new C,ys=class extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)lp.fromBufferAttribute(t,r),up.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+lp.distanceTo(up);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yc=class extends fo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_s=class extends Qn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hp=new _t,eh=new xs,Ya=new fi,Ka=new C,Hn=class extends un{constructor(e=new Tt,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),Ya.radius+=s,e.ray.intersectsSphere(Ya)===!1)return;hp.copy(r).invert(),eh.copy(e.ray).applyMatrix4(hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){let m=l.getX(g);Ka.fromBufferAttribute(h,m),fp(Ka,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,v=d;g<v;g++)Ka.fromBufferAttribute(h,g),fp(Ka,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fp(i,e,t,n,r,s,o){let a=eh.distanceSqToPoint(i);if(a<t){let c=new C;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var di=class extends _n{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ue:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,r=[],s=[],o=[],a=new C,c=new _t;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new C)}s[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(En(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(En(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ia=class extends Pi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends ia{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var $a=new C,$l=new Vh,Jl=new Vh,Zl=new Vh,Ii=class extends Pi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new C){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:($a.subVectors(r[0],r[1]).add(r[0]),l=$a);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($a.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$a),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$l.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,v,m),Jl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,v,m),Zl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&($l.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Jl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Zl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set($l.calc(c),Jl.calc(c),Zl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function dp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Oy(i,e){let t=1-i;return t*t*e}function By(i,e){return 2*(1-i)*i*e}function Hy(i,e){return i*i*e}function jo(i,e,t,n){return Oy(i,e)+By(i,t)+Hy(i,n)}function Vy(i,e){let t=1-i;return t*t*t*e}function Gy(i,e){let t=1-i;return 3*t*t*i*e}function Wy(i,e){return 3*(1-i)*i*i*e}function Xy(i,e){return i*i*i*e}function Yo(i,e,t,n,r){return Vy(i,e)+Gy(i,t)+Wy(i,n)+Xy(i,r)}var _c=class extends Pi{constructor(e=new ue,t=new ue,n=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nh=class extends Pi{constructor(e=new C,t=new C,n=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Yo(e,r.x,s.x,o.x,a.x),Yo(e,r.y,s.y,o.y,a.y),Yo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends Pi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ih=class extends Pi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Pi{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jo(e,r.x,s.x,o.x),jo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Pi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jo(e,r.x,s.x,o.x),jo(e,r.y,s.y,o.y),jo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(dp(a,c.x,l.x,u.x,h.x),dp(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:Ii,CubicBezierCurve:_c,CubicBezierCurve3:nh,EllipseCurve:ia,LineCurve:wc,LineCurve3:ih,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:Ec,SplineCurve:Sc}),rh=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Tc[r.type]().fromJSON(r))}return this}},ws=class extends rh{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wc(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Mc(this.currentPoint.clone(),new ue(e,t),new ue(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new _c(this.currentPoint.clone(),new ue(e,t),new ue(n,r),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new ia(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sh=class i extends Tt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=En(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new C,f=new ue,d=new C,g=new C,v=new C,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let b=0;b<=t;b++){let x=n+b*u*r,y=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*S,o.push(h.x,h.y,h.z),f.x=b/t,f.y=M/(e.length-1),a.push(f.x,f.y);let E=c[3*M+0]*y,R=c[3*M+1],w=c[3*M+0]*S;l.push(E,R,w)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let y=x+b*e.length,S=y,M=y+e.length,E=y+e.length+1,R=y+1;s.push(S,M,R),s.push(E,R,M)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ac=class i extends sh{constructor(e=1,t=1,n=4,r=8){let s=new ws;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},yr=class i extends Tt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new C,u=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tr=class i extends Tt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,v=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function b(){let y=new C,S=new C,M=0,E=(t-e)/n;for(let R=0;R<=s;R++){let w=[],_=R/s,I=_*(t-e)+e;for(let N=0;N<=r;N++){let z=N/r,j=z*c+a,q=Math.sin(j),G=Math.cos(j);S.x=I*q,S.y=-_*n+m,S.z=I*G,h.push(S.x,S.y,S.z),y.set(q,E,G).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-_),w.push(g++)}v.push(w)}for(let R=0;R<r;R++)for(let w=0;w<s;w++){let _=v[w][R],I=v[w+1][R],N=v[w+1][R+1],z=v[w][R+1];(e>0||w!==0)&&(u.push(_,I,z),M+=3),(t>0||w!==s-1)&&(u.push(I,N,z),M+=3)}l.addGroup(p,M,0),p+=M}function x(y){let S=g,M=new ue,E=new C,R=0,w=y===!0?e:t,_=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let I=g;for(let N=0;N<=r;N++){let j=N/r*c+a,q=Math.cos(j),G=Math.sin(j);E.x=w*G,E.y=m*_,E.z=w*q,h.push(E.x,E.y,E.z),f.push(0,_,0),M.x=q*.5+.5,M.y=G*.5*_+.5,d.push(M.x,M.y),g++}for(let N=0;N<r;N++){let z=S+N,j=I+N;y===!0?u.push(j,j+1,z):u.push(j+1,j,z),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oh=class i extends Tt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new C,y=new C,S=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],y),d(t[M+2],S),c(x,y,S,b)}function c(b,x,y,S){let M=S+1,E=[];for(let R=0;R<=M;R++){E[R]=[];let w=b.clone().lerp(y,R/M),_=x.clone().lerp(y,R/M),I=M-R;for(let N=0;N<=I;N++)N===0&&R===M?E[R][N]=w:E[R][N]=w.clone().lerp(_,N/I)}for(let R=0;R<M;R++)for(let w=0;w<2*(M-R)-1;w++){let _=Math.floor(w/2);w%2===0?(f(E[R][_+1]),f(E[R+1][_]),f(E[R][_])):(f(E[R][_+1]),f(E[R+1][_+1]),f(E[R+1][_]))}}function l(b){let x=new C;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(b),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){let b=new C;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];let y=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(y,1-S)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let x=o[b+0],y=o[b+2],S=o[b+4],M=Math.max(x,y,S),E=Math.min(x,y,S);M>.9&&E<.1&&(x<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,x){let y=b*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let b=new C,x=new C,y=new C,S=new C,M=new ue,E=new ue,R=new ue;for(let w=0,_=0;w<s.length;w+=9,_+=6){b.set(s[w+0],s[w+1],s[w+2]),x.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),M.set(o[_+0],o[_+1]),E.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),S.copy(b).add(x).add(y).divideScalar(3);let I=m(S);v(M,_+0,b,I),v(E,_+2,x,I),v(R,_+4,y,I)}}function v(b,x,y,S){S<0&&b.x===1&&(o[x]=b.x-1),y.x===0&&y.z===0&&(o[x]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ja=new C,Za=new C,Ql=new C,Qa=new Zi,ra=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(eo*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:m,c:p}=Qa;if(v.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Qa.getNormal(Ql),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){let x=(b+1)%3,y=h[b],S=h[x],M=Qa[u[b]],E=Qa[u[x]],R=`${y}_${S}`,w=`${S}_${y}`;w in f&&f[w]?(Ql.dot(f[w].normal)<=s&&(d.push(M.x,M.y,M.z),d.push(E.x,E.y,E.z)),f[w]=null):R in f||(f[R]={index0:l[b],index1:l[x],normal:Ql.clone()})}}for(let g in f)if(f[g]){let{index0:v,index1:m}=f[g];Ja.fromBufferAttribute(a,v),Za.fromBufferAttribute(a,m),d.push(Ja.x,Ja.y,Ja.z),d.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new mt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qr=class extends ws{constructor(e){super(e),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ws().fromJSON(r))}return this}},qy={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Wp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(n&&(s=Jy(i,e,s,t)),i.length>80*t){a=l=i[0],c=u=i[1];for(let g=t;g<r;g+=t)h=i[g],f=i[g+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return sa(s,o,t,a,c,d,0),o}};function Wp(i,e,t,n,r){let s,o;if(r===c_(i,e,t,n)>0)for(s=e;s<t;s+=n)o=pp(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=pp(s,i[s],i[s+1],o);return o&&Hc(o,o.next)&&(aa(o),o=o.next),o}function Ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hc(t,t.next)||fn(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function sa(i,e,t,n,r,s,o){if(!i)return;!o&&s&&n_(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Yy(i,n,r,s):jy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),aa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ky(Ms(i),e,t),sa(i,e,t,n,r,s,2)):o===2&&$y(i,e,t,n,r,s):sa(Ms(i),e,t,n,r,s,1);break}}}function jy(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Js(r,a,s,c,o,l,g.x,g.y)&&fn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yy(i,e,t,n){let r=i.prev,s=i,o=i.next;if(fn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<h?u<f?u:f:h<f?h:f,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,p=ah(d,g,e,t,n),b=ah(v,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Js(a,u,c,h,l,f,x.x,x.y)&&fn(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Js(a,u,c,h,l,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Js(a,u,c,h,l,f,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Js(a,u,c,h,l,f,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ky(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Hc(r,s)&&Xp(r,n,n.next,s)&&oa(r,s)&&oa(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),aa(n),aa(n.next),n=i=s),n=n.next}while(n!==i);return Ms(n)}function $y(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s_(o,a)){let c=qp(o,a);o=Ms(o,o.next),c=Ms(c,c.next),sa(o,e,t,n,r,s,0),sa(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Jy(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=Wp(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(r_(l));for(r.sort(Zy),s=0;s<r.length;s++)t=Qy(r[s],t);return t}function Zy(i,e){return i.x-e.x}function Qy(i,e){let t=e_(i,e);if(!t)return e;let n=qp(t,i);return Ms(n,n.next),Ms(t,t.next)}function e_(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&Js(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),oa(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&t_(r,t)))&&(r=t,u=h)),t=t.next;while(t!==a);return r}function t_(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function n_(i,e,t,n){let r=i;do r.z===0&&(r.z=ah(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,i_(r)}function i_(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function ah(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function r_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Js(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function s_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o_(i,e)&&(oa(i,e)&&oa(e,i)&&a_(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||Hc(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hc(i,e){return i.x===e.x&&i.y===e.y}function Xp(i,e,t,n){let r=tc(fn(i,e,t)),s=tc(fn(i,e,n)),o=tc(fn(t,n,i)),a=tc(fn(t,n,e));return!!(r!==s&&o!==a||r===0&&ec(i,t,e)||s===0&&ec(i,n,e)||o===0&&ec(t,i,n)||a===0&&ec(t,e,n))}function ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function tc(i){return i>0?1:i<0?-1:0}function o_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oa(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function a_(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qp(i,e){let t=new ch(i.i,i.x,i.y),n=new ch(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function pp(i,e,t,n){let r=new ch(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c_(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Gr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];mp(e),gp(n,e);let o=e.length;t.forEach(mp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,gp(n,t[c]);let a=qy.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function mp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rc=class i extends Tt{constructor(e=new qr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:l_,x,y=!1,S,M,E,R;p&&(x=p.getSpacedPoints(u),y=!0,f=!1,S=p.computeFrenetFrames(u,!1),M=new C,E=new C,R=new C),f||(m=0,d=0,g=0,v=0);let w=a.extractPoints(l),_=w.shape,I=w.holes;if(!Gr.isClockWise(_)){_=_.reverse();for(let se=0,de=I.length;se<de;se++){let D=I[se];Gr.isClockWise(D)&&(I[se]=D.reverse())}}let z=Gr.triangulateShape(_,I),j=_;for(let se=0,de=I.length;se<de;se++){let D=I[se];_=_.concat(D)}function q(se,de,D){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(de,D)}let G=_.length,ve=z.length;function ee(se,de,D){let We,we,Ae,fe=se.x-de.x,nt=se.y-de.y,ze=D.x-se.x,P=D.y-se.y,T=fe*fe+nt*nt,Y=fe*P-nt*ze;if(Math.abs(Y)>Number.EPSILON){let X=Math.sqrt(T),Z=Math.sqrt(ze*ze+P*P),K=de.x-nt/X,xe=de.y+fe/X,ke=D.x-P/Z,Pe=D.y+ze/Z,Ie=((ke-K)*P-(Pe-xe)*ze)/(fe*P-nt*ze);We=K+fe*Ie-se.x,we=xe+nt*Ie-se.y;let ge=We*We+we*we;if(ge<=2)return new ue(We,we);Ae=Math.sqrt(ge/2)}else{let X=!1;fe>Number.EPSILON?ze>Number.EPSILON&&(X=!0):fe<-Number.EPSILON?ze<-Number.EPSILON&&(X=!0):Math.sign(nt)===Math.sign(P)&&(X=!0),X?(We=-nt,we=fe,Ae=Math.sqrt(T)):(We=fe,we=nt,Ae=Math.sqrt(T/2))}return new ue(We/Ae,we/Ae)}let Q=[];for(let se=0,de=j.length,D=de-1,We=se+1;se<de;se++,D++,We++)D===de&&(D=0),We===de&&(We=0),Q[se]=ee(j[se],j[D],j[We]);let J=[],Te,Ge=Q.concat();for(let se=0,de=I.length;se<de;se++){let D=I[se];Te=[];for(let We=0,we=D.length,Ae=we-1,fe=We+1;We<we;We++,Ae++,fe++)Ae===we&&(Ae=0),fe===we&&(fe=0),Te[We]=ee(D[We],D[Ae],D[fe]);J.push(Te),Ge=Ge.concat(Te)}for(let se=0;se<m;se++){let de=se/m,D=d*Math.cos(de*Math.PI/2),We=g*Math.sin(de*Math.PI/2)+v;for(let we=0,Ae=j.length;we<Ae;we++){let fe=q(j[we],Q[we],We);me(fe.x,fe.y,-D)}for(let we=0,Ae=I.length;we<Ae;we++){let fe=I[we];Te=J[we];for(let nt=0,ze=fe.length;nt<ze;nt++){let P=q(fe[nt],Te[nt],We);me(P.x,P.y,-D)}}}let Me=g+v;for(let se=0;se<G;se++){let de=f?q(_[se],Ge[se],Me):_[se];y?(E.copy(S.normals[0]).multiplyScalar(de.x),M.copy(S.binormals[0]).multiplyScalar(de.y),R.copy(x[0]).add(E).add(M),me(R.x,R.y,R.z)):me(de.x,de.y,0)}for(let se=1;se<=u;se++)for(let de=0;de<G;de++){let D=f?q(_[de],Ge[de],Me):_[de];y?(E.copy(S.normals[se]).multiplyScalar(D.x),M.copy(S.binormals[se]).multiplyScalar(D.y),R.copy(x[se]).add(E).add(M),me(R.x,R.y,R.z)):me(D.x,D.y,h/u*se)}for(let se=m-1;se>=0;se--){let de=se/m,D=d*Math.cos(de*Math.PI/2),We=g*Math.sin(de*Math.PI/2)+v;for(let we=0,Ae=j.length;we<Ae;we++){let fe=q(j[we],Q[we],We);me(fe.x,fe.y,h+D)}for(let we=0,Ae=I.length;we<Ae;we++){let fe=I[we];Te=J[we];for(let nt=0,ze=fe.length;nt<ze;nt++){let P=q(fe[nt],Te[nt],We);y?me(P.x,P.y+x[u-1].y,x[u-1].x+D):me(P.x,P.y,h+D)}}}O(),ie();function O(){let se=r.length/3;if(f){let de=0,D=G*de;for(let We=0;We<ve;We++){let we=z[We];Se(we[2]+D,we[1]+D,we[0]+D)}de=u+m*2,D=G*de;for(let We=0;We<ve;We++){let we=z[We];Se(we[0]+D,we[1]+D,we[2]+D)}}else{for(let de=0;de<ve;de++){let D=z[de];Se(D[2],D[1],D[0])}for(let de=0;de<ve;de++){let D=z[de];Se(D[0]+G*u,D[1]+G*u,D[2]+G*u)}}n.addGroup(se,r.length/3-se,0)}function ie(){let se=r.length/3,de=0;Ee(j,de),de+=j.length;for(let D=0,We=I.length;D<We;D++){let we=I[D];Ee(we,de),de+=we.length}n.addGroup(se,r.length/3-se,1)}function Ee(se,de){let D=se.length;for(;--D>=0;){let We=D,we=D-1;we<0&&(we=se.length-1);for(let Ae=0,fe=u+m*2;Ae<fe;Ae++){let nt=G*Ae,ze=G*(Ae+1),P=de+We+nt,T=de+we+nt,Y=de+we+ze,X=de+We+ze;Re(P,T,Y,X)}}}function me(se,de,D){c.push(se),c.push(de),c.push(D)}function Se(se,de,D){Le(se),Le(de),Le(D);let We=r.length/3,we=b.generateTopUV(n,r,We-3,We-2,We-1);qe(we[0]),qe(we[1]),qe(we[2])}function Re(se,de,D,We){Le(se),Le(de),Le(We),Le(de),Le(D),Le(We);let we=r.length/3,Ae=b.generateSideWallUV(n,r,we-6,we-3,we-2,we-1);qe(Ae[0]),qe(Ae[1]),qe(Ae[3]),qe(Ae[1]),qe(Ae[2]),qe(Ae[3])}function Le(se){r.push(c[se*3+0]),r.push(c[se*3+1]),r.push(c[se*3+2])}function qe(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return u_(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Tc[r.type]().fromJSON(r)),new i(n,e.options)}},l_={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ue(s,o),new ue(a,c),new ue(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-h),new ue(f,1-g),new ue(v,1-p)]:[new ue(a,1-c),new ue(u,1-h),new ue(d,1-g),new ue(m,1-p)]}};function u_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cc=class i extends oh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var po=class i extends Tt{constructor(e=new qr([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(s,3)),this.setAttribute("uv",new mt(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Gr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Gr.isClockWise(b)===!0&&(g[m]=b.reverse())}let v=Gr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=v.length;m<p;m++){let b=v[m],x=b[0]+h,y=b[1]+h,S=b[2]+h;n.push(x,y,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return h_(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function h_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Li=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new C,f=new C,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let M=S/t;h.x=-e*Math.cos(r+M*s)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(r+M*s)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(M+y,1-x),b.push(l++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=u[p][b+1],y=u[p][b],S=u[p+1][b],M=u[p+1][b+1];(p!==0||o>0)&&d.push(x,y,M),(p!==n-1||c<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nr=class i extends Tt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new C,h=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let v=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pc=class i extends Tt{constructor(e=new Ec(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new ue,u=new C,h=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),p()}function m(x){u=e.getPointAt(x/t,u);let y=o.normals[x],S=o.binormals[x];for(let M=0;M<=r;M++){let E=M/r*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);c.x=w*y.x+R*S.x,c.y=w*y.y+R*S.y,c.z=w*y.z+R*S.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let S=(r+1)*(x-1)+(y-1),M=(r+1)*x+(y-1),E=(r+1)*x+y,R=(r+1)*(x-1)+y;g.push(S,M,R),g.push(M,E,R)}}function b(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)l.x=x/t,l.y=y/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var An=class extends Qn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pi=class extends An{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ca=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function nc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function f_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function d_(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function vp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function jp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var jr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lh=class extends jr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case rd:s=e,a=2*t-n;break;case sd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rd:o=e,c=2*n-t;break;case sd:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let S=0;S!==a;++S)s[S]=p*o[u+S]+b*o[l+S]+x*o[c+S]+y*o[h+S];return s}},uh=class extends jr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},hh=class extends jr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nc(t,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nc(e.times,Array),values:nc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case co:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&f_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=lo;var Yr=class extends Di{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=co;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Di{};Ic.prototype.ValueTypeName="color";var _r=class extends Di{};_r.prototype.ValueTypeName="number";var fh=class extends jr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Bn.slerpFlat(s,0,o,l-a,o,l,c);return s}},wr=class extends Di{InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends Di{constructor(e,t,n){super(e,t,n)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=co;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Di{};Mr.prototype.ValueTypeName="vector";var Lc=class{constructor(e="",t=-1,n=[],r=pg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ri(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(m_(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Di.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=d_(c);c=vp(c,1,u),l=vp(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new _r(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,v){if(d.length!==0){let m=[],p=[];jp(d,m,p,g),m.length!==0&&v.push(new h(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)d[f[g].morphTargets[v]]=-1;for(let v in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let x=f[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}r.push(new _r(".morphTargetInfluence["+v+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Mr,d+".position",f,"pos",r),n(wr,d+".quaternion",f,"rot",r),n(Mr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function p_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return Mr;case"color":return Ic;case"quaternion":return wr;case"bool":case"boolean":return Yr;case"string":return Kr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p_(i.type);if(i.times===void 0){let t=[],n=[];jp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},dh=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},g_=new dh,Er=class{constructor(e){this.manager=e!==void 0?e:g_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr={},ph=class extends Error{constructor(e,t){super(e),this.response=t}},la=class extends Er{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(pr[e]!==void 0){pr[e].push({onLoad:t,onProgress:n,onError:r});return}pr[e]=[],pr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=pr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let M=0,E=u.length;M<E;M++){let R=u[M];R.onProgress&&R.onProgress(S)}p.enqueue(y),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new ph(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Vr.add(e,l);let u=pr[e];delete pr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=pr[e];if(u===void 0)throw this.manager.itemError(e),l;delete pr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var mh=class extends Er{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=$o("img");function c(){u(),Vr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Dc=class extends Er{constructor(e){super(e)}load(e,t,n,r){let s=new _n,o=new mh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},mo=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ir=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eu=new _t,xp=new C,bp=new C,ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(xp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=class extends ua{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=uo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$r=class extends mo{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},yp=new _t,Ho=new C,tu=new C,vh=class extends ua{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ho),tu.copy(n.position),tu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tu),n.updateMatrixWorld(),r.makeTranslation(-Ho.x,-Ho.y,-Ho.z),yp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yp)}},Fi=class extends mo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xh=class extends ua{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jn=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Fc=class extends Er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Vr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Vr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Vr.add(e,c),s.manager.itemStart(e)}};var Nc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_p(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=_p();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function _p(){return performance.now()}var Gh="\\[\\]\\.:\\/",v_=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",x_="[^"+Gh.replace("\\.","")+"]",b_=/((?:WC+[\/:])*)/.source.replace("WC",Wh),y_=/(WCOD+)?/.source.replace("WCOD",x_),__=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),w_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),M_=new RegExp("^"+b_+y_+__+w_+"$"),E_=["material","materials","bones","map"],bh=class{constructor(e,t,n){let r=n||an.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},an=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=M_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);E_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=bh;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);var wp=new _t,rr=class{constructor(e,t,n=0,r=1/0){this.ray=new xs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(e,t=!0,n=[]){return yh(e,this,n,t),n.sort(Mp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)yh(e[r],this,n,t);return n.sort(Mp),n}};function Mp(i,e){return i.distance-e.distance}function yh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)yh(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ni={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},Vc={half:5,wallH:3.4,wallT:.3},wn={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},Dt={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},Sr={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},Qr={over:.22,label:[0,.35],lamps:[.05,.55],lights:[.25,.95],glow:[.1,.9]};var Xh=i=>i<0?0:i>1?1:i,qt=(i,e,t)=>i+(e-i)*t,Ze=(i,e,t)=>Xh((i-e)/(t-e)),vt=i=>i*i*(3-2*i),vo=i=>1-(1-i)**3,qh=i=>1-(1-i)**4,Gc=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,ii=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function Yi(i){let e=i.length,t=i.map(o=>o[0]),n=i.map(o=>o[1]),r=[];for(let o=0;o<e-1;o++)r[o]=(n[o+1]-n[o])/(t[o+1]-t[o]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let o=1;o<e-1;o++)s[o]=r[o-1]*r[o]<=0?0:(r[o-1]+r[o])/2;for(let o=0;o<e-1;o++){if(r[o]===0){s[o]=s[o+1]=0;continue}let a=s[o]/r[o],c=s[o+1]/r[o],l=a*a+c*c;if(l>9){let u=3/Math.sqrt(l);s[o]=u*a*r[o],s[o+1]=u*c*r[o]}}return o=>{if(o<=t[0])return n[0];if(o>=t[e-1])return n[e-1];let a=0;for(;o>t[a+1];)a++;let c=t[a+1]-t[a],l=(o-t[a])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[a]+(h-2*u+l)*c*s[a]+(-2*h+3*u)*n[a+1]+(h-u)*c*s[a+1]}}async function Wc(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let o=new Set,a=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();o.has(f)||(o.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())a.has(d)||(a.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function Xc(i,e,t){let n=new ei(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let o=n._allocateTargets();r.push(o);let a=new Yt(90,1,.1,100),c=new Ci,l=new Xe(new gn,new zt({side:on,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=Ai,i.setRenderTarget(o);let f;try{f=Promise.all([i.compileAsync(e,a),i.compileAsync(l,a),i.compileAsync(new Xe(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await Ss(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let o of r)o.dispose();return s}function Ss(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let o=()=>{let a=t.isContextLost();if(!a&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(o,12);return}a||t.deleteSync(n),s()};setTimeout(o,12)})}function Yp(i=null){let e=(n,r={})=>new ca({color:n,...r}),t=(n,r=.6,s=.05,o={})=>new An({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...o});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new An({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new An({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function Kp(){let i=new pn;i.add(new Xe(new Li(60,32,16),new zt({color:460813,side:on})));let e=(t,n,r,s,o)=>{let a=new Xe(new Mt(t,n),new zt({color:new Ke(r).multiplyScalar(s),side:Vt}));a.position.set(...o),a.lookAt(0,0,0),i.add(a)};return e(30,16,ni.champagne,4.5,[-24,26,18]),e(10,26,ni.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function $p(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function Jp(i){let e=Kp();try{return await Xc(i,e,.04)}finally{$p(e)}}function Zp(i){let e=Kp(),t=new ei(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),$p(e),n}function Yh(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var jh=new Set;function Zn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let o=s.getContext("2d"),a=new di(s);a.colorSpace=Ot,a.anisotropy=n,a.needsUpdate=!1;let c=!1;return a.userData.paint=()=>{c||(c=!0,jh.delete(a),i(o,e,t),a.needsUpdate=!0)},jh.add(a),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(o.clearRect(0,0,e,t),i(o,e,t),a.needsUpdate=!0)}),a}var Qp=i=>i.userData.paint?.();function e0(){for(let i of[...jh])i.userData.paint()}function Tr(i,e=.55,t=.1){return t<.15?new ca({map:i}):new An({map:i,roughness:e,metalness:t})}function vi(i,e=1){return new zt({map:i,color:new Ke().setScalar(e),userData:{picture:e}})}function t0(i,e){let t=new ft,n=new ir(11123932,3420202,1.5);t.add(n);let r=new Jn(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let o=r.shadow.camera;o.left=-9,o.right=9,o.top=9,o.bottom=-9,o.near=2,o.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let a=new Jn(9416938,.35);a.position.set(11,7,-5),t.add(a);let c=new Fi(16763274,0,4,2),l=new Fi(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new C,h=new C,f=l.color.clone(),d=new Ke(15988479),g=new Ke(16765856),v=new Ke(16723810),m=n.color.clone(),p=n.groundColor.clone(),b=new Ke(11022396),x=new Ke(4852756),y="intensity"in r.shadow;return{group:t,setPractical(S,M){u.copy(S),h.copy(M)},update({unity:S=0,out:M=0,lamps:E=0,glow:R=0,glowAt:w=null}={}){n.color.copy(m).lerp(b,R),n.groundColor.copy(p).lerp(x,R),n.intensity=qt(1.5,.62,S)*(1-.35*M)+2.2*E*(1-E)+.95*R,r.color.copy(d).lerp(g,S),r.intensity=qt(2.3,3.4,S)*(1-M),y&&(r.shadow.intensity=qt(.5,1,S)),a.intensity=qt(.35,.7,S)*(1-.3*M);let _=E>.5&&w,I=E*2-1;c.position.copy(_?w[1]:u),c.color.copy(_?v:f),c.distance=_?9:4,c.intensity=_?7.5*I*R:6*S*(1-E*2),l.position.copy(_?w[0]:h),l.color.copy(_?v:f),l.distance=_?6:3.5,l.intensity=_?1.7*I*R:5*S*(1-E*2)}}}var n0=Sr.fov[0][1],Ar={fov:Yi(Sr.fov),az:Yi(Sr.az),el:Yi(Sr.el),logDist:Yi(Sr.dist.map(([i,e])=>[i,Math.log(e)])),tx:Yi(Sr.tx),ty:Yi(Sr.ty),tz:Yi(Sr.tz)},Kh=Math.PI/180;function i0(i){let e=new Yt(n0,1,.5,160),t=40,n=!1;function r(d,g){let v=d/Math.max(1,g);e.aspect=v,n=v<.9;let m=Math.tan(n0*Kh/2),p=n?8.8:9.25,b=n?7.5:9.2;t=Math.max(p/m,b/(m*v)),s.w=d,s.h=g,o=Math.round(g*(n?.01:.075)),c=-1}let s={w:1,h:1},o=0,a=new C,c=-1,l=0,u=-1;function h(d,g=null){let v=g?g.lean:0,m=qt(Ar.az(d),0,v)*Kh,p=qt(Ar.el(d),0,v)*Kh,b=g?g.z:Math.exp(Ar.logDist(d))*t;a.set(Ar.tx(d),Ar.ty(d),Ar.tz(d)),v&&a.lerp(i,v),e.position.set(a.x+b*Math.cos(p)*Math.sin(m),a.y+b*Math.sin(p),a.z+b*Math.cos(p)*Math.cos(m));let x=vt(Ze(d,...Dt.approach))*(1-vt(Ze(d,Dt.approach[1]-.03,Dt.approach[1]+.02)));e.position.y+=(n?0:.015)*x*Math.sin(d*260),v<1?e.lookAt(a):e.rotation.set(0,g.yaw,0);let y=Ar.fov(d)*(n?1+.25*Ze(d,...Dt.approach):1),S=g?g.near:.5;(Math.abs(y-c)>.01||S!==l||v!==u)&&(c=e.fov=y,l=e.near=S,u=v,e.setViewOffset(s.w,s.h,0,-o*(1-v),s.w,s.h)),e.updateMatrixWorld()}return{camera:e,resize:r,update:h,end:()=>({dist:Math.exp(Ar.logDist(1))*t,fov:Ar.fov(1)*(n?1.25:1)})}}var es={w:1,h:.6},vn={w:.5,h:.625,d:.03},sn={z:-1.2,r:.32,back:-1.3},xo=.006,S_=[[[968,180],[1028,168],[1183,268]],[[1218,292],[1271,323],[1311,513]],[[1318,545],[1332,603],[1222,778]],[[1211,795],[1177,849],[968,895]],[[960,898],[893,912],[714,797]],[[703,790],[650,752],[607,556]],[[601,531],[588,473],[692,312]],[[712,278],[747,230],[925,190]]],T_=`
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
`,Ts="#include <colorspace_fragment>",A_=`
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
  uniform vec2 uFoot;      // the lamps at its foot: how far out from the middle they are on; how bright
  const vec2 HALF = vec2(${vn.w/2}, ${vn.h/2});
  const float MID = ${(xo+vn.h/2).toFixed(4)};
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
    float gone = uFoot.x - abs(s), on = smoothstep(0.0, 0.55, gone), first = exp(-pow((gone - 0.35) * 3.4, 2.0));
    vec3 tint = mix(mix(vec3(1.0, 0.40, 0.16), vec3(1.0, 0.05, 0.13), smoothstep(-0.05, -1.0, s)), vec3(0.30, 0.17, 1.0), smoothstep(0.05, 1.0, s));
    return tint * uFoot.y * (on + 1.2 * first) * (0.24 * exp(-y * 4.2) + 0.07 * exp(-y * 1.15));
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
`,R_={vertex:`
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
      ${Ts}
    }`},C_={vertex:`
    varying vec3 vP;
    void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragment:`
    uniform sampler2D uGames;
    uniform vec3 uLit;
    uniform float uEdge;
    uniform vec2 uEnd;   // the row's end (x), and how much of the line of light there is mirrored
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
      // the line of light at the row's end
      if (uEnd.y > 0.0 && r.x < -0.005 && vP.x > uEnd.x) {
        float t = (uEnd.x - vP.x) / r.x;
        vec3 q = vP + r * t;
        float side = abs(q.z + ${(vn.d/2).toFixed(4)}), up = q.y - ${xo.toFixed(3)}, wide = 0.0018 + t * 0.012 + fwidth(q.z) * 0.6;
        float body = (1.0 - smoothstep(${(vn.d/2).toFixed(4)} - wide, ${(vn.d/2).toFixed(4)} + wide, side)) * smoothstep(-0.004, 0.004, up) * (1.0 - smoothstep(-0.05 * t, 0.05 * t + 0.002, up - ${vn.h.toFixed(3)}));
        c = mix(c, vec3(1.0, 0.895, 0.716) * uEdge * (2.2 * 0.0018 / wide * exp(-pow(side / wide, 2.0)) + 0.05) * mirror * uEnd.y, body);
      }
      if (uEnd.y > 0.0) {   // (and its light on the stone)
        vec2 to = vP.xz - vec2(uEnd.x, ${(-vn.d/2).toFixed(4)});
        c += vec3(1.0, 0.84, 0.63) * 0.011 * uEdge * uEnd.y * smoothstep(-0.02, 0.06, to.x) * exp(-length(to) * 2.6) * (0.7 + 0.6 * n2.r);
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
      ${Ts}
    }`},P_={vertex:`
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
    uniform float uEdge;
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
          float side = abs(vAt.x - 0.5) * ${vn.d.toFixed(3)}, w = fwidth(side);
          float seam = 1.0 - smoothstep(0.0018 - w * 0.5, 0.0018 + w * 0.5, side);
          float ends = smoothstep(0.0, 0.015, vAt.y) * smoothstep(0.0, 0.015, 1.0 - vAt.y);
          vec3 warm = vec3(1.0, 0.895, 0.716);
          c += uEdge * (warm * seam * 2.2 * ends + vec3(1.0, 0.70, 0.40) * 0.13 * exp(-side / 0.0032)) * mix(0.55, 1.0, lit);
        }
      }
      gl_FragColor = shown(c + veil(pf));
      ${Ts}
    }`},I_={vertex:`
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
    }`},L_={vertex:`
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
      ${Ts}
    }`},D_={vertex:`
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
      ${Ts}
    }`},F_={vertex:`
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
      ${Ts}
    }`},N_={vertex:`
    void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,fragment:`
    uniform vec3 uStage;   // width and height, and pixels to a unit of the page
    uniform float uLine;
    vec3 linear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
    void main() {
      vec2 p = gl_FragCoord.xy / uStage.z;
      float x = abs(p.x - uStage.x * 0.5), y = 1.0 - p.y / uStage.y;
      float ends = clamp((y - 0.22) / 0.015, 0.0, 1.0) * clamp((0.78 - y) / 0.015, 0.0, 1.0);
      float core = clamp((max(1.25, 0.0016 * uStage.y) - x) * uStage.z + 0.5, 0.0, 1.0);
      vec3 night = vec3(5.0, 5.0, 7.0) / 255.0;
      vec3 c = night + 0.22 * exp(-x / (0.018 * uStage.y)) * vec3(1.0, 0.84, 0.63);
      c = mix(night, mix(c, vec3(255.0, 243.0, 220.0) / 255.0, core), ends);
      vec4 out4 = linearToOutputTexel(vec4(linear(c), 1.0));
      gl_FragColor = vec4(out4.rgb * uLine, uLine);
    }`},ts=256;function U_(){let i=new Uint8Array(ts*ts*4),e=(o,a)=>{let c=(l,u)=>ii((l%o+o)%o+(u%o+o)%o*57.3+a);return(l,u)=>{let h=l*o/ts,f=u*o/ts,d=Math.floor(h),g=Math.floor(f),v=vt(h-d),m=vt(f-g);return qt(qt(c(d,g),c(d+1,g),v),qt(c(d,g+1),c(d+1,g+1),v),m)}},t=[e(6,3),e(17,11),e(43,29)],n=[e(19,71),e(47,83)],r=[e(19,97),e(47,113)];for(let o=0,a=0;o<ts;o++)for(let c=0;c<ts;c++,a+=4)i[a]=255*(t[0](c,o)*.5+t[1](c,o)*.3+t[2](c,o)*.2),i[a+1]=255*(n[0](c,o)*.6+n[1](c,o)*.4),i[a+2]=255*(r[0](c,o)*.6+r[1](c,o)*.4),i[a+3]=255*ii(c*1.7+o*311.3);let s=new Xr(i,ts,ts);return s.wrapS=s.wrapT=qi,s.minFilter=zn,s.magFilter=Cn,s.generateMipmaps=!0,s.needsUpdate=!0,s}var qc=(i,e)=>{let t=new Tt;for(let[n,[r,s]]of Object.entries(i))t.setAttribute(n,new mt(r,s));return e&&t.setIndex(e),t},$h=2.6;function k_(i,e){let t=[],n=[],r=[],s=[],a=$h,c=7,l=[e,(a*a/e-e)/6,0],u=h=>{let f=0;for(let d=0;d<200;d++){let g=h*(d+.5)/200;f+=Math.hypot(e*Math.cos(g),a*Math.sin(g))*h/200}return f};l[2]=(u(1.9)-1.9*(l[0]+l[1]*1.9*1.9))/1.9**5;for(let h=0;h<=72;h++){let f=qt(-2,2,h/72),d=f*f,g=f*(l[0]+d*(l[1]+d*l[2])),v=e*Math.sin(f),m=-.95+a*(1-Math.cos(f)),p=new C(-a*Math.sin(f),0,e*Math.cos(f)).normalize();for(let b of[0,c])t.push(i+v,b,m),n.push(p.x,0,p.z),r.push(g);if(h){let b=h*2;s.push(b-2,b,b-1,b-1,b,b+1)}}return Object.assign(qc({position:[t,3],normal:[n,3],aAlong:[r,1]},s),{bend:l})}function z_(){let i=[],e=[],t=[],n=[],r=[],s=vn.w/2,o=xo,a=xo+vn.h,c=vn.d,l=.0075,u=.0025,h=(g,v,m,p,b)=>{let x=i.length/3;v.forEach((y,S)=>{i.push(...y),e.push(...m),t.push(p[S][0],p[S][1],b),n.push(g)}),r.push(x,x+1,x+2,x,x+2,x+3)},f=[[0,0],[1,0],[1,1],[0,1]],d=Math.SQRT1_2;for(let g=0;g<3;g++){let v=l/vn.w,m=l/vn.h;h(g,[[-s+l,o+l,-.002],[s-l,o+l,-.002],[s-l,a-l,-.002],[-s+l,a-l,-.002]],[0,0,1],[[v,m],[1-v,m],[1-v,1-m],[v,1-m]],0);let p=(b,x,y,S,M)=>{let E=[[-s+b,o+b],[s-b,o+b],[s-b,a-b],[-s+b,a-b]],R=[[-s+x,o+x],[s-x,o+x],[s-x,a-x],[-s+x,a-x]],w=[[0,-1],[1,0],[0,1],[-1,0]];for(let _=0;_<4;_++){let I=(_+1)%4,N=[w[_][0]*M[0],w[_][1]*M[0],M[1]];h(g,[[...E[_],y],[...E[I],y],[...R[I],S],[...R[_],S]],N,f,1)}};p(0,u,-u,0,[d,d]),p(u,l-u,0,0,[0,1]),p(l-u,l,0,-.002,[-d,d]),h(g,[[s,o,-u],[s,o,-c],[s,a,-c],[s,a,-u]],[1,0,0],f,2),h(g,[[-s,o,-c],[-s,o,-u],[-s,a,-u],[-s,a,-c]],[-1,0,0],f,2),h(g,[[-s,a,-u],[s,a,-u],[s,a,-c],[-s,a,-c]],[0,1,0],f,1)}return qc({position:[i,3],normal:[e,3],aAt:[t,3],aGame:[n,1]},r)}function O_(){let i=[],e=[],t=[],n=[],r=sn.r/370,s=sn.z+.062,o=sn.z+.05,a=sn.z-.09,c=.005,l=(h,f,d,g)=>{i.push(...h),e.push(...f),t.push(...d),n.push(g)},u=(h,f)=>Math.hypot(f[0]-h[0],f[1]-h[1]);for(let h of S_){let f=h.map(([y,S])=>[(y-960)*r,(540-S)*r]);(f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])<0&&(f=[f[0],f[2],f[1]]);let d=Math.abs((f[1][0]-f[0][0])*(f[2][1]-f[0][1])-(f[1][1]-f[0][1])*(f[2][0]-f[0][0])),g=[u(f[1],f[2]),u(f[2],f[0]),u(f[0],f[1])],v=g[0]+g[1]+g[2],m=d/v,p=[0,1].map(y=>(g[0]*f[0][y]+g[1]*f[1][y]+g[2]*f[2][y])/v),b=(y,S)=>[qt(y[0],p[0],S),qt(y[1],p[1],S)],x=c/m;f.forEach((y,S)=>{let M=[0,0,0].map(()=>m*x);M[S]=d/g[S]*(1-x)+m*x,l([...b(y,x),s],[0,0,1],M,2)});for(let y=0;y<3;y++){let S=f[y],M=f[(y+1)%3],E=u(S,M),R=[(M[1]-S[1])/E,-(M[0]-S[0])/E],w=(_,I,N)=>{for(let z of[0,1,2,0,2,3])l(_[z],I,[z%3?0:1,1,1],N)};w([[...b(S,x),s],[...S,o],[...M,o],[...b(M,x),s]],[R[0]*.88,R[1]*.88,.475],1),w([[...S,o],[...b(S,.12),a],[...b(M,.12),a],[...M,o]],[...R,0],0)}}return qc({position:[i,3],normal:[e,3],aEdge:[t,3],aFace:[n,1]})}function B_(i){let e=[],t=[],n=[],r=[],s=1,o=()=>ii(s++*1.37);for(let a=0;a<i;a++){let c=o()*Math.PI*2,l=sn.r*(1.12+2.6*o()**1.6),u=qt(-.12,sn.z+.06,o()**.8),h=o(),f=Math.cos(c)*l,d=Math.sin(c)*l,g=u,v=c+Math.PI/2+(o()-.5)*1.4,m=4+Math.floor(o()*6),p=.007+.016*o()**2,b=[];for(let y=0;y<=m;y++)b.push([f,d,g]),v+=(o()-.5)*2.1,f+=Math.cos(v)*p,d+=Math.sin(v)*p,g+=(o()-.5)*p;let x=new Ii(b.map(y=>new C(...y))).getPoints(m*3);x.forEach((y,S)=>{let M=S<x.length-1?x[S+1]:y.clone().multiplyScalar(2).sub(x[S-1]);for(let E of[-1,1])e.push(y.x,y.y,y.z),t.push(M.x,M.y,M.z),n.push(E,S/(x.length-1),h);if(S){let E=e.length/3;r.push(E-4,E-3,E-2,E-2,E-3,E-1)}})}return qc({position:[e,3],aNext:[t,3],aAt:[n,3]},r)}var r0={transparent:!0,depthWrite:!1,blending:Zr,blendSrc:sr,blendDst:Xi,blendSrcAlpha:Es,blendDstAlpha:Xi},H_={transparent:!0,depthWrite:!1,blending:Zr,blendEquation:wh,blendSrc:sr,blendDst:sr},V_=[[1,.07,.17],[1,.42,.17],[.36,.21,1]];function s0({renderer:i,glass:e,coarse:t=!1,pictures:n,games:r=()=>null,onPicture:s=()=>{}}){let o=new pn;o.matrixWorldAutoUpdate=!1;let a=new ft,c=new ft;o.add(a,c);let l=document.createElement("canvas");l.width=2688,l.height=1024;let u=l.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,l.width,l.height);let h=new di(l),f=new _n;for(let Me of[h,f])Me.colorSpace=Ot,Me.anisotropy=8,Me.generateMipmaps=!0,Me.minFilter=zn;f.wrapS=f.wrapT=gs;let d=Me=>new Promise(O=>{let ie=new Image;ie.decoding="async",ie.onload=()=>O(ie),ie.onerror=()=>O(null),ie.src=Me}),g=Promise.resolve(n()).then(Me=>Promise.all(Me.map(d))).then(([Me,...O])=>{O.forEach((ie,Ee)=>{ie&&u.drawImage(ie,Ee*896+88,62,720,900)}),h.needsUpdate=!0,Me&&(f.image=Me,f.needsUpdate=!0),s()}),v={uEye:{value:new C(0,0,3)},uPortal:{value:new wt(es.w/2,es.h/2,0,1)},uShift:{value:new C},uVeil:{value:1},uRoom:{value:f},uGames:{value:h},uNoise:{value:U_()},uX:{value:new C(-.56,0,.56)},uCol:{value:[new C,new C,new C]},uLit:{value:new C(1,1,1)},uWarm:{value:new C},uRed:{value:new C},uEdge:{value:.6},uWords:{value:1},uBall:{value:new wt(1,.05,.3,.05)},uHome:{value:new C(0,1,0)},uTurn:{value:new Pt},uWall:{value:new wt(0,1.65,3.2,2.6)},uBend:{value:new C(3,0,0)},uFoot:{value:new ue(0,1)},uEnd:{value:new ue(1,0)},uView:{value:new ue(1,1)},uStage:{value:new C(1,1,1)},uLine:{value:0},uLamp:{value:9}},m=({vertex:Me,fragment:O},ie=!1,Ee={})=>new gt({uniforms:v,vertexShader:Me,fragmentShader:T_+(ie?A_:"")+O,toneMapped:!1,...Ee}),p=(Me,O,ie,Ee)=>{let me=new Xe(O,ie);return me.frustumCulled=!1,me.renderOrder=Ee,Me.add(me),me},b=p(c,new Mt(14,26).rotateX(-Math.PI/2).translate(0,0,11),m(C_,!0),3),x=p(c,new Tt,m(R_,!0,{side:Vt}),4),y=p(c,z_(),m(P_,!0),1),S=p(c,new Li(1,40,28),m(F_,!0),2),M=p(a,new Mt(4.6,4.2).translate(0,0,sn.back),m(I_,!1,r0),5),E=p(a,O_(),m(L_),6),R=p(a,B_(t?380:460),m(D_,!1,{...H_,side:Vt}),7),w=new qr([[-1,-1],[1,-1],[1,1],[-1,1]].map(([Me,O])=>new ue(Me*(es.w/2+.012),O*(es.h/2+.012))));w.holes.push(new ws([[-1,-1],[-1,1],[1,1],[1,-1]].map(([Me,O])=>new ue(Me*(es.w/2-.004),O*(es.h/2-.004)))));let _=p(a,new po(w),new gt({vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`void main() { gl_FragColor = vec4(0.0012, 0.0012, 0.0016, 0.0);
${Ts}
}`,toneMapped:!1}),8),I=p(o,new Mt(1,1),m(N_,!1,{...r0,depthTest:!1}),20);e&&(e.mesh.renderOrder=9,a.add(e.mesh));{let Me=new _t().makeRotationFromEuler(new $n(-.5,.75,.35));v.uTurn.value.setFromMatrix4(Me)}let N={f:1003,rest:1.7,eye:.42,x:[-.56,0,.56],line:1.45,start:3.6,open:.8,one:!1,W:1180,H:770},z=null,j="";function q(Me,O,ie,Ee,me=1){let Se=r(),Re=JSON.stringify([Me,O,ie,Ee,me,Se]);if(Re===j)return;j=Re,Object.assign(N,{W:Me,H:O,start:Ee});let Le=N.f=O/2/Math.tan(ie*Math.PI/360);if(!Se){let K=Math.min(Me*.25,336,(O-300)*.8);Se=[-1,0,1].map(xe=>({x:Me/2+xe*K*1.12-K/2,y:O*.34,w:K,h:K*1.25}))}let qe=vn.w/Se[0].w;N.rest=Le*qe,N.eye=(Se[0].y+Se[0].h-O/2)*qe+xo,N.x=Se.map(K=>(K.x+K.w/2-Me/2)*qe),N.one=Se[2].x+Se[2].w>Me,N.line=vn.h*Le/(.56*O),N.open=Math.min(es.w/2*Le/(Me/2),es.h/2*Le/(O/2))*.985;let[se,,de]=N.x,D=(se+de)/2,We=(de-se+vn.w)/2,we=We/(.66*.29/(Ee-sn.z)),Ae=We/(.74*.29/(.02-sn.z)),fe=K=>N.rest*Math.min(Ae/N.rest,2.75)**K;N.middle=D,N.end=de+vn.w/2,z={z:Yi([[0,Ee],[.2,qt(N.open,Ee,.72)],[.4,N.open*.98],[.53,.02],[.62,sn.z+.28],[.7,sn.z-.35],[1,sn.z-.4]]),d:Yi([[0,we],[.2,we*.88],[.4,Ae*1.42],[.53,Ae],[.66,fe(.69)],[.78,fe(.37)],[.9,fe(.085)],[.96,fe(.015)],[1,N.rest]].map(([K,xe])=>[K,Math.log(xe)]))},v.uX.value.set(...N.x),x.geometry.dispose();let nt=Math.max(3.2,We+N.line+1.3);x.geometry=k_(D,nt),v.uBend.value.set(...x.geometry.bend),v.uWall.value.set(D,$h-.95,nt,$h),v.uEnd.value.x=N.end,v.uHome.value.set(D,1/Math.max(1,We/.8)**2,0);let ze=Se[2].x+Se[2].w,P=Se[2].y+Se[2].h-O/2,T=.036,Y=Me-ze>90,X=N.rest-N.eye*Le/(P+(N.one?74+2*T/qe:Y?(O/2-P)*.18:(O<600?8:30)+2*T/qe)),Z=N.one?Se[2].w*.27:ze-Me/2+(Y?Math.min((Me-ze)*(O<600?.32:.46),Se[2].w*.34):-Se[2].w*.18);S.position.set((N.one?N.x[2]:0)+Z*qe*(N.rest-X)/N.rest,T,X),S.scale.setScalar(T),v.uBall.value.set(...S.position,T),v.uView.value.set(Me,O),v.uStage.value.set(Me,O,me)}let G={z:0,lean:0,yaw:0,near:.5,d:1,eye:new C};function ve({fly:Me=0,side:O=0,fold:ie=0,drift:Ee=0}){let me=Math.exp(z.d(Me))*(1-.025*Ee),Se=qt(N.middle,qt(N.x[0],N.x[2],O/2),N.one?vt(Ze(Me,.62,.98)):0);G.z=z.z(Me),G.d=me,G.lean=vt(Ze(Me,.02,.21)),G.near=qt(.5,.02,vt(Ze(Me,.05,.3)));let Re=ie*ie*ie*(ie*(6*ie-15)+10),Le=Re*Math.PI/2,qe=qt(Se,N.end,vt(Xh(ie*1.25))),se=qt(me,N.line,Re)+.35*Math.sin(Math.PI*Re)*(N.one?.4:1);return G.yaw=Le,G.eye.set(qe+se*Math.sin(Le),qt(N.eye,xo+vn.h/2,vt(Ze(ie,.1,.9))),se*Math.cos(Le)-vn.d/2*Re),G}let ee={k:1,x:0,ball:{x:0,y:0,r:0}};function Q(Me){let{d:O,eye:ie}=ve(Me),Ee=N.rest/N.f,me=v.uBall.value;ee.k=N.rest/O,ee.x=-ie.x/Ee*ee.k;let Se=N.f/(O-me.z);return ee.ball.x=N.W/2+(me.x-ie.x)*Se,ee.ball.y=N.H/2+(ie.y-me.y)*Se,ee.ball.r=me.w*Se,ee}let J=new Yt,Te=new _t;J.matrixAutoUpdate=J.matrixWorldAutoUpdate=!1;function Ge(Me,O,ie,Ee){let{fly:me=0,lit:Se,fold:Re=0,round:Le=0}=Me;ve(Me);let qe=v,se=vt(Ze(me,.45,.8)),de=1-vt(Ze(Re,.45,.97)),D=G.z>N.open,We=qe.uEye.value.setFromMatrixPosition(O.matrixWorld).sub(ie);J.matrixWorld.copy(O.matrixWorld).setPosition(We);let we=.92/Math.max(We.z,.5)*(D?1:0);Te.set(1,0,We.x*we,0,0,1,We.y*we,0,0,0,1,0,0,0,0,1),J.matrixWorldInverse.copy(J.matrixWorld).invert().multiply(Te),J.matrixWorld.copy(J.matrixWorldInverse).invert(),We.setFromMatrixPosition(J.matrixWorld),J.projectionMatrix.copy(O.projectionMatrix),J.projectionMatrixInverse.copy(O.projectionMatrixInverse),qe.uShift.value.set(0,0,G.z).sub(G.eye),c.position.copy(qe.uShift.value),qe.uPortal.value.z=Ee,qe.uPortal.value.w=D?1:0,a.visible=G.z>sn.back,_.visible=D&&Ee>.99,e&&(e.mesh.visible=G.z>.1,e.fade(1-vt(Ze(me,.06,.24)))),qe.uVeil.value=vt(Ze(G.z,sn.z+.05,sn.z+1.2))*.6;for(let fe=0;fe<3;fe++){let nt=Se[fe]*qt(1.7,1,vt(Ze(me,.4,.85)));qe.uCol.value[fe].set(...V_[fe]).multiplyScalar(nt*de),qe.uLit.value.setComponent(fe,nt)}let Ae=me<1?qt(1.3,-1.3,vt(Ze(me,.62,.97))):qt(-1.3,1.3,Le);return qe.uLamp.value=G.eye.x+Ae*(N.one?vn.w*.7:(N.x[2]-N.x[0]+vn.w)/2)*(1+2/G.d),qe.uWarm.value.set(1,.72,.5).multiplyScalar(.4*qt(.35,1,se)*de),qe.uRed.value.set(1,.03,.1).multiplyScalar((1-vt(Ze(me,.6,.98)))*1.4),qe.uWords.value=vt(Ze(me,.72,.95))*(1-vt(Ze(Re,.02,.25))),qe.uEdge.value=qt(.5,1,vt(Ze(Re,.1,.6))),qe.uEnd.value.y=vt(Ze(Re,.1,.5))*(1-vt(Ze(Re,.78,.97))),qe.uFoot.value.set(7*Ze(me,.5,.82)**1.25,de),qe.uLine.value=vt(Ze(Re,.9,1)),I.visible=qe.uLine.value>0,o.updateMatrixWorld(),D}return{scene:o,camera:J,place:N,ready:g,layout:q,view:ve,onPage:Q,update:Ge,pictures:{room:f,noise:v.uNoise.value,back:sn.back,scale:370/sn.r/1920},textures:()=>[h,f,v.uNoise.value,...e?e.textures:[]],dispose(){o.traverse(Me=>{Me.geometry?.dispose(),Me.material?.dispose()});for(let Me of this.textures())Me.dispose()}}}var o0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},G_=new Ci(-1,1,1,-1,0,1),Jh=class extends Tt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},W_=new Jh,ns=class{constructor(e){this._mesh=new Xe(W_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,G_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bo=class extends Ni{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bh.clone(e.uniforms),this.material=new gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fa=class extends Ni{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},jc=class extends Ni{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bo(o0),this.copyPass.material.blending=Qi,this.clock=new Nc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}fa!==void 0&&(o instanceof fa?n=!0:o instanceof jc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kc=class extends Ni{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ke}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var X_=`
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
  }`,q_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,j_=`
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
  }`,Y_=`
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
  }`,K_={uniforms:{tDiffuse:{value:null},resolution:{value:new ue(1/1024,1/512)}},vertexShader:`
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
    }`},$_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,$c=(i,e)=>new gt({vertexShader:$_,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),Zh=class extends Ni{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new cn(4,4,{type:Vn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=$c(X_,{tDiffuse:{value:null},uTexel:{value:new ue},uThreshold:{value:t},uKnee:{value:n}}),this.down=$c(q_,{tDiffuse:{value:null},uTexel:{value:new ue}}),this.blur=$c(j_,{tDiffuse:{value:null},uDir:{value:new ue}}),this.composite=$c(Y_,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new ns(this.bright),this.glowing=!0}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),o=Math.max(2,Math.round(t/16));this.near.forEach(a=>a.setSize(n,r)),this.far.forEach(a=>a.setSize(s,o)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,o]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,o),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=o.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[o,a]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.glowing&&this._glow(e,n,r,s,o,a,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}_glow(e,t,n,r,s,o,a,c){this.bright.uniforms.tDiffuse.value=t.texture,this.bright.uniforms.uTexel.value.set(1/n,1/r),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,s,o),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/s,1/o),this._run(e,this.down,this.far[0]),this._blur(e,this.far,a,c),this._blur(e,this.far,a,c)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},a0={[Eh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[mi]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING"};function c0(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},kt.getTransfer(e.outputColorSpace)===jt&&(i.defines.SRGB_TRANSFER=""),a0[e.toneMapping]&&(i.defines[a0[e.toneMapping]]=""),i.needsUpdate=!0)}var Qh=class extends Ni{constructor(e){super(),this.needsSwap=!1,this.draw=e}render(e,t,n){e.setRenderTarget(this.renderToScreen?null:n),this.draw()}};function l0(i,e,t,n){let r=new cn(4,4,{type:Vn,samples:0}),s=new Yc(i,r),o=new Kc(e,t),a=new Qh(n);s.addPass(o),s.addPass(a);let c=new Zh;s.addPass(c),c0(c.composite,i);let l=new bo(K_);return s.addPass(l),{render(u,h){o.enabled=c.glowing=u,a.enabled=h,s.render()},sceneTarget:r,programs(){return c0(c.composite,i),[[c.bright,!1],[c.down,!1],[c.blur,!1],[c.composite,!l.enabled],[l.material,!0]]},setSize(u,h,f){s.setPixelRatio(f),s.setSize(u,h),l.enabled=f<1.75,l.material.uniforms.resolution.value.set(1/(u*f),1/(h*f))},setBloom:u=>c.enabled=u,setGrade:u=>c.composite.uniforms.uGrade.value=u,dispose:()=>s.dispose()}}function u0(){let i=new gt({transparent:!0,depthWrite:!1,blending:ln,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new Ke(ni.amber)}},vertexShader:`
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
      }`}),e=new Xe(new Mt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=qt(0,60,vt(Ze(t,...Dt.grid)));let n=qt(1,.22,vt(Ze(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-vt(Ze(t,...Dt.unity)))}}}var da=new C;function Ui(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;da.copy(e),da[n]=0,da.normalize();let l=.5*o/(o+a),u=1-da.angleTo(i)/c;return Math.sign(da[t])===1?u*l:a/(o+a)+l+l*(1-u)}var yo=class extends gn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new C,v=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*s,u[m+1]=l.y*Math.sign(a.y)+c.y*s,u[m+2]=l.z*Math.sign(a.z)+c.z*s,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Ui(g,c,"z","y",s,n),f[p+1]=1-Ui(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Ui(g,c,"z","y",s,n),f[p+1]=1-Ui(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[p+0]=1-Ui(g,c,"x","z",s,e),f[p+1]=Ui(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Ui(g,c,"x","z",s,e),f[p+1]=1-Ui(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-Ui(g,c,"x","y",s,e),f[p+1]=1-Ui(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[p+0]=Ui(g,c,"x","y",s,e),f[p+1]=1-Ui(g,c,"y","x",s,t);break}}};function f0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Tt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=h0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let g=h0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function h0(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new xt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let v=u.getComponent(f,g);a.setComponent(f+h,g,v)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function ef(i,e){if(e===Fp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ha||e===zc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ha)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var tf=new Map;function nf(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,o=tf.get(s);return o||tf.set(s,o=new yo(i,e,t,n,r)),new Tt().copy(o)}function p0(){tf.clear()}var d0=()=>new bs({color:ni.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Nt({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:o="drop",drop:a=3,dir:c=new C(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,g=l;if(!g){let S=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));g=nf(h,f,d,S>.03?3:2,S),g.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let m=new Xe(g,v);m.receiveShadow=!0,m.userData.shadowCaster=u;let p=new ft;p.add(m),p.position.set(e[0],e[1],e[2]),p.visible=!1;let b=null;if(r==="edges")b=new ys(new ra(g,25),d0()),p.add(b);else if(r){let S=new gn(h,f,d).translate(0,f/2,0);b=new ys(new ra(S),d0()),S.dispose(),p.add(b)}let x=p.position.clone();function y(S){let M=S>5e-4;if(p.visible=M,!M)return;let E=Ze(S,.06,.8);switch(o){case"drop":{p.position.y=x.y+a*(1-qh(E));let R=Math.sin(Math.PI*Ze(S,.62,.9));p.scale.y=1-.035*R;break}case"rise":p.scale.y=Math.max(.001,vo(Ze(S,.04,.85)));break;case"slide":p.position.copy(x).addScaledVector(c,1-qh(E));break;case"pop":p.scale.setScalar(Math.max(.001,Gc(Ze(S,.04,.8),1.2)));break}if(v.opacity=vt(Ze(S,.34,.8)),m.castShadow=u&&S>.6,b){let R=vt(Ze(S,.02,.2)),w=vt(Ze(S,.68,1));b.material.opacity=R*(1-(1-s)*w)*.9}}return{root:p,mesh:m,mat:v,set:y,rest:x}}function bt(i,e,t={}){return Nt({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Wn(i){let e=f0(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function ri(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return Ze(i,r,r+1-n)}var m0={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var J_='"Inter", "Segoe UI", system-ui, sans-serif';function g0(i,e,t,n,r,s=1){let o=m0[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=o.color,i.fill(new Path2D(o.path)),i.restore()}var v0=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},It=(i,e,t,n,r,s,o=0)=>{i.fillStyle=s,o?(i.beginPath(),v0(i,e,t,n,r,o),i.fill()):i.fillRect(e,t,n,r)},Xn=(i,e,t,n,r,s,o=500,a="left")=>{i.font=`${o} ${r}px ${J_}`,i.fillStyle=s,i.textAlign=a,i.textBaseline="middle",i.fillText(e,t,n)};function x0(i,e,t,n,{fill:r,line:s,outline:o,lit:a}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([g,v],m)=>m?i.lineTo(g,v):i.moveTo(g,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,o||s,o?2.6:1.5),a&&(i.fillStyle=a,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function _o(){return Zn((i,e,t)=>{It(i,0,0,e,t,"#232323"),It(i,0,0,e,40,"#1d1d1d"),g0(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Xn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{It(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Xn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,o=t-46-90,a=i.createLinearGradient(0,r,0,r+o);a.addColorStop(0,"#404040"),a.addColorStop(1,"#565656"),i.fillStyle=a,i.fillRect(n,r,s,o),i.save(),i.beginPath(),i.rect(n,r,s,o),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+o*.52),i.lineTo(n+s/2+c*200,r+o),i.stroke();for(let c=0;c<9;c++){let l=r+o*.52+c*c*o*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+o*.78),i.lineTo(n+s,r+o*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+o*.5),i.lineTo(n+s*.62,r+o),i.stroke(),x0(i,n+s*.5,r+o*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Xn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Xn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)It(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);It(i,e-264,46,264,210,"#282828"),Xn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{It(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Xn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),It(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Xn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)It(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),It(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)It(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),It(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function Jc(){return Zn((i,e,t)=>{It(i,0,0,e,t,"#383838"),It(i,0,0,e,44,"#282828"),g0(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Xn(i,c,56+l*70,22,14,"#cfcfcf")),It(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),It(i,e/2-20,8,44,28,"#4a4a4a",5),It(i,e/2+28,8,44,28,"#4a4a4a",5),It(i,0,44,200,t-44-190,"#2f2f2f"),Xn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&It(i,0,78+u*24,200,24,"#2c5d87"),Xn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,o=t-44-190,a=i.createLinearGradient(0,44,0,44+o);a.addColorStop(0,"#4b6f97"),a.addColorStop(1,"#a9bccd"),i.fillStyle=a,i.fillRect(r,44,s,o),i.save(),i.beginPath(),i.rect(r,44,s,o),i.clip(),x0(i,r+s*.5,44+o*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Xn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),It(i,e-266,44,266,t-44-190,"#2f2f2f"),Xn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Xn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{It(i,e-258,112+l*88,250,26,"#3c3c3c",3),It(i,e-250,121+l*88,8,8,"#4c8be6",2),Xn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)It(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),It(i,0,t-186,e,186,"#2b2b2b"),Xn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{It(i,20+l*130,t-138,100,70,"#3a3a3a",6),It(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Xn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function wo(i=0){return Zn((e,t,n)=>{It(e,0,0,t,n,"#1e1f24"),It(e,0,0,t,34,"#2a2b31"),It(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)It(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let o=250+(s%4===2?30:0)+(s%7===3?30:0);for(let a=0;a<3+(s+i)%3;a++){let c=40+((s+1)*(a+3)*37+i*17)%120;It(e,o,60+s*22,c,9,r[(s+a+i)%r.length],3),o+=c+12}}},1024,640)}function b0(){return Zn((i,e,t)=>{It(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,o,a])=>{i.strokeStyle=a,i.lineWidth=5,i.beginPath(),v0(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=a,i.textAlign="center",i.textBaseline="middle",i.fillText(o,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,o])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(o,186),i.moveTo(o-16,170),i.lineTo(o,186),i.lineTo(o-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function y0(){return Zn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function _0(i="#8f9bab"){return Zn((e,t,n)=>{It(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)It(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);It(e,t/2-22,n*.5,10,70,"#d9dbe0",4),It(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function w0(i="#dedbd3"){return Zn((e,t,n)=>{It(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),It(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function M0(){return Zn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;It(i,0,r,e,t/9-8,"#e6e2d8"),It(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function Zc(){return Zn((i,e,t)=>{It(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)It(i,14+r*30,14+n*26,26,22,"#2e3038",4);It(i,110,118,260,22,"#2e3038",4)},512,160)}function E0(){return Zn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,o=24+r*37%70;i.fillRect(r*(e/14),t-o,s,o)}},1024,256)}function S0(){return Zn((i,e,t)=>{It(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function T0(){return Zn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,o,a,c])=>{i.beginPath(),i.moveTo(s+a*r,o),i.lineTo(s,o),i.lineTo(s,o+c*r),i.stroke()})},512,512)}function A0({materials:i}){let e=new ft,t=Vc.half*2,n=Nt({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new C(0,-6,0),shadow:!1}),r=Nt({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new C(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,o=s*s,a=new gn(.985,.06,.985).translate(0,.03,0),c=new ji(a,i.tile,o);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(o),u=[],h=new Ke(5659496),f=new Ke(6580856),d=new Ke;for(let y=0;y<s;y++)for(let S=0;S<s;S++){let M=y*s+S,E=y-s/2+.5,R=S-s/2+.5;u.push([E,R]),l[M]=Math.hypot(E-wn.workstation[0],R-wn.workstation[2])/9*.6+ii(M)*.06,d.copy(h).lerp(f,((y+S)%2?.5:.1)+ii(M+9)*.35),c.setColorAt(M,d)}e.add(c);let g=new un,v=-1;function m(y){if(y!==v){v=y;for(let S=0;S<o;S++){let M=Ze(y,l[S],l[S]+.4),[E,R]=u[S],w=M<=0?1e-4:Math.max(1e-4,Gc(M,1.1));g.position.set(E,-.06-1.3*(1-vo(M)),R),g.scale.set(w,w,w),g.updateMatrix(),c.setMatrixAt(S,g.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Nt({size:[3.9,.02,3.3],at:[wn.workstation[0],0,wn.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let b=new zt({map:T0(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),x=new Xe(new Mt(2.9,2.9),b);return x.rotation.x=-Math.PI/2,x.position.set(3.4,.004,3),x.renderOrder=1,e.add(x),{group:e,update(y){n.set(Ze(y,...Dt.slab)),r.set(Ze(y,...Dt.trim)),m(Ze(y,...Dt.tiles));let S=Ze(y,...Dt.rug);p.set(S),b.opacity=vt(Ze(S,.4,1))*.85},glow(y){p.mat.emissive.setRGB(.035,.001,.005).multiplyScalar(y)}}}function Ft(i,e,t,n=[0,0,0],r=.012,s=null){let o=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),a=nf(i,e,t,o>.03?3:o>.012?2:1,o).translate(0,e/2,0);return s&&(s[0]&&a.rotateX(s[0]),s[1]&&a.rotateY(s[1]),s[2]&&a.rotateZ(s[2])),a.translate(n[0],n[1],n[2])}function Ki(i,e,t,n=[0,0,0],r=20){return new tr(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function rf(i,e=[0,0,0],t=10){return new Li(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function Qc(i,e){let t=new Ke(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new xt(r,3)),i}function At(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function As(i,e,t,n,r=0){let s=new Mt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return At(s,e,t,n,r)}var pa=null;function Mo(){return pa||(pa=Z_()),{base:pa.base.clone(),fabric:pa.fabric.clone()}}function R0(){pa=null}function Z_(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Ft(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let o=Math.cos(r)*.34,a=-Math.sin(r)*.34;i.push(Ki(.035,.035,.05,[o,0,a],10))}let e=Wn([...i,Ki(.032,.032,.34,[0,.08,0],12),Ft(.44,.03,.4,[0,.4,0],.01),Ft(.04,.24,.05,[0,.4,-.26],.01),Ft(.05,.04,.34,[-.29,.62,-.05],.015),Ft(.05,.04,.34,[.29,.62,-.05],.015),Ft(.03,.2,.03,[-.29,.44,-.05],.008),Ft(.03,.2,.03,[.29,.44,-.05],.008)]),t=Wn([Ft(.5,.09,.48,[0,.42,.02],.04),Ft(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function ma(i,e){return{body:Wn([Ft(i+.06,e+.06,.045,[0,.15,0],.02),Ft(.09,.16999999999999998,.05,[0,0,-.045],.01),Ft(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var el=()=>Ft(.46,.022,.16,[0,0,0],.008),tl=()=>Ft(.06,.028,.1,[0,0,0],.025);function sf(){return{base:Ft(.5,.02,.34,[0,0,0],.01),lid:Ft(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var is=()=>Wn([Ki(.045,.04,.1,[0,0,0],14),Ft(.02,.06,.03,[.06,.02,0],.008)]);function nl(){return{body:Wn([Ki(.09,.1,.02,[0,0,0],16),Ft(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Ft(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),Ki(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:rf(.035,[.04,.6,-.14],10)}}function of(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,o=(.1+r%3*.05)*e,a=rf(.13*e,[Math.cos(s)*o,(.32+r%4*.08)*e,Math.sin(s)*o],8);a.scale(1,1.25,1),t.push(Qc(a,n[r%n.length]))}return t.push(Qc(rf(.16*e,[0,.5*e,0],8),n[1])),{pot:Wn([Ki(.15*e,.11*e,.24*e,[0,0,0],16),Ki(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Wn(t)}}function C0(){return{shell:Wn([Ft(.4,.22,.26,[0,.02,0],.07),Ft(.46,.05,.04,[0,.13,-.12],.02)]),dark:Wn([Ft(.33,.14,.02,[0,.06,.135],.03),Ft(.3,.13,.05,[0,.055,-.15],.04),new nr(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var af=()=>Wn([new nr(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Ac(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function P0({materials:i}){let e=new ft,t=Vc.wallH,n=x=>(e.add(x.root),x),r=n(Nt({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(Nt({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),o=[],a=(x,y,S)=>{n(x),o.push({p:x,wallKey:y,order:S})},c=new C(.6,0,0),l=new C(0,0,.6);a(Nt({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),a(Nt({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),a(Nt({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),a(Nt({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),a(Nt({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),a(Nt({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),a(Nt({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),a(Nt({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Nt({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=vi(E0(),.9),f=[],d=x=>(f.push(n(x)),x),g=d(Nt({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new C(.4,0,0),wire:!1,shadow:!1})),v=(x,y,S=i.plasticWhite)=>d(Nt({size:x,at:y,material:S,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(x=>v([.1,1.66,.07],[-4.95,1.08,x])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Nt({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:vi(M0(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Nt({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:vi(b0(),1),radius:.008,fx:"slide",dir:new C(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Nt({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new yr(.3,40),material:vi(y0(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Nt({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new nr(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Nt({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new C(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let m=d(Nt({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Ft(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));m.root.rotation.y=.62;let p=d(Nt({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Ft(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let b={wallA:Dt.wallA,wallB:Dt.wallB,corner:Dt.corner};return{group:e,update(x){let y=E=>Ze(x,...b[E]);r.set(y("wallA")),s.set(y("wallB")),u.set(y("corner"));for(let{p:E,wallKey:R,order:w}of o)E.set(Ze(y(R),.35+w*.12,.85+w*.08));let S=Ze(x,...Dt.glazing);f.forEach((E,R)=>E.set(ri(S,R,f.length,.7)));let M=vt(Ze(x,...Dt.unity));g.mat.color.setScalar(g.mat.userData.picture=qt(.8,1.15,M))}}}async function I0({materials:i,rest:e}){let t=new ft,n=wn.deskX,r=[],s=[],o=x=>(t.add(x.root),r.push(x),x),a=x=>(t.add(x.root),s.push(x),x),c=x=>o(Nt({size:[.76,.72,.04],at:[n,0,x],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=Tr(w0(),.6),u=x=>o(Nt({size:[.5,.68,.7],at:[n-.15,0,x],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),o(Nt({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:_o(),gain:.85},{tex:wo(1),gain:.85},{tex:Jc(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],g=Zc(),v=[],m=[];for(let[x,y]of wn.deskStations.entries()){await e();let S=ma(.86,.52);a(bt(At(S.body,n-.05,.76,y,Math.PI/2),i.plastic,{shadow:!0})),a(bt(As(S,n-.05,.76,y,Math.PI/2),vi(h[x].tex,h[x].gain),{shadow:!1})),a(bt(At(el(),n+.3,.76,y,Math.PI/2),Tr(g,.5))),a(bt(At(tl(),n+.3,.76,y+.36),i.plastic)),a(bt(At(Ft(.22,.48,.46,[0,0,0],.02),n-.05,0,d[x],Math.PI/2),i.plastic,{drop:3})),await e();let M=Mo();await e();let E=-Math.PI/2+f[x];a(bt(At(M.base,n+1.15,0,y+.1,E),i.steelDark,{drop:3.4,shadow:!0})),a(bt(At(M.fabric,n+1.15,0,y+.1,E),x===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=nl();a(bt(At(p.body,n-.22,.76,wn.deskStations[0]-.62,Math.PI/2),i.steelDark));let b=a(bt(At(p.bulb,n-.22,.76,wn.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(b),m.push(new C(n-.02,1.35,wn.deskStations[0]-.5)),a(bt(At(is(),n+.28,.76,wn.deskStations[1]-.5),i.plasticWhite)),a(bt(At(Ft(.22,.03,.3,[0,0,0],.004),n+.3,.76,wn.deskStations[1]+.55,.3),i.paper)),a(bt(At(is(),n+.25,.76,wn.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:m,bulbs:v,update(x){let y=Ze(x,...Dt.desks);r.forEach((M,E)=>M.set(ri(y,E,r.length,.6)));let S=Ze(x,...Dt.props);s.forEach((M,E)=>M.set(ri(S,E,s.length,.62)))}}}async function L0({materials:i,rest:e}){let t=new ft,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,b])=>{let x=Nt({size:[.8,2,.55],at:[p,0,-4.68],material:Tr(_0(b),.5,.25),radius:.015,fx:"rise"});t.add(x.root),n.push(x)}),await e();let s=-2.05,o=-4.76,a=[.02,.55,1.05,1.55,2.03],c=Wn([Ft(.04,2.06,.38,[-.83,0,0],.006),Ft(.04,2.06,.38,[.83,0,0],.006),...a.map(p=>Ft(1.66,.03,.38,[0,p,0],.006))]),l=Nt({size:[1.7,2.06,.38],at:[s,0,o],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],g=0,v=()=>ii(g++*1.37+3.1);for(let[p,b]of a.slice(0,4).entries()){let x=-.78,y=b+.03;for(;x<.7;){let S,M,E,R;if(p===0?(S=.28+v()*.12,M=.26+v()*.1,E=.3,R=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(S=.28+v()*.14,M=.3+v()*.12,E=.32,R=h[Math.floor(v()*h.length)]):(S=.05+v()*.04,M=.3+v()*.12,E=.27,R=u[Math.floor(v()*u.length)]),x+S>.8)break;d.push(Qc(Ft(S,M,E,[x+S/2,y,0],.004),R)),x+=S+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(x+=.16),await e()}}let m=Nt({size:[1.7,1.7,.38],at:[s,0,o],geometry:Wn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(m.root),r.push(m),{group:t,update(p){let b=Ze(p,...Dt.storage);n.forEach((x,y)=>x.set(ri(b,y,n.length,.5))),r.forEach(x=>x.set(Ze(b,.55,1)))}}}async function D0({materials:i,rest:e}){let[t,,n]=wn.island,r=new ft,s=[],o=[],a=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),o.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,g])=>a(Nt({size:[.07,.71,.07],at:[t+d,0,n+g],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),a(Nt({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,g,v,m)=>{let p=new Mt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return At(p,d,g,v,m)};await e();let u=.76;c(bt(At(Ft(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),Tr(S0(),.9,0)));let h=sf(),f=sf();await e(),c(bt(At(h.base,t-1.1,u,n+.28),i.steel)),c(bt(At(h.lid,t-1.1,u,n+.28),i.steel)),c(bt(l(t-1.1,u,n+.28,0),vi(wo(3),.85),{shadow:!1})),await e(),c(bt(At(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(bt(At(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(bt(l(t+1.15,u,n-.22,Math.PI),vi(_o(),.85),{shadow:!1})),await e(),c(bt(At(is(),t+.55,u,n+.32,.8),i.plasticWhite)),c(bt(At(is(),t-.1,u,n-.36,2.1),i.pot));for(let[d,g,v,m]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=Mo();await e(),c(bt(At(p.base,d,0,g,v),i.steelDark,{drop:3.4,shadow:!0})),c(bt(At(p.fabric,d,0,g,v),m,{drop:3.4,shadow:!0}))}return{group:r,update(d){let g=Ze(d,...Dt.island);s.forEach((m,p)=>m.set(ri(g,p,s.length,.5)));let v=Ze(d,...Dt.props);o.forEach((m,p)=>m.set(ri(v,p,o.length,.62)))}}}var F0='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Q_=1024,ew=614,cf={x:.895,y:.16,r:.085};function tw(i,e,t,n,r,s="left"){let o=[...e].map(l=>i.measureText(l).width),a=o.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-a/2:s==="right"?t-a:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=o[u]+r})}function nw(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${F0}`,i.fillStyle="rgba(255,240,240,0.92)",tw(i,"REC",70,66,4),i.save(),i.font=`700 92px ${F0}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var iw=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,rw=`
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
`;function N0(i,{w:e,h:t}){let n=Zn((h,f,d)=>nw(h,f,d),Q_,ew,{redraw:!0}),r={uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uFade:{value:1},uButton:{value:new C(cf.x,cf.y,cf.r)}},s=new gt({uniforms:r,vertexShader:iw,fragmentShader:rw,toneMapped:!1,transparent:!0,depthWrite:!1,blending:Zr,blendSrc:sr,blendDst:Xi,blendSrcAlpha:Es,blendDstAlpha:Xi}),o=new Xe(i);o.visible=!1;let a={mesh:new Xe(new Mt(e,t),s),textures:[n],fade(h){r.uFade.value=h}};a.mesh.frustumCulled=!1;let c=0,l=-1,u=0;return{mesh:o,glass:a,get open(){return r.uOn.value<.001?0:Math.max(vt(Ze(r.uOn.value,.08,.7)),.006)},setOn(h){r.uOn.value=h},setHover(h){c=h?1:0},press(){l=performance.now()},animate(h){let f=Math.min(.05,Math.max(0,h-u));u=h,r.uTime.value=h,r.uHover.value+=(c-r.uHover.value)*(1-Math.exp(-f*10)),r.uTap.value=l<0?0:Math.min(1,(performance.now()-l)/520),r.uTap.value>=1&&(l=-1)}}}async function U0({materials:i,rest:e}){let[t,,n]=wn.workstation,r=wn.tableTop,s=new ft,o=[],a=(w,_=s)=>(_.add(w.root),o.push(w),w),c=[];c.push(a(Nt({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1}))),[-1.32,1.32].forEach(w=>c.push(a(Nt({size:[.05,r-.05,1.1],at:[t+w,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2})))),c.push(a(Nt({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})));let l=c.map(w=>w.mat.color.clone());await e();let[u,h]=wn.monitorRel,f=t+u,d=n+h,g=ma(1,.6),v=new ft;s.add(v),a(bt(At(g.body,f,r,d),i.plastic,{shadow:!0}),v),a(bt(As(g,f,r,d),vi(_o(),.9),{shadow:!1}),v);let m=new zt({map:Jc(),transparent:!0,opacity:0,depthWrite:!1}),p=new Xe(As(g,f,r,d),m);p.position.z=.0015,p.renderOrder=2,p.visible=!1,v.add(p);let b=N0(As(g,f,r,d),g.screen);b.mesh.position.z=.003,v.add(b.mesh),await e();let x=ma(.86,.52);a(bt(At(x.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),a(bt(As(x,t-.8,r,n-.38,.25),vi(wo(2),.85),{shadow:!1})),await e(),a(bt(At(el(),t-.15,r,n+.12),Tr(Zc(),.5))),a(bt(At(tl(),t+.34,r,n+.14,.1),i.plastic)),await e();let y=C0();await e(),a(bt(At(y.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),a(bt(At(y.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),a(bt(At(af(),t+.9,r,n+.47,.6),i.plasticWhite)),a(bt(At(af(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let S=nl();a(bt(At(S.body,t-1.2,r,n-.42,.5),i.steelDark));let M=a(bt(At(S.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),a(bt(At(is(),t-1.02,r,n+.2,.4),i.plasticWhite)),a(bt(At(Ft(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),a(bt(At(Ft(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[w,_,I,N]of[[t+1.35,n+1.3,Math.PI+.75,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let z=Mo();await e(),a(bt(At(z.base,w,0,_,I),i.steelDark,{drop:3.4,shadow:!0})),a(bt(At(z.fabric,w,0,_,I),N,{drop:3.4,shadow:!0}))}let E=g.top-.15,R={group:v,unityMat:m,preview:b,center:new C(f,r+.15+.03+.3,d+.03),bezel:{w:1.06,h:E,d:.045,cy:r+.15+E/2,z:d},x:f};return{group:s,target:R,desk:{top:{x:t,y:r,z:n,w:1.392,d:.642},things:[{x:f,z:d,w:.17,d:.11,h:.02},{x:t-.8,z:n-.38,w:.17,d:.11,h:.02,turn:.25},{x:t-.15,z:n+.12,w:.23,d:.08,h:.022},{x:t+.34,z:n+.14,w:.03,d:.05,h:.028,turn:.1},{x:t+1.02,z:n+.1,w:.18,d:.12,h:.22,turn:-.5},{x:t-.62,z:n+.32,w:.11,d:.15,h:.025,turn:.25},{x:t+.9,z:n+.46,w:.025,d:.07,h:.05,turn:.6},{x:t+1.1,z:n+.41,w:.025,d:.07,h:.05,turn:1.05},{x:t-1.02,z:n+.2,w:.035,d:.035,h:.1}]},lampPosition:new C(t-1.1,r+.75,n-.5),bulb:M,update(w){let _=Ze(w,...Dt.workstation);o.forEach((N,z)=>N.set(ri(_,z,o.length,.68)));let I=vt(Ze(w,...Dt.screens));p.visible=I>.001,m.opacity=I,b.setOn(vt(Ze(w,...Dt.preview)))},shade(w){c.forEach((_,I)=>_.mat.color.copy(l[I]).multiplyScalar(1-(I?.92:.7)*w))},animate(w){b.animate(w)}}}async function k0({materials:i,rest:e}){let t=new ft,n=[],r=o=>(t.add(o.root),n.push(o),o);for(let[o,a]of[[-2,.7],[.9,.62]]){await e();let c=of(a);r(bt(At(c.pot,-4.85,1.08,o),i.pot)),r(bt(At(c.leaves,-4.85,1.08,o),i.vertex))}await e();let s=of(1.7);return r(bt(At(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(bt(At(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(bt(Ki(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(bt(Wn([Ki(.075,.075,.42,[3.02,.35,-4.72],14),Ki(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(bt(At(Ft(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(bt(At(Ft(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(o){let a=Ze(o,...Dt.props);n.forEach((c,l)=>c.set(ri(a,l,n.length,.62)))}}}var sw=.02;function z0({top:i,glass:e,things:t,pictures:n}){let r={uRoom:{value:n.room},uNoise:{value:n.noise},uDark:{value:0},uAmount:{value:0},uGlass:{value:e},uRing:{value:new ue(n.back,n.scale)},uThing:{value:t.map(a=>new wt(a.x,a.z,a.w,a.d))},uTurn:{value:t.map(a=>new C(Math.cos(a.turn||0),Math.sin(a.turn||0),a.h))}},s=new gt({uniforms:r,vertexShader:`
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
          light *= 1.0 - 0.72 * (1.0 - smoothstep(-0.25 * high, ${sw} + high * 0.55, lies)) * (1.0 - 0.75 * far);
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
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:Zr,blendSrc:sr,blendDst:Xi,blendSrcAlpha:Es,blendDstAlpha:sr}),o=new Xe(new Mt(i.w*2,i.d*2).rotateX(-Math.PI/2),s);return o.position.set(i.x,i.y+6e-4,i.z),o.visible=!1,{group:o,update(a,c){o.visible=c>.001,r.uDark.value=a,r.uAmount.value=c}}}var lf=.045;function O0({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,o=s.bezel,a=new ft,c=new zt({color:16760938,side:on,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new Xe(new yo(o.w,o.h,o.d,2,.02),c);l.position.set(s.x,o.cy,o.z),l.visible=!1,s.group.add(l);let u=new C(0,1,0),h=new zt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new Xe(new tr(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new zt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),g=new Xe(new Li(.02,12,12),d);g.visible=!1,a.add(f,g);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let m=v.firstElementChild,p=!1,b=m.offsetWidth||190,x=()=>{if(p)return;let Ie=m.offsetWidth||190;Ie!==b&&(b=Ie,t())},y=typeof ResizeObserver<"u"?new ResizeObserver(x):null;y?.observe(m),y||window.addEventListener("resize",x,{passive:!0}),document.fonts?.ready.then(x),document.fonts?.addEventListener("loadingdone",x);let S=new C,M=new C,E=new C,R=new C,w=new C,_=new C,I=-1,N=!1,z=!1,j=NaN,q=0,G=NaN,ve=-1,ee=-1,Q=-1,J=!1,Te=0,Ge=-1,Me=null,O=null,ie=!1,Ee=0,me=null,Se=null,Re=e.closest?.(".story")||e.parentElement,Le=new rr,qe=new ue,se=()=>!p&&Se&&r()&&G>=Dt.hover[0],de=()=>{Te++,t()},D=0,We=()=>{!se()||D||(s.preview.press(),v.classList.add("is-opening"),t(),D=setTimeout(()=>{D=0,v.classList.remove("is-opening"),p||n()},220))},we=Ie=>{Ie!==Me&&(Me=Ie,s.preview.setHover(Ie===!0),Re.style.cursor=Ie?"pointer":"",de())};function Ae(Ie){if(!se())return!1;let ge=e.getBoundingClientRect();return!ge.width||!ge.height||(qe.set((Ie.clientX-ge.left)/ge.width*2-1,-(Ie.clientY-ge.top)/ge.height*2+1),Math.abs(qe.x)>1||Math.abs(qe.y)>1)?!1:(Le.setFromCamera(qe,Se),Le.intersectObject(s.group,!0).some(pe=>pe.object.visible&&pe.object!==l))}function fe(Ie){O&&Math.hypot(Ie.clientX-O.x,Ie.clientY-O.y)>8&&(O=null),!(Ie.pointerType==="touch"||!se())&&(me={clientX:Ie.clientX,clientY:Ie.clientY},!Ee&&(Ee=requestAnimationFrame(()=>{Ee=0,!(!me||!se())&&we(Ae(me))})))}function nt(){me=null,we(null)}function ze(Ie){ie=!1;let ge=v.contains(Ie.target);Ie.isPrimary===!1||Ie.pointerType!=="touch"&&Ie.button!==0||!se()||!ge&&!Ae(Ie)||(O={id:Ie.pointerId,x:Ie.clientX,y:Ie.clientY,at:performance.now(),progress:G,label:ge})}function P(Ie){let ge=O;if(O=null,!(!ge||Ie.pointerId!==ge.id||G!==ge.progress||performance.now()-ge.at>500||Math.hypot(Ie.clientX-ge.x,Ie.clientY-ge.y)>8||!(ge.label?v.contains(Ie.target):Ae(Ie)))){if(ge.label){ie=!0;return}We()}}let T=()=>{O=null,ie=!1},Y=Ie=>{Ie.detail>0&&"PointerEvent"in window&&!ie||(ie=!1,We())},X=Ie=>ge=>{v.contains(ge.target)||Ie(ge)},Z=X(fe),K=X(ze),xe=X(P),ke=X(T);v.addEventListener("click",Y),"PointerEvent"in window&&(Re.addEventListener("pointermove",Z,{passive:!0}),Re.addEventListener("pointerleave",nt,{passive:!0}),Re.addEventListener("pointerdown",K,{passive:!0}),Re.addEventListener("pointerup",xe,{passive:!0}),Re.addEventListener("pointercancel",ke,{passive:!0}),v.addEventListener("pointermove",fe,{passive:!0}),v.addEventListener("pointerdown",ze,{passive:!0}),v.addEventListener("pointerup",P,{passive:!0}),v.addEventListener("pointercancel",T,{passive:!0}));function Pe(Ie,ge,pe,rt=!1,Qe=0){Se=ge;let ae=r();if(!rt&&Ie!==G&&(G=Ie,O=null,ie=!1,Me!==null&&(Me=null,s.preview.setHover(!1),Re.style.cursor="",Te++)),Ie===j&&Qe===q&&pe.w===ve&&pe.h===ee&&b===Q&&ae===J&&Te===Ge)return!1;j=Ie,q=Qe;let Ce=pe.w!==ve;ve=pe.w,ee=pe.h,Q=b,J=ae,Ge=Te;let Ve=Ie>=Dt.hover[0],Je=vt(Ze(Ie,...Dt.select)),B=Math.max(Je,Ve&&Me!==null?Number(Me):vt(Ze(Ie,...Dt.hover))),Ne=.0035+.0015*Je;l.visible=B>.001,l.scale.set(1+2*Ne/o.w,1+2*Ne/o.h,1+2*Ne/o.d);let ce=1-vt(Ze(Qe,...Qr.label));c.opacity=(.55*B-.15*Je)*ce,s.group.position.y=lf*Je,s.unityMat.color.setScalar(1+.16*Je),ge.matrixWorld.extractBasis(R,w,_),S.copy(ge.position).addScaledVector(R,.8).addScaledVector(w,-.55).addScaledVector(_,-.7),E.copy(s.center).setY(s.center.y+s.group.position.y),M.subVectors(E,S);let _e=M.length();M.divideScalar(_e);let F=vo(B);f.visible=B>.001,f.position.copy(S),f.quaternion.setFromUnitVectors(u,M),f.scale.set(1,_e*F,1),h.opacity=.34*B*(1-Je),f.visible=f.visible&&Je<.999,g.visible=F>.98&&Je<.999,g.position.copy(E),d.opacity=.9*B*(1-Je),g.scale.setScalar(1-.35*Je);let ne=Je*ce;v.style.opacity=String(ne);let De=ae&&Ve&&ne>.001;if(v.disabled=!De,v.tabIndex=De?0:-1,v.classList.toggle("is-interactive",De),ne>.001){N||x(),E.set(s.x+o.w/2,o.cy+o.h/2+s.group.position.y,o.z).project(ge);let le=(E.x*.5+.5)*pe.w,U=(-E.y*.5+.5)*pe.h;(!Qe||!N||Ce)&&(z=pe.w-le-30-b-12<0),z?(E.set(s.x,o.cy+o.h/2+s.group.position.y,o.z).project(ge),le=Math.min(pe.w-b/2-12,Math.max(b/2+12,(E.x*.5+.5)*pe.w)),U=(-E.y*.5+.5)*pe.h):le=Math.min(le,pe.w-42-b),U=Math.max(z?140:96,U),v.classList.toggle("is-above",z),v.style.transform=`translate(${(le+(pe.x||0)).toFixed(1)}px, ${(U+(pe.y||0)).toFixed(1)}px)`}N=ne>.001;let oe=Math.round(Je*100)/100;return oe!==I&&(I=oe,e.style.setProperty("--lab-focus",String(oe))),!0}return{group:a,update:Pe,stats:()=>({manualHover:Me}),dispose(){p=!0,clearTimeout(D),Re.style.cursor="",y?.disconnect(),window.removeEventListener("resize",x),document.fonts?.removeEventListener("loadingdone",x),cancelAnimationFrame(Ee),Re.removeEventListener("pointermove",Z),Re.removeEventListener("pointerleave",nt),Re.removeEventListener("pointerdown",K),Re.removeEventListener("pointerup",xe),Re.removeEventListener("pointercancel",ke),v.removeEventListener("pointermove",fe),v.removeEventListener("pointerdown",ze),v.removeEventListener("pointerup",P),v.removeEventListener("pointercancel",T),v.removeEventListener("click",Y),v.remove(),e.style.removeProperty("--lab-focus")}}}function H0({quality:i}){let e=new ft,t=B0([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new zt({map:t,transparent:!0,opacity:0,blending:ln,depthWrite:!1,toneMapped:!1}),r=new Xe(new Mt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,o=new Float32Array(s*3),a=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)o[d*3]=(ii(d*3.1)-.5)*20,o[d*3+1]=-.5,o[d*3+2]=(ii(d*5.7)-.5)*20,a[d]=ii(d*7.3),c[d]=.012+ii(d*11.9)*.02;let u=new Tt;u.setAttribute("position",new xt(l,3));let h=new _s({size:.09,map:B0([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:ni.champagne,transparent:!0,opacity:0,blending:ln,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new Hn(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,g){let v=vt(Ze(d,...Dt.slab));n.opacity=v*.12,h.opacity=v*.28;for(let m=0;m<s;m++){let p=(g*c[m]+a[m])%1;l[m*3]=o[m*3]+Math.sin(g*.15+a[m]*6.28)*.5,l[m*3+1]=o[m*3+1]+p*9,l[m*3+2]=o[m*3+2]+Math.cos(g*.12+a[m]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function B0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,o])=>n.addColorStop(s,o)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new di(e);return r.colorSpace=Ot,r}function ow(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function aw(){return Rt.shadowmap_pars_fragment=Rt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),Uc}async function V0({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=ow(),s=document.documentElement.classList.contains("has-story"),o=!1,a=!0,c=0,l=new ti({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Ot,l.toneMapping=mi,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?aw():_h,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(ni.bg,1);let h=new pn;h.background=new Ke(ni.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=ye=>new Promise(je=>setTimeout(je,ye));n||(n=(ye=200,je=900)=>f?f.quiet(ye,je):d(ye));let g=t.buildLog=[],v=performance.now(),m=matchMedia("(pointer: coarse)").matches,p=performance.now(),b=async()=>{!m||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},x=async ye=>{g.push({step:ye,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},y=2.5,S=1.5,M=e.closest(".story"),E=(ye=y,je=S)=>{let ut=(M||e).getBoundingClientRect(),st=window.innerHeight;return ut.top<st*(1+ye)&&ut.bottom>-st*je},R=typeof IntersectionObserver>"u"||E(),w=!R;w?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await x("renderer");let _=Yp(),I=new C,N=i0(I),{camera:z}=N,j=t0(h,r),q=j.group.children.find(ye=>ye.castShadow&&ye.shadow),G=new Float64Array(48).fill(NaN),ve=q?[q.matrixWorld.elements,q.target.matrixWorld.elements,q.shadow.camera.projectionMatrix.elements]:[],ee=u0(),Q=A0({materials:_});await x("grid+floor");let J=P0({materials:_});await x("walls");let Te=await I0({materials:_,rest:b});await x("desks");let Ge=await L0({materials:_,rest:b});await x("storage");let Me=await D0({materials:_,rest:b});await x("island");let O=await U0({materials:_,rest:b});await x("workstation");let ie=await k0({materials:_,rest:b});await x("props");let Ee=H0({quality:r});p0(),R0(),await x("atmosphere");let me=()=>{},Se=O0({workstation:O,stage:e,onChange:()=>me(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let ye=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:ye?"auto":"smooth",block:"start"})},isAvailable:()=>!o&&a&&!document.hidden&&(!s||St())});[ee,Ee,Q,J,Te,Ge,Me,O,ie,Se].forEach(ye=>h.add(ye.group)),j.setPractical(Te.lampPositions[0],O.lampPosition),I.copy(O.target.center);let Le=[new C(0,.02,.5),new C(.3,.75,-4.1)].map(ye=>ye.add(I)),qe=[...Te.bulbs,O.bulb];await x("assemble"),await n(250,800,!0),v=performance.now(),Yh(h,await Jp(l)),await x("environment");let se=s0({renderer:l,glass:O.target.preview.glass,coarse:r.low,games:()=>t.games?.()||null,pictures:async()=>location.protocol!=="file:"?["neuromaze-room.webp","neuromaze-card.webp?v=2","escapequest-card.webp?v=2","loopshoot-card.webp?v=2"].map(ye=>`assets/works/${ye}`):(await new Promise(ye=>document.head.appendChild(Object.assign(document.createElement("script"),{src:"assets/works/hall-pictures.js",onload:ye,onerror:ye}))),window.HallPictures||[]),onPicture:()=>{D=!0}}),de=z0({...O.desk,glass:I,pictures:se.pictures});h.add(de.group);let D=!0,We=!0,we=!1;await x("hall");function Ae(){l.autoClear=!1,We?l.clearDepth():(l.state.buffers.color.setClear(...fe?[.00152,.00152,.00212,0]:[5/255,5/255,7/255,1],!1),l.clear(),l.setClearColor(ni.bg,1));let ye=l.getContext();fe||ye.colorMask(!0,!0,!0,!1),l.render(se.scene,se.camera),fe||ye.colorMask(!0,!0,!0,!0),l.autoClear=!0}let fe=r.bloom?l0(l,h,z,Ae):null,nt=!!fe,ze=Math.min(window.devicePixelRatio||1,r.maxDpr),P={w:0,h:0,x:0,y:0},T=0,Y=new ue,X=(ye,je,ut)=>(l.getDrawingBufferSize(Y),Y.x===Math.floor(ye*ut)&&Y.y===Math.floor(je*ut)&&l.getPixelRatio()===ut);function Z(){if(o)return;let ye=Math.max(1,e.clientWidth),je=Math.max(1,e.clientHeight),ut=w?[4,4,1]:[ye,je,ze],st=X(...ut),Kt=ye===P.w&&je===P.h;if(!(Kt&&st))return P.w=ye,P.h=je,P.x=e.offsetLeft,P.y=e.offsetTop,st||l.setDrawingBufferSize(...ut),fe?.setSize(...ut),Kt||(N.resize(ye,je),T++),K(),t.sharp=!1,(!s||yt>0&&Lt)&&Ye(),!0}function K(){let{fov:ye,dist:je}=N.end();se.layout(P.w,P.h,ye,je,ze),D=!0}let xe=0,ke=!1,Pe=()=>{o||w||R&&!t.over||Be||(clearTimeout(xe),xe=0,w=!0,t.sharp=!1,Z())};window.SceneIdle?.holds("lab",Pe);function Ie(){clearTimeout(xe),xe=0,o||window.SceneIdle?.claim("lab"),!(!w||o)&&(w=!1,s&&(Qe=ot()),Z(),s&&!Lt&&vl())}function ge(){w&&ke&&!t.over&&E(.25,.25)&&(R=!0,Ie())}function pe(){R?(window.SceneIdle?.claim("lab"),clearTimeout(xe),xe=0,ke&&w&&!t.over&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{R&&!t.over&&Ie()})):!Be&&window.SceneIdle?.leaving("lab")?Pe():!w&&!xe&&(xe=setTimeout(()=>{if(xe=0,!o){if(Be){pe();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{o||w||R||Be||(w=!0,t.sharp=!1,Z())})}},3e3))}let rt=typeof ResizeObserver<"u"?new ResizeObserver(Z):null;rt?.observe(e),rt||window.addEventListener("resize",Z,{passive:!0});let Qe=0,ae=0,Ce=NaN,Ve=-1,Je=null,B=-1,Ne=!1,ce=!1,_e=0,F=0,ne=[];function De(){let ye=0,je=!1,ut=st=>{ne[ye]!==st&&(ne[ye]=st,je=!0),ye++};return h.traverseVisible(st=>{if(!st.isMesh||!st.castShadow)return;ut(st.id),st.isInstancedMesh&&ut(st.instanceMatrix.version);let Kt=st.matrixWorld.elements;for(let Ct=0;Ct<15;Ct++)Ct%4!==3&&ut(Kt[Ct])}),ne.length!==ye&&(ne.length=ye,je=!0),je}let oe=new Ke(fe?2360851:1770251),le=null,U=0;function L(ye){if(!(ye===U&&!ye)){if(U=ye,!le){let je=new Set;h.traverse(ut=>{ut.material&&!Array.isArray(ut.material)&&je.add(ut.material)}),le=[...je].filter(ut=>ut.userData.picture||ut.userData.reflects)}for(let je of le)je.userData.picture?je.color.setRGB(1-.86*ye,1-.975*ye,1-.965*ye).multiplyScalar(je.userData.picture):je.envMapIntensity=.55*(1-.9*ye)}}let k={fly:0,side:0,fold:0,drift:0,lit:[.9,.9,.9]};function te(ye,je,ut=!1){let st=s&&t.walk||k,Kt=st!==Je||st.step!==B,Ct=ye!==Ce||Ve!==T||Kt,hn=vt(Ze(ye,...Dt.unity)),Fn=Math.min(1,st.fly/Qr.over),ci=O.target.preview;if(We=st.fly===0||se.view(st).z>se.place.open,Ct&&We){ee.update(ye),Q.update(ye),J.update(ye,je),Te.update(ye),Ge.update(ye),Me.update(ye),ie.update(ye);let cr=vt(Ze(Fn,...Qr.lamps));qe.forEach(Hm=>Hm.mat.emissiveIntensity=(.2+2.4*hn)*(1-cr));let Fr=vt(Ze(Fn,...Qr.lights)),Do=vt(Ze(Fn,...Qr.glow));L(Fr),h.background.setHex(ni.bg).lerp(oe,Do),Q.glow(Do),de.update(Fr,Do),O.shade(Do),j.update({unity:hn,out:Fr,lamps:cr,glow:Do,glowAt:Le})}We&&(Ee.update(ye,je),O.animate(je)),Ct&&(O.update(ye),I.y=O.target.center.y+lf,N.update(ye,st.fly>0?se.view(st):null));let Zt=Se.update(ye,z,P,ut,Fn);return Ct&&(fe?.setGrade(hn*(1-.4*vt(Ze(Fn,...Qr.glow)))),Ce=ye,Ve=T,Je=st,B=st.step),we=ci.open>0,I.y=O.target.center.y+O.target.group.position.y,we&&(Ct||D)&&se.update(st,z,I,ci.open),We?((Ct||Zt)&&(h.updateMatrixWorld(),F++,De()&&(Ne=!0)),Ne&&(!u||ce||!Ct)?(l.shadowMap.needsUpdate=!0,Ne=ce=!1):ce=Ne,!0):Ct}let re=!1;function he(){if(!q)return;q.updateWorldMatrix(!0,!1),q.target.updateWorldMatrix(!0,!1);let ye=0;for(let je of ve)for(let ut of je)ut!==G[ye]&&(G[ye]=ut,l.shadowMap.needsUpdate=!0),ye++;q.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function Ue(){for(;;)try{e0();return}catch(ye){console.warn("HiWi lab: a picture could not be drawn \u2014",ye)}}function be(ye=!0){if(o||!a||w)return;Ue(),he();let je=l.shadowMap.enabled&&l.shadowMap.needsUpdate;fe?fe.render(We,we):(We&&l.render(h,z),we&&Ae()),D=!1,t.sharp=!0,je&&_e++,ye&&!re&&(performance.mark("hiwi:live"),re=!0,e.classList.add("is-live"))}function Ye(ye=!0){return o||!te(Qe,ae)&&!D&&!ye?!1:(be(),!0)}let Be=!1,Oe=0,et=0,ct=0,at=!1,yt=0,ht=l.extensions.has("KHR_parallel_shader_compile"),Lt=!s,A=!1,W=()=>{},H=null,$=0,V=()=>{},Fe=0,He=0,tt=e.parentElement,$e=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(tt).opacity)>.01,dt=()=>typeof t.visible=="boolean"?t.visible:$e(),St=()=>!o&&a&&at&&!document.hidden&&dt();function ot(){return typeof t.override=="number"?t.override:t.progress}me=()=>{o||!a||!Be&&(!s||St())&&(Qe=ot(),Ye())};function Ut(ye){if(o||!Be)return;Oe=requestAnimationFrame(Ut),t.tick?.(ye);let je=ye-et,ut=Math.min(.05,je/1e3||.016);if(et=ye,ae+=ut,!a||!at||document.hidden||(typeof t.visible=="boolean"?!t.visible:ct++%10===0&&!$e())){Mi();return}let st=Qe;Qe=ot(),(Qe!==st||t.walk?.step!==nn)&&(Ln=ye),nn=t.walk?.step,Lr(je),!(u&&ye-Ln>200&&ye-Xt<27)&&(Xt=ye,Ye(!t.sharp||!re)&&yt++)}let Jt=0,nn=0,Ln=0,Xt=0,lt=0,wi=!1,Wt=[];function oi(){if(wi)return;wi=!0;let ye=[],je=ut=>requestAnimationFrame(st=>{ut&&ye.push(st-ut),ye.length<30?je(st):lt=ye.sort((Kt,Ct)=>Kt-Ct)[3]});je(0)}function Lr(ye){if(u||!lt||!(ye>0)||ye>250||Wt.push(ye)<40)return;let je=Wt.sort((st,Kt)=>st-Kt).slice(0,35);Wt.length=0,Jt=je.reduce((st,Kt)=>st+Kt,0)/je.length>Math.max(21,Math.min(lt,34)*1.28)?Jt+1:0,!(Jt<2)&&(u=!0,window.SceneWeak=1)}function qn(){if(!(o||!a||Be)){if(!Lt){if(A)return;A=!0,Ei=!0,Ls();let ye=c;te(ot(),ae),vl().then(()=>{o||!a||ye!==c||(performance.mark("hiwi:primed"),Lt=!0,A=!1,W())});return}Ie(),Be=!0,et=performance.now(),Qe=ot(),Oe=requestAnimationFrame(Ut)}}function Mi(){Be=!1,cancelAnimationFrame(Oe),Oe=0}if(s){let ye=Mi;V=()=>{if(clearTimeout($),$=0,o||!a||!at||document.hidden){ye();return}St()?qn():(ye(),typeof t.visible!="boolean"&&($=setTimeout(V,200)))},document.addEventListener("visibilitychange",V),W=V,Mi=()=>{ye(),o||V()},typeof IntersectionObserver<"u"?(H=new IntersectionObserver(([je])=>{o||(at=je.isIntersecting,at?V():Mi())}),H.observe(e)):(at=!0,V()),M?.addEventListener("sceneprogress",V)}else Qe=1,t.progress=1,Fe=requestAnimationFrame(()=>{Fe=0,Z()}),document.fonts?.ready.then(()=>{o||(He=requestAnimationFrame(()=>{He=0,Ye()}))});function rn(ye){o||(ye.preventDefault(),a=!1,c++,Lt=!1,A=!1,Lo=null,Dn.length=0,Mi())}function ai(){o||(a=!0,Yh(h,Zp(l)),T++,l.shadowMap.needsUpdate=!0,s?W():Ye())}i.addEventListener("webglcontextlost",rn),i.addEventListener("webglcontextrestored",ai),Z(),g.push({step:"post+size",ms:Math.round(performance.now()-v)});let Dr=new cn(1,1),Dn=[],jn=t.prepareLog=[],Ei=!1,Ls=()=>{},Um=new Promise(ye=>{Ls=ye}),Ma=(ye,je=4e3)=>Ei?Promise.resolve():Promise.race([Um,n(ye,je)]);function Ds(ye,je,ut=null){let st=je?null:Dr;if(!ht)return Wc(l,{objects:ye,camera:z,lights:ut,target:st,gap:()=>f?.pauseUntil?f.pauseUntil(()=>Ei,80,160):n(0,0)});let Kt=l.getRenderTarget();l.setRenderTarget(st);try{return l.compileAsync(ye,z,ut)}finally{l.setRenderTarget(Kt)}}function km(){let ye={[hi]:on,[on]:hi,[Vt]:Vt},je=new ft,ut=new Set;return h.traverse(st=>{if(!st.isMesh||!(st.castShadow||st.userData.shadowCaster)||!st.material||Array.isArray(st.material))return;let Kt=st.material,Ct=Kt.shadowSide??ye[Kt.side],hn=[Ct,!!Kt.map,!!st.isInstancedMesh,!!st.instanceColor].join();if(ut.has(hn))return;ut.add(hn);let Fn=new Qo({depthPacking:kh,side:Ct,map:Kt.map||null}),ci=st.isInstancedMesh?new ji(st.geometry,Fn,1):new Xe(st.geometry,Fn);st.instanceColor&&(ci.instanceColor=st.instanceColor),je.add(ci)}),Dn.push(je),je}let gl=null;function $f(ye){let je=new ft;gl||(gl=new Mt(2,2));for(let[ut,st]of fe.programs())st===ye&&je.add(new Xe(gl,ut));return Dn.push(je),je}function zm(ye){ye.traverse(je=>{let ut=je.material?Array.isArray(je.material)?je.material:[je.material]:[];for(let st of ut)l.properties.get(st).currentProgram?.getUniforms()})}function Om(){let ye=new Set;return h.traverse(je=>{let ut=je.material?Array.isArray(je.material)?je.material:[je.material]:[];for(let st of ut){let Kt=[...Object.values(st),...Object.values(st.uniforms||{}).map(Ct=>Ct?.value)];for(let Ct of Kt)Ct?.isTexture&&!Ct.isRenderTargetTexture&&ye.add(Ct)}}),[...ye]}async function Bm(ye){if(re||m)return;let je=new pn,ut=fe?new cn(8,8,{type:Vn}):null;je.matrixWorldAutoUpdate=!1,je.fog=h.fog,je.environment=h.environment;let st=[],Kt=[],Ct=[],hn=new Set,Fn={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(Zt=>{if(Zt.isLight)st.push(Object.create(Zt,Fn));else if((Zt.isMesh||Zt.isPoints||Zt.isLine||Zt.isSprite)&&Zt.material){let cr=Array.isArray(Zt.material)?Zt.material[0]:Zt.material,Fr=[l.properties.get(cr).currentProgram?.id,cr.side,cr.transparent,cr.blending,!!Zt.castShadow].join();(hn.has(Fr)?Ct:Kt).push(Object.create(Zt,Fn)),hn.add(Fr)}});let ci=[];for(let Zt=0;Zt<Kt.length;Zt+=3)ci.push(Kt.slice(Zt,Zt+3));for(let Zt=0;Zt<Ct.length;Zt+=40)ci.push(Ct.slice(Zt,Zt+40));ci.push(null),Jf=ci.length;try{for(let Zt of ci){if(!ye())return;let cr=l.getRenderTarget();l.setRenderTarget(ut);try{Zt?(je.children=[...st,...Zt],l.shadowMap.needsUpdate=!0,l.render(je,z)):(se.update(k,z,I,1),se.scene.traverse(Fr=>{Fr.visible=!0}),l.render(se.scene,se.camera),D=!0)}finally{l.setRenderTarget(cr)}await Ss(l,400),f?.nextGap&&await f.nextGap()}ye()&&!re&&(fe?.render(!0,!0),await Ss(l,400))}finally{je.children=[],ut?.dispose(),l.shadowMap.needsUpdate=!0}}let Jf=0,Lo=null;function vl(){if(Lo)return Lo;let ye=c;return Lo=(async()=>{let je=[...h.children.filter(Ct=>!Ct.isLight).map((Ct,hn)=>[`room${hn}`,()=>Ds(Ct,!fe,h),!0]),["room",()=>Ds(h,!fe)],["hall",()=>Ds(se.scene,!fe)],["shadows",()=>Ds(km(),!1,h)],fe&&["post",()=>Ds($f(!1),!1).then(()=>Ds($f(!0),!0))]].filter(Boolean),ut=[],st=performance.now();for(let[Ct,hn,Fn]of je){if(await Ma(300),o||ye!==c)return!1;let ci=performance.now(),Zt=hn();if(jn.push({step:Ct,sync:Math.round(performance.now()-ci)}),Fn&&ht){ut.push(Zt);continue}await Promise.all(ut.splice(0)),await Zt,jn.push({step:Ct,ms:Math.round(performance.now()-st),programs:l.info.programs?.length})}await Promise.race([se.ready,d(4e3)]);for(let Ct of[h,se.scene,...Dn]){if(await Ma(150,1500),o||ye!==c)return!1;let hn=performance.now();zm(Ct),jn.push({step:"firstUse",ms:Math.round(performance.now()-hn)})}for(let Ct of[...Om(),...se.textures()]){if(await Ma(150,1500),o||ye!==c)return!1;let hn=performance.now();try{Qp(Ct)}catch(Fn){console.warn("HiWi lab: a picture could not be drawn \u2014",Fn)}l.initTexture(Ct),jn.push({step:"texture",ms:Math.round(performance.now()-hn)})}jn.push({step:"textures",programs:l.info.programs?.length}),await Ma(150,1500);let Kt=performance.now();try{await Bm(()=>!o&&a&&ye===c)}catch(Ct){console.warn("HiWi lab: first drawing skipped \u2014",Ct)}return jn.push({step:"firstDrawing",turns:Jf,ms:Math.round(performance.now()-Kt),programs:l.info.programs?.length}),!0})().catch(je=>(o||console.warn("HiWi lab: shader preparation skipped \u2014",je),!1)),Lo}t.hall={onPage:se.onPage,layout:K};let Zf=s?vl():Promise.resolve(!1);s||se.ready.then(()=>Ye()),Zf.then(()=>{ke=!0,pe()});let xl=null;return typeof IntersectionObserver<"u"&&(xl=new IntersectionObserver(ye=>{R=ye[ye.length-1].isIntersecting,R&&oi(),pe()},{rootMargin:`${S*100}% 0px ${y*100}% 0px`}),xl.observe(M||e),window.addEventListener("scroll",ge,{passive:!0})),{warm:Zf,renderer:l,scene:h,camera:z,quality:r,workstation:O,screenRect(){let ye=O.target.preview.mesh,je=e.getBoundingClientRect();ye.geometry.boundingBox||ye.geometry.computeBoundingBox();let ut=ye.geometry.boundingBox;ye.updateWorldMatrix(!0,!1);let st=[ut.min.x,ut.max.x].flatMap(hn=>[ut.min.y,ut.max.y].map(Fn=>new C(hn,Fn,(ut.min.z+ut.max.z)/2).applyMatrix4(ye.matrixWorld).project(z))),Kt=st.map(hn=>je.left+(hn.x*.5+.5)*je.width),Ct=st.map(hn=>je.top+(-hn.y*.5+.5)*je.height);return{x:Math.min(...Kt),y:Math.min(...Ct),width:Math.max(...Kt)-Math.min(...Kt),height:Math.max(...Ct)-Math.min(...Ct)}},stats:()=>({running:Be,inView:at,drawn:yt,dpr:ze,bloom:nt,L:Qe,shadowUpdates:_e,matrixUpdates:F,contextAvailable:a,parked:w,light:u,gap:lt,manualInput:Se.stats()}),tune:({dpr:ye,bloom:je,shadows:ut}={})=>{o||(typeof ye=="number"&&(ze=ye),typeof je=="boolean"&&fe&&(nt=je,fe.setBloom(je)),typeof ut=="boolean"&&(l.shadowMap.enabled=ut,l.shadowMap.needsUpdate=!0,h.traverse(st=>st.material&&(st.material.needsUpdate=!0))),!Z()&&!Be&&(!s||yt>0)&&Ye())},dispose(){o||(o=!0,Mi(),clearTimeout($),Ls(),Dr.dispose(),cancelAnimationFrame(Fe),cancelAnimationFrame(He),rt?.disconnect(),window.removeEventListener("resize",Z),H?.disconnect(),xl?.disconnect(),window.removeEventListener("scroll",ge),clearTimeout(xe),M?.removeEventListener("sceneprogress",V),document.removeEventListener("visibilitychange",V),i.removeEventListener("webglcontextlost",rn),i.removeEventListener("webglcontextrestored",ai),Se.dispose(),t.hall=null,se.dispose(),fe?.dispose(),l.dispose())}}}var xi=gi.clamp,uf=(i,e,t)=>{let n=xi((t-i)/(e-i),0,1);return n*n*(3-2*n)};function cw(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function W0(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function lw(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((o,a)=>Number.isFinite(o)&&Number.isFinite(e.max[a])&&(a===2?e.max[a]>=o:e.max[a]>o))?new dn(new C().fromArray(e.min),new C().fromArray(e.max)):new dn().setFromBufferAttribute(new xt(i.positions,3)),r=n.getCenter(new C),s=n.getSize(new C);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function uw(i,e,t){let n=W0(6270189),r=i.positions,s=i.indices,o=Math.floor(s.length/3),a=new Float64Array(o),c=0;for(let v=0;v<o;v++){let m=s[v*3]*3,p=s[v*3+1]*3,b=s[v*3+2]*3,x=((r[m+1]+r[p+1]+r[b+1])/3-e.center.y)/e.size.y+.5,y=1+2.5*uf(.45,.82,x),S=Math.abs((r[p]-r[m])*(r[b+1]-r[m+1])-(r[p+1]-r[m+1])*(r[b]-r[m]));c+=S*y,a[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new Ke;for(let v=0;v<t;v++){let m=n()*c,p=0,b=o-1;for(;p<b;){let z=p+b>>>1;a[z]<m?p=z+1:b=z}let x=[s[p*3],s[p*3+1],s[p*3+2]],y=Math.sqrt(n()),S=n(),M=[1-y,y*(1-S),y*S],E=0,R=0,w=0,_=0,I=0;for(let z=0;z<3;z++){let j=x[z]*3,q=M[z];E+=r[j]*q,R+=r[j+1]*q,w+=i.colors[j]*q,_+=i.colors[j+1]*q,I+=i.colors[j+2]*q}l.set([E-e.center.x,R-e.center.y,0],v*3),d.setRGB(w,_,I,Ot),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let N=1-xi((R-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,N],v*4)}let g=new Tt;return g.setAttribute("position",new xt(l,3)),g.setAttribute("color",new xt(u,3)),g.setAttribute("aCloud",new xt(h,3)),g.setAttribute("aSeed",new xt(f,4)),g.setDrawRange(0,t),g}var hw=`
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
`,G0=`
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
`;function fw(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new Ke,s=W0(2119680269);for(let a=0;a<e;a++)r.setRGB(i.colors[a*3],i.colors[a*3+1],i.colors[a*3+2],Ot),t.set([r.r,r.g,r.b],a*3),n.set([s(),s(),s(),s()],a*4);let o=new Tt;return o.setAttribute("position",new xt(i.positions,3)),o.setAttribute("color",new xt(t,3)),o.setAttribute("aGroup",new xt(i.groupIds,1)),o.setAttribute("aSeed",new xt(n,4)),o}var dw=`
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
`;function X0({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:o,settle:a}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=cw(),l=new ti({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Ot,l.toneMapping=Ai,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(U,L,k,te)=>{let re=U.getProgramInfoLog(L)||U.getShaderInfoLog(k)||U.getShaderInfoLog(te);throw new Error(`Portrait shader compilation failed: ${re||"unknown driver error"}`)};let u=new pn,h=new Ci(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=U=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(U,h):Promise.resolve(l.compile(U,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),g=c.count,v,m,p,b,x=64,y=0,S=0,M=0,E=!1,R=!1,w=!1,_=!0,I=0,N=!0,z=!1,j=!1,q=0,G=0,ve=0,ee=0,Q=0,J=0,Te=0,Ge=0,Me=[],O=matchMedia("(prefers-reduced-motion: reduce)"),ie=!O.matches,Ee=1e3/(c.low?30:45),me=0,Se=0,Re=0,Le=new ue,qe=new ue,se=!1,de=0,D=!1,We=0;function we(){return!R&&!w&&E&&_&&!document.hidden}function Ae(){return xi(Number(t.exitProgress)||0,0,1)}function fe(){return xi(Number(t.workProgress)||0,0,1)}function nt(U){return t.textEnabled!==!1&&b&&(Number(t.textProgress?.[U])||0)>0&&(Number(t.textOpacity?.[U])||0)<1}function ze(){if(t.workActive)return fe()>0&&fe()<.85;let U=Ae();return U>0?U<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return fe()>0&&(Number(t.workOpacity)||0)<1;let U=Ae();return U>0?U<1:[0,1,2].some(nt)}function T(){return we()&&t.visible&&(ze()||P())}function Y(){if(!T()||!ie)return!1;let U=Number(t.progress)||0;return t.workActive?fe()>0&&fe()<.98:Ae()>0?Ae()<.99:U>.035&&U<.9||[0,1,2].some(L=>nt(L)&&(Number(t.textProgress[L])||0)<.98)}function X(){!I&&we()&&(N&&T()||z||Y())&&(I=requestAnimationFrame(Ie))}function Z(U=!1){if(R)return;let L=t.frame,k=t.viewport,te=t.portal,re=[t.progress,t.visible,t.photoOpacity,t.interactive,L?.x,L?.y,L?.width,L?.height,k?.width,k?.height,te?.x,te?.y,te?.width,te?.height,te?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(he=>[t.textProgress?.[he],t.textOpacity?.[he],t.textOffsets?.[he]?.x,t.textOffsets?.[he]?.y])];(U||re.some((he,Ue)=>he!==Me[Ue]))&&(N=!0),Me=re,T()||(I&&cancelAnimationFrame(I),I=0,ve=0,Se=0,me=0,z=j,de=0,pe()),t.interactive===!1&&pe(),k&&(k.width!==q||k.height!==G)&&K(),X()}function K(){if(R)return;let U=e.getBoundingClientRect(),L=t.viewport,k=Math.max(1,Math.round(L?.width||U.width||window.innerWidth)),te=Math.max(1,Math.round(L?.height||U.height||window.innerHeight));(k!==q||te!==G||l.getPixelRatio()!==d)&&(q=k,G=te,l.setPixelRatio(d),l.setSize(q,G,!1),h.left=-q/2,h.right=q/2,h.top=G/2,h.bottom=-G/2,h.updateProjectionMatrix(),N=!0),X()}function xe(){let U=t.frame||{x:0,y:0,width:q,height:G},L=Number.isFinite(U.x)?U.x:0,k=Number.isFinite(U.y)?U.y:0,te=Math.max(1,Number.isFinite(U.width)?U.width:q),re=Math.max(1,Number.isFinite(U.height)?U.height:G),he=Math.max(v.size.y,v.size.x/(te/re))*.55,Ue=m.material.uniforms;Ue.uTargetScale.value=re/(2*he),Ue.uTargetCenter.value.set(L+te/2-q/2,G/2-k-re/2);let be=t.portal,Ye=be&&[be.x,be.y,be.width,be.height].every(Number.isFinite)&&be.width>0&&be.height>0,Be=Ye?xi(Number(be.mix)||0,0,1):1,Oe=Ye?gi.lerp(be.width,q,Be):q,et=Ye?gi.lerp(be.height,G,Be):G,ct=Ye?be.x*(1-Be):0,at=Ye?be.y*(1-Be):0;Ue.uViewport.value.set(Oe,et),Ue.uFieldCenter.value.set(ct+Oe/2-q/2,G/2-at-et/2);let yt=t.exitTarget||{x:q/2,y:G/2};Ue.uExitTarget.value.set(yt.x-q/2,G/2-yt.y);let ht=t.workOrigin||{x:q/2,y:G/2,width:q*.4,height:G*.3};Ue.uWorkOrigin.value.set(ht.x+ht.width/2-q/2,G/2-ht.y-ht.height/2,ht.width,ht.height);let Lt=t.workOffset||{x:q/2,y:G/2},A=b?.groupBounds?.[3]||{width:1,height:1};if(Ue.uWorkTarget.value.set(Lt.x+A.width/2-q/2,G/2-Lt.y-A.height/2),p){let W=p.material.uniforms;W.uCanvas.value.set(q,G),W.uFieldCenter.value.copy(Ue.uFieldCenter.value),W.uFieldSize.value.copy(Ue.uViewport.value),W.uExitTarget.value.copy(Ue.uExitTarget.value),W.uWorkOrigin.value.copy(Ue.uWorkOrigin.value),W.uTextProgress.value.set(...[0,1,2].map(H=>xi(Number(t.textProgress?.[H])||0,0,1)),fe()),W.uTextOpacity.value.set(...[0,1,2].map(H=>xi(Number(t.textOpacity?.[H])||0,0,1)),xi(Number(t.workOpacity)||0,0,1)),W.uTextOffsets.value.forEach((H,$)=>{let V=$===3?Lt:t.textOffsets?.[$];H.set(Number(V?.x)||0,Number(V?.y)||0)})}}function ke(){l.setViewport(0,0,q,G),l.clear(!0,!1,!1),j=!1,z=!1,Te=0}function Pe(){t.noAdapt||J>=2||(g=Math.max(2400,Math.floor(g*.72)),m.geometry.setDrawRange(0,g),d=Math.max(.8,d-.2),J++,K(),ee=0)}function Ie(U){if(I=0,!we()){ve=0,Se=0,me=0;return}if(!T()){z&&ke(),N=!1,ve=0,Se=0,me=0;return}let L=Y(),k=N;if(!k&&(!L||U<me-.5)){L&&X();return}let te=Se?Math.min(.06,Math.max(0,(U-Se)/1e3)):0;Se=U,L&&(Re+=te),D&&U>=We&&(D=!1),Le.lerp(qe,1-Math.exp(-te*14));let re=D&&L&&t.interactive!==!1?1:0;de+=(re-de)*(1-Math.exp(-te*(re?14:4.3))),de<.001&&!re&&(de=0);let he=xi(Number(t.progress)||0,0,1),Ue=t.workActive||Ae()>0?1:1-xi(Number(t.photoOpacity)||0,0,1),be=m.material.uniforms;if(be.uProgress.value=he,be.uPixelRatio.value=d,be.uOpacity.value=Ue,be.uTime.value=Re,be.uMotionStrength.value=ie?t.workActive||Ae()>0?1:uf(.035,.12,he)*(1-uf(.74,.9,he)):0,be.uPointer.value.copy(Le),be.uPointerStrength.value=de,be.uExitProgress.value=Ae(),be.uWorkProgress.value=fe(),be.uWorkMode.value=t.workActive?1:0,m.visible=ze(),m.geometry.setDrawRange(0,t.workActive?Math.min(g,c.low?280:480):g),p){let ct=p.material.uniforms;ct.uTime.value=Re,ct.uPixelRatio.value=d,ct.uMotionStrength.value=ie?1:0,ct.uPointerStrength.value=de,ct.uPointer.value.copy(Le),ct.uExitProgress.value=Ae(),ct.uWorkMode.value=t.workActive?1:0,p.visible=P()}xe();let Ye=performance.now();ke();try{l.render(u,h)}catch(ct){oe(),o?.(ct);return}Te=l.info.render.calls,j=m.visible||!!p?.visible,Q++,N=!1;let Be=U-ve,Oe=performance.now()-Ye,et=k?1e3/60:Ee;ve&&Be<150&&(L||Math.abs(he-Ge)>5e-4)&&(ee=Be>et*1.8||Oe>20?ee+1:Math.max(0,ee-2),ee>=18&&Pe()),ve=U,Ge=he,me=k||!me?U+Ee:Math.max(me+Ee,U+1),(N||L)&&X()}function ge(U){return!!U?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function pe(){D=!1,We=0}function rt(U,L,k,te=!1){if(!Y()||t.interactive===!1||ge(U.target)){pe();return}qe.set(L-q/2,G/2-k),(!se||de<.001)&&Le.copy(qe),se=!0,D=!0,We=te?1/0:performance.now()+700,N=!0,X()}function Qe(U){if(U.isPrimary===!1||U.pointerType==="mouse"&&U.buttons>1){pe();return}rt(U,U.clientX,U.clientY,U.pointerType==="touch")}function ae(U){!U.relatedTarget&&U.pointerType!=="touch"&&pe()}function Ce(U){if(U.touches.length!==1){pe();return}let L=U.touches[0];rt(U,L.clientX,L.clientY,!0)}function Ve(){ie=!O.matches,pe(),de=0,Se=0,me=0,Z(!0)}function Je(){ve=0,Z(!0)}function B(U){U.preventDefault(),w=!0,Z(),o?.(new Error("Portrait WebGL context was lost"))}function Ne(){w=!1,Z(!0)}window.addEventListener("pointermove",Qe,{passive:!0}),window.addEventListener("pointerdown",Qe,{passive:!0}),window.addEventListener("pointerup",pe,{passive:!0}),window.addEventListener("pointercancel",pe,{passive:!0}),window.addEventListener("pointerout",ae,{passive:!0}),window.addEventListener("touchstart",Ce,{passive:!0}),window.addEventListener("touchmove",Ce,{passive:!0}),window.addEventListener("touchend",pe,{passive:!0}),window.addEventListener("touchcancel",pe,{passive:!0}),window.addEventListener("blur",pe),O.addEventListener?O.addEventListener("change",Ve):O.addListener(Ve),document.addEventListener("visibilitychange",Je),i.addEventListener("webglcontextlost",B),i.addEventListener("webglcontextrestored",Ne);let ce=typeof ResizeObserver<"u"?new ResizeObserver(K):null;ce?.observe(e),ce||window.addEventListener("resize",K);let _e=typeof IntersectionObserver<"u"?new IntersectionObserver(U=>{_=U.some(L=>L.isIntersecting),Z(!0)}):null;_e?.observe(i),K();let F=Promise.resolve().then(()=>n??s?.(r)).then(async U=>{if(R)throw new Error("Portrait was disposed before loading finished");if(!U?.positions?.length||U.positions.length%3||!U.indices?.length||U.indices.length%3||U.colors?.length!==U.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=lw(U),M=U.indices.length/3;let L=uw(U,v,c.count),k=l.getContext();if(x=k.getParameter(k.ALIASED_POINT_SIZE_RANGE)[1],m=new Hn(L,new gt({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:x},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new ue},uWorkTarget:{value:new ue},uWorkOrigin:{value:new wt},uTargetCenter:{value:new ue},uViewport:{value:new ue(q,G)},uFieldCenter:{value:new ue},uPointer:{value:new ue}},vertexShader:hw,fragmentShader:G0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),m.frustumCulled=!1,u.add(m),K(),xe(),await f(u),await a?.(),R)throw new Error("Portrait was disposed before shader preparation finished");return ke(),l.render(u,h),E=!0,Z(!0),le}).catch(U=>{throw R||(oe(),o?.(U)),U});async function ne(U){if(await F,R)throw new Error("Portrait has been disposed");if(!U?.positions?.length||U.positions.length%3||U.colors?.length!==U.positions.length||U.groupIds?.length!==U.positions.length/3||U.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let L=++S,k=c.low?1800:4e3;if(U.groupIds.length>k)throw new Error(`Text targets exceed the ${k}-point device budget`);let te=fw(U),re=new gt({uniforms:{uTextProgress:{value:new wt},uTextOpacity:{value:new wt(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new ue)},uTextBounds:{value:U.groupBounds.map(be=>new ue(be.width,be.height))},uCanvas:{value:new ue(q,G)},uFieldCenter:{value:new ue},uFieldSize:{value:new ue(q,G)},uExitTarget:{value:new ue},uWorkOrigin:{value:new wt},uPointer:{value:new ue},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:x},uOpacity:{value:1}},vertexShader:dw,fragmentShader:G0,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),he=new Hn(te,re);he.frustumCulled=!1,he.visible=!1;let Ue=new pn;Ue.add(he);try{if(he.visible=!0,await f(Ue),he.visible=!1,await a?.(),R)throw new Error("Portrait disposed while preparing text")}catch(be){throw Ue.remove(he),te.dispose(),re.dispose(),be}return Ue.remove(he),L!==S?(te.dispose(),re.dispose(),U.groupBounds):(u.add(he),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=he,b=U,y=U.groupIds.length,xe(),Z(!0),U.groupBounds)}function De(){let U=xi(Number(t.progress)||0,0,1),L=xi(Number(t.photoOpacity)||0,0,1),k=t.visible?t.workActive?"work-title":Ae()>0&&Ae()<1?"intro-disintegration":P()&&L===1?"text-assembly":L===1?"photo":U<=.005?"waiting":U<.58?"rising-stars":U<.9?"face-assembly":U<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:E,visible:!!t.visible,running:!!I,particles:g,textParticles:y,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:b?.groupBounds.map(te=>te.count)||[],textProgress:[0,1,2].map(te=>Number(t.textProgress?.[te])||0),textOpacity:[0,1,2].map(te=>Number(t.textOpacity?.[te])||0),exitProgress:Ae(),workActive:!!t.workActive,workProgress:fe(),workOpacity:xi(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:Te,renderedFrames:Q,qualityReductions:J,sourceTriangles:M,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:Y()&&t.interactive!==!1,motionActive:Y(),motionEnabled:ie,ambientFps:c.low?30:45,motionTime:Re,pointerStrength:de,pointerActive:D,portalFramed:!!t.portal,progress:U,photoOpacity:L,phase:k}}function oe(){R||(R=!0,I&&cancelAnimationFrame(I),I=0,ce?.disconnect(),_e?.disconnect(),window.removeEventListener("resize",K),window.removeEventListener("pointermove",Qe),window.removeEventListener("pointerdown",Qe),window.removeEventListener("pointerup",pe),window.removeEventListener("pointercancel",pe),window.removeEventListener("pointerout",ae),window.removeEventListener("touchstart",Ce),window.removeEventListener("touchmove",Ce),window.removeEventListener("touchend",pe),window.removeEventListener("touchcancel",pe),window.removeEventListener("blur",pe),O.removeEventListener?O.removeEventListener("change",Ve):O.removeListener(Ve),document.removeEventListener("visibilitychange",Je),i.removeEventListener("webglcontextlost",B),i.removeEventListener("webglcontextrestored",Ne),m?.geometry.dispose(),m?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let le={ready:F,update:Z,resize:K,setTextTargets:ne,stats:De,dispose:oe};return le}var il=new Map,pw=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function mw(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],o=r[1]<=e,a=s[1]<=e;if(o!==a){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}a&&t.push(s.slice())}return t}function gw(i,e=1.25){let t=i.map((o,a)=>{let c=i[(a+i.length-1)%i.length],l=i[(a+1)%i.length],u=Math.hypot(o[0]-c[0],o[1]-c[1]),h=Math.hypot(l[0]-o[0],l[1]-o[1]),f=Math.min(e,u*.35,h*.35);return{point:o,enter:o.map((d,g)=>d+(c[g]-d)*f/u),leave:o.map((d,g)=>d+(l[g]-d)*f/h)}}),n=[],r=o=>o.map(a=>Number(a.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:o,enter:a,leave:c}of t){s.push(`L${r(a)}Q${r(o)} ${r(c)}`),n.push(a);for(let l of[.25,.5,.75,1])n.push(o.map((u,h)=>(1-l)**2*a[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var Y0=gw(pw),K0=mw(Y0.samples,700),or={left:150,top:37,width:662.9574468085107,height:663},{left:$0,top:J0}=or,q0=K0.map(([i,e])=>[(i-$0)/or.width,(e-J0)/or.height]),vw=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${Y0.path}"/></svg>`,xw=`url("data:image/svg+xml,${encodeURIComponent(vw)}")`,hf=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:or,sourceContour:K0,normalizedContour:q0,maskImage:xw,aspect:or.width/or.height,clipPath:`polygon(${q0.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/or.width*100).toFixed(6)}%`,height:`${(941/or.height*100).toFixed(6)}%`,left:`${(-$0/or.width*100).toFixed(6)}%`,top:`${(-J0/or.height*100).toFixed(6)}%`}});function ga(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function bw(i,e){return e?e.aborted?Promise.reject(ga(e)):new Promise((t,n)=>{let r=()=>n(ga(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function yw(i){if(il.has(i.href))return il.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let o=atob(s.data),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(a.buffer)}catch(o){n(o)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return il.set(i.href,e),e.catch(()=>il.delete(i.href)),e}function j0(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let o=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),a=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(o.some((d,g)=>!Number.isFinite(d)||!Number.isFinite(a[g])||a[g]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let g=d%3;c[d]=o[g]+t.getUint16(f,!0)/65535*(a[g]-o[g]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:o,max:a},presentation:hf,kind:"photo-depth-approximation"}}async function Z0({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw ga(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await bw(yw(u),i);if(i?.aborted)throw ga(i);return j0(h,{textureUrl:s})}let a=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!a.ok)throw new Error(`Portrait asset unavailable (${a.status}).`);let c=await a.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw ga(i);return j0(c,{textureUrl:s})}function _w(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ww(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function Mw(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function Ew(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,o=t.height/r,a=3,c=Math.min(1,4096/(n+a*2),4096/(r+a*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+a*2)*c)),l.height=Math.max(1,Math.ceil((r+a*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let b=getComputedStyle(p);if(b.display==="none")continue;u.font=`${b.fontStyle} ${b.fontWeight} ${b.fontSize} ${b.fontFamily}`,u.fillStyle=b.color;let x=u.measureText("Hg"),y=parseFloat(b.fontSize)||16,S=x.fontBoundingBoxAscent??x.actualBoundingBoxAscent??y*.8,M=x.fontBoundingBoxDescent??x.actualBoundingBoxDescent??y*.2;for(let E=0;E<d.length;){let w=d.textContent.codePointAt(E)>65535?2:1,_=d.textContent.slice(E,E+w);f.setStart(d,E),f.setEnd(d,E+w);let I=f.getBoundingClientRect();if(E+=w,!_.trim()||I.width<=0||I.height<=0)continue;let N=(I.left-t.left)/s,z=(I.top-t.top)/o,j=I.height/o,q=z+(j-S-M)*.5+S;u.fillText(Mw(_,b),N+a,q+a)}}f.detach?.();let g=u.getImageData(0,0,l.width,l.height).data,v=[],m=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=m)for(let b=0;b<l.width;b+=m){let x=(p*l.width+b)*4;g[x+3]<80||v.push([(b+.5)/c-a,(p+.5)/c-a,g[x]/255,g[x+1]/255,g[x+2]/255])}return{group:e,width:n,height:r,candidates:v,color:ww(getComputedStyle(i).color)}}async function Q0(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,m)=>Ew(i[m],m)),s=r.reduce((v,m)=>v+(m?.candidates.length||0),0),o=r.map(v=>Math.sqrt(v?.candidates.length||0)),a=o.reduce((v,m)=>v+m,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=_w(2119695054);r.forEach((v,m)=>{if(!v?.candidates.length||!u)return;let p=o.slice(m).reduce((x,y)=>x+y,0),b=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*o[m]/p)):0);for(let x=0;x<b;x++){let y=Math.min(v.candidates.length-1,Math.floor((x+h())*v.candidates.length/b));l.push({group:m,value:v.candidates[y]})}c[m].count=b,u-=b});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),g=new Float32Array(l.length);return l.forEach(({group:v,value:m},p)=>{f.set([m[0],m[1],0],p*3),d.set(m.slice(2,5),p*3),g[p]=v}),{positions:f,colors:d,groupIds:g,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:a}}var ar=class extends Er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Jr.extractUrlBase(e);o=Jr.resolveURL(l,this.path)}else o=Jr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new la(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rm){try{o[Ht.KHR_BINARY_GLTF]=new Df(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Ht.KHR_MATERIALS_UNLIT:o[h]=new gf;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ff(s,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[h]=new Nf;break;case Ht.KHR_MESH_QUANTIZATION:o[h]=new Uf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Sw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ke(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Gn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Jn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fi(u),l.distance=h;break;case"spot":l=new $r(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Rr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},gf=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let r=[];e.color=new Ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Ot))}return Promise.all(r)}},vf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},yf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(a[0],a[1],a[2],Gn),Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(a[0],a[1],a[2],Gn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Cf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pf=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},If=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Lf=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ki.TRIANGLES&&l.mode!==ki.TRIANGLE_STRIP&&l.mode!==ki.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let v=new _t,m=new C,p=new Bn,b=new C(1,1,1),x=new ji(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,v.compose(m,p,b));for(let y in c)if(y==="_COLOR_0"){let S=c[y];x.instanceColor=new er(S.array,S.itemSize,S.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);un.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},rm="glTF",va=12,em={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-va,s=new DataView(e,va),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===em.JSON){let l=new Uint8Array(e,va+o,a);this.content=n.decode(l)}else if(c===em.BIN){let l=va+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ff=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=zf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Eo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let g in d.attributes){let v=d.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(d)},a,l,Gn,f)})})}},Nf=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uf=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},rl=class extends jr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,v=g-l,m=-2*d+3*f,p=d-f,b=1-m,x=p-f+h;for(let y=0;y!==a;y++){let S=o[v+y+a],M=o[v+y+c]*u,E=o[g+y+a],R=o[g+y]*u;s[y]=b*S+x*M+m*E+p*R}return s}},Tw=new Bn,kf=class extends rl{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Tw.fromArray(s).normalize().toArray(s),s}},ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tm={9728:On,9729:Cn,9984:Ch,9985:Wo,9986:Ks,9987:zn},nm={33071:gr,33648:gs,10497:qi},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Aw={CUBICSPLINE:void 0,LINEAR:lo,STEP:co},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new An({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:hi})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Rr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cw(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Pw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Iw(i){let e,t=i.extensions&&i.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=i.indices+":"+pf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+pf(i.targets[n]);return e}function pf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Of(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Dw=new _t,Bf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Dc(this.options.manager):this.textureLoader=new Fc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new la(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Rs(s,a,r),Rr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Jr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=ff[r.type],a=Eo[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new xt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=ff[r.type],l=Eo[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,v,m;if(d&&d!==h){let p=Math.floor(f/d),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,x=t.cache.get(b);x||(v=new l(a,p*d,r.count*d/u),x=new ea(v,d/u),t.cache.add(b,x)),m=new ta(x,c,f%d/u,g)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),m=new xt(v,c,g);if(r.sparse!==void 0){let p=ff.SCALAR,b=Eo[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,S=new b(o[1],x,r.sparse.count*p),M=new l(o[2],y,r.sparse.count*c);a!==null&&(m=new xt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=S.length;E<R;E++){let w=S[E];if(m.setX(w,M[E*c]),c>=2&&m.setY(w,M[E*c+1]),c>=3&&m.setZ(w,M[E*c+2]),c>=4&&m.setW(w,M[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=tm[f.magFilter]||Cn,u.minFilter=tm[f.minFilter]||zn,u.wrapS=nm[f.wrapS]||qi,u.wrapT=nm[f.wrapT]||qi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==On&&u.minFilter!==Cn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new _n(v);m.needsUpdate=!0,f(m)}),t.load(Jr.resolveURL(h,s.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Rr(h,o),h.userData.mimeType=o.mimeType||Lw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _s,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bs,Qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return An}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let h=r[Ht.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ke(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Gn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Vt);let u=s.alphaMode||df.OPAQUE;if(u===df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===df.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ue(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==zt){let h=s.emissiveFactor;a.emissive=new Ke().setRGB(h[0],h[1],h[2],Gn)}return s.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ot)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Rr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Rs(r,h,s),h})}createUniqueName(e){let t=an.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return im(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Iw(l),h=r[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=im(new Tt,l,t),r[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Rw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let v=u[d],m=o[d],p,b=l[d];if(m.mode===ki.TRIANGLES||m.mode===ki.TRIANGLE_STRIP||m.mode===ki.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new gc(v,b):new Xe(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ki.TRIANGLE_STRIP?p.geometry=ef(p.geometry,zc):m.mode===ki.TRIANGLE_FAN&&(p.geometry=ef(p.geometry,ha));else if(m.mode===ki.LINES)p=new ys(v,b);else if(m.mode===ki.LINE_STRIP)p=new fo(v,b);else if(m.mode===ki.LINE_LOOP)p=new yc(v,b);else if(m.mode===ki.POINTS)p=new Hn(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Pw(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Rr(p,s),m.extensions&&Rs(r,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Rs(r,h[0],s),h[0];let f=new ft;s.extensions&&Rs(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(gi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ci(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Rr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new _t;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vc(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],g=r.samplers[d.sampler],v=d.target,m=v.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,b=r.parameters!==void 0?r.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let b=0,x=f.length;b<x;b++){let y=f[b],S=d[b],M=g[b],E=v[b],R=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let w=n._createAnimationTracks(y,S,M,E,R);if(w)for(let _=0;_<w.length;_++)p.push(w[_])}return new Lc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Dw)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new na:l.length>1?u=new ft:l.length===1?u=l[0]:u=new un,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Rr(u,s),s.extensions&&Rs(n,u,s),s.matrix!==void 0){let h=new _t;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new ft;n.name&&(s.name=r.createUniqueName(n.name)),Rr(s,n),n.extensions&&Rs(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof Qn||f instanceof _n)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];rs[s.path]===rs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(rs[s.path]){case rs.weights:l=_r;break;case rs.rotation:l=wr;break;case rs.position:case rs.scale:l=Mr;break;default:n.itemSize===1?l=_r:l=Mr;break}let u=r.interpolation!==void 0?Aw[r.interpolation]:lo,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+rs[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Of(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof wr?kf:rl;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Fw(i,e,t){let n=e.attributes,r=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let u=Of(Eo[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new C,c=new C;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let v=Of(Eo[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new fi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function im(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=zf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return kt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),Rr(i,e),Fw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Cw(i,e.targets,t):i})}var sm=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,o=WebAssembly.instantiate(a(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function a(p){for(var b=new Uint8Array(p.length),x=0;x<p.length;++x){var y=p.charCodeAt(x);b[x]=y>96?y-97:y>64?y-39:y+4}for(var S=0,x=0;x<p.length;++x)b[S++]=b[x]<60?n[b[x]]:(b[x]-60)*64+b[++x];return b.buffer.slice(0,S)}function c(p,b,x,y,S,M){var E=s.exports.sbrk,R=x+3&-4,w=E(R*y),_=E(S.length),I=new Uint8Array(s.exports.memory.buffer);I.set(S,_);var N=p(w,x,y,_,S.length);if(N==0&&M&&M(w,R,y),b.set(I.subarray(w,w+x*y)),E(w-E(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(x){var y=x.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function g(p){for(var b="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),x=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(x),S=0;S<p;++S)h[S]=d(y);URL.revokeObjectURL(y)}function v(p,b,x,y,S){for(var M=h[0],E=1;E<h.length;++E)h[E].pending<M.pending&&(M=h[E]);return new Promise(function(R,w){var _=new Uint8Array(x),I=f++;M.pending+=p,M.requests[I]={resolve:R,reject:w},M.object.postMessage({id:I,count:p,size:b,source:_,mode:y,filter:S},[_.buffer])})}function m(p){o.then(function(){var b=p.data;try{var x=new Uint8Array(b.count*b.size);c(s.exports[b.mode],x,b.count,b.size,b.source,s.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:b.id,count:b.count,action:"reject",value:y})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,b,x,y,S){c(s.exports.meshopt_decodeVertexBuffer,p,b,x,y,s.exports[l[S]])},decodeIndexBuffer:function(p,b,x,y){c(s.exports.meshopt_decodeIndexBuffer,p,b,x,y)},decodeIndexSequence:function(p,b,x,y){c(s.exports.meshopt_decodeIndexSequence,p,b,x,y)},decodeGltfBuffer:function(p,b,x,y,S,M){c(s.exports[u[S]],p,b,x,y,s.exports[l[M]])},decodeGltfBufferAsync:function(p,b,x,y,S){return h.length>0?v(p,b,x,u[y],l[S]):o.then(function(){var M=new Uint8Array(p*b);return c(s.exports[u[y]],M,p,b,x,s.exports[l[S]]),M})}}})();var xa=new C(1,0,0),om=new C(0,1,0),Nw=i=>Math.min(1,Math.max(0,i)),Uw=i=>{let e=Nw(i);return e*e*e*(e*(6*e-15)+10)},ss=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===xa?r:-r,[-s[0],s[1],s[2]]])]]],kw=[[1,[[0,.5],[0,.6,.1],[[xa,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...ss(20,21,[[.16,.62],[.1,.02,.36]]),...ss(12,13,[[.1,.62],[.66,0,.04],[[xa,.9,[.75,.375,1.3]],[om,.22,[.75,.375,1.3]]]]),...ss(14,15,[[.2,.72],[.62,0,-.04],[[xa,.9,[.75,.375,-1.51]]]]),...ss(16,17,[[.2,.7],[.27,0,.02]]),...ss(18,19,[[.28,.78],[.25,0,-.02]]),...ss(10,11,[[.2,.68],[.27,.05,.1]]),...ss(2,3,[[.16,.7],[.5,.02,0],[[om,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[xa,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...ss(22,23,[[.26,.72],[.07,.02,-.24]])],zw=new C(0,Math.sin(.275),-Math.cos(.275)),am=[24,[.419,.961,.423]],Ow=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,sl=30,Bw=.7;function cm(){let i=Array.from({length:sl},()=>new wt(0,0,0,1)),e=Array.from({length:sl},()=>new C),t=new Bn,n=new Bn,r=new C,s=new C,o=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},a=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,g=[]]]of kw){let v=c<=0?0:Uw((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[m,p,b]of g)o(m,p*v,b);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}a(u)}t.identity(),s.set(0,0,0),l&&o(zw,Ow(l),am[1]),a(am[0])}}}var lm=`
attribute vec2 _part; uniform vec4 uTurn[${sl}]; uniform vec3 uMove[${sl}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${Bw.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var um=`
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
`,hm=`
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
`,fm=`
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
`;var dm=`
uniform vec4 uLayer; uniform vec3 uWet;
flat varying vec3 vCorner;   // (the same for a whole triangle)
float along(vec3 p) { return p.z + 0.32 * (p.y - 0.7) + 0.12 * abs(p.x); }   // (raked as the windscreen is, and swept back a little)
vec4 passed(vec3 p) { float s = along(p), w = 0.7 * fwidth(s) + 0.0004; return smoothstep(-w, w, vec4(s) - uLayer); }
bool layered() { return uLayer.x < 4.0 && uLayer.w > -4.0; }
vec3 facet(vec3 p) { vec3 f = normalize(cross(dFdx(p), dFdy(p))); return dot(f, cameraPosition - p) < 0.0 ? -f : f; }
`,Hf=`
  { vec3 f_ = facet(vSpot); if (layered()) {
    vec4 on_ = passed(vHome); float bare = on_.x * (1.0 - on_.z);
    // (each turned by a hair, and its own shade of the metal, so that one tells it from the next)
    vec3 own = fract(sin(vec3(dot(vCorner, vec3(127.1, 311.7, 74.7)), dot(vCorner, vec3(269.5, 183.3, 246.1)), dot(vCorner, vec3(113.5, 271.9, 124.6))) * 7.0 + dot(floor(f_ * 60.0 + 0.5), vec3(0.37, 0.71, 0.13))) * 43758.5453);
    normal = normalize(mix(normal, (viewMatrix * vec4(normalize(f_ + (own - 0.5) * 0.16), 0.0)).xyz, step(0.5, bare)));
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.31, 0.33) * (0.55 + 0.9 * own.x), bare); metalnessFactor = mix(metalnessFactor, 0.72, bare); roughnessFactor = mix(roughnessFactor, 0.42, bare);
  } }`,pm=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var Hw=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],Vw=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function mm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:Hw.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),g=u*u;return new C(u*(.92+.14*d),f-g*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:Vw.map(([h,f,d])=>new C(f*u,d,h))});let n=210,r=[],s=[],o=[],a=[];t.forEach((u,h)=>{let f=new Ii(u.at,!1,"centripetal"),d=new C,g=new C,v=r.length/3,m=0,p=new C;for(let b=0;b<=n;b++){f.getPoint(b/n,d),f.getTangent(b/n,g),b&&(m+=d.distanceTo(p)),p.copy(d);for(let x of[-1,1])r.push(d.x,d.y,d.z),s.push(g.x,g.y,g.z,x),o.push(m,h,Math.max(0,u.tear-d.z),u.wide);if(b){let x=v+b*2;a.push(x-2,x-1,x,x-1,x+1,x)}}});let c=new Tt;c.setAttribute("position",new mt(r,3)),c.setAttribute("along",new mt(s,4)),c.setAttribute("shape",new mt(o,4)),c.setIndex(a);let l=new Xe(c,new gt({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:ln,side:Vt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var Cs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>{let n=Cs((t-i)/(e-i));return n*n*(3-2*n)},tn=(i,e,t)=>i+(e-i)*t,Gt=(i,e,t)=>new C(i,e,t),xm=(i,e,t,n,r,s)=>({at:Gt(i,e,t),to:Gt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Cr={...xm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},Ps={...xm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},Vf=.012,Gw=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],ol={at:Gt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},Gf=[[0,Cr.at,Cr.to,[1,0,0],[1,0,0]],[.03,Cr.at,Cr.to,[1,0,0],[1,0,0]],[.12,Gt(1,.8,5.75),Gt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Gt(1.75,.92,4.5),Gt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Gt(2.1,1.1,2.95),Gt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Gt(2.22,1.13,2.83),Gt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Gt(3.7,1.35,3.15),Gt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Gt(4.15,1.75,2.75),Gt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Gt(4.6,1.6,.9),Gt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Gt(3.35,1.35,-4),Gt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Gt(2.2,1.6,-5),Gt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Gt(2.7,1.22,-2.5),Gt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Gt(1.02,1.2,-1.28),Gt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,Gt(.36,1.2,-1.1),Gt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,Gt(.12,1.15,-.84),Gt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,Ps.at,Ps.to,[1,0,0],[1,0,0]],[1,Ps.at,Ps.to,[1,0,0],[1,0,0]]],bm=[[.185,.365,.209],[.4,.6,.139],[.655,.785,.165,[.738,.755]]],al=[.212,.24],gm=[...bm,[.976,.9935,.044]];function cl(i){let e=Gf.length,t=Gf.map(s=>s[0]),n=Gf.map(s=>Array.isArray(s[i])?Gt(...s[i]):s[i]),r=n.map((s,o)=>{if(o<2||o>=e-2)return Gt(0,0,0);let a=t[o]-t[o-1],c=t[o+1]-t[o],l=n[o].clone().sub(n[o-1]).divideScalar(a),u=n[o+1].clone().sub(n[o]).divideScalar(c);return l.multiplyScalar(c/(a+c)).add(u.multiplyScalar(a/(a+c)))});return(s,o)=>{let a=0;for(;a<e-2&&s>t[a+1];)a++;let c=t[a+1]-t[a],l=Cs((s-t[a])/c),u=l*l,h=u*l;return o.set(0,0,0).addScaledVector(n[a],2*h-3*u+1).addScaledVector(r[a],(h-2*u+l)*c).addScaledVector(n[a+1],3*u-2*h).addScaledVector(r[a+1],(h-u)*c)}}var Ww=cl(1),Xw=cl(2),qw=cl(3),jw=cl(4),ym=`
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
}`,Xf=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,Yw=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${ym}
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
${Xf}
${dm}`,Kw=`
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
`,$w={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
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
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},Jw=Rt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),Zw=new Set(["body","paint","tail","logo","lamp"]);function Wf(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+lm).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+Yw+(t==="paint"?um:"")).replace("#include <envmap_physical_pars_fragment>",Jw).replace("#include <normal_fragment_maps>",t==="weave"?Kw:"#include <normal_fragment_maps>"+(t==="paint"?Hf+hm:t==="body"&&i.isMeshStandardMaterial?Hf:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Rt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?fm:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${$w[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${Zw.has(t)?pm(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var Qw=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],e2=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function vm(i,e,t,n=0){let r=new pn;r.background=new Ke(n,n,n);for(let[a,c,l,u,h,f,d=15263976]of e){let g=new Xe(new Mt(a,c),new zt({color:new Ke(d).multiplyScalar(f),side:Vt}));g.position.set(l,u,h),g.lookAt(0,0,0),r.add(g)}let s=new ei(i),o=s.fromScene(r,t).texture;return s.dispose(),r.traverse(a=>{a.geometry?.dispose(),a.material?.dispose()}),o}function _m({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:o,settle:a=()=>Promise.resolve()}){let c=new ti({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=mi;let l=new pn,u=new Yt(40,1,.03,30),h=!1,f=!1,d=0,g=e.progress,v=0,m=!1,p=!0,b=1,x=1,y=1,S=0,M=!0,E=!0,R=(L,k,te=0,re={})=>new An({color:L,roughness:k,metalness:te,...re}),w=(L,k)=>new zt({color:new Ke(L).multiplyScalar(k),toneMapped:!1}),_={uBeam:{value:new wt(3,1,9,1.8)},uFlank:{value:new ue(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new wt(0,0,1,1)},uFoot:{value:new ue(-1e5,1)},uTint:{value:new C(1,1,1)},uFlake:{value:.008},uLayer:{value:new wt(9,9,9,9)},uWet:{value:new C(9,9,0)},uBar:{value:new ue(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new ue(0,0)},uAir:{value:new wt(9,9,0,0)}},I=cm();I.pose(0,0),_.uTurn.value=I.turns,_.uMove.value=I.moves;let N=[],z=0,j=0,q=0,G=0,ve=L=>50+70*pt(.698,.742,L),ee=L=>(50*pt(.665,.698,L)+ve(L)-50)*(1-pt(.87,.95,L)),Q={carbon:R(526344,.28,.3,{side:Vt}),trim:R(460551,.5,.1,{side:Vt}),metal:R(9671571,.26,1,{side:Vt}),rim:R(2302756,.3,.85,{side:Vt}),tyre:R(328965,.85,0,{side:Vt}),caliper:R(7999247,.4,.2),glass:R(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Vt}),brow:R(723982,.22,.2),lens:R(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:R(855310,.46,.1),alloy:R(7829884,.42,.95),under:R(1118739,.55,.6)},J=(L,k)=>{for(let te of Object.values(k))Wf(te,_,L),te.side=Vt;return k};J("body",Q),Object.assign(Q,J("paint",{paint:R(789516,.2,.55)}),J("tail",{tail:w(16777215,1)})),Q.halo=w(15004671,1),J("lamp",{halo:Q.halo});let Te=J("cabin",{cabin:R(855309,.6),leather:R(921102,.52),soft:R(657930,.8),gloss:R(657930,.36),steel:R(8158332,.3,1),mirror:R(1052690,.35,.6),stitch:R(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(Te,J("weave",{weave:R(1184275,.32,.35)}),J("sign",{symbols:new zt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(Q,Te,J("light",{needle:w(14689818,1)}),J("strip",{strip:w(16722460,1)}));let Ge=new Fi(15332095,0,3,2);Ge.position.set(0,.55,2.7);let Me=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let L of[-.5,-.28,.42])Me.push([14688026,.012,.42,L,.88,.24]);for(let[L,k,te,re,he,Ue]of Me){let be=new Fi(L,k,te,2);be.position.set(re,he,Ue),l.add(be)}l.add(Ge);let O=Gt(0,0,0),ie=Gt(0,0,0),Ee=Gt(1,0,0);function me(L){let k=e.source,te=e.target,re=x>b;Ww(L,O),Xw(L,ie);let he=pt(.06,re?.24:.2,L)*(1-pt(.775,.84,L)),Ue=pt(.17,.245,L)*(1-pt(.315,.4,L)),be=1+(re?.42:.12)*he*(1-Ue);(re?jw:qw)(L,Ee),Ee.z+=b<600&&re?.11*Cs((2-x/b)/.3,0,1.5):x<500?.07:0;let Ye=(re?b*1.02:Math.min(x*1.3,b*.8))*Ee.x,Be=pt(.03,re?.24:.2,L),Oe=pt(.962,.984,L),et=(ct,at,yt)=>tn(tn(ct,at,Be),yt,Oe);return[O.x*be,O.y*(1+.12*(re?he*(1-Ue):0)),O.z*be,ie.x,ie.y,ie.z,et(Math.log(Cr.f*k.width),Math.log(Ye),Math.log(Ps.f*te.width)),et(k.x+Cr.cx*k.width,b*(.5+Ee.y),te.x+Ps.cx*te.width),et(k.y+Cr.cy*k.width,x*(.5+Ee.z),te.y+Ps.cy*te.width)]}let Se=960,Re=[],Le=null,qe=1;function se(){let L=Array.from({length:Se+1},(H,$)=>me($/Se)),k=(H,$)=>H.map((V,Fe)=>{let He=Math.min($,Fe,H.length-1-Fe),tt=0,$e=new Array(H[0].length).fill(0);for(let dt=-He;dt<=He;dt++){let St=Math.cos(dt/(He+1)*Math.PI/2)**2;tt+=St;let ot=H[Fe+dt];for(let Ut=0;Ut<$e.length;Ut++)$e[Ut]+=ot[Ut]*St}return $e.map(dt=>dt/tt)}),te=k(L,26),re=Gt(0,0,0),he=[0],Ue=null;Le={soft:te};for(let H=0;H<=Se;H+=4){D(H/Se),u.matrixWorldInverse.copy(u.matrixWorld).invert();let $=Re.map(V=>(re.copy(V).applyMatrix4(u.matrixWorldInverse),re.z>-.12?null:(re.applyMatrix4(u.projectionMatrix),Math.abs(re.x)<1&&Math.abs(re.y)<1?[re.x,re.y*x/b]:null)));if(Ue){let V=$.map((Fe,He)=>Fe&&Ue[He]?Math.hypot(Fe[0]-Ue[He][0],Fe[1]-Ue[He][1]):-1).filter(Fe=>Fe>=0).sort((Fe,He)=>Fe-He);he.push(V.length?V[V.length>>1]:0)}Ue=$}let be=k(he.map(H=>[H]),5).map(H=>H[0]),Ye=Math.max(...be),Be=be.length-1,Oe=[0],et=be.map(H=>Math.max(H,Ye*.004)**.92),ct=et.reduce((H,$)=>H+$),at=gm.reduce((H,$)=>H+$[2],0);for(let[H,$,V]of gm){let Fe=et.map((tt,$e)=>pt(H,tn(H,$,.35),$e/Be)*(1-pt(tn(H,$,.65),$,$e/Be))),He=Fe.reduce((tt,$e)=>tt+$e);Fe.forEach((tt,$e)=>{et[$e]+=tt/He*ct*V/(1-at)})}for(let H=1;H<=Be;H++)Oe.push(Oe[H-1]+et[H]);let yt=H=>pt(-.02,.08,H)*(1-.6*pt(.9,1.03,H)),ht=800,Lt=[0];for(let H=1;H<=ht;H++)Lt.push(Lt[H-1]+yt((H-.5)/ht));let A=[];for(let H=0,$=0;H<=ht;H++){let V=Lt[H]/Lt[ht]*Oe[Be];for(;$<Be-1&&Oe[$+1]<V;)$++;A.push([($+Cs((V-Oe[$])/(Oe[$+1]-Oe[$])))/Be])}let W=k(A,8).map(H=>H[0]);Le={soft:te,when:W}}function de(L){let k=Cs(L)*(Le.when.length-1),te=Math.min(Le.when.length-2,Math.floor(k));return tn(Le.when[te],Le.when[te+1],k-te)}function D(L){let k=Cs(L)*Se,te=Math.min(Se-1,Math.floor(k)),re=k-te,he=Le.soft[te],Ue=Le.soft[te+1],be=he.map((Oe,et)=>Oe+(Ue[et]-Oe)*re);u.position.set(be[0],be[1],be[2]),u.lookAt(be[3],be[4],be[5]),u.updateMatrixWorld(!0),qe=Math.exp(be[6]);let Ye=u.near,Be=Ye/qe;u.projectionMatrix.makePerspective(-be[7]*Be,(b-be[7])*Be,be[8]*Be,-(x-be[8])*Be,Ye,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function We(L){let k=x>b?1:.6*Cs((1.85-b/x)/.5),te=[-3.9,tn(.52,.35,k),tn(.95,1,k),tn(1.33,1.35,k),tn(1.72,1.75,k)],re=Ue=>L<.28?tn(3.1,te[Ue],pt(al[0]+.009*Ue,al[1]+.0085*Ue,L)):tn(te[Ue],-3.9,pt(.316+.004*Ue,.348+.005*Ue,L));L<.18?_.uLayer.value.set(9,9,9,9):L>.37?_.uLayer.value.set(-9,-9,-9,-9):_.uLayer.value.set(re(0),re(1),re(2),re(3)),_.uWet.value.set(re(4),tn(3.6,-3.9,pt(.358,.392,L)),L>.2&&L<.392?1:0),j=pt(.205,.235,L)*(1-pt(.33,.365,L));let he=q%4.6/3.1;_.uBar.value.set(tn(3.1,-1.3,he),he<1?1.1*j*pt(0,.12,he)*(1-pt(.85,1,he)):0)}function we(L){let k=pt(.78,.87,L);l.environmentIntensity=tn(tn(.6,3.6,pt(.04,.2,L)),1.1,k),_.uEven.value=1-pt(.06,.2,L),l.environmentRotation.y=Q.glass.envMapRotation.y=tn(-.5,.45,pt(0,.82,L)),Q.glass.opacity=tn(.34,0,pt(.79,.832,L)),Q.glass.visible=Q.glass.opacity>.01,Q.glass.envMapIntensity=.45*l.environmentIntensity,Ge.intensity=.7*(1-k);let te=pt(.15,.85,L);_.uTint.value.set(tn(.95,1,te),1,tn(.94,1,te)),_.uBeam.value.set(tn(3,-6,pt(.02,.21,L)),1-pt(.785,.845,L),tn(9,-9,pt(.045,.27,L)),tn(1.75,-3.4,pt(.03,.19,L))),_.uFlank.value.set(tn(6,-8,pt(.13,.36,L)),pt(.12,.17,L)*(1-pt(.775,.825,L))),We(L);let re=pt(.375,.5,L)*(1-pt(.52,.64,L));_.uOpen.value=re,I.pose(tn(0,1,pt(.365,.49,L))*(L<.52?1:1-pt(.525,.645,L)),ee(L)),_.uTail.value=pt(.6,.665,L)*(1-pt(.785,.83,L)),_.uOn.value.set(pt(.89,.965,L),pt(.968,.987,L)),z=pt(.665,.7,L)*(1-pt(.765,.8,L)),_.uAir.value.set(tn(8.4,-5,pt(.625,.705,L)),tn(9.2,-5,pt(.755,.81,L)),G,(ve(L)-50)/70),X.material.uniforms.uFrom.value=x>b?8.2:4.4,X.visible=L>.625&&L<.81,_.uFrame.value=Math.max(1-pt(.035,.11,L),pt(.955,.98,L));let he=e.sourceFrame;L>=.5?_.uWindow.value.set(-1e5,-1e5,2e5,2e5):he&&_.uWindow.value.set(he.x*y,(x-he.y-he.height)*y,he.width*y,he.height*y),L<.5?_.uFoot.value.set(-1e5,1):_.uFoot.value.set((x-e.target.y-e.target.height)*y,e.target.height*y);for(let be of fe){let Ye=be.position.distanceTo(u.position),Be=(u.position.z-be.position.z)/Ye,Oe=be.material.uniforms.uGlow;Oe.value=pt(be.position.x*u.position.x<0?.55:.1,.95,Be)*(1-pt(.02,.3,re)),be.visible=Oe.value>.004}for(let be of nt){let Ye=be.position.distanceTo(u.position),Be=(be.position.z-u.position.z)/Ye,Oe=be.material.uniforms.uGlow;Oe.value=_.uTail.value*pt(be.position.x*u.position.x<0?.6:.15,.95,Be),be.visible=Oe.value>.004}let Ue=Y.material.uniforms;Ue.uLight.value=pt(.04,.2,L),Ue.uClear.value=1-pt(.785,.82,L),Ue.uSound.value=z,Ue.uTime.value=q,Ue.uTail.value=_.uTail.value,Y.visible=L<.82,K.material.uniforms.uLight.value=pt(.79,.875,L),K.visible=L>.79}let Ae=(()=>{let L=[],k=[],te=[],re=[],Ue=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Oe of[-1,1])for(let[et,ct,at,yt,ht,Lt]of Gw){let A=L.length/3,W=Math.atan(Lt);for(let H=0;H<=96;H++){let $=H/96*Math.PI*2,V=Math.cos($-W),Fe=V>.05?ht/V:9,He=Math.max(.007-Math.abs(yt-Fe),0)/.007,tt=Math.min(yt,Fe)-He*He*.007/4;for(let[$e,...dt]of Ue)L.push(Oe*(et+Math.sin($)*(tt+$e)),ct-Math.cos($)*(tt+$e),at+.0016),k.push(...dt),te.push(Oe>0?20:21,0)}for(let H=0;H<96;H++)for(let $=0;$<4;$++){let V=A+H*5+$;L[V*3+1]<.701+.157*(Math.abs(L[V*3])-.547)&&re.push(V,V+1,V+5,V+1,V+6,V+5)}}let be=new Tt;be.setAttribute("position",new mt(L,3)),be.setAttribute("color",new mt(k,3)),be.setAttribute("_part",new mt(te,2)),be.setIndex(re);let Ye=new zt({vertexColors:!0,toneMapped:!1});J("lamp",{m:Ye});let Be=new Xe(be,Ye);return l.add(Be),Be})(),fe=[-1,1].map(L=>{let k=new Xe(new Mt(2.3,1.5),new gt({uniforms:{..._,uGlow:{value:1},uSide:{value:L}},depthWrite:!1,depthTest:!1,transparent:!0,blending:ln,side:Vt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${Xf}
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
        }`}));return k.position.set(L*.63,.67,1.84),k.renderOrder=3,l.add(k),k});{let L=document.createElement("canvas");L.width=1040,L.height=224;let k=L.getContext("2d");k.fillStyle="#08090b",k.fillRect(0,0,1040,224),k.strokeStyle="#8d9198",k.lineWidth=6,k.beginPath(),k.roundRect(12,12,1016,200,20),k.stroke(),k.fillStyle="#e9ebee",k.font="600 138px 'Space Grotesk', 'Inter', sans-serif",k.textAlign="center",k.textBaseline="middle";let te="ROSHAN",re=22,he=[...te].map(Oe=>k.measureText(Oe).width+re),Ue=520-(he.reduce((Oe,et)=>Oe+et)-re)/2;[...te].forEach((Oe,et)=>{k.fillText(Oe,Ue+(he[et]-re)/2,120),Ue+=he[et]});let be=new di(L);be.colorSpace=Ot,be.anisotropy=8;let Ye=new Mt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);Ye.setAttribute("_part",new mt(new Array(Ye.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let Be=new Xe(Ye,Wf(R(16777215,.35,0,{map:be}),_,"body"));l.add(Be)}let nt=[-1,1].map(L=>{let k=new Xe(new Mt(1.7,.9),new gt({uniforms:{uGlow:{value:0},uSide:{value:L}},depthWrite:!1,depthTest:!1,transparent:!0,blending:ln,side:Vt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return k.position.set(L*.6,.865,-2.36),k.renderOrder=3,l.add(k),k}),ze=new Yt,P=new cn(4,4,{generateMipmaps:!0,minFilter:zn,colorSpace:Ot});P.isXRRenderTarget=!0;let T=(()=>{let k=new Uint8Array(262144),te=(Ye,Be)=>{let Oe=(et,ct)=>{let at=Math.sin(et%Ye*127.1+ct%Ye*311.7+Be)*43758.5453;return at-Math.floor(at)};return(et,ct)=>{let at=et*Ye/256,yt=ct*Ye/256,ht=Math.floor(at),Lt=Math.floor(yt),A=pt(0,1,at-ht),W=pt(0,1,yt-Lt);return tn(tn(Oe(ht,Lt),Oe(ht+1,Lt),A),tn(Oe(ht,Lt+1),Oe(ht+1,Lt+1),A),W)}},re=te(14,1),he=te(38,2),Ue=te(32,3);for(let Ye=0,Be=0;Ye<256;Ye++)for(let Oe=0;Oe<256;Oe++,Be+=4)k[Be]=255*pt(.22,.72,.65*re(Oe,Ye)+.35*he(Oe,Ye)),k[Be+1]=255*Ue(Oe,Ye),k[Be+3]=255;let be=new Xr(k,256,256);return be.wrapS=be.wrapT=qi,be.magFilter=Cn,be.minFilter=zn,be.generateMipmaps=!0,be.needsUpdate=!0,be})(),Y=(()=>{let L=new Xe(new Mt(40,40),new gt({uniforms:{..._,uLight:{value:0},uPool:{value:P.texture},uClouds:{value:T},uSize:{value:new ue(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:ln,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${Xf}
        ${ym}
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
          float near = smoothstep(0.40, 0.24, ${(Cr.at.y-Vf).toFixed(5)} / max(0.1, ${Cr.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return L.rotation.x=-Math.PI/2,L.position.y=Vf,L.renderOrder=-1,l.add(L),L})(),X=mm(_.uAir,T);l.add(X);function Z(L){if(!Y.visible)return;let te=u.matrixWorld.elements,re=ze.matrix.elements;for(let Oe=0;Oe<4;Oe++)for(let et=0;et<4;et++)re[Oe*4+et]=te[Oe*4+et]*(et===1?-1:1)*(Oe===0?-1:1);re[13]+=2*Vf,ze.matrixAutoUpdate=!1,ze.matrixWorldNeedsUpdate=!0,ze.near=u.near,ze.far=u.far,ze.projectionMatrix.copy(u.projectionMatrix),ze.projectionMatrix.elements[8]*=-1,ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert();let he=.5,Ue=Math.max(4,Math.round(b*y*he)),be=Math.max(4,Math.round(x*y*he));(P.width!==Ue||P.height!==be)&&P.setSize(Ue,be),Y.material.uniforms.uSize.value.set(b*y,x*y),Y.material.uniforms.uFocal.value=qe*y*he;let Ye=_.uFrame.value,Be=[Y,K,...N].filter(Oe=>Oe.visible);_.uFrame.value=0;for(let Oe of Be)Oe.visible=!1;c.setRenderTarget(P),c.clear(),c.render(l,ze),c.setRenderTarget(null),_.uFrame.value=Ye;for(let Oe of Be)Oe.visible=!0}let K=(()=>{let L=new Xe(new Mt(60,14),new gt({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:ln,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return L.rotation.y=Math.PI,L.position.set(0,6,9),L.renderOrder=-2,l.add(L),L})(),xe=new ft;function ke(){let{w:L,h:k}=ol,te=(Ye,Be,Oe,et)=>{let ct=new qr,at=Ye/2,yt=Be/2,ht=Oe;return ct.moveTo(-at+ht,-yt),ct.lineTo(at-ht,-yt),ct.absarc(at-ht,-yt+ht,ht,-Math.PI/2,0),ct.lineTo(at,yt-ht),ct.absarc(at-ht,yt-ht,ht,0,Math.PI/2),ct.lineTo(-at+ht,yt),ct.absarc(-at+ht,yt-ht,ht,Math.PI/2,Math.PI),ct.lineTo(-at,-yt+ht),ct.absarc(-at+ht,-yt+ht,ht,Math.PI,Math.PI*1.5),et?new Rc(ct,{depth:et,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new po(ct,10)},re=(Ye,Be,Oe)=>{let et=new Xe(Ye,Be);return et.position.z=Oe,xe.add(et),et},he=J("cabin",{rim:R(6184542,.4,1),glass:R(131586,.3)});re(te(L+.022,k+.022,.011,.012),he.rim,-.014),re(te(L+.018,k+.018,.0095),he.glass,4e-4),re(te(.27,.05,.004,.006),Q.gloss,-.02).position.y=-k/2-.022;let Ue=new di(n);Ue.colorSpace=Ot,Ue.anisotropy=4;let be=J("screen",{picture:new zt({map:Ue,toneMapped:!1})});re(new Mt(L,k),be.picture,.0012).name="picture",xe.position.copy(ol.at),xe.rotation.set(-ol.lean,Math.PI-ol.turn,0,"YXZ"),l.add(xe)}let Pe=!1,Ie=()=>Math.min(devicePixelRatio||1,r?M?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(b*x)))):1.75:2);function ge(){let L=devicePixelRatio||1;return S?Math.min(L,r?1.75:2)*.7:E&&M?Math.max(Ie(),Math.min(L,3,Math.sqrt(4e6/(b*x)))):Ie()}function pe(){Pe=!1,Le=null,b=Math.max(1,e.viewport.width),x=Math.max(1,e.viewport.height),y=ge(),c.setPixelRatio(y),c.setSize(b,x,!1),p=!0,le()}function rt(L){Le||se();let k=de(L);E=k>(E?.83:.86)||k<(E?.07:.05),Math.abs(ge()-y)>.01&&(y=ge(),c.setPixelRatio(y),p=!0)}function Qe(L){if(!Le.rest){let k=Le.soft[Se],te=Se;for(;te>.95*Se&&Le.soft[te-1].every((re,he)=>Math.abs(re-k[he])<(he>6?.01:1e-5));)te--;Le.rest=Math.max(te/Se,.992)}return de(L)>=Le.rest}function ae(L,k,te){if(!e.source||!e.target)return;Le||se();let re=k??de(L);D(re),te?.(u),we(re),Z(re),c.render(l,u);let he=c.getContext();he.colorMask(!1,!1,!1,!0),he.clearColor(0,0,0,0),he.clear(he.COLOR_BUFFER_BIT),he.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let Ce=0,Ve=0,Je=0,B=0,Ne="",ce=!1,_e=-1e9,F=0;function ne(){if(ce)return;ce=!0;let L=[],k=0,te=re=>{if(d||!f||h){ce=!1;return}if(k&&L.push(re-k),k=re,L.length<9){requestAnimationFrame(te);return}let he=Ne;ce=!1,Ne="",L.sort((Ue,be)=>Ue-be)[4]<26?(M=!1,he!=="close"&&(S=1),pe()):_e=re,De()&&le()};requestAnimationFrame(te)}let De=()=>z>.004||j>.004;function oe(L){if(d=0,!f||!m||h)return;let k=v,te=k?L-k:16,re=Math.min(64,te||16);v=L,S||(Ve++,Je+=te,te>30&&Ce++,Je>700&&Ve>5&&(Ce>Ve/2&&(Ne||(Ne=y>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),Ve=Ce=Je=0));let he=e.progress,Ue=15,be=re/1e3,Ye=g-he,Be=Math.exp(-Ue*be),Oe=(B+Ue*Ye)*be,et=he+(Ye+Oe)*Be;B=(B-Ue*Oe)*Be,(Math.abs(Ye)>.5||(et-he)*Ye<=0||Math.abs(et-he)<4e-4&&Math.abs(B)<.02)&&(et=he,B=0);let ct=et!==g;g=et,rt(g);let at=De();at&&(q+=re/1e3,G+=re/1e3*ve(de(g))/34),(ct||p||at)&&((p||at||!Qe(g)||!Qe(F))&&(p=!1,ae(g),F=g),s?.(g)),g!==e.progress||De()&&!(Ne&&!ce&&L-_e>2e4)?d=requestAnimationFrame(oe):(v=0,Ve=Ce=Je=0,Ne&&ne())}function le(){f&&m&&!d&&!h&&(d=requestAnimationFrame(oe))}let U=(async()=>{l.environment=Q.glass.envMap=vm(c,Qw,.012);let L=vm(c,e2,.04,.02);await a();let k=await new Promise((re,he)=>new ar().setMeshoptDecoder(sm).parse(t,"",re,he));if(h)return;k.scene.updateMatrixWorld(!0),k.scene.traverse(re=>{if(!re.isMesh)return;let he=[re.name,re.parent?.name].find(Oe=>Oe==="logo"||Q[Oe]),{map:Ue,normalMap:be}=re.material;if(he==="logo")re.material=Wf(R(16777215,.35,0,{map:Ue}),_,"logo");else{re.material=Q[he]||Q.trim;for(let Oe of[Ue,be])Oe&&(Oe.anisotropy=8);Ue&&(re.material.map=Ue),be&&(re.material.normalMap=be)}(he==="symbols"||he==="stitch")&&(re.renderOrder=1),he==="glass"&&(re.renderOrder=2);let Ye=re.geometry.attributes.position,Be=Math.max(1,Math.floor(Ye.count/14));if(Ye.count>300)for(let Oe=0;Oe<Ye.count;Oe+=Be)Re.push(Gt(0,0,0).fromBufferAttribute(Ye,Oe).applyMatrix4(re.matrixWorld))}),l.add(k.scene),k.scene.traverse(re=>{re.isMesh&&Object.values(Te).includes(re.material)&&N.push(re)});let te=new zt({color:0});for(let[re,he,Ue,be,Ye]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let Be=new Xe(new Mt(be,Ye),te);Be.position.set(re,he,Ue),l.add(Be)}for(let[re,he]of[[1.3,3.9],[1.5,3.3]]){let Ue=new Xe(new Mt(re,he),te);Ue.rotation.x=Math.PI/2,Ue.position.set(0,.2,0),l.add(Ue)}N.push(xe),ke(),l.traverse(re=>{let he=re.material;he?.isMeshStandardMaterial&&(Object.values(Te).includes(he)||re.parent===xe)&&(he.envMap=L,he.envMapIntensity=1.45)}),await a(),pe(),await c.compileAsync(l,u),!h&&(await a(!0),ae(.5),ae(0),m=!0,le())})();return U.catch(L=>{h||o?.(L)}),{ready:U,resize:pe,wake:le,get shown(){return g},get place(){return Le||se(),de(g)},when(L){Le||se();let k=0,te=1;for(let re=0;re<18;re++){let he=(k+te)/2;de(he)<L?k=he:te=he}return(k+te)/2},moments:bm,wind:ve,laid:L=>[0,1,2,3,4].map(k=>pt(al[0]+.009*k+.012,al[1]+.0085*k,L)),snap(L){g=L,B=0,p=!0,le()},setActive(L){if(L===f){L&&le();return}f=L,L?(Pe&&pe(),p=!0,v=0,le()):d&&(cancelAnimationFrame(d),d=0)},release(){f||Pe||(Pe=!0,c.setSize(1,1,!1))},draw:ae,stand(L){Le||se(),D(L),we(L)},scene:l,camera:u,screen:xe,indoors:N,uniforms:_,stats:()=>({q:g,dpr:y,slow:S,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(L=>{L.geometry?.dispose();for(let k of[].concat(L.material||[]))k.map?.dispose(),k.dispose()}),P.dispose(),T.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var Is=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),xn=(i,e,t)=>Is((i-e)/(t-e)),Pn=i=>i*i*(3-2*i),wm=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,So=(i,e,t)=>i+(e-i)*t,Pr=(i,e,t,n,r)=>Pn(xn(i,e,t))*(1-Pn(xn(i,n,r))),Bt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},zi=(i,e,t)=>new C(i,e,t);function ll(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let o=0;o<t-1;o++)n[o]=i[o+1]-i[o],r[o]=(e[o+1]-e[o])/n[o];for(let o=1;o<t-1;o++){if(r[o-1]*r[o]<=0)continue;let a=2*n[o]+n[o-1],c=n[o]+2*n[o-1];s[o]=(a+c)/(a/r[o-1]+c/r[o])}return o=>{if(o<=i[0])return e[0];if(o>=i[t-1])return e[t-1];let a=0;for(;o>i[a+1];)a++;let c=(o-i[a])/n[a],l=c*c,u=l*c;return(2*u-3*l+1)*e[a]+(u-2*l+c)*n[a]*s[a]+(-2*u+3*l)*e[a+1]+(u-l)*n[a]*s[a+1]}}var ba=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,ya=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`,t2=i=>Is(.35+.55*Pr(i,.1,.18,.28,.34)+.35*Pr(i,.66,.72,.77,.8)+.5*Pr(i,.48,.52,.61,.64)+.4*Pn(xn(i,.92,.98))),ul="uniform float uOn, uBlack, uRe, uFl, uIn, uWakeR, uReach, uEdge, uJit, uNB, uSick; uniform vec2 uBad, uFrom; uniform vec3 uWake[6];",hl=`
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
  float hash3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`,n2=`
  float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;async function Mm({pause:i,coarse:e}){let t=new ft;t.visible=!1;let n={uOn:{value:0},uBlack:{value:0},uRe:{value:0},uFl:{value:1},uIn:{value:1},uBad:{value:new ue},uFrom:{value:new ue},uSick:{value:1},uReach:{value:.97},uEdge:{value:0},uJit:{value:0},uNB:{value:e?9:11},uWakeR:{value:0},uWake:{value:Array.from({length:6},()=>zi(0,0,0))}},r={uT:{value:0},uH:{value:400},uFog:{value:0}},s=e?9:11,o=1/s,a=.18,c=new Set;for(let F=0;F<40&&c.size<(e?4:6);F++){let ne=Math.floor(Bt(F*13.7+2)*s),De=Math.floor(Bt(F*17.3+5)*s);Math.hypot(ne+.5-s/2,De+.5-s/2)>1.6&&c.add(ne*s+De)}let l=[],u=[],h=[],f=[],d=0;for(let F=0;F<s;F++)for(let ne=0;ne<s;ne++){let De=-.5+F*o+o*a/2,oe=-.5+ne*o+o*a/2,le=o*(1-a);if(c.has(F*s+ne)){for(let te=0;te<26;te++){let re=d++,he=De+Bt(re*2.9)*le,Ue=oe+Bt(re*3.7)*le;Math.abs(he-(De+le/2))<le*.06||f.push([he,Ue,.0035+Bt(re*4.1)*.003])}continue}let U=Bt(F*31+ne*7),L=U<.3?2:U<.75?3:4,k=le/L;for(let te=0;te<L;te++)for(let re=0;re<L;re++){let he=d++,Ue=Bt(he*3.3+1);if(Ue<.06)continue;let be=De+(te+.5)*k,Ye=oe+(re+.5)*k,Be=Math.hypot(be,Ye),Oe=(.012+Math.pow(Bt(he*5.1),2.2)*.07)*(1.25-Be*.9),et=k*(.72+Bt(he*7.7)*.18),ct=k*(.72+Bt(he*9.1)*.18);l.push({x:be,z:Ye,w:et,d:ct,h:Oe,r:Ue,k:he})}}let g=l.reduce((F,ne,De)=>Math.hypot(ne.x-.06,ne.z+.04)<Math.hypot(l[F].x-.06,l[F].z+.04)?De:F,0);l[g].h=.085,n.uBad.value.set(l[g].x,l[g].z),n.uFrom.value.copy(n.uBad.value),l.forEach(F=>{let ne=F.k;if(F.h>.04&&Bt(ne*11.3)>.35){let oe=.55+Bt(ne*12.1)*.2,le=F.h*(.25+Bt(ne*12.9)*.2);u.push({x:F.x,z:F.z,w:F.w*oe,d:F.d*oe,y:F.h,h:le,r:Bt(ne*13.3)}),F.h>.06&&Bt(ne*14.1)>.5&&u.push({x:F.x,z:F.z,w:F.w*oe*.6,d:F.d*oe*.6,y:F.h+le,h:le*.6,r:Bt(ne*14.7)}),F.h>.065&&h.push({x:F.x,z:F.z,w:.0012,d:.0012,y:F.h+le,h:.03,spire:1})}let De=1+Math.floor(Bt(ne*15.1)*3);for(let oe=0;oe<De;oe++){let le=F.w*(.15+Bt(ne*16+oe)*.2),U=F.d*(.15+Bt(ne*17+oe)*.2);h.push({x:F.x+(Bt(ne*18+oe)-.5)*(F.w-le)*.8,z:F.z+(Bt(ne*19+oe)-.5)*(F.d-U)*.8,w:le,d:U,y:F.h,h:.002+Bt(ne*20+oe)*.003})}});let v=new gn(1,1,1);v.translate(0,.5,0),v.deleteAttribute("uv");let m={...n,...r,uForm:{value:0}},p=new gt({uniforms:m,vertexShader:`attribute vec4 aB; attribute vec4 aY; uniform float uForm;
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
      }`,fragmentShader:`${ul} ${hl}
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
      }`}),b=new _t,x=new Bn,y=new $n;function S(F,ne,De,oe){let le=v.clone(),U=new Float32Array(F.length*4),L=new Float32Array(F.length*4);F.forEach((te,re)=>{U.set(ne(te,re),re*4),L.set(De(te,re),re*4)}),le.setAttribute("aB",new er(U,4)),le.setAttribute("aY",new er(L,4));let k=new ji(le,p,F.length);return k.frustumCulled=!1,F.forEach((te,re)=>k.setMatrixAt(re,oe(te))),t.add(k),k}let M=F=>F<.45?0:F<.75?1:2;if(S(l,(F,ne)=>[F.x,F.z,F.r,M(Bt(F.k*21.7))],F=>[0,0,0,.28+Bt(F.k*22.3)*.3],F=>b.compose(zi(F.x,0,F.z),x.identity(),zi(F.w,F.h,F.d))),S(u,F=>[F.x,F.z,F.r,M(Bt(F.r*99))],F=>[F.y,0,0,.3+F.r*.3],F=>b.compose(zi(F.x,F.y,F.z),x.identity(),zi(F.w,F.h,F.d))),S(h,F=>[F.x,F.z,Bt(F.x*77+F.z*31),0],F=>[F.y,F.spire?2:1,0,0],F=>b.compose(zi(F.x,F.y,F.z),x.identity(),zi(F.w,F.h,F.d))),await i(),f.length){let F=new Cc(1,1);F.deleteAttribute("uv");let ne=new ji(F,new gt({uniforms:{...n,uForm:m.uForm},vertexShader:`uniform float uForm; varying vec3 vWP; varying vec3 vN;
        void main() { vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); wp.y *= smoothstep(0.3, 0.9, uForm); vWP = wp.xyz; vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`${ul} ${hl} varying vec3 vWP; varying vec3 vN;
        void main() { vec3 n = normalize(vN); float L = cityLight(vWP.xz);
          vec3 c = vec3(0.016, 0.03, 0.02) * (0.6 + 0.4 * n.y) + vec3(0.9, 0.6, 0.3) * L * 0.05 * max(-n.y + 0.4, 0.0) + vec3(0.02, 0.05, 0.03) * hash3(floor(vWP * 3000.0)) * (0.06 + 0.44 * min(L, 1.0));
          gl_FragColor = vec4(c * uIn, 1.0); }`}),f.length);f.forEach(([De,oe,le],U)=>ne.setMatrixAt(U,b.compose(zi(De,le*1.1,oe),x.identity(),zi(le,le*.9,le)))),ne.frustumCulled=!1,t.add(ne)}let E=[...c].map(F=>new ue(Math.floor(F/s),F%s));for(;E.length<6;)E.push(new ue(-9,-9));let R={...n,...r,uChip:{value:0},uPads:{value:0},uParks:{value:E}},w=new Xe(new Mt(1.34,1.34),new gt({uniforms:R,vertexShader:"varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`${ul} ${hl}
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
      }`}));w.rotation.x=-Math.PI/2,t.add(w);let _=new Xe(new gn(1.34,.04,1.34),new zt({color:460811}));_.position.y=-.0202,t.add(_);let I=.6369,N={uA:{value:0}},z=new Xe(new Mt(I*2*.92,I*2*.92),new gt({uniforms:N,transparent:!0,depthTest:!1,depthWrite:!1,blending:ln,vertexShader:"varying vec2 vD; void main(){ vD = position.xy / "+I.toFixed(4)+"; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec2 vD;
      void main() {
        vec2 d = vD, a = abs(d); float m = max(a.x, a.y);
        float pads = step(0.82, m) * step(m, 0.97) * step(0.45, fract((a.x > a.y ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(m, 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        vec3 c = vec3(1.0, 0.72, 0.36) * (0.045 + pads * 0.9 + blocks * step(0.86, lit) * 0.9) + vec3(0.32, 0.66, 1.0) * blocks * 0.06;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));z.rotation.x=-Math.PI/2,z.position.y=.002,z.renderOrder=9,t.add(z);let j=!1,q=F=>{j=F},G=e?500:1e3;{let F=new Float32Array(G*4);for(let oe=0;oe<G;oe++)F.set([Math.floor(Bt(oe*1.7)*(s-1))+1,Bt(oe*2.3)<.5?0:1,Bt(oe*3.1),(.3+Bt(oe*4.7))*(Bt(oe*5.9)<.5?-1:1)],oe*4);let ne=new Tt;ne.setAttribute("position",new xt(new Float32Array(G*3),3)),ne.setAttribute("aC",new xt(F,4));let De=new Hn(ne,new gt({uniforms:{...n,...r},transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute vec4 aC; uniform float uT, uH; ${ul} varying float vA; varying vec3 vC; ${hl} ${ba}
        void main() {
          float along = fract(aC.z + uT * aC.w * 0.04) - 0.5, lane = -0.5 + aC.x / ${s}.0 + (aC.w > 0.0 ? 0.004 : -0.004);
          vec3 p = aC.y < 0.5 ? vec3(along, 0.002, lane) : vec3(lane, 0.002, along);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          // cars fade in and out at the city's edge, rather than jumping from one side to the other
          vA = uIn * cityLight(p.xz) * (1.0 - smoothstep(0.46, 0.5, abs(along))); vC = aC.w > 0.0 ? vec3(1.0, 0.88, 0.66) : vec3(1.0, 0.2, 0.12);
          vA *= softPoint(min(0.0035 * projectionMatrix[1][1] * uH / -mv.z, 6.0), 0.42);
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${ya} void main(){ float a = vA * softPointA(); if (a < 0.004) discard; gl_FragColor = vec4(vC * a * 1.4, 1.0); }`}));De.frustumCulled=!1,t.add(De)}let ve=e?8e3:14e3,ee={uK:{value:0},uA:{value:1},uH:r.uH},Q=(()=>{let F=new Float32Array(ve*3),ne=new Float32Array(ve*3),De=new Float32Array(ve);for(let U=0;U<ve;U++){let L=l[U%l.length],k=Math.floor(Bt(U*2.1)*4),te=Bt(U*2.7)-.5;F.set([L.x+(k===0?L.w/2:k===1?-L.w/2:te*L.w),Bt(U*1.9)*L.h,L.z+(k===2?L.d/2:k===3?-L.d/2:te*L.d)],U*3);let re=Bt(U*3.3)*Math.PI*2,he=Math.sqrt(Bt(U*4.4))*.75;ne.set([Math.cos(re)*he,.42+(Bt(U*5.5)-.5)*.12*(1-he),Math.sin(re)*he],U*3),De[U]=Math.hypot(L.x,L.z)/.72*.7+Bt(U*6.6)*.3}let oe=new Tt;oe.setAttribute("position",new xt(F,3)),oe.setAttribute("aFrom",new xt(ne,3)),oe.setAttribute("aR",new xt(De,1));let le=new Hn(oe,new gt({uniforms:ee,transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute vec3 aFrom; attribute float aR; uniform float uK, uA, uH; varying float vA; ${ba}
        void main() {
          float k = clamp(uK * 1.8 - aR * 0.8, 0.0, 1.0); float e = 1.0 - (1.0 - k) * (1.0 - k) * (1.0 - k);
          vec3 p = mix(aFrom, position, e); p.y += sin(e * 3.14159) * 0.04;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vA = uA * (0.3 + 0.7 * (1.0 - e)) * (1.0 - smoothstep(0.85, 1.0, k) * 0.8);
          vA *= softPoint(min(0.0032 * projectionMatrix[1][1] * uH / -mv.z, 5.0), 0.42);
        }`,fragmentShader:`varying float vA; ${ya} void main(){ float a = vA * softPointA(); if (a < 0.003) discard; gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a, 1.0); }`}));return le.frustumCulled=!1,t.add(le),le})();await i();let J=2.2,Te=1,Ge=.8,Me=-.11-Ge,O=1,ie=.95,Ee=.66,me=-.3,Se=O+ie*.78,Re=F=>F<O-.15?Ee:Ee*Math.sqrt(Math.max(0,1-((F-O+.15)/(Se-O+.15))**2)),Le=F=>me+.24*(F/Ee)**2,qe=(F,ne,De)=>{if(De<Me+Ge*.2)return[0,0];let oe=ne>Se?-1:Math.min(Re(ne)-Math.abs(F),ne-Le(F)),le=Pn(Is(oe/.1+.5)),U=(oe+.03)/.028,L=Math.exp(-U*U)*(ne<Se-.1?1:0);return[le,L]},se=(F,ne)=>{let De=1,oe=0;if(F>O){let k=Math.min(1,(F-O)/ie);De=Math.sqrt(Math.max(0,1-k*k)),oe=k}let le=Math.exp(-(((F+2)/.45)**2)),U=1-.06*Pn(xn(F,-2.4,1.6))+.03*le,L=Math.sin(ne)<0?1+.12*Math.exp(-((F-.6)**2)*1.2):1;return[Te*U*De*Math.cos(ne),Me+Ge*U*De*Math.sin(ne)*L,F,De]},de={uLite:{value:0},uK:{value:0},uGlow:{value:0},uDim:{value:0},uT:r.uT},D=new ft;D.scale.setScalar(J),t.add(D);let We=(me+Se)/2-.12;D.position.set(0,-.0402+.035*J,-We*J);{let F=e?140:220,ne=e?96:150,De=[],oe=[],le=[],U=performance.now(),L=()=>new Promise(re=>requestAnimationFrame(()=>setTimeout(()=>{U=performance.now(),re()},0)));for(let re=0;re<=F;re++){performance.now()-U>10&&await L();let he=re/F,Ue=So(-5.4,O+ie*.99999,1-Math.pow(1-he,1.7));for(let be=0;be<=ne;be++){let Ye=be/ne*Math.PI*2,[Be,Oe,et,ct]=se(Ue,Ye),[at,yt]=qe(Be,et,Oe),ht=Math.max(.05,Re(et)),Lt=(.022+.055*Math.max(0,1-(Be/ht)**2))*at*Math.min(1,ct*2.5)+.014*yt,A=Be/(Te*Te),W=(Oe-Me)/(Ge*Ge),H=Math.hypot(A,W)||1;De.push(Be+A/H*Lt,Oe+W/H*Lt,et),oe.push(Be,Oe,et)}}for(let re=0;re<F;re++)for(let he=0;he<ne;he++){let Ue=re*(ne+1)+he,be=Ue+ne+1;le.push(Ue,Ue+1,be,be,Ue+1,be+1)}await L();let k=new Tt;k.setAttribute("position",new mt(De,3)),k.setAttribute("aNail",new mt(oe,3)),k.setIndex(le),k.computeVertexNormals(),await L();let te=new Xe(k,new gt({uniforms:de,vertexShader:`attribute vec3 aNail; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        void main(){ vL = position; vNail = aNail; vec4 w = modelMatrix * vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uK, uGlow, uDim, uT, uLite; varying vec3 vWP; varying vec3 vN; varying vec3 vL; varying vec3 vNail;
        // the nail's outline, worked out per pixel (the mesh alone left it saw-toothed): x inside it, y the fold round it
        vec2 nailAt(vec3 p) {
          float t = max(0.0, (p.z - ${(O-.15).toFixed(3)}) / ${(Se-O+.15).toFixed(4)});
          float hw = ${Ee.toFixed(2)} * sqrt(max(0.0, 1.0 - t * t)), cx = p.x / ${Ee.toFixed(2)};
          float inside = min(hw - abs(p.x), p.z - (${me.toFixed(2)} + 0.24 * cx * cx));
          inside = mix(inside, -1.0, step(${Se.toFixed(4)}, p.z));
          float up = smoothstep(${(Me+Ge*.16).toFixed(4)}, ${(Me+Ge*.24).toFixed(4)}, p.y);
          float w = max(0.02, fwidth(p.x) + fwidth(p.z)), fz = (inside + 0.03) / 0.028;
          return vec2(smoothstep(-w, w, inside), exp(-fz * fz) * (1.0 - smoothstep(${(Se-.2).toFixed(3)}, ${(Se-.05).toFixed(3)}, p.z))) * up;
        }
        ${n2}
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
          float free = smoothstep(${(Se-.24).toFixed(3)}, ${(Se-.14).toFixed(3)}, vL.z);
          float moon = (1.0 - smoothstep(0.26, 0.32, length(vec2(vL.x / ${Ee.toFixed(2)}, (vL.z - ${me.toFixed(2)}) * 2.6)))) * (1.0 - free);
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
        }`}));te.frustumCulled=!1,D.add(te)}await i();let we=0,Ae={on:!1,t:0,k:0,q0:0,black:1},fe=ll([0,.3,1.3,1.9,2.5],[.845,.855,.885,.905,.93]),nt=ll([0,.55,1.6,2.3],[.845,.857,.859,.88]),ze=(F,ne)=>F+Math.max(0,ne(Ae.t)-F)*Ae.k;function P(F,ne){Ae.on&&F<.765&&(Ae.on=!1),Ae.on?(Ae.t+=ne,Ae.k=1):Ae.k=Math.max(0,Ae.k-ne/.6)}let T=F=>Math.max(Pn(Is(Ae.t/3.4)),Pn(xn(F,Ae.q0,.965))),Y=ll([.728,.735,.741,.747,.753,.758,.764],[1,.3,.95,.12,.75,.6,0]);function X(F,ne){let De=ze(F,fe);if(r.uT.value=ne,Q.visible=!1,m.uForm.value=xn(De,0,.2),n.uOn.value=j?.3+.7*xn(De,0,.2):xn(De,.04,.26),n.uIn.value=j?Pn(xn(De,0,.075)):1,N.uA.value=j?1-Pn(xn(De,.03,.115)):0,z.visible=N.uA.value>.002,R.uPads.value=j?1-Pn(xn(De,.03,.16)):0,n.uSick.value=De<.8?Y(De):Pn(xn(De,.88,.892)),n.uBlack.value=xn(De,.768,.83)**1.35*(1-wm(xn(De,.855,.885))),n.uRe.value=wm(xn(De,.905,.98)),Ae.k>0){let oe=T(F);n.uRe.value=oe*Pn(Ae.k),n.uEdge.value=Ae.k*(1-Pn(xn(oe,.75,1))),n.uBlack.value=Ae.on?Ae.black*(oe<1?1:0):xn(F,.768,.83)**1.35}else n.uJit.value&&(n.uJit.value=0,n.uEdge.value=0,n.uReach.value=.97,n.uFrom.value.copy(n.uBad.value));n.uFl.value=1-.3*Pr(De,.76,.766,.768,.782),R.uChip.value=Pr(De,.44,.52,.6,.66),de.uK.value=Pn(xn(De,.335,.43))*(1-Pn(xn(De,.62,.68))),de.uGlow.value=n.uOn.value,de.uDim.value=Pr(De,.46,.55,.62,.68),D.visible=de.uK.value>.001,we=1.6*Pr(De,.08,.16,.27,.33)+.5*Pr(De,.66,.72,.86,.95)}let Z=[[0,.85,.95,Math.log(1.75),0,0,0],[.1,.72,.42,Math.log(.78),.03,.01,-.03],[.2,.32,.12,Math.log(.45),0,.03,-.1],[.27,.18,.2,Math.log(.5),0,.02,-.08],[.4,.5,.92,Math.log(13.5),0,-1.1,-1.9],[.47,.45,1,Math.log(11),0,-.9,-1.4],[.55,.3,1.32,Math.log(2.3),0,0,0],[.64,.42,1.25,Math.log(2.1),0,0,0],[.71,.9,.62,Math.log(.95),.03,0,-.02],[.8,.95,.68,Math.log(.62),.05,.01,-.03],[.9,1,.7,Math.log(.64),.05,.01,-.03],[1,1.1,.78,Math.log(.92),0,0,0],[1.14,1.32,1,Math.log(1.55),0,0,0]],K=[1,2,3,4,5,6].map(F=>ll(Z.map(ne=>ne[0]),Z.map(ne=>ne[F]))),xe=zi(0,0,0);function ke(F,ne,De,oe){Ae.k>0&&(F+=.1*Pn(Is(Ae.t/3.9))*Pn(Ae.k)*(1-xn(F,.85,1)));let le=Math.max(1,1.25/Math.max(.3,oe)*Math.tan(gi.degToRad(17))/Math.tan(gi.degToRad(De)/2));r.uFog.value=we/So(1,le,.85);let U=K[2](F)+Math.log(So(1,le,.85));xe.set(K[3](F),K[4](F),K[5](F));let L=K[0](F),k=K[1](F);if(j&&F<.14){let re=1-Pn(xn(F,0,.14)),he=.84*I/Math.tan(gi.degToRad(De)/2)+.002;U=So(U,Math.log(he),re),L=So(L,0,re),k=So(k,1.5607,re),xe.multiplyScalar(1-re)}let te=Math.exp(U);ne.position.set(Math.sin(L)*Math.cos(k),Math.sin(k),Math.cos(L)*Math.cos(k)).multiplyScalar(te).add(xe),ne.up.set(0,1,0),ne.lookAt(xe),ne.near=Math.max(.002,te*.01),ne.far=te*40+10}let Pe=n.uWake.value,Ie=new rr,ge=new kn(zi(0,1,0),-.045),pe=zi(0,0,0),rt=0,Qe=F=>F>.829&&F<.872;function ae(F,ne,De,oe,le,U){let L=-1;if(P(F,U),le&&De&&!Ae.on&&Ae.k===0&&Qe(F)){Ie.setFromCamera(De,ne);let k=n.uFrom.value;k.copy(n.uBad.value),Ie.ray.intersectPlane(ge,pe)&&k.set(Is(pe.x,-.46,.46),Is(pe.z,-.46,.46)),n.uReach.value=Math.hypot(.5+Math.abs(k.x),.5+Math.abs(k.y))+.13,n.uJit.value=1,Object.assign(Ae,{on:!0,t:0,k:1,q0:F,black:n.uBlack.value})}if(De&&!Ae.on&&n.uBlack.value>.98&&(Ie.setFromCamera(De,ne),Ie.ray.intersectPlane(ge,pe))){let k=oe*2*pe.distanceTo(ne.position)*Math.tan(gi.degToRad(ne.fov)/2);n.uWakeR.value=k,Math.hypot(Pe[rt].x-pe.x,Pe[rt].y-pe.z)>k*.45&&(rt=Pe.reduce((te,re,he)=>re.z<Pe[te].z?he:te,0),Pe[rt].set(pe.x,pe.z,0)),L=rt}Pe.forEach((k,te)=>{k.z=te===L?Math.min(1,k.z+U/.45):Math.max(0,k.z-U/3.6)})}function Ce(F){r.uH.value=F}let Ve=F=>Pr(F,.845,.855,.885,.895),Je=F=>Ve(F)*(1-Ae.k),B=F=>Ve(ze(F,fe)),Ne=F=>ze(F,nt);function ce(){t.traverse(F=>{F.visible=!0}),de.uK.value=1}return{group:t,update:X,cameraAt:ke,setLite:F=>{de.uLite.value=F},wake:ae,setSize:Ce,setFromDie:q,canUndo:Qe,tintAt:Je,iconAt:B,wordsAt:Ne,brightAt:t2,showAll:ce}}var i2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,r2=`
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
  }`,s2=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,o2=`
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
  }`,a2=`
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
  }`,c2=`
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
  }`,_a=(i,e)=>new gt({vertexShader:i2,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function fl(i){let e=M=>new cn(4,4,{type:Vn,depthBuffer:M}),t=new Map,n=[4,4],r=M=>{if(!t.has(M)){let E=e(!0);E.samples=M,E.setSize(n[0],n[1]),t.set(M,E)}return t.get(M)},s=r(0),o=[e(!1),e(!1)],a=[e(!1),e(!1)],c=new cn(4,4,{depthBuffer:!1}),l=_a(r2,{tDiffuse:{value:s.texture},uTexel:{value:new ue},uThreshold:{value:1}}),u=_a(s2,{tDiffuse:{value:null},uTexel:{value:new ue}}),h=_a(o2,{tDiffuse:{value:null},uDir:{value:new ue}}),f=_a(a2,{tDiffuse:{value:s.texture},tNear:{value:o[0].texture},tFar:{value:a[0].texture},uNear:{value:0},uFar:{value:0},uRew:{value:0},uVig:{value:0},uT:{value:0}});f.defines={ACES_FILMIC_TONE_MAPPING:""},kt.getTransfer(i.outputColorSpace)===jt&&(f.defines.SRGB_TRANSFER="");let d=_a(c2,{tDiffuse:{value:c.texture},uTexel:{value:new ue}}),g=new ns(l),v=!0,m=!0,p=0,b=()=>{let[M,E]=v?n:[4,4];(c.width!==M||c.height!==E)&&c.setSize(M,E)},x=(M,E)=>{g.material=M,i.setRenderTarget(E),g.render(i)},y=([M,E])=>{h.uniforms.uDir.value.set(1/M.width,0),h.uniforms.tDiffuse.value=M.texture,x(h,E),h.uniforms.uDir.value.set(0,1/M.height),h.uniforms.tDiffuse.value=E.texture,x(h,M)},S=f.uniforms;return{uniforms:S,setGlow(M,E,R){l.uniforms.uThreshold.value=R;let w=_=>_+(1.2-2*_)*E;S.uNear.value=M*(w(1)+w(.8)),S.uFar.value=M*(w(.6)+w(.4)+w(.2)),m=M>.001},render(M,E){i.setRenderTarget(s),i.render(M,E),m?(l.uniforms.uTexel.value.set(1/s.width,1/s.height),x(l,o[0]),y(o),u.uniforms.tDiffuse.value=o[0].texture,u.uniforms.uTexel.value.set(1/o[0].width,1/o[0].height),x(u,a[0]),y(a),y(a)):S.uNear.value=S.uFar.value=0,x(f,v?c:null),v&&x(d,null)},setSize(M,E,R){let w=Math.max(1,Math.round(M*R)),_=Math.max(1,Math.round(E*R));n=[w,_],t.forEach(I=>I.setSize(w,_)),o.forEach(I=>I.setSize(Math.max(2,Math.round(w/4)),Math.max(2,Math.round(_/4)))),a.forEach(I=>I.setSize(Math.max(2,Math.round(w/16)),Math.max(2,Math.round(_/16)))),v=p===0,b(),d.uniforms.uTexel.value.set(1/w,1/_)},programs:()=>[[l,!1],[u,!1],[h,!1],[f,!1],[f,!0],[d,!0]],setSamples(M){if(M===p)return;let E=p,R=t.get(E);p=M,s=r(M),l.uniforms.tDiffuse.value=f.uniforms.tDiffuse.value=s.texture,v=p===0,b(),R&&(t.delete(E),R.dispose())},dispose(){t.forEach(M=>M.dispose()),t.clear(),[...o,...a,c].forEach(M=>M.dispose()),[l,u,h,f,d].forEach(M=>M.dispose()),g.dispose()}}}var os=class extends pn{constructor(){super();let e=new gn;e.deleteAttribute("uv");let t=new An({side:on}),n=new An,r=new Fi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Xe(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Xe(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Xe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xe(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Xe(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Xe(e,To(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Xe(e,To(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Xe(e,To(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Xe(e,To(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Xe(e,To(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Xe(e,To(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function To(i){let e=new zt;return e.color.setScalar(i),e}var qf=new WeakMap;function Ao(i){if(qf.has(i))return qf.get(i);let e=l2(i);return qf.set(i,e),e}function l2(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,o=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),a=r.vertices,c=r.triangles,l=0,u=J=>{let Te=o.subarray(l,l+J);return l+=J,Te},h=u(c),f=u(r.refs),d=u(r.refs),g=r.widths.map(J=>Array.from({length:J},()=>u(a))),v=new Uint16Array(c*3),m=r.widths.map(()=>new Int32Array(a)),p=0,b=0;for(let J=0;J<c;J++){let Te=h[J],Ge=Te!==255,Me=J*3,O=-1;if(Ge){let ie=(J-1-Math.floor(Te/3))*3,Ee=Te%3;v[Me]=v[ie+(Ee+1)%3],v[Me+1]=v[ie+Ee],O=v[ie+(Ee+2)%3]}for(let ie=Ge?2:0;ie<3;ie++){let Ee=f[b]|d[b]<<8;if(b++,Ee){v[Me+ie]=p-Ee;continue}let me=ie>=1?v[Me]:p-1,Se=ie===2?v[Me+1]:-1;for(let Re=0;Re<7;Re++){let Le=m[Re],qe=g[Re],se=qe[0][p]|qe[1][p]<<8;qe.length>2&&(se|=qe[2][p]<<16);let de=se&1?-(se+1>>1):se>>1,D=me<0?0:Se<0?Le[me]:Ge&&Re!==3&&Re!==4?Le[me]+Le[Se]-Le[O]:Le[me]+Le[Se]>>1;Le[p]=D+de}v[Me+ie]=p++}}let x=n.images.map(J=>n.bufferViews[J.bufferView]),y=J=>J+3&-4,S=[a*12,a*12,a*8,c*6,...x.map(J=>J.byteLength)],M=0,E=S.map(J=>{let Te={buffer:0,byteOffset:M,byteLength:J};return M+=y(J),Te}),R={...n,bufferViews:E,buffers:[{byteLength:M}],images:n.images.map((J,Te)=>({...J,bufferView:4+Te})),accessors:[{bufferView:0,componentType:5126,count:a,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:a,type:"VEC3"},{bufferView:2,componentType:5126,count:a,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete R.extensions,delete R.extensionsUsed,delete R.extensionsRequired;let w=new TextEncoder().encode(JSON.stringify(R)),_=y(w.length),I=new ArrayBuffer(28+_+M),N=new DataView(I),z=28+_;new Uint8Array(I,20,_).fill(32),new Uint8Array(I,20).set(w),[1179937895,2,I.byteLength,_,1313821514].forEach((J,Te)=>N.setUint32(Te*4,J,!0)),N.setUint32(20+_,M,!0),N.setUint32(24+_,5130562,!0);let j=new Float32Array(I,z+E[0].byteOffset,a*3),q=new Float32Array(I,z+E[1].byteOffset,a*3),G=new Float32Array(I,z+E[2].byteOffset,a*2),ve=r.size/(2**r.bits.p-1),ee=2/(2**r.bits.n-1),Q=1/(2**r.bits.u-1);for(let J=0;J<a;J++){j[J*3]=r.lo[0]+m[0][J]*ve,j[J*3+1]=r.lo[1]+m[1][J]*ve,j[J*3+2]=r.lo[2]+m[2][J]*ve;let Te=m[3][J]*ee-1,Ge=m[4][J]*ee-1,Me=1-Math.abs(Te)-Math.abs(Ge);if(Me<0){let ie=(1-Math.abs(Ge))*(Te>=0?1:-1);Ge=(1-Math.abs(Te))*(Ge>=0?1:-1),Te=ie}let O=Math.hypot(Te,Ge,Me)||1;q[J*3]=Te/O,q[J*3+1]=Ge/O,q[J*3+2]=Me/O,G[J*2]=m[5][J]*Q,G[J*2+1]=m[6][J]*Q}return new Uint16Array(I,z+E[3].byteOffset,c*3).set(v),x.forEach((J,Te)=>new Uint8Array(I,z+E[4+Te].byteOffset,J.byteLength).set(new Uint8Array(i,s+J.byteOffset,J.byteLength))),I}var Em=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),si=(i,e,t)=>Em((i-e)/(t-e)),bi=i=>i*i*(3-2*i),Ro=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,yi=(i,e,t)=>i+(e-i)*t,Co=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Et=(i,e,t)=>new C(i,e,t),$i="vec3(0.32, 0.66, 1.0)",dl="vec3(1.0, 0.72, 0.36)",Sm=`
  uniform float uA, uScan, uT;
  uniform vec3 uScanAx;
  varying vec3 vN, vW;
  // > 0 once the scan has passed (revealed), with a soft edge
  float scanned() { return smoothstep(-0.006, 0.006, uScan - dot(vW, uScanAx)); }
  // the scan's own line of light, where it is now
  float scanLine() { return exp(-abs(uScan - dot(vW, uScanAx)) * 160.0); }`,u2=`
  varying vec3 vN, vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;function Po({color:i=$i,fill:e=.05,rim:t=.9,power:n=2.4,extra:r="",uniforms:s={}}){return new gt({uniforms:s,vertexShader:u2,fragmentShader:`${Sm}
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
        c += ${$i} * scanLine() * 0.6 * uA * (0.3 + f);
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:ln,side:Vt})}async function Tm({quest:i,renderer:e,pause:t,coarse:n}){let r=new ft,s={uA:{value:0},uScan:{value:-1},uT:{value:0},uScanAx:{value:Et(1,.18,.1).normalize()}},o=Ao(i);await t();let a=await new Promise((ae,Ce)=>new ar().parse(o,"",Ve=>ae(Ve.scene),Ce));await t(),a.updateMatrixWorld(!0);let c=[];a.traverse(ae=>{ae.isMesh&&c.push(ae)});let l=new dn().setFromObject(a),u=l.getCenter(Et(0,0,0));a.position.sub(u),a.updateMatrixWorld(!0),l.translate(u.clone().negate());let h=l.getSize(Et(0,0,0)),f=-1e9;for(let ae of c){let Ce=ae.geometry.attributes.position;for(let Ve=0;Ve<Ce.count;Ve+=7)f=Math.max(f,Et(0,0,0).fromBufferAttribute(Ce,Ve).applyMatrix4(ae.matrixWorld).z)}let d=new dn;for(let ae of c){let Ce=ae.geometry.attributes.position;for(let Ve=0;Ve<Ce.count;Ve+=3){let Je=Et(0,0,0).fromBufferAttribute(Ce,Ve).applyMatrix4(ae.matrixWorld);Je.z>f-.075&&d.expandByPoint(Je)}}let g=d.getCenter(Et(0,0,0)),v=d.getSize(Et(0,0,0));await t();let m=(ae=0)=>({value:ae}),p={...s,uA:m()},b={...s,uA:m()},x={...s,uA:m()},y=Po({color:$i,fill:0,rim:.22,power:3.2,uniforms:p}),S=new ft;for(let ae of c){let Ce=ae.geometry.clone();Ce.applyMatrix4(ae.matrixWorld),Ce.attributes.normal||Ce.computeVertexNormals(),S.add(new Xe(Ce,y))}S.renderOrder=1,r.add(S),await t(!0);let M=await Xc(e,new os,.04);await t();let E=new Set;for(let ae of c){let Ce=ae.material;E.has(Ce)||(E.add(Ce),Ce.envMap=M,Ce.envMapIntensity=.12,Ce.roughness!==void 0&&(Ce.roughness=Math.max(Ce.roughness,.42)),Ce.onBeforeCompile=Ve=>{Ve.uniforms.uScan=s.uScan,Ve.uniforms.uScanAx=s.uScanAx,Ve.vertexShader=Ve.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Ve.fragmentShader=Ve.fragmentShader.replace("void main() {",`uniform float uScan; uniform vec3 uScanAx; varying vec3 vScW;
        void main() {
          float scS = (uScan - dot(vScW, uScanAx)) / 0.008;
          float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
          if (grain < clamp(scS * 0.5 + 0.5, 0.0, 1.0)) discard;`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
          gl_FragColor.rgb += ${$i} * 0.9 * exp(-abs(scS) * 0.6);`)},Ce.customProgramCacheKey=()=>"now-xray-solid")}r.add(a);let R=.42,w=ae=>ae.applyAxisAngle(Et(0,1,0),-R),_=new ft;r.add(_);let I=new $r(16773602,1.15,4,.55,1,1.4);I.position.copy(w(Et(Math.sin(-.62)*.85,.55,Math.cos(-.62)*.85))),I.target.position.set(0,-.02,0),_.add(I,I.target);for(let[ae,Ce,Ve]of[[16777215,Et(.05,.62,.42),.09],[14411519,Et(-.55,.25,-.45),.26],[14411519,Et(.55,.25,-.45),.26]]){let Je=new Jn(ae,Ve);Je.position.copy(w(Ce)),Je.target.position.set(0,.02,0),_.add(Je,Je.target)}_.add(new ir(14673648,1446927,.04)),await t(!0);let N=g.y-.022,z=new rr,j=[];for(let ae of[-.032,.032])z.set(Et(g.x+ae,N,-1),Et(0,0,1)),j.push(z.intersectObjects(c,!1).map(Ce=>Ce.point).filter(Ce=>Ce.z>d.min.z-.03)[0]||Et(g.x+ae,N,d.min.z+.01)),await t();let q={uK:{value:1},uT:s.uT,uScan:s.uScan,uScanAx:s.uScanAx},G=new gt({uniforms:q,vertexShader:"varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uK, uT, uScan; uniform vec3 uScanAx; varying vec2 vUv; varying vec3 vW;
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
      }`}),ve=new ft;r.add(ve);for(let ae of j){let Ce=new Xe(new yr(.02,64),G);Ce.position.copy(ae).add(Et(0,0,-.004)),Ce.rotation.y=Math.PI,ve.add(Ce)}await t();let ee=v.x,Q=v.y,J=f-.016,Te=new ft;Te.renderOrder=2,Te.position.set(g.x,g.y,0),r.add(Te);let Ge=g.x,Me=g.y,O=(ae,Ce,Ve,Je,B,Ne=0,ce=0,_e=0)=>{let F=new Xe(ae,Ce);return F.position.set(Ve,Je,B),F.rotation.set(Ne,ce,_e),F.frustumCulled=!1,Te.add(F),F},ie=ee*.5,Ee=Q*.46,me=Po({color:$i,fill:.025,rim:.2,power:1.5,uniforms:x,extra:`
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
        float run = fract(length(vW.xy - vec2(${Ge.toFixed(4)}, ${(Me+Q*.05).toFixed(4)})) * 60.0 - uT * 0.9 + h * 0.3);
        float pulse = pow(run, 14.0) * step(0.35, h);
        c += ${$i} * trace * 0.3 + ${dl} * trace * pulse * 1.6;
        // the board's edge is soft: it reads as a board inside, never as a card in front
        vec2 e = (vW.xy - vec2(${Ge.toFixed(4)}, ${(Me+Q*.04).toFixed(4)})) / vec2(${(ie*.5).toFixed(5)}, ${(Ee*.5).toFixed(5)});
        c *= 1.0 - smoothstep(0.7, 1.0, max(abs(e.x), abs(e.y)));`});O(new Mt(ie,Ee),me,0,Q*.04,J);let Se=Po({color:$i,fill:.07,rim:.5,power:1.6,uniforms:b}),Re=Et(0,Q*.05,J+.0012),Le=Math.min(ie,Ee)*.26,qe=Po({color:dl,fill:.05,rim:.4,power:1.4,uniforms:s,extra:`
        // the die: a grid of blocks with a gold ring of contacts round it, like the city's chip from above
        vec2 d = (vW.xy - vec2(${(Ge+Re.x).toFixed(4)}, ${(Me+Re.y).toFixed(4)})) / ${(Le*.5).toFixed(5)};
        float ring = step(0.82, max(abs(d.x), abs(d.y))) * step(max(abs(d.x), abs(d.y)), 0.97);
        float pads = ring * step(0.45, fract((abs(d.x) > abs(d.y) ? d.y : d.x) * 9.0));
        vec2 g = fract(d * 5.5);
        float blocks = step(max(abs(d.x), abs(d.y)), 0.74) * step(0.12, g.x) * step(g.x, 0.88) * step(0.12, g.y) * step(g.y, 0.88);
        float lit = fract(sin(dot(floor(d * 22.0), vec2(41.3, 17.7))) * 9137.0);
        c += ${dl} * (pads * 0.9 + blocks * step(0.86, lit) * 0.9) + ${$i} * blocks * 0.06;`});O(new gn(Le,Le,.0016),Se,Re.x,Re.y,Re.z);let se=O(new Mt(Le*.92,Le*.92),qe,Re.x,Re.y,Re.z+9e-4);for(let ae=0;ae<2;ae++)O(new gn(Le*.55,Le*.85,.0012),Se,Re.x+(ae?1:-1)*Le*.95,Re.y,Re.z);for(let ae=0;ae<10;ae++){let Ce=Le*(.15+Co(ae*3.1)*.25);O(new gn(Ce,Ce*(.6+Co(ae*4.3)),8e-4),Se,(Co(ae*1.3)-.5)*ie*.86,Q*.04+(Co(ae*2.7)-.5)*Ee*.8,J+6e-4)}let de=Po({color:$i,fill:.02,rim:.6,power:2,uniforms:b});for(let[ae,Ce]of[[-ee*.36,Q*.18],[ee*.36,Q*.18],[-ee*.3,-Q*.2],[ee*.3,-Q*.2]])O(new tr(.0045,.0045,.006,24,1,!0),de,ae,Ce,f-.004,Math.PI/2);let D=f-.05;for(let ae of[-.032,.032])O(new nr(.02,.0016,10,48),de,ae,-Q*.12,D),O(new tr(.019,.019,.012,40,1,!0),de,ae,-Q*.12,D+.006,Math.PI/2);let We=Po({color:$i,fill:.04,rim:.45,power:1.8,uniforms:b});for(let ae=0;ae<2;ae++)O(new tr(.009,.009,ee*.28,24),We,(ae?1:-1)*ee*.16,-Q*.3,J-.012,0,0,Math.PI/2);let we=new ft;we.position.set(0,Q*.3,J-.01),Te.add(we),we.add(new Xe(new nr(.011,8e-4,8,40),de));for(let ae=0;ae<9;ae++){let Ce=new Xe(new Mt(.0085,.0028),We);Ce.rotation.z=ae/9*Math.PI*2,Ce.position.set(Math.cos(Ce.rotation.z)*.0055,Math.sin(Ce.rotation.z)*.0055,0),Ce.rotation.y=.5,we.add(Ce)}we.traverse(ae=>{ae.frustumCulled=!1});let Ae=new gt({uniforms:b,vertexShader:`varying vec2 vUv; varying vec3 vW, vN;
      void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${Sm} varying vec2 vUv;
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float f = pow(1.0 - abs(dot(n, v)), 1.5);
        float pulse = pow(fract(vUv.x * 3.0 - uT * 0.55), 10.0);
        vec3 c = ${$i} * (0.08 + 0.35 * f) + ${dl} * pulse * 2.0;
        c *= scanned() * uA;
        gl_FragColor = vec4(c, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:ln});[[Et(-ee*.36,Q*.18,f-.007),Et(-ie*.3,Q*.1,J)],[Et(ee*.36,Q*.18,f-.007),Et(ie*.3,Q*.1,J)],[Et(-ee*.3,-Q*.2,f-.007),Et(-ie*.25,-Q*.12,J)],[Et(ee*.3,-Q*.2,f-.007),Et(ie*.25,-Q*.12,J)],[Et(-.032,-Q*.12,D+.012),Et(-Le*1.2,Re.y-Le,J)],[Et(.032,-Q*.12,D+.012),Et(Le*1.2,Re.y-Le,J)],[Et(-ee*.16,-Q*.3,J-.012),Et(-ie*.1,-Ee*.4,J)],[Et(ee*.16,-Q*.3,J-.012),Et(ie*.1,-Ee*.4,J)],[Et(0,Q*.3,J-.01),Et(0,Ee*.45,J)],[Et(l.min.x+.01-Ge,0,l.min.z+h.z*.3),Et(-ie*.48,0,J)],[Et(l.max.x-.01-Ge,0,l.min.z+h.z*.3),Et(ie*.48,0,J)]].forEach(([ae,Ce],Ve)=>{let Je=ae.clone().lerp(Ce,.5).add(Et((Co(Ve*7.1)-.5)*.02,(Co(Ve*8.3)-.5)*.02,-.006)),B=new Ii([ae,ae.clone().lerp(Je,.5).add(Et(0,0,-.003)),Je,Ce]),Ne=new Xe(new Pc(B,48,Ve<9?7e-4:.0011,6,!1),Ae);Ne.frustumCulled=!1,Ne.renderOrder=3,Te.add(Ne)}),await t();let nt=-h.x*.62,ze=h.x*.62;function P(ae,Ce){s.uT.value=Ce,q.uK.value=1-bi(si(ae,.05,.2));let Ve=si(ae,.38,.56);s.uScan.value=Ve<=0?-1:yi(nt,ze,Ro(Ve)),a.visible=ve.visible=_.visible=Ve<1;let Je=bi(si(ae,.38,.44));s.uA.value=Je,p.uA.value=Je*(1-bi(si(ae,.62,.78))),b.uA.value=Je*(1-bi(si(ae,.74,.9))),x.uA.value=Je*(1-bi(si(ae,.86,.99))),S.visible=Te.visible=s.uA.value>.002,we.rotation.z=Ce*3}let T=Et(0,0,0),Y=Et(0,0,0),X=Re.clone().add(Et(Ge,Me,0)),Z=Et(0,0,0),K=j[1],xe=Et(0,-.006,0),ke=null,Pe="";function Ie(ae,Ce){let Ve=ae?.17:.12,Je=-(K.z-Ve),B=[Et(K.x,N,K.z-.016),Et(g.x*.5,N,K.z-Ve)];for(let ce=1;ce<=6;ce++){let _e=ce/6,F=Math.PI+(Math.PI-R)*bi(_e),ne=yi(Je,Ce,bi(_e))+.16*Math.sin(Math.PI*_e);B.push(Et(Math.sin(F)*ne,yi(N,.03,bi(_e)),Math.cos(F)*ne))}let Ne=new Ii(B,!1,"centripetal");return Ne.arcLengthDivisions=600,Ne.updateArcLengths(),{c:Ne}}function ge(ae,Ce,Ve,Je){let B=Je<1,Ne=Math.tan(gi.degToRad(Ve)/2),ce=Ne*Je,_e=B?Math.max(.62,.1212/(ce*.96)+.0334):.44,F=`${B}|${_e.toFixed(2)}`;F!==Pe&&(Pe=F,ke=Ie(B,_e));let ne=0;if(ae<.34){let Be=Ro(si(ae,0,.34));Ce.position.copy(ke.c.getPointAt(Be));let Oe=bi(si(Be,.1,.8));return Z.set(yi(K.x,xe.x,Oe),yi(N,xe.y,Oe),yi(K.z+.3,xe.z,Oe)),Ce.up.set(0,1,0),Ce.lookAt(Z),Ce.near=.0015,Ce.far=20,{dive:ne}}let De=Math.max(h.x*.62/ce,h.y*.8/Ne)+h.z*.5,oe=B?1.45:1,le=ke.c.getPointAt(1),U=le.distanceTo(xe),L=Math.atan2(le.x-xe.x,le.z-xe.z),k=Math.asin((le.y-xe.y)/U),te=bi(si(ae,.38,.56));ne=si(ae,.6,1);let re=yi(U,De*.64*oe,te),he=Le*.42/Ne+9e-4,Ue=Math.exp(yi(Math.log(re),Math.log(he),Ro(ne))),be=yi(L,-.28,te)*(1-Ro(ne)),Ye=yi(k,.12,te)*(1-Ro(ne));return T.copy(xe).lerp(g,te).lerp(X,Ro(si(ae,.5,.9))),Y.set(Math.sin(be)*Math.cos(Ye),Math.sin(Ye),Math.cos(be)*Math.cos(Ye)),Ce.position.copy(T).addScaledVector(Y,Ue),Ce.up.set(0,1,0),Ce.lookAt(T),Ce.near=Math.max(2e-4,Ue*.02),Ce.far=Ue*20+1,{dive:ne}}let pe=ae=>Em(.35+.3*bi(si(ae,.38,.5))+.4*bi(si(ae,.8,.95))),rt=ae=>{let Ce=bi(si(ae,.38,.5));return[yi(.34,.7,Ce),yi(.3,.55,Ce),yi(.9,.42,Ce)]};function Qe(){a.visible=ve.visible=_.visible=S.visible=Te.visible=!0}return{group:r,update:P,cameraAt:ge,brightAt:pe,glowAt:rt,showAll:Qe,die:se}}var jf=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),h2=(i,e,t)=>jf((i-e)/(t-e)),f2=i=>i*i*(3-2*i),pl=(i,e,t)=>i+(e-i)*t,Am=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));async function Rm({canvas:i,stage:e,state:t,ui:n,words:r,quest:s,pause:o=Am}){let a=X=>performance.mark(`now:${X}`),c=performance.now(),l=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(X=>setTimeout(X,0)),u=async()=>{performance.now()-c>8&&(await l(),c=performance.now())},h=new ti({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});h.debug.checkShaderErrors=!1;let f=matchMedia("(pointer: coarse)").matches,d=Math.min(devicePixelRatio||1,f?3:2);h.setPixelRatio(d),h.toneMapping=mi,a("renderer"),await o();let g=new pn;g.background=new Ke(197380);let v=new Yt(40,1,.02,60),m=await Mm({pause:o,coarse:f}),p=m.group;p.visible=!0,g.add(p),a("city"),await o(!0);let b=null;if(s)try{b=await Tm({quest:s,renderer:h,pause:o,coarse:f}),g.add(b.group)}catch(X){console.warn("Now chapter: no X-ray \u2014",X),b=null}m.setFromDie(!!b),b||r.noHeadset(),a("xray"),await o();let x=fl(h);x.setGlow(.55,.5,.5),x.uniforms.uVig.value=1;let y=1,S=1,M=r.Q_END,E=-1,R=!1,w={on:!1,x:0,y:0,touch:!1,go:0},_=new ue,I=(X,Z,K)=>{!K&&w.on&&(w.go+=Math.hypot(X-w.x,Z-w.y)/220),w.on=!0,w.x=X,w.y=Z,w.touch=K},N=X=>{let Z=X.touches[0];X.type==="touchstart"&&(w.go=1),Z?I(Z.clientX,Z.clientY,!0):w.on=!1};for(let X of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(X,N,{passive:!0});window.addEventListener("pointermove",X=>{X.pointerType==="mouse"&&I(X.clientX,X.clientY,!1)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{w.touch||(w.on=!1)});let z=0,j={t:0};function q(X=!0){let Z=j.t,K=r.clock(),xe=!!b&&K<1,ke=jf(K),Pe=jf(K-1,0,M),Ie=y/S<1?50:34;if(p.visible=!xe,b&&(b.group.visible=!!xe),xe)b.update(ke,Z),b.cameraAt(ke,v,Ie,y/S),x.setGlow(...b.glowAt(ke));else{m.update(Math.min(Pe,1),Z),m.cameraAt(Pe,v,Ie,y/S);let ge=b?1-f2(h2(Pe,0,.1)):0;x.setGlow(pl(.55,.7,ge),pl(.5,.55,ge),pl(.5,.42,ge))}if(v.fov=Ie,v.updateProjectionMatrix(),v.updateMatrixWorld(),!xe){let ge=w.go>=1,pe=w.on||ge?i.getBoundingClientRect():null;pe&&_.set((w.x-pe.left)/pe.width*2-1,1-(w.y-(w.touch?34:0)-pe.top)/pe.height*2);let rt=Math.min(.1,Math.max(0,Z-z));m.canUndo(Pe)?w.on&&w.touch&&(w.go+=rt/.4):w.go=0,m.wake(Pe,v,pe?_:null,(w.touch?185:200)/S,ge,rt)}if(z=Z,x.uniforms.uRew.value=xe?0:m.tintAt(Pe),x.uniforms.uT.value=Z,n){let ge=E<0?1:Math.min(.1,Math.max(0,Z-E));E=Z;let pe=xe?K:1+m.wordsAt(Pe),rt=r.draw(pe,ge);n.scrim&&(n.scrim.style.opacity=(rt*pl(.45,.95,xe?b.brightAt(ke):m.brightAt(Math.min(pe-1,1)))).toFixed(3)),n.rew&&(n.rew.style.opacity=(xe?0:m.iconAt(Pe)).toFixed(3))}X&&x.render(g,v)}let G=()=>{try{let X=h.getContext(),Z=X.getExtension("WEBGL_debug_renderer_info");return String(Z?X.getParameter(Z.UNMASKED_RENDERER_WEBGL):X.getParameter(X.RENDERER))}catch{return""}},ve=f?[{samples:2,lite:0},{samples:2,lite:1},{samples:2,lite:2}]:[{samples:4},{samples:2},{samples:0}],ee=f&&window.SceneWeak?1:0,Q={level:ee,top:ee,good:0,slow:0,blocked:new Map,fails:new Map},J=()=>ve[Q.level],Te="",Ge=!0,Me=0;function O(){y=Math.max(1,e.clientWidth),S=Math.max(1,e.clientHeight),v.aspect=y/S,m.setSize(S*d*.5),x.setSamples(J().samples);let[X,Z,K]=Ge?[4,4,1]:[y,S,d],xe=`${X}x${Z}@${K}`;xe!==Te&&(Te=xe,h.setDrawingBufferSize(X,Z,K),x.setSize(X,Z,K))}function ie(){t.visible||t.soon||Ge||(clearTimeout(Me),Ge=!0,O())}function Ee(){if(clearTimeout(Me),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!Ge)return;Ge=!1,O(),R&&q()}else window.SceneIdle?.leaving("now")?ie():Ge||(Me=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||Ge||(Ge=!0,O())})},3e3))}window.SceneIdle?.holds("now",ie);let me=0,Se=new ResizeObserver(()=>{clearTimeout(me),me=setTimeout(()=>{O(),R&&!Ge&&q()},120)});await Ss(h),O();let Re={best:1e3,n:0,buf:new Array(40).fill(0)};function Le(X,Z){if(!(X>0)||X>250||(Re.best=Math.min(Re.best,Math.max(X,4)),Re.buf[Re.n++]=X,Re.n<Re.buf.length))return;Re.n=0;let K=Re.buf.slice().sort((Pe,Ie)=>Pe-Ie).slice(0,-3),xe=Math.max(Re.best,16.4),ke=K.reduce((Pe,Ie)=>Pe+Ie,0)/K.length;if(Re.m=ke,f){if(!(ke>20&&Re.best<28&&Q.level<ve.length-1)){Q.slow=0;return}if(++Q.slow<2)return;Q.slow=0,Q.level++,m.setLite(J().lite),window.SceneWeak=1;return}if(Q.trial){let Pe=Q.trial;if(Q.trial=null,ke>Pe.m*.85){Q.miss=(Q.miss||0)+1,Q.hold=Q.miss>=3?1/0:Z+6e4*4**(Q.miss-1),Q.level=Pe.from,Q.good=0,O();return}}if(ke>20&&Q.level<ve.length-1&&Z>(Q.hold||0)){let Pe=(Q.fails.get(Q.level)||0)+1;Q.fails.set(Q.level,Pe),Q.blocked.set(Q.level,Z+3e4*2**(Pe-1)),Q.trial={from:Q.level,m:ke},Q.level++,Q.good=0,O()}else ke<xe*1.05&&Q.level>Q.top?++Q.good>=3&&Z>(Q.blocked.get(Q.level-1)||0)&&(Q.level--,Q.good=0,O()):Q.good=0}let qe=0,se=0,de=0;function D(X){if(qe=0,!t.visible)return;qe=requestAnimationFrame(D);let Z=se?X-se:0,K=Math.min(.05,Z/1e3);se=X,j.t+=K,R&&!document.hidden&&Le(Z,X);let xe=J().lite!==2||X-de>30;xe&&(de=X),q(xe)}function We(){!qe&&t.visible&&(se=0,qe=requestAnimationFrame(D))}let we=new cn(1,1),Ae=!!h.extensions.get("KHR_parallel_shader_compile"),fe=(X,Z,K=!1,xe=null)=>{let ke=K?null:we;if(!Ae)return Wc(h,{objects:X,camera:Z,lights:xe,target:ke,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):Am()});h.setRenderTarget(ke);try{return h.compileAsync(X,Z,xe)}finally{h.setRenderTarget(null)}},nt=new Mt(2,2),ze=X=>{let Z=new ft;for(let[K,xe]of x.programs())xe===X&&Z.add(new Xe(nt,K));return Z};m.showAll(),m.update(.45,0),m.showAll(),m.cameraAt(.45,v,34,y/S),v.updateProjectionMatrix(),v.updateMatrixWorld(),b&&b.showAll();let P=[["city",()=>fe(p,v,!1,g)],...b?[["xray",()=>fe(b.group,v)]]:[],["post",()=>fe(ze(!1),v).then(()=>fe(ze(!0),v,!0))]],T=[];for(let[X,Z]of P){let K=Z().then(()=>a(`compiled-${X}`));t.visible?T.push(K):await K,await o()}await Promise.all(T);for(let X of h.info.programs.slice())X.getUniforms(),await u();a("first-use");let Y=new Set;g.traverse(X=>{for(let Z of X.material?Array.isArray(X.material)?X.material:[X.material]:[])for(let K of[...Object.values(Z),...Object.values(Z.uniforms||{}).map(xe=>xe&&xe.value)])K&&K.isTexture&&!K.isRenderTargetTexture&&Y.add(K)});for(let X of Y)h.initTexture(X),await u();a("textures"),await o(!0);for(let X of new Set(ve.slice(Q.top,Q.top+1).map(Z=>Z.samples)))x.setSamples(X),x.render(g,v),await Ss(h),await o();return x.setSamples(J().samples),m.setLite(J().lite||0),Ee(),Se.observe(e),q(),a("ready"),R=!0,{wake:We,fit:Ee,render:q,renderer:h,view:j,stats:()=>({frameMs:Re.m,dpr:d,level:Q.level,samples:J().samples,gpu:G(),programs:h.info.programs.length})}}var Cm=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mn=(i,e,t)=>new C(i,e,t),Io=Math.PI,Ir=[[0,Mn(.02,-.3,-.36),.35,.5],[.24,Mn(0,-.045,-.29),.18,.32],[.4,Mn(0,-.042,-.28),.14,.18],[.62,Mn(0,-.04,-.25),-.05,Io*.62],[.78,Mn(0,-.02,-.15),-.12,Io],[.95,Mn(0,-.003,-.075),-.02,Io],[1,Mn(0,0,-.068),0,Io]];async function Pm({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new ti({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=mi,n.toneMappingExposure=.8,n.outputColorSpace=Ot,n.localClippingEnabled=!0;let r=new pn,s=new Yt(50,16/9,.005,20);{let z=new ei(n);r.environment=z.fromScene(new os,.04).texture,z.dispose()}r.environmentIntensity=.22,await t();let o=new Jn(11128831,2.4);o.position.set(-.5,.5,-1.2);let a=new Jn(11128831,1.5);a.position.set(.6,.6,-1.2);let c=new Jn(14674175,.9);c.position.set(-.4,1,.7);let l=new ir(10465480,263430,.12);r.add(o,a,c,l);let u=await new Promise((z,j)=>new ar().parse(Ao(e),"",z,j));await t();let h=u.scene,f=new dn().setFromObject(h),d=Mn(0,-.03,.075);h.position.sub(f.getCenter(Mn(0,0,0))).sub(d);let g=new ft;g.add(h);let v=new ft;v.add(g),r.add(v);let m=[new kn,new kn,new kn,new kn],p=[[Mn(0,0,1),Mn(0,0,-.08)],[Mn(0,-1,0),Mn(0,.05,0)],[Mn(1,0,0),Mn(-.09,0,0)],[Mn(-1,0,0),Mn(.09,0,0)]];h.traverse(z=>{if(z.isMesh)for(let j of[].concat(z.material))j.clippingPlanes=m,j.side=Vt});let b=Mn(0,0,0),x=Mn(0,0,0);function y(){v.updateMatrixWorld(!0),p.forEach(([z,j],q)=>m[q].setFromNormalAndCoplanarPoint(b.copy(z).transformDirection(g.matrixWorld),x.copy(j).applyMatrix4(g.matrixWorld)))}let S=Ir.map(z=>z[0]),M=new Ii(Ir.map(z=>z[1]),!1,"centripetal"),E=Ir.length,R=z=>z*z*(3-2*z),w=1;function _(z,j,q){let G=Math.max(1,z),ve=Math.max(1,j);n.setPixelRatio(Math.min(q,2)),n.setSize(G,ve,!1),s.aspect=G/ve;let ee=2*Math.atan(Math.tan(50/2*Io/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(ee/2)/s.aspect)*180/Io),s.updateProjectionMatrix(),w=s.aspect<1?.7:1}y(),await n.compileAsync(r,s),await t();let I=Mn(0,0,0);function N(z){let j=Cm(z),q=0;for(;q<E-2&&j>S[q+1];)q++;let G=R(Cm((j-S[q])/(S[q+1]-S[q])));M.getPoint((q+G)/(E-1),I),v.position.set(I.x,I.y*(.6+.4*w),I.z*w),v.rotation.set(Ir[q][2]+(Ir[q+1][2]-Ir[q][2])*G,0,.04*(1-j)),g.rotation.y=Ir[q][3]+(Ir[q+1][3]-Ir[q][3])*G,y(),n.render(r,s)}return{render:N,resize:_}}var mn=new Zi,ml=new C,Im=new ue,Lm=new ue,Dm=new ue,wa=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,s=new Float32Array(r);for(let c=0;c<r;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),mn.a.fromBufferAttribute(t,u),mn.b.fromBufferAttribute(t,h),mn.c.fromBufferAttribute(t,f),l*=mn.getArea(),s[c]=l}let o=new Float32Array(r),a=0;for(let c=0;c<r;c++)a+=s[c],o[c]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,s=-1;for(;n<=r;){let o=Math.ceil((n+r)/2);if(o===0||t[o-1]<=e&&t[o]>e){s=o;break}else e<t[o]?r=o-1:n=o+1}return s}sampleFace(e,t,n,r,s){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),mn.a.fromBufferAttribute(this.positionAttribute,l),mn.b.fromBufferAttribute(this.positionAttribute,u),mn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(mn.a,o).addScaledVector(mn.b,a).addScaledVector(mn.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(mn.a.fromBufferAttribute(this.normalAttribute,l),mn.b.fromBufferAttribute(this.normalAttribute,u),mn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(mn.a,o).addScaledVector(mn.b,a).addScaledVector(mn.c,1-(o+a)).normalize()):mn.getNormal(n)),r!==void 0&&this.colorAttribute!==void 0&&(mn.a.fromBufferAttribute(this.colorAttribute,l),mn.b.fromBufferAttribute(this.colorAttribute,u),mn.c.fromBufferAttribute(this.colorAttribute,h),ml.set(0,0,0).addScaledVector(mn.a,o).addScaledVector(mn.b,a).addScaledVector(mn.c,1-(o+a)),r.r=ml.x,r.g=ml.y,r.b=ml.z),s!==void 0&&this.uvAttribute!==void 0&&(Im.fromBufferAttribute(this.uvAttribute,l),Lm.fromBufferAttribute(this.uvAttribute,u),Dm.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(Im,o).addScaledVector(Lm,a).addScaledVector(Dm,1-(o+a))),this}};var Kf=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>Kf((i-e)/(t-e)),In=i=>i*i*(3-2*i),Yf=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Oi=(i,e,t)=>i+(e-i)*t,_i=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Qt=(i,e,t)=>new C(i,e,t);function Fm(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function Nm(i){let e={};try{return await d2(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function d2({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},r){let s=matchMedia("(pointer: coarse)").matches,o=r.renderer=new ti({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});o.debug.checkShaderErrors=!1;let a=Math.min(devicePixelRatio||1,3);o.toneMapping=mi;let c=(()=>{try{let oe=o.getContext(),le=oe.getExtension("WEBGL_debug_renderer_info");return String(le?oe.getParameter(le.UNMASKED_RENDERER_WEBGL):oe.getParameter(oe.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=s||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new ei(o),g=d.fromScene(new os,.04).texture;d.dispose();let v=o.capabilities.getMaxAnisotropy();n("env");let m=24,p=new pn;p.background=new Ke(197380);let b=new Yt(40,1,.005,30),x=new ft;p.add(x);let y=await e;await t();let S=await new Promise((oe,le)=>new ar().parse(Ao(y),"",U=>oe(U.scene),le));n("parsed"),await t(),S.updateMatrixWorld(!0);let M=[],E={uF:{value:10},uAx:{value:Qt(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new _t}},R=`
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
    }`,w=new Set;S.traverse(oe=>{if(oe.isMesh){M.push(oe),w.has(oe.material)||(w.add(oe.material),oe.material.onBeforeCompile=le=>{le.uniforms.uSwF=E.uF,le.uniforms.uSwAx=E.uAx,le.uniforms.uSwW=E.uW,le.uniforms.uCut=E.uCut,le.uniforms.uCutL=E.uCutL,le.uniforms.uHsInv=E.uHsInv,le.vertexShader=le.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),le.fragmentShader=le.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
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
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},oe.material.customProgramCacheKey=()=>"opening-sweep"),oe.material.envMap=g,oe.material.envMapIntensity=.12,oe.material.roughness!==void 0&&(oe.material.roughness=Math.max(oe.material.roughness,.42));for(let le of["map","normalMap","roughnessMap","aoMap"])oe.material[le]&&(oe.material[le].anisotropy=f?Math.min(2,v):v)}});let _=new dn;{let oe=-1e9,le=[];for(let U of M){let L=U.geometry.attributes.position;for(let k=0;k<L.count;k++){let te=Qt(0,0,0).fromBufferAttribute(L,k).applyMatrix4(U.matrixWorld);le.push(te),oe=Math.max(oe,te.z)}}for(let U of le)U.z>oe-.075&&_.expandByPoint(U)}let I=_.getCenter(Qt(0,0,0));S.position.sub(I),x.add(S),x.updateMatrixWorld(!0),_.translate(I.clone().negate());let N=new dn().setFromObject(S),z=new rr;function j(oe,le,U){z.set(Qt(oe,le,U?1:-1),Qt(0,0,U?-1:1));let L=z.intersectObjects(M,!1).map(k=>k.point);return U?L[0]:L.filter(k=>k.z>_.min.z-.03)[0]}n("centred");let q=-.022,G=.02,ve=[-.032,.032].map(oe=>j(oe,q,!1)||Qt(oe,q,-.01)),ee=new An({color:461068,roughness:.1,metalness:0,envMap:g,envMapIntensity:.7});ee.onBeforeCompile=M[0].material.onBeforeCompile,ee.customProgramCacheKey=()=>"opening-sweep";for(let oe of ve){let le=new Xe(new yr(G,64),ee);le.position.copy(oe).add(Qt(0,0,-.004)),le.rotation.y=Math.PI,x.add(le)}let Q=(oe,le=256,U=256)=>{let L=document.createElement("canvas");L.width=le,L.height=U,oe(L.getContext("2d"),le,U);let k=new di(L);return k.colorSpace=Ot,k},J=oe=>(le,U,L)=>{let k=le.createRadialGradient(U/2,L/2,0,U/2,L/2,U/2);oe.forEach(([te,re])=>k.addColorStop(te,re)),le.fillStyle=k,le.fillRect(0,0,U,L)},Te=new An({color:1776671,roughness:.72,metalness:0,alphaMap:Q(J([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),Ge=new Xe(new yr(1.8,96),Te);Ge.rotation.x=-Math.PI/2,Ge.position.y=-.16,p.add(Ge);let Me=new Xe(new Mt(.42,.42),new zt({map:Q(J([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));Me.rotation.x=-Math.PI/2,Me.position.set(0,-.159,-.04),Me.scale.set(1,1.25,1),p.add(Me);let O={uA:{value:0}},ie=new Xe(new Li(4,48,24),new gt({side:on,depthWrite:!1,uniforms:O,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));ie.renderOrder=-1,p.add(ie);let Ee=new $r(16773602,0,4,.55,1,1.4);p.add(Ee,Ee.target),Ee.target.position.set(0,-.02,0);let me=(oe,le)=>{let U=new Jn(oe,0);return U.position.copy(le),U.target.position.set(0,.02,0),p.add(U,U.target),U},Se=me(16777215,Qt(.05,.62,.42)),Re=me(14411519,Qt(-.55,.25,-.45)),Le=me(14411519,Qt(.55,.25,-.45)),qe=new ir(14673648,1446927,0);p.add(qe);let se=s?26e3:46e3,de=new gt({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:E.uF,uSwAx:E.uAx,uSwW:E.uW},transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${ba}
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
        vec3 c = vec3(${N.getCenter(Qt(0,0,0)).x.toFixed(4)}, 0.0, ${N.getCenter(Qt(0,0,0)).z.toFixed(4)});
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
      ${ya}
      void main() {
        float a = vA * softPointA();
        if (a < 0.002) discard;
        gl_FragColor = vec4(vC * a, 1.0);
      }`}),D=await(async()=>{let oe=new Float32Array(se*3),le=new Float32Array(se*3),U=new Float32Array(se*3),L=new Float32Array(se),k=new Float32Array(se),te=M.map(at=>{let yt=new wa(at).build(),ht=at.matrixWorld.getMaxScaleOnAxis();return{m:at,s:yt,nm:new Pt().getNormalMatrix(at.matrixWorld),area:yt.distribution[yt.distribution.length-1]*ht*ht}});await t();let re=te.reduce((at,yt)=>at+yt.area,0),he=Qt(0,0,0),Ue=Qt(0,0,0),be=Qt(0,0,0),Ye=N.getCenter(Qt(0,0,0)),Be=0,Oe=performance.now();for(let at of te){let yt=at===te[te.length-1]?se-Be:Math.round(se*at.area/re);for(let ht=0;ht<yt&&Be<se;ht++,Be++){for(let W=0;W<8&&(at.s.sample(he,Ue),he.applyMatrix4(at.m.matrixWorld),Ue.applyMatrix3(at.nm).normalize(),!(Ue.dot(be.subVectors(he,Ye))>0));W++);oe.set([he.x,he.y,he.z],Be*3),U.set([Ue.x,Ue.y,Ue.z],Be*3);let Lt=_i(Be);k[Be]=Lt;let A=.1+.04*Math.sqrt(_i(Be+7));le.set([_i(Be+3)*Math.PI*2,A,Ye.y-.02+(_i(Be+13)-.5)*.02],Be*3),L[Be]=Kf(.65*(A-.1)/.04+.35*_i(Be+17)),performance.now()-Oe>m&&(await t(),Oe=performance.now())}}let et=new Tt;et.setAttribute("position",new xt(oe,3)),et.setAttribute("aS",new xt(le,3)),et.setAttribute("aN",new xt(U,3)),et.setAttribute("aD",new xt(L,1)),et.setAttribute("aR",new xt(k,1));let ct=new Hn(et,de);return ct.frustumCulled=!1,ct.renderOrder=3,ct})();x.add(D),n("points");let We={uA:{value:0}},we=new Xe(new Mt(2,2),new gt({uniforms:We,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));we.frustumCulled=!1,we.renderOrder=20,we.visible=!1,p.add(we);let Ae=s?1600:2800,fe={uA:{value:0},uRun:{value:0},uT:{value:0},uH:de.uniforms.uH,uAsp:{value:1},uLA:{value:new C(0,0,1)},uLB:{value:new C(0,0,1)},uHalf:{value:new ue(1,1)},uOpen:{value:0},uRush:{value:0}},nt=(()=>{let oe=new Float32Array(Ae*4);for(let L=0;L<Ae;L++)oe.set([_i(L+101)*Math.PI*2,.18+.82*Math.sqrt(_i(L+211)),_i(L+307),_i(L+409)],L*4);let le=new Tt;le.setAttribute("position",new xt(new Float32Array(Ae*3),3)),le.setAttribute("aF",new xt(oe,4));let U=new Hn(le,new gt({uniforms:fe,transparent:!0,depthTest:!1,depthWrite:!1,blending:ln,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        ${ba}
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
        }`,fragmentShader:`varying float vA; varying vec3 vC; ${ya}
        varying float vR, vE;
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return U.frustumCulled=!1,U.renderOrder=21,U.visible=!1,U})();p.add(nt);let ze=.42,P=0,T=oe=>{let le=bn(oe,P,.38);return Oi(-.226,-.095,1-(1-le)*(1-le))},Y={z:-.1,a:N.max.x,b:-.1-N.min.z,end:1.66},X=s?5e3:6500,Z={uD:{value:0},uT:{value:0},uH:de.uniforms.uH,uA:{value:0}},K=await(async()=>{let oe=new Float32Array(X*3),le=new Float32Array(X*4),U=new Float32Array(X*3),L=new Float32Array(X*2),k=new wa(M[0]).build();await t();let te=Qt(0,0,0),re=ct=>Oi(.25,.095,In(bn(ct,.06,.38))),he=ct=>Fm(ze,Math.PI,In(bn(ct,0,.36))),Ue=(ct,at)=>{for(let yt=P+.002;yt<=.4;yt+=.002){let ht=he(yt);if(at<T(yt)||-Math.sin(ht)*ct+Math.cos(ht)*at>re(yt))return yt}return-1},be=0,Ye=0,Be=performance.now();for(;be<X&&Ye<X*40;){Ye++,k.sample(te),te.applyMatrix4(M[0].matrixWorld);let ct=te.x/Y.a,at=(te.z-Y.z)/Y.b,yt=Math.hypot(ct,at),ht=yt<.86;if(ht&&te.y<.03||te.z>-.098)continue;let Lt=Ue(te.x,te.z);if(Lt<0)continue;let A=_i(be+901),W=_i(be+977),H=_i(be+1031),$=_i(be+1103),V=Math.atan2(ct,at),Fe=ve[te.x<0?0:1],He=W*Math.PI*2,tt=G*.78*Math.sqrt(H),$e=Math.max(Lt+.13,.47+.16*A);oe.set([te.x,te.y,te.z],be*3),le.set([V,yt-.06,Lt,$e],be*4),U.set([Fe.x+Math.cos(He)*tt,Fe.y+Math.sin(He)*tt,Fe.z-.005],be*3),L.set([$,ht?1:0],be*2),be++,performance.now()-Be>m&&(await t(),Be=performance.now())}let Oe=new Tt;Oe.setAttribute("position",new xt(oe.subarray(0,be*3),3)),Oe.setAttribute("aJ",new xt(le.subarray(0,be*4),4)),Oe.setAttribute("aT",new xt(U.subarray(0,be*3),3)),Oe.setAttribute("aK",new xt(L.subarray(0,be*2),2));let et=new Hn(Oe,new gt({uniforms:Z,transparent:!0,depthWrite:!1,blending:ln,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return et.frustumCulled=!1,et.renderOrder=4,et.visible=!1,et})();x.add(K),n("dust");let xe=r.post=fl(o);xe.setSamples(f?h:u);function ke(){if(f)return;f=!0,xe.setSamples(h);let oe=o.getContext(),le=oe.getExtension("EXT_texture_filter_anisotropic");if(!le)return;let U=new Set;for(let L of M)for(let k of["map","normalMap","roughnessMap","aoMap"]){let te=L.material[k],re=te&&o.properties.get(te).__webglTexture;!re||U.has(re)||(U.add(re),te.anisotropy=Math.min(2,v),o.state.bindTexture(oe.TEXTURE_2D,re),oe.texParameterf(oe.TEXTURE_2D,le.TEXTURE_MAX_ANISOTROPY_EXT,te.anisotropy))}}let Pe=1,Ie=1,ge=40,pe={p0:Qt(0,0,.35),p1:Qt(0,0,.1),p1b:Qt(0,0,.1),p2:Qt(0,0,0),l0:Qt(0,0,0),l1:Qt(0,0,0),l2:Qt(0,0,0)};function rt(){let oe=Pe/Ie<1,le=(ve[0].z+ve[1].z)/2,U=(N.max.y+N.min.y)/2,L=oe?.16:.115,k=-le+.004,te=-ve[1].x;pe.p0.set(0,U+.03,oe?.46:.35),pe.l0.set(0,U-.006,0),pe.p1.set(0,q,k+L),pe.l1.set(0,q,-.3),pe.p1b.set(0,q,k+L*.82),pe.p2.set(te,q,k+.0015),pe.l2.set(te,q,-.3)}let Qe="";function ae(oe,le){Pe=Math.max(1,oe),Ie=Math.max(1,le);let U=`${Pe}x${Ie}`;U!==Qe&&(Qe=U,o.setDrawingBufferSize(Pe,Ie,a),xe.setSize(Pe,Ie,a),de.uniforms.uH.value=Ie*a*.5,b.aspect=Pe/Ie,ge=Pe/Ie<1?62:40,fe.uAsp.value=Math.max(1,Pe/Ie),de.uniforms.uRing.value=Pe/Ie<1?.68:1,rt())}let Ce=Qt(0,0,0),Ve=Qt(0,0,0),Je=Qt(0,0,0),B=Qt(0,0,0),Ne=Qt(0,0,0),ce=Qt(0,0,0),_e=0;function F({t:oe=0,intro:le=1,form:U=1,reveal:L=1,d:k=0,p:te=k,run:re,w:he=0}={}){_e=k;let Ue=ze-.55*(1-Yf(Kf(U*.6+L*.4)))+.035*Math.sin(oe*.4)*(1-In(bn(k,0,.1))),be=In(bn(k,0,.36)),Ye=Yf(bn(k,.18,.56)),Be=In(bn(k,.5,.78)),Oe=In(bn(k,.74,1)),et=In(bn(k,.06,.38));E.uCut.value=et<=0?10:Oi(.25,.095,et),E.uCutL.value=k<=P?-10:T(k),x.rotation.y=Fm(Ue,Math.PI,be),x.updateMatrixWorld(!0),E.uHsInv.value.copy(x.matrixWorld).invert();let ct=In(bn(L,.05,.9)),at=.17,yt=E.uAx.value.dot(N.getCenter(Je));E.uF.value=ct>=1?10:yt+Oi(-at-.1,at+.1,ct),S.visible=ct>0,de.uniforms.uYaw.value=x.rotation.y;let ht=1-In(bn(L,.8,.95));de.uniforms.uForm.value=U,de.uniforms.uIn.value=le,de.uniforms.uFade.value=ht,de.uniforms.uT.value=oe,D.visible=ht>.001&&le>0;let Lt=In(bn(L,0,.2)),A=In(bn(L,.15,1)),W=1-In(bn(k,.74,.86)),H=1-In(bn(k,.77,.92)),$=Oi(1.35,-.62,Yf(bn(L,.05,1)));Ee.position.set(Math.sin($)*.85,.55,Math.cos($)*.85);let V=Oi(.6,1,H)*(1-In(bn(k,.84,.95)));Ee.intensity=1.15*Lt*Oi(.1,1,W)*H,Se.intensity=.09*Lt*W*H,Re.intensity=Le.intensity=.26*Lt*W*H,qe.intensity=.04*A*W*H;for(let Fe of M)Fe.material.envMapIntensity=.12*Lt*V;if(ee.envMapIntensity=.5*Oi(.9,1,H),We.uA.value=Oi(.6*In(bn(k,.76,.94)),1,In(bn(k,.86,.95))),we.visible=We.uA.value>0,fe.uA.value=In(bn(k,.48,.66)),fe.uOpen.value=In(bn(k,.88,.99)),fe.uRun.value=re??2.6*te+2.5*te*te*te,fe.uT.value=oe,fe.uRush.value=he,nt.visible=fe.uA.value>0,Z.uD.value=k,Z.uT.value=oe,Z.uA.value=1,K.visible=k>P&&k<.72,O.uA.value=.45*A*H,Te.opacity=.7*A*H,Me.material.opacity=Lt*H,xe.setGlow(Oi(.34,.3,Lt),Oi(.3,.15,Lt),Oi(.9,1,Lt)),xe.uniforms.uVig.value=0,xe.uniforms.uRew.value=0,xe.uniforms.uT.value=oe,b.position.lerpVectors(pe.p0,pe.p1,Ye),Ve.lerpVectors(pe.l0,pe.l1,Ye),b.position.lerp(pe.p1b,Be),b.position.lerp(pe.p2,Oe),Ve.lerp(pe.l2,Oe),b.up.set(0,1,0),b.lookAt(Ve),b.fov=ge,b.updateProjectionMatrix(),b.updateMatrixWorld(),nt.visible){let Fe=(He,tt)=>{B.set(He.x,He.y,He.z-.004).applyMatrix4(x.matrixWorld).project(b),Ne.set(He.x+G,He.y,He.z-.004).applyMatrix4(x.matrixWorld).project(b);let $e=B.x*Pe/2,dt=B.y*Ie/2;tt.set($e,dt,Math.hypot(Ne.x*Pe/2-$e,Ne.y*Ie/2-dt))};Fe(ve[1],fe.uLA.value),Fe(ve[0],fe.uLB.value),fe.uHalf.value.set(Pe/2,Ie/2)}}function ne(oe){F(oe),xe.render(p,b)}ne.pose=F;function De(){let oe=ve[0],le=(be,Ye,Be)=>be.set(oe.x+Ye,oe.y+Be,oe.z-.0015).applyMatrix4(x.matrixWorld).project(b);le(B,0,0),le(Ne,G,0),le(ce,0,G);let U=be=>[(be.x*.5+.5)*Pe,(.5-be.y*.5)*Ie],[L,k]=U(B),[te,re]=U(Ne),[he,Ue]=U(ce);return{x:L,y:k,rx:Math.hypot(te-L,re-k),ry:Math.hypot(he-L,Ue-k),d:_e}}ae(i.clientWidth||innerWidth,i.clientHeight||innerHeight),ne.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let oe=new cn(1,1,{type:Vn}),le=new Mt(2,2),U=k=>{let te=new ft;for(let[re,he]of xe.programs())he===k&&te.add(new Xe(le,re));return te},L=[[p,b,oe],[U(!1),b,oe],[U(!0),b,null]].map(([k,te,re])=>{o.setRenderTarget(re);try{return o.compileAsync(k,te)}finally{o.setRenderTarget(null)}});await Promise.all(L),oe.dispose(),le.dispose(),await t()}n("compiled");for(let oe of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])ne(oe),await t();return n("warm"),{render:ne,resize:ae,lens:De,lighten:ke,renderer:o,dispose(){p.traverse(oe=>{oe.geometry?.dispose?.();for(let le of[].concat(oe.material||[])){for(let U of[...Object.values(le),...Object.values(le.uniforms||{}).map(L=>L&&L.value)])U&&U.isTexture&&U.dispose();le.dispose()}}),g.dispose(),xe.dispose?.(),o.dispose(),o.forceContextLoss()}}}return jm(p2);})();
