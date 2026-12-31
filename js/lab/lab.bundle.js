/*! Lab and portrait — built from js/scene-3d.js; includes Three.js r170 (MIT, Copyright 2010-2024 Three.js authors). Do not edit: rebuild from source. */
var HiWiLabBundle=(()=>{var Gl=Object.defineProperty;var Lg=Object.getOwnPropertyDescriptor;var Fg=Object.getOwnPropertyNames;var Dg=Object.prototype.hasOwnProperty;var Ng=(i,e)=>{for(var t in e)Gl(i,t,{get:e[t],enumerable:!0})},Ug=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Fg(e))!Dg.call(i,r)&&r!==t&&Gl(i,r,{get:()=>e[r],enumerable:!(n=Lg(e,r))||n.enumerable});return i};var Og=i=>Ug(Gl({},"__esModule",{value:!0}),i);var PM={};Ng(PM,{loadPortraitAsset:()=>Am,portraitPresentation:()=>If,sampleTextTargets:()=>Rm,startBMWDrive:()=>Zm,startLab:()=>vm,startNow:()=>_g,startOpening:()=>Ig,startPortrait:()=>ym,startWear:()=>Eg});var kg=0,Pd=1,zg=2;var nl=1,Wh=2,wr=3,ii=0,fn=1,Nt=2,or=0,ha=1,Pn=2,Id=3,Ld=4,La=5,ys=100,Bg=101,Hg=102,Vg=103,Gg=104,Wg=200,Ls=201,qg=202,Xg=203,Tu=204,_s=205,jg=206,Yg=207,Kg=208,Zg=209,Jg=210,Qg=211,$g=212,ev=213,tv=214,Au=0,mo=1,go=2,ga=3,Ru=4,Cu=5,Pu=6,Iu=7,qh=0,nv=1,iv=2,Ni=0,Xh=1,jh=2,Yh=3,Si=4,rv=5,Kh=6,Zh=7,Fd="attached",sv="detached",tp=300,va=301,xa=302,Lu=303,Fu=304,il=306,ri=1e3,_r=1001,vo=1002,jn=1003,Jh=1004;var ca=1005;var wn=1006,lo=1007;var _n=1008;var Sr=1009,np=1010,ip=1011,xo=1012,Qh=1013,cr=1014,er=1015,Sn=1016,$h=1017,ef=1018,ba=1020,rp=35902,sp=1021,ap=1022,Di=1023,op=1024,cp=1025,fa=1026,ya=1027,tf=1028,nf=1029,lp=1030,rf=1031;var sf=1033,Ac=33776,Rc=33777,Cc=33778,Pc=33779,Du=35840,Nu=35841,Uu=35842,Ou=35843,ku=36196,zu=37492,Bu=37496,Hu=37808,Vu=37809,Gu=37810,Wu=37811,qu=37812,Xu=37813,ju=37814,Yu=37815,Ku=37816,Zu=37817,Ju=37818,Qu=37819,$u=37820,eh=37821,Ic=36492,th=36494,nh=36495,up=36283,ih=36284,rh=36285,sh=36286;var wa=2300,_a=2301,Wl=2302,Dd=2400,Nd=2401,Ud=2402,av=2500;var hp=0,rl=1,No=2,ov=3200,af=3201;var of=0,cv=1,jr="",Jt="srgb",Yn="srgb-linear",sl="linear",sn="srgb";var js=7680;var Od=519,lv=512,uv=513,hv=514,al=515,fv=516,dv=517,pv=518,mv=519,ah=35044;var kd="300 es",Mr=2e3,Lc=2001,Zr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=1234567,da=Math.PI/180,Ma=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Un(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function gv(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function vv(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function xv(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function bv(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function yv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _v(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mv(i,e){return i+Math.random()*(e-i)}function Ev(i){return i*(.5-Math.random())}function Sv(i){i!==void 0&&(zd=i);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tv(i){return i*da}function Av(i){return i*Ma}function Rv(i){return(i&i-1)===0&&i!==0}function Cv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Iv(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),h=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),m=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kn={DEG2RAD:da,RAD2DEG:Ma,generateUUID:Ui,clamp:Un,euclideanModulo:cf,mapLinear:gv,inverseLerp:vv,lerp:uo,damp:xv,pingpong:bv,smoothstep:yv,smootherstep:wv,randInt:_v,randFloat:Mv,randFloatSpread:Ev,seededRandom:Sv,degToRad:Tv,radToDeg:Av,isPowerOfTwo:Rv,ceilPowerOfTwo:Cv,floorPowerOfTwo:Pv,setQuaternionFromProperEuler:Iv,normalize:cn,denormalize:$i},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],x=r[1],b=r[4],y=r[7],A=r[2],E=r[5],w=r[8];return s[0]=a*v+o*x+c*A,s[3]=a*g+o*b+c*E,s[6]=a*p+o*y+c*w,s[1]=l*v+u*x+h*A,s[4]=l*g+u*b+h*E,s[7]=l*p+u*y+h*w,s[2]=f*v+d*x+m*A,s[5]=f*g+d*b+m*E,s[8]=f*p+d*y+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*s,d=l*s-a*c,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ql.makeScale(e,t)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new zt;function fp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lv(){let i=bo("canvas");return i.style.display="block",i}var Bd={};function oo(i){i in Bd||(Bd[i]=!0,console.warn(i))}function Fv(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Dv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qt={enabled:!0,workingColorSpace:Yn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===sn&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===sn&&(i.r=pa(i.r),i.g=pa(i.g),i.b=pa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jr?sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hd=[.64,.33,.3,.6,.15,.06],Vd=[.2126,.7152,.0722],Gd=[.3127,.329],Wd=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Yn]:{primaries:Hd,whitePoint:Gd,transfer:sl,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:Vd,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:Hd,whitePoint:Gd,transfer:sn,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:Vd,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}});var Ys,oh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ys===void 0&&(Ys=bo("canvas")),Ys.width=e.width,Ys.height=e.height;let n=Ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Er(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Er(t[n]/255)*255):t[n]=Er(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uv=0,Fc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xl(r[a].image)):s.push(Xl(r[a]))}else s=Xl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ov=0,Hn=class i extends Zr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_r,r=_r,s=wn,a=_n,o=Di,c=Sr,l=i.DEFAULT_ANISOTROPY,u=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=Ui(),this.name="",this.source=new Fc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=tp;Hn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,A=(p+1)/2,E=(u+f)/4,w=(h+v)/4,S=(m+g)/4;return b>y&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=E/n,s=w/n):y>A?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=w/s,r=S/s),this.set(n,r,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ch=class extends Zr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ch{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dc=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lh=class extends Hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(h!==v||c!==f||l!==d||u!==m){let g=1-o,p=c*f+l*d+u*m+h*v,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*x);g=Math.sin(g*E)/A,o=Math.sin(o*E)/A}let y=o*x;if(c=c*g+f*y,l=l*g+d*y,u=u*g+m*y,h=h*g+v*y,g===1-o){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-o*d,e[t+2]=l*m+u*d+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),h=o(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new F,Xd=new ui,bn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zi):Zi.fromBufferAttribute(s,a),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),Ko.subVectors(this.max,$a),Ks.subVectors(e.a,$a),Zs.subVectors(e.b,$a),Js.subVectors(e.c,$a),Hr.subVectors(Zs,Ks),Vr.subVectors(Js,Zs),ds.subVectors(Ks,Js);let t=[0,-Hr.z,Hr.y,0,-Vr.z,Vr.y,0,-ds.z,ds.y,Hr.z,0,-Hr.x,Vr.z,0,-Vr.x,ds.z,0,-ds.x,-Hr.y,Hr.x,0,-Vr.y,Vr.x,0,-ds.y,ds.x,0];return!Yl(t,Ks,Zs,Js,Ko)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,Ks,Zs,Js,Ko))?!1:(Zo.crossVectors(Hr,Vr),t=[Zo.x,Zo.y,Zo.z],Yl(t,Ks,Zs,Js,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mr=[new F,new F,new F,new F,new F,new F,new F,new F],Zi=new F,Yo=new bn,Ks=new F,Zs=new F,Js=new F,Hr=new F,Vr=new F,ds=new F,$a=new F,Ko=new F,Zo=new F,ps=new F;function Yl(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ps.fromArray(i,s);let o=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var kv=new bn,eo=new F,Kl=new F,yi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kv.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(eo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Kl)),this.expandByPoint(eo.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gr=new F,Zl=new F,Jo=new F,Gr=new F,Jl=new F,Qo=new F,Ql=new F,Ms=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Zl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Zl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),o=Gr.dot(this.direction),c=-Gr.dot(Jo),l=Gr.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*c-o,f=a*o-c,m=s*u,h>=0)if(f>=-m)if(f<=m){let v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Zl).addScaledVector(Jo,f),d}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),r=gr.dot(gr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,r,s){Jl.subVectors(t,e),Qo.subVectors(n,e),Ql.crossVectors(Jl,Qo);let a=this.direction.dot(Ql),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gr.subVectors(this.origin,e);let c=o*this.direction.dot(Qo.crossVectors(Gr,Qo));if(c<0)return null;let l=o*this.direction.dot(Jl.cross(Gr));if(l<0||c+l>a)return null;let u=-o*Gr.dot(Ql);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,r,s,a,o,c,l,u,h,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,h,f,d,m,v,g)}set(e,t,n,r,s,a,o,c,l,u,h,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Qs.setFromMatrixColumn(e,0).length(),s=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,m=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,v=l*h;t[0]=f-v*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,d=a*h,m=o*u,v=o*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=v-f*h,t[8]=m*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-v*h}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=a*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zv,e,Bv)}lookAt(e,t,n){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Wr.crossVectors(n,xi),Wr.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Wr.crossVectors(n,xi)),Wr.normalize(),$o.crossVectors(xi,Wr),r[0]=Wr.x,r[4]=$o.x,r[8]=xi.x,r[1]=Wr.y,r[5]=$o.y,r[9]=xi.y,r[2]=Wr.z,r[6]=$o.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],x=n[3],b=n[7],y=n[11],A=n[15],E=r[0],w=r[4],S=r[8],M=r[12],_=r[1],I=r[5],L=r[9],C=r[13],D=r[2],U=r[6],O=r[10],ie=r[14],z=r[3],le=r[7],H=r[11],re=r[15];return s[0]=a*E+o*_+c*D+l*z,s[4]=a*w+o*I+c*U+l*le,s[8]=a*S+o*L+c*O+l*H,s[12]=a*M+o*C+c*ie+l*re,s[1]=u*E+h*_+f*D+d*z,s[5]=u*w+h*I+f*U+d*le,s[9]=u*S+h*L+f*O+d*H,s[13]=u*M+h*C+f*ie+d*re,s[2]=m*E+v*_+g*D+p*z,s[6]=m*w+v*I+g*U+p*le,s[10]=m*S+v*L+g*O+p*H,s[14]=m*M+v*C+g*ie+p*re,s[3]=x*E+b*_+y*D+A*z,s[7]=x*w+b*I+y*U+A*le,s[11]=x*S+b*L+y*O+A*H,s[15]=x*M+b*C+y*ie+A*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*h-r*l*h-s*o*f+n*l*f+r*o*d-n*c*d)+v*(+t*c*d-t*l*f+s*a*f-r*a*d+r*l*u-s*c*u)+g*(+t*l*h-t*o*d-s*a*h+n*a*d+s*o*u-n*l*u)+p*(-r*o*u-t*c*h+t*o*f+r*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=h*g*l-v*f*l+v*c*d-o*g*d-h*c*p+o*f*p,b=m*f*l-u*g*l-m*c*d+a*g*d+u*c*p-a*f*p,y=u*v*l-m*h*l+m*o*d-a*v*d-u*o*p+a*h*p,A=m*h*c-u*v*c-m*o*f+a*v*f+u*o*g-a*h*g,E=t*x+n*b+r*y+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=x*w,e[1]=(v*f*s-h*g*s-v*r*d+n*g*d+h*r*p-n*f*p)*w,e[2]=(o*g*s-v*c*s+v*r*l-n*g*l-o*r*p+n*c*p)*w,e[3]=(h*c*s-o*f*s-h*r*l+n*f*l+o*r*d-n*c*d)*w,e[4]=b*w,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*w,e[6]=(m*c*s-a*g*s-m*r*l+t*g*l+a*r*p-t*c*p)*w,e[7]=(a*f*s-u*c*s+u*r*l-t*f*l-a*r*d+t*c*d)*w,e[8]=y*w,e[9]=(m*h*s-u*v*s-m*n*d+t*v*d+u*n*p-t*h*p)*w,e[10]=(a*v*s-m*o*s+m*n*l-t*v*l-a*n*p+t*o*p)*w,e[11]=(u*o*s-a*h*s-u*n*l+t*h*l+a*n*d-t*o*d)*w,e[12]=A*w,e[13]=(u*v*r-m*h*r+m*n*f-t*v*f-u*n*g+t*h*g)*w,e[14]=(m*o*r-a*v*r-m*n*c+t*v*c+a*n*g-t*o*g)*w,e[15]=(a*h*r-u*o*r+u*n*c-t*h*c-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,f=s*l,d=s*u,m=s*h,v=a*u,g=a*h,p=o*h,x=c*l,b=c*u,y=c*h,A=n.x,E=n.y,w=n.z;return r[0]=(1-(v+p))*A,r[1]=(d+y)*A,r[2]=(m-b)*A,r[3]=0,r[4]=(d-y)*E,r[5]=(1-(f+p))*E,r[6]=(g+x)*E,r[7]=0,r[8]=(m+b)*w,r[9]=(g-x)*w,r[10]=(1-(f+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Qs.set(r[0],r[1],r[2]).length(),a=Qs.set(r[4],r[5],r[6]).length(),o=Qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let l=1/s,u=1/a,h=1/o;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Mr){let c=this.elements,l=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(o===Mr)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Lc)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Mr){let c=this.elements,l=1/(t-e),u=1/(n-r),h=1/(a-s),f=(t+e)*l,d=(n+r)*u,m,v;if(o===Mr)m=(a+s)*h,v=-2*h;else if(o===Lc)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new F,Ji=new bt,zv=new F(0,0,0),Bv=new F(1,1,1),Wr=new F,$o=new F,xi=new F,jd=new bt,Yd=new ui,wi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hv=0,Kd=new F,$s=new ui,vr=new bt,ec=new F,to=new F,Vv=new F,Gv=new ui,Zd=new F(1,0,0),Jd=new F(0,1,0),Qd=new F(0,0,1),$d={type:"added"},Wv={type:"removed"},ea={type:"childadded",child:null},$l={type:"childremoved",child:null},gn=class i extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new wi,n=new ui,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new zt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(to,ec,this.up):vr.lookAt(ec,to,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(vr),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wv),$l.child=e,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Gv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gn.DEFAULT_UP=new F(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new F,xr=new F,eu=new F,br=new F,ta=new F,na=new F,e0=new F,tu=new F,nu=new F,iu=new F,ru=new _t,su=new _t,au=new _t,ar=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qi.subVectors(e,t),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qi.subVectors(r,t),xr.subVectors(n,t),eu.subVectors(e,t);let a=Qi.dot(Qi),o=Qi.dot(xr),c=Qi.dot(eu),l=xr.dot(xr),u=xr.dot(eu),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,m=(a*u-o*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,br)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,br.x),c.addScaledVector(a,br.y),c.addScaledVector(o,br.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return ru.setScalar(0),su.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),su.fromBufferAttribute(e,n),au.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ru,s.x),a.addScaledVector(su,s.y),a.addScaledVector(au,s.z),a}static isFrontFacing(e,t,n,r){return Qi.subVectors(n,t),xr.subVectors(e,t),Qi.cross(xr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Qi.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;ta.subVectors(r,n),na.subVectors(s,n),tu.subVectors(e,n);let c=ta.dot(tu),l=na.dot(tu);if(c<=0&&l<=0)return t.copy(n);nu.subVectors(e,r);let u=ta.dot(nu),h=na.dot(nu);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(ta,a);iu.subVectors(e,s);let d=ta.dot(iu),m=na.dot(iu);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(na,o);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return e0.subVectors(s,r),o=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(e0,o);let p=1/(g+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},tc={h:0,s:0,l:0};function ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=qt.workingColorSpace){if(e=cf(e,1),t=Un(t,0,1),n=Un(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ou(a,s,e+1/3),this.g=ou(a,s,e),this.b=ou(a,s,e-1/3)}return qt.toWorkingColorSpace(this,r),this}setStyle(e,t=Jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=pa(e.r),this.g=pa(e.g),this.b=pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return qt.fromWorkingColorSpace(Xn.copy(this),e),Math.round(Un(Xn.r*255,0,255))*65536+Math.round(Un(Xn.g*255,0,255))*256+Math.round(Un(Xn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.fromWorkingColorSpace(Xn.copy(this),t);let n=Xn.r,r=Xn.g,s=Xn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qt.workingColorSpace){return qt.fromWorkingColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Jt){qt.fromWorkingColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,r=Xn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+t,qr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qr),e.getHSL(tc);let n=uo(qr.h,tc.h,t),r=uo(qr.s,tc.s,t),s=uo(qr.l,tc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ot;ot.NAMES=dp;var qv=0,hi=class extends Zr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Ui(),this.name="",this.blending=ha,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=_s,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ha&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tu&&(n.blendSrc=this.blendSrc),this.blendDst!==_s&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ga&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Od&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xt=class extends hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Cn=new F,nc=new be,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ah&&(e.usage=this.usage),e}};var Nc=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uc=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xv=0,Fi=new bt,cu=new gn,ia=new F,bi=new bn,no=new bn,Bn=new F,Ct=class i extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Uc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];no.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(bi.min,no.min),bi.expandByPoint(Bn),Bn.addVectors(bi.max,no.max),bi.expandByPoint(Bn)):(bi.expandByPoint(no.min),bi.expandByPoint(no.max))}bi.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Bn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Bn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Bn.fromBufferAttribute(o,l),c&&(ia.fromBufferAttribute(e,l),Bn.add(ia)),r=Math.max(r,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let S=0;S<n.count;S++)o[S]=new F,c[S]=new F;let l=new F,u=new F,h=new F,f=new be,d=new be,m=new be,v=new F,g=new F;function p(S,M,_){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,_),f.fromBufferAttribute(s,S),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,_),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let I=1/(d.x*m.y-m.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(I),o[S].add(v),o[M].add(v),o[_].add(v),c[S].add(g),c[M].add(g),c[_].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,M=x.length;S<M;++S){let _=x[S],I=_.start,L=_.count;for(let C=I,D=I+L;C<D;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new F,y=new F,A=new F,E=new F;function w(S){A.fromBufferAttribute(r,S),E.copy(A);let M=o[S];b.copy(M),b.sub(A.multiplyScalar(A.dot(M))).normalize(),y.crossVectors(E,M);let I=y.dot(c[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,I)}for(let S=0,M=x.length;S<M;++S){let _=x[S],I=_.start,L=_.count;for(let C=I,D=I+L;C<D;C+=3)w(e.getX(C+0)),w(e.getX(C+1)),w(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new F,s=new F,a=new F,o=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new Ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},t0=new bt,ms=new Ms,ic=new yi,n0=new F,rc=new F,sc=new F,ac=new F,lu=new F,oc=new F,i0=new F,cc=new F,Xe=class extends gn{constructor(e=new Ct,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){oc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(lu.fromBufferAttribute(h,e),a?oc.addScaledVector(lu,u):oc.addScaledVector(lu.sub(t),u))}t.add(oc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ms.copy(e.ray).recast(e.near),!(ic.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ic,n0)===null||ms.origin.distanceToSquared(n0)>(e.far-e.near)**2))&&(t0.copy(s).invert(),ms.copy(e.ray).applyMatrix4(t0),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=b;y<A;y+=3){let E=o.getX(y),w=o.getX(y+1),S=o.getX(y+2);r=lc(this,p,e,n,l,u,h,E,w,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);r=lc(this,a,e,n,l,u,h,x,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,A=b;y<A;y+=3){let E=y,w=y+1,S=y+2;r=lc(this,p,e,n,l,u,h,E,w,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let x=g,b=g+1,y=g+2;r=lc(this,a,e,n,l,u,h,x,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function jv(i,e,t,n,r,s,a,o){let c;if(e.side===fn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===ii,o),c===null)return null;cc.copy(o),cc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cc);return l<t.near||l>t.far?null:{distance:l,point:cc.clone(),object:i}}function lc(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,rc),i.getVertexPosition(c,sc),i.getVertexPosition(l,ac);let u=jv(i,e,t,n,rc,sc,ac,i0);if(u){let h=new F;ar.getBarycoord(i0,rc,sc,ac,h),r&&(u.uv=ar.getInterpolatedAttribute(r,o,c,l,h,new be)),s&&(u.uv1=ar.getInterpolatedAttribute(s,o,c,l,h,new be)),a&&(u.normal=ar.getInterpolatedAttribute(a,o,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};ar.getNormal(rc,sc,ac,f.normal),u.face=f,u.barycoord=h}return u}var si=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(h,2));function m(v,g,p,x,b,y,A,E,w,S,M){let _=y/w,I=A/S,L=y/2,C=A/2,D=E/2,U=w+1,O=S+1,ie=0,z=0,le=new F;for(let H=0;H<O;H++){let re=H*I-C;for(let Pe=0;Pe<U;Pe++){let Me=Pe*_-L;le[v]=Me*x,le[g]=re*b,le[p]=D,l.push(le.x,le.y,le.z),le[v]=0,le[g]=0,le[p]=E>0?1:-1,u.push(le.x,le.y,le.z),h.push(Pe/w),h.push(1-H/S),ie+=1}}for(let H=0;H<S;H++)for(let re=0;re<w;re++){let Pe=f+re+U*H,Me=f+re+U*(H+1),V=f+(re+1)+U*(H+1),ne=f+(re+1)+U*H;c.push(Pe,Me,ne),c.push(Me,V,ne),z+=6}o.addGroup(d,z,M),d+=z,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ea(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ni(i){let e={};for(let t=0;t<i.length;t++){let n=Ea(i[t]);for(let r in n)e[r]=n[r]}return e}function Yv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var lf={clone:Ea,merge:ni},Kv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kv,this.fragmentShader=Zv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ea(e.uniforms),this.uniformsGroups=Yv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oc=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Mr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new F,r0=new be,s0=new be,nn=class extends Oc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ra=-90,sa=1,uh=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(ra,sa,e,t);r.layers=this.layers,this.add(r);let s=new nn(ra,sa,e,t);s.layers=this.layers,this.add(s);let a=new nn(ra,sa,e,t);a.layers=this.layers,this.add(a);let o=new nn(ra,sa,e,t);o.layers=this.layers,this.add(o);let c=new nn(ra,sa,e,t);c.layers=this.layers,this.add(c);let l=new nn(ra,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lc)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},kc=class extends Hn{constructor(e,t,n,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:va,super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hh=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new kc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new si(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:Ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:or});s.uniforms.tEquirect.value=t;let a=new Xe(r,s),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=wn),new uh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},uu=new F,Jv=new F,Qv=new zt,li=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uu.subVectors(n,t).cross(Jv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qv.getNormalMatrix(e),r=this.coplanarPoint(uu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new yi,uc=new F,wo=class{constructor(e=new li,t=new li,n=new li,r=new li,s=new li,a=new li){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mr){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],x=r[13],b=r[14],y=r[15];if(n[0].setComponents(c-s,f-l,g-d,y-p).normalize(),n[1].setComponents(c+s,f+l,g+d,y+p).normalize(),n[2].setComponents(c+a,f+u,g+m,y+x).normalize(),n[3].setComponents(c-a,f-u,g-m,y-x).normalize(),n[4].setComponents(c-o,f-h,g-v,y-b).normalize(),t===Mr)n[5].setComponents(c+o,f+h,g+v,y+b).normalize();else if(t===Lc)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mp(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function $v(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],v=h[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var jt=class i extends Ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,h=e/o,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let x=p*f-a;for(let b=0;b<l;b++){let y=b*h-s;m.push(y,-x,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let b=x+l*p,y=x+l*(p+1),A=x+1+l*(p+1),E=x+1+l*p;d.push(b,y,E),d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,$x=`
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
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
#endif`,t1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,u1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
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
#endif`,g1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k1=`float getShadowMask() {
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,H1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eb=`uniform sampler2D t2D;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,ab=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,cb=`#define DISTANCE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,pb=`uniform vec3 diffuse;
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
}`,mb=`#define LAMBERT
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
}`,gb=`#define LAMBERT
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
}`,vb=`#define MATCAP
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
}`,xb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,yb=`#define NORMAL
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
}`,wb=`#define PHONG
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
}`,_b=`#define PHONG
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
}`,Mb=`#define STANDARD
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
}`,Eb=`#define STANDARD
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
}`,Sb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Ab=`uniform float size;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,Ib=`uniform float rotation;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:rx,alphatest_pars_fragment:sx,aomap_fragment:ax,aomap_pars_fragment:ox,batching_pars_vertex:cx,batching_vertex:lx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:xx,color_fragment:bx,color_pars_fragment:yx,color_pars_vertex:wx,color_vertex:_x,common:Mx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Sx,displacementmap_pars_vertex:Tx,displacementmap_vertex:Ax,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Px,colorspace_pars_fragment:Ix,envmap_fragment:Lx,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Xx,envmap_vertex:Ux,fog_vertex:Ox,fog_pars_vertex:kx,fog_fragment:zx,fog_pars_fragment:Bx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:qx,lights_toon_fragment:jx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:$x,lights_fragment_maps:e1,lights_fragment_end:t1,logdepthbuf_fragment:n1,logdepthbuf_pars_fragment:i1,logdepthbuf_pars_vertex:r1,logdepthbuf_vertex:s1,map_fragment:a1,map_pars_fragment:o1,map_particle_fragment:c1,map_particle_pars_fragment:l1,metalnessmap_fragment:u1,metalnessmap_pars_fragment:h1,morphinstance_vertex:f1,morphcolor_vertex:d1,morphnormal_vertex:p1,morphtarget_pars_vertex:m1,morphtarget_vertex:g1,normal_fragment_begin:v1,normal_fragment_maps:x1,normal_pars_fragment:b1,normal_pars_vertex:y1,normal_vertex:w1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:T1,opaque_fragment:A1,packing:R1,premultiplied_alpha_fragment:C1,project_vertex:P1,dithering_fragment:I1,dithering_pars_fragment:L1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:U1,shadowmap_vertex:O1,shadowmask_pars_fragment:k1,skinbase_vertex:z1,skinning_pars_vertex:B1,skinning_vertex:H1,skinnormal_vertex:V1,specularmap_fragment:G1,specularmap_pars_fragment:W1,tonemapping_fragment:q1,tonemapping_pars_fragment:X1,transmission_fragment:j1,transmission_pars_fragment:Y1,uv_pars_fragment:K1,uv_pars_vertex:Z1,uv_vertex:J1,worldpos_vertex:Q1,background_vert:$1,background_frag:eb,backgroundCube_vert:tb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:rb,depth_vert:sb,depth_frag:ab,distanceRGBA_vert:ob,distanceRGBA_frag:cb,equirect_vert:lb,equirect_frag:ub,linedashed_vert:hb,linedashed_frag:fb,meshbasic_vert:db,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:xb,meshnormal_vert:bb,meshnormal_frag:yb,meshphong_vert:wb,meshphong_frag:_b,meshphysical_vert:Mb,meshphysical_frag:Eb,meshtoon_vert:Sb,meshtoon_frag:Tb,points_vert:Ab,points_frag:Rb,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:Ib,sprite_frag:Lb},ut={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},sr={basic:{uniforms:ni([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:ni([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ot(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:ni([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:ni([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:ni([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new ot(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:ni([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:ni([ut.points,ut.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:ni([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:ni([ut.common,ut.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:ni([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:ni([ut.sprite,ut.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:ni([ut.common,ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:ni([ut.lights,ut.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};sr.physical={uniforms:ni([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var hc={r:0,b:0,g:0},vs=new wi,Fb=new bt;function Db(i,e,t,n,r,s,a){let o=new ot(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function m(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1,y=m(x);y===null?p(o,c):y&&y.isColor&&(p(y,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===il)?(u===void 0&&(u=new Xe(new si(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ea(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(vs)),u.material.toneMapped=qt.getTransfer(y.colorSpace)!==sn,(h!==y||f!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Xe(new jt(2,2),new At({name:"BackgroundMaterial",uniforms:Ea(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(y.colorSpace)!==sn,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,b){x.getRGB(hc,pp(i)),n.buffers.color.setClear(hc.r,hc.g,hc.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:v,addToRenderList:g}}function Nb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function o(_,I,L,C,D){let U=!1,O=h(C,L,I);s!==O&&(s=O,l(s.object)),U=d(_,C,L,D),U&&m(_,C,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(_,I,L,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,L){let C=L.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let U=D[I.id];U===void 0&&(U={},D[I.id]=U);let O=U[C];return O===void 0&&(O=f(c()),U[C]=O),O}function f(_){let I=[],L=[],C=[];for(let D=0;D<t;D++)I[D]=0,L[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:C,object:_,attributes:{},index:null}}function d(_,I,L,C){let D=s.attributes,U=I.attributes,O=0,ie=L.getAttributes();for(let z in ie)if(ie[z].location>=0){let H=D[z],re=U[z];if(re===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(re=_.instanceColor)),H===void 0||H.attribute!==re||re&&H.data!==re.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function m(_,I,L,C){let D={},U=I.attributes,O=0,ie=L.getAttributes();for(let z in ie)if(ie[z].location>=0){let H=U[z];H===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(H=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(H=_.instanceColor));let re={};re.attribute=H,H&&H.data&&(re.data=H.data),D[z]=re,O++}s.attributes=D,s.attributesNum=O,s.index=C}function v(){let _=s.newAttributes;for(let I=0,L=_.length;I<L;I++)_[I]=0}function g(_){p(_,0)}function p(_,I){let L=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;L[_]=1,C[_]===0&&(i.enableVertexAttribArray(_),C[_]=1),D[_]!==I&&(i.vertexAttribDivisor(_,I),D[_]=I)}function x(){let _=s.newAttributes,I=s.enabledAttributes;for(let L=0,C=I.length;L<C;L++)I[L]!==_[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function b(_,I,L,C,D,U,O){O===!0?i.vertexAttribIPointer(_,I,L,D,U):i.vertexAttribPointer(_,I,L,C,D,U)}function y(_,I,L,C){v();let D=C.attributes,U=L.getAttributes(),O=I.defaultAttributeValues;for(let ie in U){let z=U[ie];if(z.location>=0){let le=D[ie];if(le===void 0&&(ie==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),ie==="instanceColor"&&_.instanceColor&&(le=_.instanceColor)),le!==void 0){let H=le.normalized,re=le.itemSize,Pe=e.get(le);if(Pe===void 0)continue;let Me=Pe.buffer,V=Pe.type,ne=Pe.bytesPerElement,pe=V===i.INT||V===i.UNSIGNED_INT||le.gpuType===Qh;if(le.isInterleavedBufferAttribute){let fe=le.data,Ae=fe.stride,me=le.offset;if(fe.isInstancedInterleavedBuffer){for(let ye=0;ye<z.locationSize;ye++)p(z.location+ye,fe.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ye=0;ye<z.locationSize;ye++)g(z.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let ye=0;ye<z.locationSize;ye++)b(z.location+ye,re/z.locationSize,V,H,Ae*ne,(me+re/z.locationSize*ye)*ne,pe)}else{if(le.isInstancedBufferAttribute){for(let fe=0;fe<z.locationSize;fe++)p(z.location+fe,le.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let fe=0;fe<z.locationSize;fe++)g(z.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Me);for(let fe=0;fe<z.locationSize;fe++)b(z.location+fe,re/z.locationSize,V,H,re*ne,re/z.locationSize*fe*ne,pe)}}else if(O!==void 0){let H=O[ie];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(z.location,H);break;case 3:i.vertexAttrib3fv(z.location,H);break;case 4:i.vertexAttrib4fv(z.location,H);break;default:i.vertexAttrib1fv(z.location,H)}}}}x()}function A(){S();for(let _ in n){let I=n[_];for(let L in I){let C=I[L];for(let D in C)u(C[D].object),delete C[D];delete I[L]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let L in I){let C=I[L];for(let D in C)u(C[D].object),delete C[D];delete I[L]}delete n[_.id]}function w(_){for(let I in n){let L=n[I];if(L[_.id]===void 0)continue;let C=L[_.id];for(let D in C)u(C[D].object),delete C[D];delete L[_.id]}}function S(){M(),a=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:S,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Ub(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ob(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==Di&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let S=w===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Sr&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==er&&!S)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function kb(i){let e=this,t=null,n=0,r=!1,s=!1,a=new li,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let x=s?0:n,b=x*4,y=p.clippingState||null;c.value=y,y=u(m,f,b,d);for(let A=0;A!==b;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(h[b]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function zb(i){let e=new WeakMap;function t(a,o){return o===Lu?a.mapping=va:o===Fu&&(a.mapping=xa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Lu||o===Fu)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new hh(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var fi=class extends Oc{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},la=4,a0=[.125,.215,.35,.446,.526,.582],ws=20,hu=new fi,o0=new ot,fu=null,du=0,pu=0,mu=!1,bs=(1+Math.sqrt(5))/2,aa=1/bs,c0=[new F(-bs,aa,0),new F(bs,aa,0),new F(-aa,0,bs),new F(aa,0,bs),new F(0,bs,-aa),new F(0,bs,aa),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],di=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===va||e.mapping===xa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Sn,format:Di,colorSpace:Yn,depthBuffer:!1},r=l0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bb(s)),this._blurMaterial=Hb(s,e,t)}return r}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,hu)}_sceneToCubeUV(e,t,n,r){let o=new nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(o0),u.toneMapping=Ni,u.autoClear=!1;let d=new Xt({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new Xe(new si,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(o0),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let b=this._cubeSize;fc(r,x*b,p>2?b:0,b,b),u.setRenderTarget(r),v&&u.render(m,o),u.render(e,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===va||e.mapping===xa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=h0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u0());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Xe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,hu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=c0[(r-s-1)%c0.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ws-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ws;g>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],x=0;for(let w=0;w<ws;++w){let S=w/v,M=Math.exp(-S*S/2);p.push(M),w===0?x+=M:w<g&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;let y=this._sizeLods[r],A=3*y*(r>b-la?r-b+la:0),E=4*(this._cubeSize-y);fc(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(h,hu)}};function Bb(i){let e=[],t=[],n=[],r=i,s=i-la+1+a0.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-la?c=a0[a-i+la-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*d),b=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let E=0;E<d;E++){let w=E%3*2/3-1,S=E>2?0:-1,M=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];x.set(M,v*m*E),b.set(f,g*m*E);let _=[E,E,E,E,E,E];y.set(_,p*m*E)}let A=new Ct;A.setAttribute("position",new Ut(x,v)),A.setAttribute("uv",new Ut(b,g)),A.setAttribute("faceIndex",new Ut(y,p)),e.push(A),r>la&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function l0(i,e,t){let n=new an(i,e,t);return n.texture.mapping=il,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Hb(i,e,t){let n=new Float32Array(ws),r=new F(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function u0(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function h0(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function Vb(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Lu||c===Fu,u=c===va||c===xa;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new di(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new di(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Gb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Wb(i,e,t,n){let r={},s=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,m=h.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let b=0,y=x.length;b<y;b+=3){let A=x[b+0],E=x[b+1],w=x[b+2];f.push(A,E,E,w,w,A)}}else if(m!==void 0){let x=m.array;v=m.version;for(let b=0,y=x.length/3-1;b<y;b+=3){let A=b+0,E=b+1,w=b+2;f.push(A,E,E,w,w,A)}}else return;let g=new(fp(f)?Uc:Nc)(f,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function qb(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*a,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*v[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Xb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jb(i,e,t){let n=new WeakMap,r=new _t;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*h),w=new Dc(E,y,A,h);w.type=er,w.needsUpdate=!0;let S=b*4;for(let _=0;_<h;_++){let I=g[_],L=p[_],C=x[_],D=y*A*4*_;for(let U=0;U<I.count;U++){let O=U*S;d===!0&&(r.fromBufferAttribute(I,U),E[D+O+0]=r.x,E[D+O+1]=r.y,E[D+O+2]=r.z,E[D+O+3]=0),m===!0&&(r.fromBufferAttribute(L,U),E[D+O+4]=r.x,E[D+O+5]=r.y,E[D+O+6]=r.z,E[D+O+7]=0),v===!0&&(r.fromBufferAttribute(C,U),E[D+O+8]=r.x,E[D+O+9]=r.y,E[D+O+10]=r.z,E[D+O+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new be(y,A)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Yb(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Es=class extends Hn{constructor(e,t,n,r,s,a,o,c,l,u=fa){if(u!==fa&&u!==ya)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===fa&&(n=cr),n===void 0&&u===ya&&(n=ba),super(null,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jn,this.minFilter=c!==void 0?c:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gp=new Hn,f0=new Es(1,1),vp=new Dc,xp=new lh,bp=new kc,d0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),v0=new Float32Array(4);function Fa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=d0[r];if(s===void 0&&(s=new Float32Array(r),d0[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function On(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=p0[e];t===void 0&&(t=new Int32Array(e),p0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2fv(this.addr,e),kn(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;i.uniform3fv(this.addr,e),kn(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4fv(this.addr,e),kn(t,e)}}function $b(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;v0.set(n),i.uniformMatrix2fv(this.addr,!1,v0),kn(t,n)}}function ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;g0.set(n),i.uniformMatrix3fv(this.addr,!1,g0),kn(t,n)}}function ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(On(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(On(t,n))return;m0.set(n),i.uniformMatrix4fv(this.addr,!1,m0),kn(t,n)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2iv(this.addr,e),kn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3iv(this.addr,e),kn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4iv(this.addr,e),kn(t,e)}}function ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;i.uniform2uiv(this.addr,e),kn(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;i.uniform3uiv(this.addr,e),kn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;i.uniform4uiv(this.addr,e),kn(t,e)}}function uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(f0.compareFunction=al,s=f0):s=gp,t.setTexture2D(e||s,r)}function hy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||xp,r)}function fy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bp,r)}function dy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vp,r)}function py(i){switch(i){case 5126:return Kb;case 35664:return Zb;case 35665:return Jb;case 35666:return Qb;case 35674:return $b;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return ry;case 35669:case 35673:return sy;case 5125:return ay;case 36294:return oy;case 36295:return cy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function my(i,e){i.uniform1fv(this.addr,e)}function gy(i,e){let t=Fa(e,this.size,2);i.uniform2fv(this.addr,t)}function vy(i,e){let t=Fa(e,this.size,3);i.uniform3fv(this.addr,t)}function xy(i,e){let t=Fa(e,this.size,4);i.uniform4fv(this.addr,t)}function by(i,e){let t=Fa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yy(i,e){let t=Fa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wy(i,e){let t=Fa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function My(i,e){i.uniform2iv(this.addr,e)}function Ey(i,e){i.uniform3iv(this.addr,e)}function Sy(i,e){i.uniform4iv(this.addr,e)}function Ty(i,e){i.uniform1uiv(this.addr,e)}function Ay(i,e){i.uniform2uiv(this.addr,e)}function Ry(i,e){i.uniform3uiv(this.addr,e)}function Cy(i,e){i.uniform4uiv(this.addr,e)}function Py(i,e,t){let n=this.cache,r=e.length,s=ol(t,r);On(n,s)||(i.uniform1iv(this.addr,s),kn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||gp,s[a])}function Iy(i,e,t){let n=this.cache,r=e.length,s=ol(t,r);On(n,s)||(i.uniform1iv(this.addr,s),kn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||xp,s[a])}function Ly(i,e,t){let n=this.cache,r=e.length,s=ol(t,r);On(n,s)||(i.uniform1iv(this.addr,s),kn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bp,s[a])}function Fy(i,e,t){let n=this.cache,r=e.length,s=ol(t,r);On(n,s)||(i.uniform1iv(this.addr,s),kn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vp,s[a])}function Dy(i){switch(i){case 5126:return my;case 35664:return gy;case 35665:return vy;case 35666:return xy;case 35674:return by;case 35675:return yy;case 35676:return wy;case 5124:case 35670:return _y;case 35667:case 35671:return My;case 35668:case 35672:return Ey;case 35669:case 35673:return Sy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ry;case 36296:return Cy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Iy;case 35680:case 36300:case 36308:case 36293:return Ly;case 36289:case 36303:case 36311:case 36292:return Fy}}var fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=py(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dy(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function x0(i,e){i.seq.push(e),i.map[e.id]=e}function Ny(i,e,t){let n=i.name,r=n.length;for(gu.lastIndex=0;;){let s=gu.exec(n),a=gu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){x0(t,l===void 0?new fh(o,i,e):new dh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new ph(o),x0(t,h)),t=h}}}var ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Ny(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function b0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Uy=37297,Oy=0;function ky(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var y0=new zt;function zy(i){qt._getMatrix(y0,qt.workingColorSpace,i);let e=`mat3( ${y0.elements.map(t=>t.toFixed(4))} )`;switch(qt.getTransfer(i)){case sl:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function w0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ky(i.getShaderSource(e),a)}else return r}function By(i,e){let t=zy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hy(i,e){let t;switch(e){case Xh:t="Linear";break;case jh:t="Reinhard";break;case Yh:t="Cineon";break;case Si:t="ACESFilmic";break;case Kh:t="AgX";break;case Zh:t="Neutral";break;case rv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new F;function Vy(){qt.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function co(i){return i!==""}function _0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function M0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(Xy,Yy)}var jy=new Map;function Yy(i,e){let t=Dt[e];if(t===void 0){let n=jy.get(e);if(n!==void 0)t=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function E0(i){return i.replace(Ky,Zy)}function Zy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function S0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wr&&(e="SHADOWMAP_TYPE_VSM"),e}function Qy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case va:case xa:e="ENVMAP_TYPE_CUBE";break;case il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $y(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xa&&(e="ENVMAP_MODE_REFRACTION"),e}function ew(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:e="ENVMAP_BLENDING_MULTIPLY";break;case nv:e="ENVMAP_BLENDING_MIX";break;case iv:e="ENVMAP_BLENDING_ADD";break}return e}function tw(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nw(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Jy(t),l=Qy(t),u=$y(t),h=ew(t),f=tw(t),d=Gy(t),m=Wy(s),v=r.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`)):(g=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Dt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Hy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,By("linearToOutputTexel",t.outputColorSpace),Vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=mh(a),a=_0(a,t),a=M0(a,t),o=mh(o),o=_0(o,t),o=M0(o,t),a=E0(a),o=E0(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+g+a,y=x+p+o,A=b0(r,r.VERTEX_SHADER,b),E=b0(r,r.FRAGMENT_SHADER,y);r.attachShader(v,A),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(I){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(v).trim(),C=r.getShaderInfoLog(A).trim(),D=r.getShaderInfoLog(E).trim(),U=!0,O=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,A,E);else{let ie=w0(r,A,"vertex"),z=w0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+ie+`
`+z)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(C===""||D==="")&&(O=!1);O&&(I.diagnostics={runnable:U,programLog:L,vertexShader:{log:C,prefix:g},fragmentShader:{log:D,prefix:p}})}r.deleteShader(A),r.deleteShader(E),S=new ma(r,v),M=qy(r,v)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Uy)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Oy++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var iw=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}};function rw(i,e,t,n,r,s,a){let o=new yo,c=new gh,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,I,L,C){let D=L.fog,U=C.geometry,O=M.isMeshStandardMaterial?L.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),z=ie&&ie.mapping===il?ie.image.height:null,le=m[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let H=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=H!==void 0?H.length:0,Pe=0;U.morphAttributes.position!==void 0&&(Pe=1),U.morphAttributes.normal!==void 0&&(Pe=2),U.morphAttributes.color!==void 0&&(Pe=3);let Me,V,ne,pe;if(le){let X=sr[le];Me=X.vertexShader,V=X.fragmentShader}else Me=M.vertexShader,V=M.fragmentShader,c.update(M),ne=c.getVertexShaderID(M),pe=c.getFragmentShaderID(M);let fe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),me=C.isInstancedMesh===!0,ye=C.isBatchedMesh===!0,We=!!M.map,J=!!M.matcap,ve=!!ie,N=!!M.aoMap,je=!!M.lightMap,Ie=!!M.bumpMap,Be=!!M.normalMap,Fe=!!M.displacementMap,tt=!!M.emissiveMap,De=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,Q=M.clearcoat>0,de=M.dispersion>0,we=M.iridescence>0,ge=M.sheen>0,ee=M.transmission>0,oe=T&&!!M.anisotropyMap,se=Q&&!!M.clearcoatMap,ce=Q&&!!M.clearcoatNormalMap,$=Q&&!!M.clearcoatRoughnessMap,ue=we&&!!M.iridescenceMap,Je=we&&!!M.iridescenceThicknessMap,nt=ge&&!!M.sheenColorMap,Ue=ge&&!!M.sheenRoughnessMap,Qe=!!M.specularMap,Ge=!!M.specularColorMap,$e=!!M.specularIntensityMap,B=ee&&!!M.transmissionMap,Oe=ee&&!!M.thicknessMap,he=!!M.gradientMap,Ee=!!M.alphaMap,Ke=M.alphaTest>0,Ye=!!M.alphaHash,xt=!!M.extensions,Te=Ni;M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Te=i.toneMapping);let xe={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Me,fragmentShader:V,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ye,batchingColor:ye&&C._colorsTexture!==null,instancing:me,instancingColor:me&&C.instanceColor!==null,instancingMorph:me&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Yn,alphaToCoverage:!!M.alphaToCoverage,map:We,matcap:J,envMap:ve,envMapMode:ve&&ie.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:je,bumpMap:Ie,normalMap:Be,displacementMap:f&&Fe,emissiveMap:tt,normalMapObjectSpace:Be&&M.normalMapType===cv,normalMapTangentSpace:Be&&M.normalMapType===of,metalnessMap:De,roughnessMap:P,anisotropy:T,anisotropyMap:oe,clearcoat:Q,clearcoatMap:se,clearcoatNormalMap:ce,clearcoatRoughnessMap:$,dispersion:de,iridescence:we,iridescenceMap:ue,iridescenceThicknessMap:Je,sheen:ge,sheenColorMap:nt,sheenRoughnessMap:Ue,specularMap:Qe,specularColorMap:Ge,specularIntensityMap:$e,transmission:ee,transmissionMap:B,thicknessMap:Oe,gradientMap:he,opaque:M.transparent===!1&&M.blending===ha&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ke,alphaHash:Ye,combine:M.combine,mapUv:We&&v(M.map.channel),aoMapUv:N&&v(M.aoMap.channel),lightMapUv:je&&v(M.lightMap.channel),bumpMapUv:Ie&&v(M.bumpMap.channel),normalMapUv:Be&&v(M.normalMap.channel),displacementMapUv:Fe&&v(M.displacementMap.channel),emissiveMapUv:tt&&v(M.emissiveMap.channel),metalnessMapUv:De&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:oe&&v(M.anisotropyMap.channel),clearcoatMapUv:se&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&v(M.sheenRoughnessMap.channel),specularMapUv:Qe&&v(M.specularMap.channel),specularColorMapUv:Ge&&v(M.specularColorMap.channel),specularIntensityMapUv:$e&&v(M.specularIntensityMap.channel),transmissionMapUv:B&&v(M.transmissionMap.channel),thicknessMapUv:Oe&&v(M.thicknessMap.channel),alphaMapUv:Ee&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Be||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(We||Ee),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ae,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Pe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:We&&M.map.isVideoTexture===!0&&qt.getTransfer(M.map.colorSpace)===sn,decodeVideoTextureEmissive:tt&&M.emissiveMap.isVideoTexture===!0&&qt.getTransfer(M.emissiveMap.colorSpace)===sn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:xt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&M.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)_.push(I),_.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(x(_,M),b(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function x(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=m[M.type],I;if(_){let L=sr[_];I=lf.clone(L.uniforms)}else I=M.uniforms;return I}function A(M,_){let I;for(let L=0,C=u.length;L<C;L++){let D=u[L];if(D.cacheKey===_){I=D,++I.usedTimes;break}}return I===void 0&&(I=new nw(i,_,M,s),u.push(I)),I}function E(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:S}}function sw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function aw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function A0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,f,d,m,v,g){let p=a(h,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(h,f,d,m,v,g){let p=a(h,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||aw),n.length>1&&n.sort(f||T0),r.length>1&&r.sort(f||T0)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function ow(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new A0,i.set(n,[a])):r>=s.length?(a=new A0,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ot};break;case"SpotLight":t={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function lw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uw=0;function hw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fw(i){let e=new cw,t=lw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let r=new F,s=new bt,a=new bt;function o(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,x=0,b=0,y=0,A=0,E=0,w=0;l.sort(hw);for(let M=0,_=l.length;M<_;M++){let I=l[M],L=I.color,C=I.intensity,D=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*C,h+=L.g*C,f+=L.b*C;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],C);w++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,z=t.get(I);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,x++}n.directional[d]=O,d++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(L).multiplyScalar(C),O.distance=D,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[v]=O;let ie=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,ie.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[v]=ie.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=U,y++}v++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(L).multiplyScalar(C),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=O,g++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let ie=I.shadow,z=t.get(I);z.shadowIntensity=ie.intensity,z.shadowBias=ie.bias,z.shadowNormalBias=ie.normalBias,z.shadowRadius=ie.radius,z.shadowMapSize=ie.mapSize,z.shadowCameraNear=ie.camera.near,z.shadowCameraFar=ie.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=O,m++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(C),O.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==x||S.numPointShadows!==b||S.numSpotShadows!==y||S.numSpotMaps!==A||S.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,S.directionalLength=d,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=x,S.numPointShadows=b,S.numSpotShadows=y,S.numSpotMaps=A,S.numLightProbes=w,n.version=uw++)}function c(l,u){let h=0,f=0,d=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function R0(i){let e=new fw(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function dw(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new R0(i),e.set(r,[o])):s>=a.length?(o=new R0(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _o=class extends hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xh=class extends hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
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
}`;function gw(i,e,t){let n=new wo,r=new be,s=new be,a=new _t,o=new _o({depthPacking:af}),c=new xh,l={},u=t.maxTextureSize,h={[ii]:fn,[fn]:ii,[Nt]:Nt},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let p=this.type;this.render=function(E,w,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(or),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=p!==wr&&this.type===wr,D=p===wr&&this.type!==wr;for(let U=0,O=E.length;U<O;U++){let ie=E[U],z=ie.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let le=z.getFrameExtents();if(r.multiply(le),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/le.x),r.x=s.x*le.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/le.y),r.y=s.y*le.y,z.mapSize.y=s.y)),z.map===null||C===!0||D===!0){let re=this.type!==wr?{minFilter:jn,magFilter:jn}:{};z.map!==null&&z.map.dispose(),z.map=new an(r.x,r.y,re),z.map.texture.name=ie.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let H=z.getViewportCount();for(let re=0;re<H;re++){let Pe=z.getViewport(re);a.set(s.x*Pe.x,s.y*Pe.y,s.x*Pe.z,s.y*Pe.w),L.viewport(a),z.updateMatrices(ie,re),n=z.getFrustum(),y(w,S,z.camera,ie,this.type)}z.isPointLightShadow!==!0&&this.type===wr&&x(z,S),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,I)};function x(E,w){let S=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new an(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,S,d,v,null)}function b(E,w,S,M){let _=null,I=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)_=I;else if(_=S.isPointLight===!0?c:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let L=_.uuid,C=w.uuid,D=l[L];D===void 0&&(D={},l[L]=D);let U=D[C];U===void 0&&(U=_.clone(),D[C]=U,w.addEventListener("dispose",A)),_=U}if(_.visible=w.visible,_.wireframe=w.wireframe,M===wr?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:h[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=S}return _}function y(E,w,S,M,_){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===wr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=e.update(E),D=E.material;if(Array.isArray(D)){let U=C.groups;for(let O=0,ie=U.length;O<ie;O++){let z=U[O],le=D[z.materialIndex];if(le&&le.visible){let H=b(E,le,M,_);E.onBeforeShadow(i,E,w,S,C,H,z),i.renderBufferDirect(S,null,C,H,E,z),E.onAfterShadow(i,E,w,S,C,H,z)}}}else if(D.visible){let U=b(E,D,M,_);E.onBeforeShadow(i,E,w,S,C,U,null),i.renderBufferDirect(S,null,C,U,E,null),E.onAfterShadow(i,E,w,S,C,U,null)}}let L=E.children;for(let C=0,D=L.length;C<D;C++)y(L[C],w,S,M,_)}function A(E){E.target.removeEventListener("dispose",A);for(let S in l){let M=l[S],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var vw={[Au]:mo,[go]:Pu,[Ru]:Iu,[ga]:Cu,[mo]:Au,[Pu]:go,[Iu]:Ru,[Cu]:ga};function xw(i,e){function t(){let B=!1,Oe=new _t,he=null,Ee=new _t(0,0,0,0);return{setMask:function(Ke){he!==Ke&&!B&&(i.colorMask(Ke,Ke,Ke,Ke),he=Ke)},setLocked:function(Ke){B=Ke},setClear:function(Ke,Ye,xt,Te,xe){xe===!0&&(Ke*=Te,Ye*=Te,xt*=Te),Oe.set(Ke,Ye,xt,Te),Ee.equals(Oe)===!1&&(i.clearColor(Ke,Ye,xt,Te),Ee.copy(Oe))},reset:function(){B=!1,he=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,Oe=!1,he=null,Ee=null,Ke=null;return{setReversed:function(Ye){if(Oe!==Ye){let xt=e.get("EXT_clip_control");Oe?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT);let Te=Ke;Ke=null,this.setClear(Te)}Oe=Ye},getReversed:function(){return Oe},setTest:function(Ye){Ye?fe(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Ye){he!==Ye&&!B&&(i.depthMask(Ye),he=Ye)},setFunc:function(Ye){if(Oe&&(Ye=vw[Ye]),Ee!==Ye){switch(Ye){case Au:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case ga:i.depthFunc(i.LEQUAL);break;case Ru:i.depthFunc(i.EQUAL);break;case Cu:i.depthFunc(i.GEQUAL);break;case Pu:i.depthFunc(i.GREATER);break;case Iu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Ye}},setLocked:function(Ye){B=Ye},setClear:function(Ye){Ke!==Ye&&(Oe&&(Ye=1-Ye),i.clearDepth(Ye),Ke=Ye)},reset:function(){B=!1,he=null,Ee=null,Ke=null,Oe=!1}}}function r(){let B=!1,Oe=null,he=null,Ee=null,Ke=null,Ye=null,xt=null,Te=null,xe=null;return{setTest:function(X){B||(X?fe(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(X){Oe!==X&&!B&&(i.stencilMask(X),Oe=X)},setFunc:function(X,k,K){(he!==X||Ee!==k||Ke!==K)&&(i.stencilFunc(X,k,K),he=X,Ee=k,Ke=K)},setOp:function(X,k,K){(Ye!==X||xt!==k||Te!==K)&&(i.stencilOp(X,k,K),Ye=X,xt=k,Te=K)},setLocked:function(X){B=X},setClear:function(X){xe!==X&&(i.clearStencil(X),xe=X)},reset:function(){B=!1,Oe=null,he=null,Ee=null,Ke=null,Ye=null,xt=null,Te=null,xe=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,y=null,A=null,E=null,w=new ot(0,0,0),S=0,M=!1,_=null,I=null,L=null,C=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ie=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=ie>=1):z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=ie>=2);let le=null,H={},re=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),Me=new _t().fromArray(re),V=new _t().fromArray(Pe);function ne(B,Oe,he,Ee){let Ke=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(B,Ye),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<he;xt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ke):i.texImage2D(Oe+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ke);return Ye}let pe={};pe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ga),Ie(!1),Be(Pd),fe(i.CULL_FACE),N(or);function fe(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Ae(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function me(B,Oe){return h[B]!==Oe?(i.bindFramebuffer(B,Oe),h[B]=Oe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Oe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function ye(B,Oe){let he=d,Ee=!1;if(B){he=f.get(Oe),he===void 0&&(he=[],f.set(Oe,he));let Ke=B.textures;if(he.length!==Ke.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,xt=Ke.length;Ye<xt;Ye++)he[Ye]=i.COLOR_ATTACHMENT0+Ye;he.length=Ke.length,Ee=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(he)}function We(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let J={[ys]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[Hg]:i.FUNC_REVERSE_SUBTRACT};J[Vg]=i.MIN,J[Gg]=i.MAX;let ve={[Wg]:i.ZERO,[Ls]:i.ONE,[qg]:i.SRC_COLOR,[Tu]:i.SRC_ALPHA,[Jg]:i.SRC_ALPHA_SATURATE,[Kg]:i.DST_COLOR,[jg]:i.DST_ALPHA,[Xg]:i.ONE_MINUS_SRC_COLOR,[_s]:i.ONE_MINUS_SRC_ALPHA,[Zg]:i.ONE_MINUS_DST_COLOR,[Yg]:i.ONE_MINUS_DST_ALPHA,[Qg]:i.CONSTANT_COLOR,[$g]:i.ONE_MINUS_CONSTANT_COLOR,[ev]:i.CONSTANT_ALPHA,[tv]:i.ONE_MINUS_CONSTANT_ALPHA};function N(B,Oe,he,Ee,Ke,Ye,xt,Te,xe,X){if(B===or){v===!0&&(Ae(i.BLEND),v=!1);return}if(v===!1&&(fe(i.BLEND),v=!0),B!==La){if(B!==g||X!==M){if((p!==ys||y!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,y=ys),X)switch(B){case ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,b=null,A=null,E=null,w.set(0,0,0),S=0,g=B,M=X}return}Ke=Ke||Oe,Ye=Ye||he,xt=xt||Ee,(Oe!==p||Ke!==y)&&(i.blendEquationSeparate(J[Oe],J[Ke]),p=Oe,y=Ke),(he!==x||Ee!==b||Ye!==A||xt!==E)&&(i.blendFuncSeparate(ve[he],ve[Ee],ve[Ye],ve[xt]),x=he,b=Ee,A=Ye,E=xt),(Te.equals(w)===!1||xe!==S)&&(i.blendColor(Te.r,Te.g,Te.b,xe),w.copy(Te),S=xe),g=B,M=!1}function je(B,Oe){B.side===Nt?Ae(i.CULL_FACE):fe(i.CULL_FACE);let he=B.side===fn;Oe&&(he=!he),Ie(he),B.blending===ha&&B.transparent===!1?N(or):N(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);let Ee=B.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(B){_!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),_=B)}function Be(B){B!==kg?(fe(i.CULL_FACE),B!==I&&(B===Pd?i.cullFace(i.BACK):B===zg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),I=B}function Fe(B){B!==L&&(O&&i.lineWidth(B),L=B)}function tt(B,Oe,he){B?(fe(i.POLYGON_OFFSET_FILL),(C!==Oe||D!==he)&&(i.polygonOffset(Oe,he),C=Oe,D=he)):Ae(i.POLYGON_OFFSET_FILL)}function De(B){B?fe(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+U-1),le!==B&&(i.activeTexture(B),le=B)}function T(B,Oe,he){he===void 0&&(le===null?he=i.TEXTURE0+U-1:he=le);let Ee=H[he];Ee===void 0&&(Ee={type:void 0,texture:void 0},H[he]=Ee),(Ee.type!==B||Ee.texture!==Oe)&&(le!==he&&(i.activeTexture(he),le=he),i.bindTexture(B,Oe||pe[B]),Ee.type=B,Ee.texture=Oe)}function Q(){let B=H[le];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function de(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Je(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(B){Me.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Me.copy(B))}function Ue(B){V.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),V.copy(B))}function Qe(B,Oe){let he=l.get(Oe);he===void 0&&(he=new WeakMap,l.set(Oe,he));let Ee=he.get(B);Ee===void 0&&(Ee=i.getUniformBlockIndex(Oe,B.name),he.set(B,Ee))}function Ge(B,Oe){let Ee=l.get(Oe).get(B);c.get(Oe)!==Ee&&(i.uniformBlockBinding(Oe,Ee,B.__bindingPointIndex),c.set(Oe,Ee))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},le=null,H={},h={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,x=null,b=null,y=null,A=null,E=null,w=new ot(0,0,0),S=0,M=!1,_=null,I=null,L=null,C=null,D=null,Me.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:Ae,bindFramebuffer:me,drawBuffers:ye,useProgram:We,setBlending:N,setMaterial:je,setFlipSided:Ie,setCullFace:Be,setLineWidth:Fe,setPolygonOffset:tt,setScissorTest:De,activeTexture:P,bindTexture:T,unbindTexture:Q,compressedTexImage2D:de,compressedTexImage3D:we,texImage2D:ue,texImage3D:Je,updateUBOMapping:Qe,uniformBlockBinding:Ge,texStorage2D:ce,texStorage3D:$,texSubImage2D:ge,texSubImage3D:ee,compressedTexSubImage2D:oe,compressedTexSubImage3D:se,scissor:nt,viewport:Ue,reset:$e}}function C0(i,e,t,n){let r=bw(n);switch(t){case sp:return i*e;case op:return i*e;case cp:return i*e*2;case tf:return i*e/r.components*r.byteLength;case nf:return i*e/r.components*r.byteLength;case lp:return i*e*2/r.components*r.byteLength;case rf:return i*e*2/r.components*r.byteLength;case ap:return i*e*3/r.components*r.byteLength;case Di:return i*e*4/r.components*r.byteLength;case sf:return i*e*4/r.components*r.byteLength;case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nu:case Ou:return Math.max(i,16)*Math.max(e,8)/4;case Du:case Uu:return Math.max(i,8)*Math.max(e,8)/2;case ku:case zu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ju:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $u:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case up:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rh:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bw(i){switch(i){case Sr:case np:return{byteLength:1,components:1};case xo:case ip:case Sn:return{byteLength:2,components:1};case $h:case ef:return{byteLength:2,components:4};case cr:case Qh:case er:return{byteLength:4,components:1};case rp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yw(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):bo("canvas")}function v(P,T,Q){let de=1,we=De(P);if((we.width>Q||we.height>Q)&&(de=Q/Math.max(we.width,we.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ge=Math.floor(de*we.width),ee=Math.floor(de*we.height);h===void 0&&(h=m(ge,ee));let oe=T?m(ge,ee):h;return oe.width=ge,oe.height=ee,oe.getContext("2d").drawImage(P,0,0,ge,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ge+"x"+ee+")."),oe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,Q,de,we=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ge=T;if(T===i.RED&&(Q===i.FLOAT&&(ge=i.R32F),Q===i.HALF_FLOAT&&(ge=i.R16F),Q===i.UNSIGNED_BYTE&&(ge=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ge=i.R8UI),Q===i.UNSIGNED_SHORT&&(ge=i.R16UI),Q===i.UNSIGNED_INT&&(ge=i.R32UI),Q===i.BYTE&&(ge=i.R8I),Q===i.SHORT&&(ge=i.R16I),Q===i.INT&&(ge=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(ge=i.RG32F),Q===i.HALF_FLOAT&&(ge=i.RG16F),Q===i.UNSIGNED_BYTE&&(ge=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ge=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ge=i.RG16UI),Q===i.UNSIGNED_INT&&(ge=i.RG32UI),Q===i.BYTE&&(ge=i.RG8I),Q===i.SHORT&&(ge=i.RG16I),Q===i.INT&&(ge=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),Q===i.UNSIGNED_INT&&(ge=i.RGB32UI),Q===i.BYTE&&(ge=i.RGB8I),Q===i.SHORT&&(ge=i.RGB16I),Q===i.INT&&(ge=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ge=i.RGBA32UI),Q===i.BYTE&&(ge=i.RGBA8I),Q===i.SHORT&&(ge=i.RGBA16I),Q===i.INT&&(ge=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),T===i.RGBA){let ee=we?sl:qt.getTransfer(de);Q===i.FLOAT&&(ge=i.RGBA32F),Q===i.HALF_FLOAT&&(ge=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ge=ee===sn?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(P,T){let Q;return P?T===null||T===cr||T===ba?Q=i.DEPTH24_STENCIL8:T===er?Q=i.DEPTH32F_STENCIL8:T===xo&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cr||T===ba?Q=i.DEPTH_COMPONENT24:T===er?Q=i.DEPTH_COMPONENT32F:T===xo&&(Q=i.DEPTH_COMPONENT16),Q}function A(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jn&&P.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&u.delete(T)}function w(P){let T=P.target;T.removeEventListener("dispose",w),_(T)}function S(P){let T=n.get(P);if(T.__webglInit===void 0)return;let Q=P.source,de=f.get(Q);if(de){let we=de[T.__cacheKey];we.usedTimes--,we.usedTimes===0&&M(P),Object.keys(de).length===0&&f.delete(Q)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let Q=P.source,de=f.get(Q);delete de[T.__cacheKey],a.memory.textures--}function _(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let we=0;we<T.__webglFramebuffer[de].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[de][we]);else i.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)i.deleteFramebuffer(T.__webglFramebuffer[de]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=P.textures;for(let de=0,we=Q.length;de<we;de++){let ge=n.get(Q[de]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(Q[de])}n.remove(P)}let I=0;function L(){I=0}function C(){let P=I;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),I+=1,P}function D(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function U(P,T){let Q=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let de=P.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Q,P,T);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function O(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){V(Q,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function ie(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){V(Q,P,T);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function z(P,T){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){ne(Q,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let le={[ri]:i.REPEAT,[_r]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},H={[jn]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},re={[lv]:i.NEVER,[mv]:i.ALWAYS,[uv]:i.LESS,[al]:i.LEQUAL,[hv]:i.EQUAL,[pv]:i.GEQUAL,[fv]:i.GREATER,[dv]:i.NOTEQUAL};function Pe(P,T){if(T.type===er&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===lo||T.magFilter===ca||T.magFilter===_n||T.minFilter===wn||T.minFilter===lo||T.minFilter===ca||T.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,le[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,le[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,le[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jn||T.minFilter!==ca&&T.minFilter!==_n||T.type===er&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Me(P,T){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let de=T.source,we=f.get(de);we===void 0&&(we={},f.set(de,we));let ge=D(T);if(ge!==P.__cacheKey){we[ge]===void 0&&(we[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),we[ge].usedTimes++;let ee=we[P.__cacheKey];ee!==void 0&&(we[P.__cacheKey].usedTimes--,ee.usedTimes===0&&M(T)),P.__cacheKey=ge,P.__webglTexture=we[ge].texture}return Q}function V(P,T,Q){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let we=Me(P,T),ge=T.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+Q);let ee=n.get(ge);if(ge.version!==ee.__version||we===!0){t.activeTexture(i.TEXTURE0+Q);let oe=qt.getPrimaries(qt.workingColorSpace),se=T.colorSpace===jr?null:qt.getPrimaries(T.colorSpace),ce=T.colorSpace===jr||oe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let $=v(T.image,!1,r.maxTextureSize);$=tt(T,$);let ue=s.convert(T.format,T.colorSpace),Je=s.convert(T.type),nt=b(T.internalFormat,ue,Je,T.colorSpace,T.isVideoTexture);Pe(de,T);let Ue,Qe=T.mipmaps,Ge=T.isVideoTexture!==!0,$e=ee.__version===void 0||we===!0,B=ge.dataReady,Oe=A(T,$);if(T.isDepthTexture)nt=y(T.format===ya,T.type),$e&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,nt,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,nt,$.width,$.height,0,ue,Je,null));else if(T.isDataTexture)if(Qe.length>0){Ge&&$e&&t.texStorage2D(i.TEXTURE_2D,Oe,nt,Qe[0].width,Qe[0].height);for(let he=0,Ee=Qe.length;he<Ee;he++)Ue=Qe[he],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ue.width,Ue.height,ue,Je,Ue.data):t.texImage2D(i.TEXTURE_2D,he,nt,Ue.width,Ue.height,0,ue,Je,Ue.data);T.generateMipmaps=!1}else Ge?($e&&t.texStorage2D(i.TEXTURE_2D,Oe,nt,$.width,$.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,ue,Je,$.data)):t.texImage2D(i.TEXTURE_2D,0,nt,$.width,$.height,0,ue,Je,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,nt,Qe[0].width,Qe[0].height,$.depth);for(let he=0,Ee=Qe.length;he<Ee;he++)if(Ue=Qe[he],T.format!==Di)if(ue!==null)if(Ge){if(B)if(T.layerUpdates.size>0){let Ke=C0(Ue.width,Ue.height,T.format,T.type);for(let Ye of T.layerUpdates){let xt=Ue.data.subarray(Ye*Ke/Ue.data.BYTES_PER_ELEMENT,(Ye+1)*Ke/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ye,Ue.width,Ue.height,1,ue,xt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ue.width,Ue.height,$.depth,ue,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,nt,Ue.width,Ue.height,$.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ue.width,Ue.height,$.depth,ue,Je,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,nt,Ue.width,Ue.height,$.depth,0,ue,Je,Ue.data)}else{Ge&&$e&&t.texStorage2D(i.TEXTURE_2D,Oe,nt,Qe[0].width,Qe[0].height);for(let he=0,Ee=Qe.length;he<Ee;he++)Ue=Qe[he],T.format!==Di?ue!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Ue.width,Ue.height,ue,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,he,nt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?B&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ue.width,Ue.height,ue,Je,Ue.data):t.texImage2D(i.TEXTURE_2D,he,nt,Ue.width,Ue.height,0,ue,Je,Ue.data)}else if(T.isDataArrayTexture)if(Ge){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,nt,$.width,$.height,$.depth),B)if(T.layerUpdates.size>0){let he=C0($.width,$.height,T.format,T.type);for(let Ee of T.layerUpdates){let Ke=$.data.subarray(Ee*he/$.data.BYTES_PER_ELEMENT,(Ee+1)*he/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,$.width,$.height,1,ue,Je,Ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ue,Je,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,$.width,$.height,$.depth,0,ue,Je,$.data);else if(T.isData3DTexture)Ge?($e&&t.texStorage3D(i.TEXTURE_3D,Oe,nt,$.width,$.height,$.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ue,Je,$.data)):t.texImage3D(i.TEXTURE_3D,0,nt,$.width,$.height,$.depth,0,ue,Je,$.data);else if(T.isFramebufferTexture){if($e)if(Ge)t.texStorage2D(i.TEXTURE_2D,Oe,nt,$.width,$.height);else{let he=$.width,Ee=$.height;for(let Ke=0;Ke<Oe;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,nt,he,Ee,0,ue,Je,null),he>>=1,Ee>>=1}}else if(Qe.length>0){if(Ge&&$e){let he=De(Qe[0]);t.texStorage2D(i.TEXTURE_2D,Oe,nt,he.width,he.height)}for(let he=0,Ee=Qe.length;he<Ee;he++)Ue=Qe[he],Ge?B&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ue,Je,Ue):t.texImage2D(i.TEXTURE_2D,he,nt,ue,Je,Ue);T.generateMipmaps=!1}else if(Ge){if($e){let he=De($);t.texStorage2D(i.TEXTURE_2D,Oe,nt,he.width,he.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Je,$)}else t.texImage2D(i.TEXTURE_2D,0,nt,ue,Je,$);g(T)&&p(de),ee.__version=ge.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ne(P,T,Q){if(T.image.length!==6)return;let de=Me(P,T),we=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let ge=n.get(we);if(we.version!==ge.__version||de===!0){t.activeTexture(i.TEXTURE0+Q);let ee=qt.getPrimaries(qt.workingColorSpace),oe=T.colorSpace===jr?null:qt.getPrimaries(T.colorSpace),se=T.colorSpace===jr||ee===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ce=T.isCompressedTexture||T.image[0].isCompressedTexture,$=T.image[0]&&T.image[0].isDataTexture,ue=[];for(let Ee=0;Ee<6;Ee++)!ce&&!$?ue[Ee]=v(T.image[Ee],!0,r.maxCubemapSize):ue[Ee]=$?T.image[Ee].image:T.image[Ee],ue[Ee]=tt(T,ue[Ee]);let Je=ue[0],nt=s.convert(T.format,T.colorSpace),Ue=s.convert(T.type),Qe=b(T.internalFormat,nt,Ue,T.colorSpace),Ge=T.isVideoTexture!==!0,$e=ge.__version===void 0||de===!0,B=we.dataReady,Oe=A(T,Je);Pe(i.TEXTURE_CUBE_MAP,T);let he;if(ce){Ge&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Qe,Je.width,Je.height);for(let Ee=0;Ee<6;Ee++){he=ue[Ee].mipmaps;for(let Ke=0;Ke<he.length;Ke++){let Ye=he[Ke];T.format!==Di?nt!==null?Ge?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,0,0,Ye.width,Ye.height,nt,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,Qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,0,0,Ye.width,Ye.height,nt,Ue,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke,Qe,Ye.width,Ye.height,0,nt,Ue,Ye.data)}}}else{if(he=T.mipmaps,Ge&&$e){he.length>0&&Oe++;let Ee=De(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Qe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if($){Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ue[Ee].width,ue[Ee].height,nt,Ue,ue[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Qe,ue[Ee].width,ue[Ee].height,0,nt,Ue,ue[Ee].data);for(let Ke=0;Ke<he.length;Ke++){let xt=he[Ke].image[Ee].image;Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,0,0,xt.width,xt.height,nt,Ue,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,Qe,xt.width,xt.height,0,nt,Ue,xt.data)}}else{Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,nt,Ue,ue[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Qe,nt,Ue,ue[Ee]);for(let Ke=0;Ke<he.length;Ke++){let Ye=he[Ke];Ge?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,0,0,nt,Ue,Ye.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ke+1,Qe,nt,Ue,Ye.image[Ee])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),ge.__version=we.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pe(P,T,Q,de,we,ge){let ee=s.convert(Q.format,Q.colorSpace),oe=s.convert(Q.type),se=b(Q.internalFormat,ee,oe,Q.colorSpace),ce=n.get(T),$=n.get(Q);if($.__renderTarget=T,!ce.__hasExternalTextures){let ue=Math.max(1,T.width>>ge),Je=Math.max(1,T.height>>ge);we===i.TEXTURE_3D||we===i.TEXTURE_2D_ARRAY?t.texImage3D(we,ge,se,ue,Je,T.depth,0,ee,oe,null):t.texImage2D(we,ge,se,ue,Je,0,ee,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,we,$.__webglTexture,0,Ie(T)):(we===i.TEXTURE_2D||we>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,we,$.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(P,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let de=T.depthTexture,we=de&&de.isDepthTexture?de.type:null,ge=y(T.stencilBuffer,we),ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ie(T);Be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,ge,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,P)}else{let de=T.textures;for(let we=0;we<de.length;we++){let ge=de[we],ee=s.convert(ge.format,ge.colorSpace),oe=s.convert(ge.type),se=b(ge.internalFormat,ee,oe,ge.colorSpace),ce=Ie(T);Q&&Be(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,se,T.width,T.height):Be(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=n.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let we=de.__webglTexture,ge=Ie(T);if(T.depthTexture.format===fa)Be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,we,0);else if(T.depthTexture.format===ya)Be(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function me(P){let T=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let we=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",we)};de.addEventListener("dispose",we),T.__depthDisposeCallback=we}T.__boundDepthTexture=de}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Ae(T.__webglFramebuffer,P)}else if(Q){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=i.createRenderbuffer(),fe(T.__webglDepthbuffer[de],P,!1);else{let we=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),fe(T.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,Q){let de=n.get(P);T!==void 0&&pe(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&me(P)}function We(P){let T=P.texture,Q=n.get(P),de=n.get(T);P.addEventListener("dispose",w);let we=P.textures,ge=P.isWebGLCubeRenderTarget===!0,ee=we.length>1;if(ee||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,a.memory.textures++),ge){Q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[oe]=[];for(let se=0;se<T.mipmaps.length;se++)Q.__webglFramebuffer[oe][se]=i.createFramebuffer()}else Q.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Q.__webglFramebuffer[oe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ee)for(let oe=0,se=we.length;oe<se;oe++){let ce=n.get(we[oe]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Be(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let oe=0;oe<we.length;oe++){let se=we[oe];Q.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe]);let ce=s.convert(se.format,se.colorSpace),$=s.convert(se.type),ue=b(se.internalFormat,ce,$,se.colorSpace,P.isXRRenderTarget===!0),Je=Ie(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe(Q.__webglFramebuffer[oe][se],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,se);else pe(Q.__webglFramebuffer[oe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){for(let oe=0,se=we.length;oe<se;oe++){let ce=we[oe],$=n.get(ce);t.bindTexture(i.TEXTURE_2D,$.__webglTexture),Pe(i.TEXTURE_2D,ce),pe(Q.__webglFramebuffer,P,ce,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),g(ce)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,de.__webglTexture),Pe(oe,T),T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe(Q.__webglFramebuffer[se],P,T,i.COLOR_ATTACHMENT0,oe,se);else pe(Q.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,oe,0);g(T)&&p(oe),t.unbindTexture()}P.depthBuffer&&me(P)}function J(P){let T=P.textures;for(let Q=0,de=T.length;Q<de;Q++){let we=T[Q];if(g(we)){let ge=x(P),ee=n.get(we).__webglTexture;t.bindTexture(ge,ee),p(ge),t.unbindTexture()}}}let ve=[],N=[];function je(P){if(P.samples>0){if(Be(P)===!1){let T=P.textures,Q=P.width,de=P.height,we=i.COLOR_BUFFER_BIT,ge=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(P),oe=T.length>1;if(oe)for(let se=0;se<T.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let se=0;se<T.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(we|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(we|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[se]);let ce=n.get(T[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,Q,de,0,0,Q,de,we,i.NEAREST),c===!0&&(ve.length=0,N.length=0,ve.push(i.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(ge),N.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let se=0;se<T.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ee.__webglColorRenderbuffer[se]);let ce=n.get(T[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(P){return Math.min(r.maxSamples,P.samples)}function Be(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function tt(P,T){let Q=P.colorSpace,de=P.format,we=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Yn&&Q!==jr&&(qt.getTransfer(Q)===sn?(de!==Di||we!==Sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=L,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=ie,this.setTextureCube=z,this.rebindTextures=ye,this.setupRenderTarget=We,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Be}function ww(i,e){function t(n,r=jr){let s,a=qt.getTransfer(r);if(n===Sr)return i.UNSIGNED_BYTE;if(n===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ef)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===np)return i.BYTE;if(n===ip)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Qh)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===er)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===sp)return i.ALPHA;if(n===ap)return i.RGB;if(n===Di)return i.RGBA;if(n===op)return i.LUMINANCE;if(n===cp)return i.LUMINANCE_ALPHA;if(n===fa)return i.DEPTH_COMPONENT;if(n===ya)return i.DEPTH_STENCIL;if(n===tf)return i.RED;if(n===nf)return i.RED_INTEGER;if(n===lp)return i.RG;if(n===rf)return i.RG_INTEGER;if(n===sf)return i.RGBA_INTEGER;if(n===Ac||n===Rc||n===Cc||n===Pc)if(a===sn)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Du||n===Nu||n===Uu||n===Ou)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Du)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ku||n===zu||n===Bu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ku||n===zu)return a===sn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hu||n===Vu||n===Gu||n===Wu||n===qu||n===Xu||n===ju||n===Yu||n===Ku||n===Zu||n===Ju||n===Qu||n===$u||n===eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Hu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ju)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ku)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ju)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qu)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$u)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return a===sn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===th||n===nh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ic)return a===sn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===up||n===ih||n===rh||n===sh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ba?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bh=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_w={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_w)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Mw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Zr{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,v=new yh,g=t.getContextAttributes(),p=null,x=null,b=[],y=[],A=new be,E=null,w=new nn;w.viewport=new _t;let S=new nn;S.viewport=new _t;let M=[w,S],_=new bh,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ne=b[V];return ne===void 0&&(ne=new ho,b[V]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(V){let ne=b[V];return ne===void 0&&(ne=new ho,b[V]=ne),ne.getGripSpace()},this.getHand=function(V){let ne=b[V];return ne===void 0&&(ne=new ho,b[V]=ne),ne.getHandSpace()};function C(V){let ne=y.indexOf(V.inputSource);if(ne===-1)return;let pe=b[ne];pe!==void 0&&(pe.update(V.inputSource,V.frame,l||a),pe.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){r.removeEventListener("select",C),r.removeEventListener("selectstart",C),r.removeEventListener("selectend",C),r.removeEventListener("squeeze",C),r.removeEventListener("squeezestart",C),r.removeEventListener("squeezeend",C),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",U);for(let V=0;V<b.length;V++){let ne=y[V];ne!==null&&(y[V]=null,b[V].disconnect(ne))}I=null,L=null,v.reset(),e.setRenderTarget(p),d=null,f=null,h=null,r=null,x=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",C),r.addEventListener("selectstart",C),r.addEventListener("selectend",C),r.addEventListener("squeeze",C),r.addEventListener("squeezestart",C),r.addEventListener("squeezeend",C),r.addEventListener("end",D),r.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new an(d.framebufferWidth,d.framebufferHeight,{format:Di,type:Sr,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,pe=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?ya:fa,pe=g.stencil?ba:cr);let Ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new an(f.textureWidth,f.textureHeight,{format:Di,type:Sr,depthTexture:new Es(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Me.setContext(r),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(V){for(let ne=0;ne<V.removed.length;ne++){let pe=V.removed[ne],fe=y.indexOf(pe);fe>=0&&(y[fe]=null,b[fe].disconnect(pe))}for(let ne=0;ne<V.added.length;ne++){let pe=V.added[ne],fe=y.indexOf(pe);if(fe===-1){for(let me=0;me<b.length;me++)if(me>=y.length){y.push(pe),fe=me;break}else if(y[me]===null){y[me]=pe,fe=me;break}if(fe===-1)break}let Ae=b[fe];Ae&&Ae.connect(pe)}}let O=new F,ie=new F;function z(V,ne,pe){O.setFromMatrixPosition(ne.matrixWorld),ie.setFromMatrixPosition(pe.matrixWorld);let fe=O.distanceTo(ie),Ae=ne.projectionMatrix.elements,me=pe.projectionMatrix.elements,ye=Ae[14]/(Ae[10]-1),We=Ae[14]/(Ae[10]+1),J=(Ae[9]+1)/Ae[5],ve=(Ae[9]-1)/Ae[5],N=(Ae[8]-1)/Ae[0],je=(me[8]+1)/me[0],Ie=ye*N,Be=ye*je,Fe=fe/(-N+je),tt=Fe*-N;if(ne.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(tt),V.translateZ(Fe),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ae[10]===-1)V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let De=ye+Fe,P=We+Fe,T=Ie-tt,Q=Be+(fe-tt),de=J*We/P*De,we=ve*We/P*De;V.projectionMatrix.makePerspective(T,Q,de,we,De,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function le(V,ne){ne===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ne.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let ne=V.near,pe=V.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),_.near=S.near=w.near=ne,_.far=S.far=w.far=pe,(I!==_.near||L!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,L=_.far),w.layers.mask=V.layers.mask|2,S.layers.mask=V.layers.mask|4,_.layers.mask=w.layers.mask|S.layers.mask;let fe=V.parent,Ae=_.cameras;le(_,fe);for(let me=0;me<Ae.length;me++)le(Ae[me],fe);Ae.length===2?z(_,w,S):_.projectionMatrix.copy(w.projectionMatrix),H(V,_,fe)};function H(V,ne,pe){pe===null?V.matrix.copy(ne.matrixWorld):(V.matrix.copy(pe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ne.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ne.projectionMatrix),V.projectionMatrixInverse.copy(ne.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ma*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let re=null;function Pe(V,ne){if(u=ne.getViewerPose(l||a),m=ne,u!==null){let pe=u.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let fe=!1;pe.length!==_.cameras.length&&(_.cameras.length=0,fe=!0);for(let me=0;me<pe.length;me++){let ye=pe[me],We=null;if(d!==null)We=d.getViewport(ye);else{let ve=h.getViewSubImage(f,ye);We=ve.viewport,me===0&&(e.setRenderTargetTextures(x,ve.colorTexture,f.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(x))}let J=M[me];J===void 0&&(J=new nn,J.layers.enable(me),J.viewport=new _t,M[me]=J),J.matrix.fromArray(ye.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ye.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(We.x,We.y,We.width,We.height),me===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),fe===!0&&_.cameras.push(J)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let me=h.getDepthInformation(pe[0]);me&&me.isValid&&me.texture&&v.init(e,me,r.renderState)}}for(let pe=0;pe<b.length;pe++){let fe=y[pe],Ae=b[pe];fe!==null&&Ae!==void 0&&Ae.update(fe,ne,l||a)}re&&re(V,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let Me=new mp;Me.setAnimationLoop(Pe),this.setAnimationLoop=function(V){re=V},this.dispose=function(){}}},xs=new wi,Sw=new bt;function Tw(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,pp(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),b=x.envMap,y=x.envMapRotation;b&&(g.envMap.value=b,xs.copy(y),xs.x*=-1,xs.y*=-1,xs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),g.envMapRotation.value.setFromMatrix4(Sw.makeRotationFromEuler(xs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Aw(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){let y=b.program;n.uniformBlockBinding(x,y)}function l(x,b){let y=r[x.id];y===void 0&&(m(x),y=u(x),r[x.id]=y,x.addEventListener("dispose",g));let A=b.program;n.updateUBOMapping(x,A);let E=e.render.frame;s[x.id]!==E&&(f(x),s[x.id]=E)}function u(x){let b=h();x.__bindingPointIndex=b;let y=i.createBuffer(),A=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let b=r[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,w=y.length;E<w;E++){let S=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,_=S.length;M<_;M++){let I=S[M];if(d(I,E,M,A)===!0){let L=I.__offset,C=Array.isArray(I.value)?I.value:[I.value],D=0;for(let U=0;U<C.length;U++){let O=C[U],ie=v(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,L+D,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,D),D+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,b,y,A){let E=x.value,w=b+"_"+y;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let S=A[w];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return A[w]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function m(x){let b=x.uniforms,y=0,A=16;for(let w=0,S=b.length;w<S;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,I=M.length;_<I;_++){let L=M[_],C=Array.isArray(L.value)?L.value:[L.value];for(let D=0,U=C.length;D<U;D++){let O=C[D],ie=v(O),z=y%A,le=z%ie.boundary,H=z+le;y+=le,H!==0&&A-H<ie.storage&&(y+=A-H),L.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=ie.storage}}}let E=y%A;return E>0&&(y+=A-E),x.__size=y,x.__cache={},this}function v(x){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){let b=x.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var pi=class{constructor(e={}){let{canvas:t=Lv(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jt,this.toneMapping=Ni,this.toneMappingExposure=1;let y=this,A=!1,E=0,w=0,S=null,M=-1,_=null,I=new _t,L=new _t,C=null,D=new ot(0),U=0,O=t.width,ie=t.height,z=1,le=null,H=null,re=new _t(0,0,O,ie),Pe=new _t(0,0,O,ie),Me=!1,V=new wo,ne=!1,pe=!1,fe=new bt,Ae=new bt,me=new F,ye=new _t,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ve(){return S===null?z:1}let N=n;function je(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),N===null){let W="webgl2";if(N=je(W,R),N===null)throw je(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ie,Be,Fe,tt,De,P,T,Q,de,we,ge,ee,oe,se,ce,$,ue,Je,nt,Ue,Qe,Ge,$e,B;function Oe(){Ie=new Gb(N),Ie.init(),Ge=new ww(N,Ie),Be=new Ob(N,Ie,e,Ge),Fe=new xw(N,Ie),Be.reverseDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),tt=new Xb(N),De=new sw,P=new yw(N,Ie,Fe,De,Be,Ge,tt),T=new zb(y),Q=new Vb(y),de=new $v(N),$e=new Nb(N,de),we=new Wb(N,de,tt,$e),ge=new Yb(N,we,de,tt),nt=new jb(N,Be,P),$=new kb(De),ee=new rw(y,T,Q,Ie,Be,$e,$),oe=new Tw(y,De),se=new ow,ce=new dw(Ie),Je=new Db(y,T,Q,Fe,ge,d,c),ue=new gw(y,ge,Be),B=new Aw(N,tt,Be,Fe),Ue=new Ub(N,Ie,tt),Qe=new qb(N,Ie,tt),tt.programs=ee.programs,y.capabilities=Be,y.extensions=Ie,y.properties=De,y.renderLists=se,y.shadowMap=ue,y.state=Fe,y.info=tt}Oe();let he=new wh(y,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=Ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(O,ie,!1))},this.getSize=function(R){return R.set(O,ie)},this.setSize=function(R,W,q=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,ie=W,t.width=Math.floor(R*z),t.height=Math.floor(W*z),q===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(O*z,ie*z).floor()},this.setDrawingBufferSize=function(R,W,q){O=R,ie=W,z=q,t.width=Math.floor(R*q),t.height=Math.floor(W*q),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,W,q,Y){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,W,q,Y),Fe.viewport(I.copy(re).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(Pe)},this.setScissor=function(R,W,q,Y){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,W,q,Y),Fe.scissor(L.copy(Pe).multiplyScalar(z).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Fe.setScissorTest(Me=R)},this.setOpaqueSort=function(R){le=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,W=!0,q=!0){let Y=0;if(R){let j=!1;if(S!==null){let Le=S.texture.format;j=Le===sf||Le===rf||Le===nf}if(j){let Le=S.texture.type,He=Le===Sr||Le===cr||Le===xo||Le===ba||Le===$h||Le===ef,at=Je.getClearColor(),rt=Je.getClearAlpha(),dt=at.r,Tt=at.g,lt=at.b;He?(m[0]=dt,m[1]=Tt,m[2]=lt,m[3]=rt,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=dt,v[1]=Tt,v[2]=lt,v[3]=rt,N.clearBufferiv(N.COLOR,0,v))}else Y|=N.COLOR_BUFFER_BIT}W&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),se.dispose(),ce.dispose(),De.dispose(),T.dispose(),Q.dispose(),ge.dispose(),$e.dispose(),B.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",G),he.removeEventListener("sessionend",te),ae.stop()};function Ee(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ke(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let R=tt.autoReset,W=ue.enabled,q=ue.autoUpdate,Y=ue.needsUpdate,j=ue.type;Oe(),tt.autoReset=R,ue.enabled=W,ue.autoUpdate=q,ue.needsUpdate=Y,ue.type=j}function Ye(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let W=R.target;W.removeEventListener("dispose",xt),Te(W)}function Te(R){xe(R),De.remove(R)}function xe(R){let W=De.get(R).programs;W!==void 0&&(W.forEach(function(q){ee.releaseProgram(q)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,q,Y,j,Le){W===null&&(W=We);let He=j.isMesh&&j.matrixWorld.determinant()<0,at=et(R,W,q,Y,j);Fe.setMaterial(Y,He);let rt=q.index,dt=1;if(Y.wireframe===!0){if(rt=we.getWireframeAttribute(q),rt===void 0)return;dt=2}let Tt=q.drawRange,lt=q.attributes.position,It=Tt.start*dt,Yt=(Tt.start+Tt.count)*dt;Le!==null&&(It=Math.max(It,Le.start*dt),Yt=Math.min(Yt,(Le.start+Le.count)*dt)),rt!==null?(It=Math.max(It,0),Yt=Math.min(Yt,rt.count)):lt!=null&&(It=Math.max(It,0),Yt=Math.min(Yt,lt.count));let Kt=Yt-It;if(Kt<0||Kt===1/0)return;$e.setup(j,Y,at,q,rt);let vn,kt=Ue;if(rt!==null&&(vn=de.get(rt),kt=Qe,kt.setIndex(vn)),j.isMesh)Y.wireframe===!0?(Fe.setLineWidth(Y.wireframeLinewidth*ve()),kt.setMode(N.LINES)):kt.setMode(N.TRIANGLES);else if(j.isLine){let mt=Y.linewidth;mt===void 0&&(mt=1),Fe.setLineWidth(mt*ve()),j.isLineSegments?kt.setMode(N.LINES):j.isLineLoop?kt.setMode(N.LINE_LOOP):kt.setMode(N.LINE_STRIP)}else j.isPoints?kt.setMode(N.POINTS):j.isSprite&&kt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)kt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))kt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let mt=j._multiDrawStarts,_e=j._multiDrawCounts,Ve=j._multiDrawCount,pt=rt?de.get(rt).bytesPerElement:1,it=De.get(Y).currentProgram.getUniforms();for(let yt=0;yt<Ve;yt++)it.setValue(N,"_gl_DrawID",yt),kt.render(mt[yt]/pt,_e[yt])}else if(j.isInstancedMesh)kt.renderInstances(It,Kt,j.count);else if(q.isInstancedBufferGeometry){let mt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,_e=Math.min(q.instanceCount,mt);kt.renderInstances(It,Kt,_e)}else kt.render(It,Kt)};function X(R,W,q){R.transparent===!0&&R.side===Nt&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,Ne(R,W,q),R.side=ii,R.needsUpdate=!0,Ne(R,W,q),R.side=Nt):Ne(R,W,q)}this.compile=function(R,W,q=null){q===null&&(q=R),p=ce.get(q),p.init(W),b.push(p),q.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),R!==q&&R.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let Y=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Le=j.material;if(Le)if(Array.isArray(Le))for(let He=0;He<Le.length;He++){let at=Le[He];X(at,q,j),Y.add(at)}else X(Le,q,j),Y.add(Le)}),b.pop(),p=null,Y},this.compileAsync=function(R,W,q=null){let Y=this.compile(R,W,q);return new Promise(j=>{function Le(){if(Y.forEach(function(He){De.get(He).currentProgram.isReady()&&Y.delete(He)}),Y.size===0){j(R);return}setTimeout(Le,10)}Ie.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let k=null;function K(R){k&&k(R)}function G(){ae.stop()}function te(){ae.start()}let ae=new mp;ae.setAnimationLoop(K),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(R){k=R,he.setAnimationLoop(R),R===null?ae.stop():ae.start()},he.addEventListener("sessionstart",G),he.addEventListener("sessionend",te),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,W,S),p=ce.get(R,b.length),p.init(W),b.push(p),Ae.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(Ae),pe=this.localClippingEnabled,ne=$.init(this.clippingPlanes,pe),g=se.get(R,x.length),g.init(),x.push(g),he.enabled===!0&&he.isPresenting===!0){let Le=y.xr.getDepthSensingMesh();Le!==null&&Se(Le,W,-1/0,y.sortObjects)}Se(R,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(le,H),J=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,J&&Je.addToRenderList(g,R),this.info.render.frame++,ne===!0&&$.beginShadows();let q=p.state.shadowsArray;ue.render(q,R,W),ne===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,j=g.transmissive;if(p.setupLights(),W.isArrayCamera){let Le=W.cameras;if(j.length>0)for(let He=0,at=Le.length;He<at;He++){let rt=Le[He];ke(Y,j,R,rt)}J&&Je.render(R);for(let He=0,at=Le.length;He<at;He++){let rt=Le[He];Z(g,R,rt,rt.viewport)}}else j.length>0&&ke(Y,j,R,W),J&&Je.render(R),Z(g,R,W);S!==null&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(y,R,W),$e.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],ne===!0&&$.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Se(R,W,q,Y){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){Y&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ae);let He=ge.update(R),at=R.material;at.visible&&g.push(R,He,at,q,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){let He=ge.update(R),at=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ye.copy(He.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(Ae)),Array.isArray(at)){let rt=He.groups;for(let dt=0,Tt=rt.length;dt<Tt;dt++){let lt=rt[dt],It=at[lt.materialIndex];It&&It.visible&&g.push(R,He,It,q,ye.z,lt)}}else at.visible&&g.push(R,He,at,q,ye.z,null)}}let Le=R.children;for(let He=0,at=Le.length;He<at;He++)Se(Le[He],W,q,Y)}function Z(R,W,q,Y){let j=R.opaque,Le=R.transmissive,He=R.transparent;p.setupLightsView(q),ne===!0&&$.setGlobalState(y.clippingPlanes,q),Y&&Fe.viewport(I.copy(Y)),j.length>0&&ze(j,W,q),Le.length>0&&ze(Le,W,q),He.length>0&&ze(He,W,q),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function ke(R,W,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new an(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?Sn:Sr,minFilter:_n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Le=p.state.transmissionRenderTarget[Y.id],He=Y.viewport||I;Le.setSize(He.z,He.w);let at=y.getRenderTarget();y.setRenderTarget(Le),y.getClearColor(D),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),J&&Je.render(q);let rt=y.toneMapping;y.toneMapping=Ni;let dt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ne===!0&&$.setGlobalState(y.clippingPlanes,Y),ze(R,q,Y),P.updateMultisampleRenderTarget(Le),P.updateRenderTargetMipmap(Le),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let lt=0,It=W.length;lt<It;lt++){let Yt=W[lt],Kt=Yt.object,vn=Yt.geometry,kt=Yt.material,mt=Yt.group;if(kt.side===Nt&&Kt.layers.test(Y.layers)){let _e=kt.side;kt.side=fn,kt.needsUpdate=!0,Re(Kt,q,Y,vn,kt,mt),kt.side=_e,kt.needsUpdate=!0,Tt=!0}}Tt===!0&&(P.updateMultisampleRenderTarget(Le),P.updateRenderTargetMipmap(Le))}y.setRenderTarget(at),y.setClearColor(D,U),dt!==void 0&&(Y.viewport=dt),y.toneMapping=rt}function ze(R,W,q){let Y=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Le=R.length;j<Le;j++){let He=R[j],at=He.object,rt=He.geometry,dt=Y===null?He.material:Y,Tt=He.group;at.layers.test(q.layers)&&Re(at,W,q,rt,dt,Tt)}}function Re(R,W,q,Y,j,Le){R.onBeforeRender(y,W,q,Y,j,Le),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(y,W,q,Y,R,Le),j.transparent===!0&&j.side===Nt&&j.forceSinglePass===!1?(j.side=fn,j.needsUpdate=!0,y.renderBufferDirect(q,W,Y,j,R,Le),j.side=ii,j.needsUpdate=!0,y.renderBufferDirect(q,W,Y,j,R,Le),j.side=Nt):y.renderBufferDirect(q,W,Y,j,R,Le),R.onAfterRender(y,W,q,Y,j,Le)}function Ne(R,W,q){W.isScene!==!0&&(W=We);let Y=De.get(R),j=p.state.lights,Le=p.state.shadowsArray,He=j.state.version,at=ee.getParameters(R,j.state,Le,W,q),rt=ee.getProgramCacheKey(at),dt=Y.programs;Y.environment=R.isMeshStandardMaterial?W.environment:null,Y.fog=W.fog,Y.envMap=(R.isMeshStandardMaterial?Q:T).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,dt===void 0&&(R.addEventListener("dispose",xt),dt=new Map,Y.programs=dt);let Tt=dt.get(rt);if(Tt!==void 0){if(Y.currentProgram===Tt&&Y.lightsStateVersion===He)return qe(R,at),Tt}else at.uniforms=ee.getUniforms(R),R.onBeforeCompile(at,y),Tt=ee.acquireProgram(at,rt),dt.set(rt,Tt),Y.uniforms=at.uniforms;let lt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(lt.clippingPlanes=$.uniform),qe(R,at),Y.needsLights=Et(R),Y.lightsStateVersion=He,Y.needsLights&&(lt.ambientLightColor.value=j.state.ambient,lt.lightProbe.value=j.state.probe,lt.directionalLights.value=j.state.directional,lt.directionalLightShadows.value=j.state.directionalShadow,lt.spotLights.value=j.state.spot,lt.spotLightShadows.value=j.state.spotShadow,lt.rectAreaLights.value=j.state.rectArea,lt.ltc_1.value=j.state.rectAreaLTC1,lt.ltc_2.value=j.state.rectAreaLTC2,lt.pointLights.value=j.state.point,lt.pointLightShadows.value=j.state.pointShadow,lt.hemisphereLights.value=j.state.hemi,lt.directionalShadowMap.value=j.state.directionalShadowMap,lt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,lt.spotShadowMap.value=j.state.spotShadowMap,lt.spotLightMatrix.value=j.state.spotLightMatrix,lt.spotLightMap.value=j.state.spotLightMap,lt.pointShadowMap.value=j.state.pointShadowMap,lt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.currentProgram=Tt,Y.uniformsList=null,Tt}function Ze(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=ma.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function qe(R,W){let q=De.get(R);q.outputColorSpace=W.outputColorSpace,q.batching=W.batching,q.batchingColor=W.batchingColor,q.instancing=W.instancing,q.instancingColor=W.instancingColor,q.instancingMorph=W.instancingMorph,q.skinning=W.skinning,q.morphTargets=W.morphTargets,q.morphNormals=W.morphNormals,q.morphColors=W.morphColors,q.morphTargetsCount=W.morphTargetsCount,q.numClippingPlanes=W.numClippingPlanes,q.numIntersection=W.numClipIntersection,q.vertexAlphas=W.vertexAlphas,q.vertexTangents=W.vertexTangents,q.toneMapping=W.toneMapping}function et(R,W,q,Y,j){W.isScene!==!0&&(W=We),P.resetTextureUnits();let Le=W.fog,He=Y.isMeshStandardMaterial?W.environment:null,at=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Yn,rt=(Y.isMeshStandardMaterial?Q:T).get(Y.envMap||He),dt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Tt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),lt=!!q.morphAttributes.position,It=!!q.morphAttributes.normal,Yt=!!q.morphAttributes.color,Kt=Ni;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Kt=y.toneMapping);let vn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,kt=vn!==void 0?vn.length:0,mt=De.get(Y),_e=p.state.lights;if(ne===!0&&(pe===!0||R!==_)){let Ot=R===_&&Y.id===M;$.setState(Y,R,Ot)}let Ve=!1;Y.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==_e.state.version||mt.outputColorSpace!==at||j.isBatchedMesh&&mt.batching===!1||!j.isBatchedMesh&&mt.batching===!0||j.isBatchedMesh&&mt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&mt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&mt.instancing===!1||!j.isInstancedMesh&&mt.instancing===!0||j.isSkinnedMesh&&mt.skinning===!1||!j.isSkinnedMesh&&mt.skinning===!0||j.isInstancedMesh&&mt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&mt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&mt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&mt.instancingMorph===!1&&j.morphTexture!==null||mt.envMap!==rt||Y.fog===!0&&mt.fog!==Le||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==$.numPlanes||mt.numIntersection!==$.numIntersection)||mt.vertexAlphas!==dt||mt.vertexTangents!==Tt||mt.morphTargets!==lt||mt.morphNormals!==It||mt.morphColors!==Yt||mt.toneMapping!==Kt||mt.morphTargetsCount!==kt)&&(Ve=!0):(Ve=!0,mt.__version=Y.version);let pt=mt.currentProgram;Ve===!0&&(pt=Ne(Y,W,j));let it=!1,yt=!1,Lt=!1,gt=pt.getUniforms(),$t=mt.uniforms;if(Fe.useProgram(pt.program)&&(it=!0,yt=!0,Lt=!0),Y.id!==M&&(M=Y.id,yt=!0),it||_!==R){Fe.buffers.depth.getReversed()?(fe.copy(R.projectionMatrix),Dv(fe),Nv(fe),gt.setValue(N,"projectionMatrix",fe)):gt.setValue(N,"projectionMatrix",R.projectionMatrix),gt.setValue(N,"viewMatrix",R.matrixWorldInverse);let ft=gt.map.cameraPosition;ft!==void 0&&ft.setValue(N,me.setFromMatrixPosition(R.matrixWorld)),Be.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&gt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,yt=!0,Lt=!0)}if(j.isSkinnedMesh){gt.setOptional(N,j,"bindMatrix"),gt.setOptional(N,j,"bindMatrixInverse");let Ot=j.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),gt.setValue(N,"boneTexture",Ot.boneTexture,P))}j.isBatchedMesh&&(gt.setOptional(N,j,"batchingTexture"),gt.setValue(N,"batchingTexture",j._matricesTexture,P),gt.setOptional(N,j,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",j._indirectTexture,P),gt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",j._colorsTexture,P));let tn=q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&nt.update(j,q,pt),(yt||mt.receiveShadow!==j.receiveShadow)&&(mt.receiveShadow=j.receiveShadow,gt.setValue(N,"receiveShadow",j.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($t.envMap.value=rt,$t.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&W.environment!==null&&($t.envMapIntensity.value=W.environmentIntensity),yt&&(gt.setValue(N,"toneMappingExposure",y.toneMappingExposure),mt.needsLights&&ht($t,Lt),Le&&Y.fog===!0&&oe.refreshFogUniforms($t,Le),oe.refreshMaterialUniforms($t,Y,z,ie,p.state.transmissionRenderTarget[R.id]),ma.upload(N,Ze(mt),$t,P)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ma.upload(N,Ze(mt),$t,P),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&gt.setValue(N,"center",j.center),gt.setValue(N,"modelViewMatrix",j.modelViewMatrix),gt.setValue(N,"normalMatrix",j.normalMatrix),gt.setValue(N,"modelMatrix",j.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Ot=Y.uniformsGroups;for(let ft=0,dn=Ot.length;ft<dn;ft++){let Nn=Ot[ft];B.update(Nn,pt),B.bind(Nn,pt)}}return pt}function ht(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Et(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,W,q){De.get(R.texture).__webglTexture=W,De.get(R.depthTexture).__webglTexture=q;let Y=De.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){let q=De.get(R);q.__webglFramebuffer=W,q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,q=0){S=R,E=W,w=q;let Y=!0,j=null,Le=!1,He=!1;if(R){let rt=De.get(R);if(rt.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(rt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(rt.__hasExternalTextures)P.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(rt.__boundDepthTexture!==lt){if(lt!==null&&De.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let dt=R.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(He=!0);let Tt=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Tt[W])?j=Tt[W][q]:j=Tt[W],Le=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?j=De.get(R).__webglMultisampledFramebuffer:Array.isArray(Tt)?j=Tt[q]:j=Tt,I.copy(R.viewport),L.copy(R.scissor),C=R.scissorTest}else I.copy(re).multiplyScalar(z).floor(),L.copy(Pe).multiplyScalar(z).floor(),C=Me;if(Fe.bindFramebuffer(N.FRAMEBUFFER,j)&&Y&&Fe.drawBuffers(R,j),Fe.viewport(I),Fe.scissor(L),Fe.setScissorTest(C),Le){let rt=De.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,rt.__webglTexture,q)}else if(He){let rt=De.get(R.texture),dt=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.__webglTexture,q||0,dt)}M=-1},this.readRenderTargetPixels=function(R,W,q,Y,j,Le,He){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(at=at[He]),at){Fe.bindFramebuffer(N.FRAMEBUFFER,at);try{let rt=R.texture,dt=rt.format,Tt=rt.type;if(!Be.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Y&&q>=0&&q<=R.height-j&&N.readPixels(W,q,Y,j,Ge.convert(dt),Ge.convert(Tt),Le)}finally{let rt=S!==null?De.get(S).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(R,W,q,Y,j,Le,He){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(at=at[He]),at){let rt=R.texture,dt=rt.format,Tt=rt.type;if(!Be.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-Y&&q>=0&&q<=R.height-j){Fe.bindFramebuffer(N.FRAMEBUFFER,at);let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,Le.byteLength,N.STREAM_READ),N.readPixels(W,q,Y,j,Ge.convert(dt),Ge.convert(Tt),0);let It=S!==null?De.get(S).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,It);let Yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Fv(N,Yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Le),N.deleteBuffer(lt),N.deleteSync(Yt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,q=0){R.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);let Y=Math.pow(2,-q),j=Math.floor(R.image.width*Y),Le=Math.floor(R.image.height*Y),He=W!==null?W.x:0,at=W!==null?W.y:0;P.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,He,at,j,Le),Fe.unbindTexture()},this.copyTextureToTexture=function(R,W,q=null,Y=null,j=0){R.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],W=arguments[2],j=arguments[3]||0,q=null);let Le,He,at,rt,dt,Tt,lt,It,Yt,Kt=R.isCompressedTexture?R.mipmaps[j]:R.image;q!==null?(Le=q.max.x-q.min.x,He=q.max.y-q.min.y,at=q.isBox3?q.max.z-q.min.z:1,rt=q.min.x,dt=q.min.y,Tt=q.isBox3?q.min.z:0):(Le=Kt.width,He=Kt.height,at=Kt.depth||1,rt=0,dt=0,Tt=0),Y!==null?(lt=Y.x,It=Y.y,Yt=Y.z):(lt=0,It=0,Yt=0);let vn=Ge.convert(W.format),kt=Ge.convert(W.type),mt;W.isData3DTexture?(P.setTexture3D(W,0),mt=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),mt=N.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let _e=N.getParameter(N.UNPACK_ROW_LENGTH),Ve=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pt=N.getParameter(N.UNPACK_SKIP_PIXELS),it=N.getParameter(N.UNPACK_SKIP_ROWS),yt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Kt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rt),N.pixelStorei(N.UNPACK_SKIP_ROWS,dt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Tt);let Lt=R.isDataArrayTexture||R.isData3DTexture,gt=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let $t=De.get(R),tn=De.get(W),Ot=De.get($t.__renderTarget),ft=De.get(tn.__renderTarget);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let dn=0;dn<at;dn++)Lt&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(R).__webglTexture,j,Tt+dn),R.isDepthTexture?(gt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,De.get(W).__webglTexture,j,Yt+dn),N.blitFramebuffer(rt,dt,Le,He,lt,It,Le,He,N.DEPTH_BUFFER_BIT,N.NEAREST)):gt?N.copyTexSubImage3D(mt,j,lt,It,Yt+dn,rt,dt,Le,He):N.copyTexSubImage2D(mt,j,lt,It,Yt+dn,rt,dt,Le,He);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gt?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(mt,j,lt,It,Yt,Le,He,at,vn,kt,Kt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(mt,j,lt,It,Yt,Le,He,at,vn,Kt.data):N.texSubImage3D(mt,j,lt,It,Yt,Le,He,at,vn,kt,Kt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,lt,It,Le,He,vn,kt,Kt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,lt,It,Kt.width,Kt.height,vn,Kt.data):N.texSubImage2D(N.TEXTURE_2D,j,lt,It,Le,He,vn,kt,Kt);N.pixelStorei(N.UNPACK_ROW_LENGTH,_e),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ve),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pt),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,yt),j===0&&W.generateMipmaps&&N.generateMipmap(mt),Fe.unbindTexture()},this.copyTextureToTexture3D=function(R,W,q=null,Y=null,j=0){return R.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],W=arguments[3],j=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,q,Y,j)},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Fe.unbindTexture()},this.resetState=function(){E=0,w=0,S=null,Fe.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}};var mn=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ah,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new F,Eo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var P0=new F,I0=new _t,L0=new _t,Rw=new F,F0=new bt,pc=new F,vu=new yi,D0=new bt,xu=new Ms,zc=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fd,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(r),e.ray.intersectsSphere(vu)!==!1&&(D0.copy(r).invert(),xu.copy(e.ray).applyMatrix4(D0),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;I0.fromBufferAttribute(r.attributes.skinIndex,e),L0.fromBufferAttribute(r.attributes.skinWeight,e),P0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=L0.getComponent(s);if(a!==0){let o=I0.getComponent(s);F0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Rw.copy(P0).applyMatrix4(F0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},So=class extends gn{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends Hn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=jn,u=jn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},N0=new bt,Cw=new bt,Bc=class i{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new bt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Cw;N0.multiplyMatrices(o,t[s]),N0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tr(t,e,e,Di,er);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new So),this.bones.push(a),this.boneInverses.push(new bt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},mi=class extends Ut{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new bt,U0=new bt,mc=[],O0=new bn,Pw=new bt,io=new Xe,ro=new yi,Jr=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),O0.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(O0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),ro.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,oa),U0.multiplyMatrices(n,oa),io.matrixWorld=U0,io.raycast(e,mc);for(let a=0,o=mc.length;a<o;a++){let c=mc[a];c.instanceId=s,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(r*this.count),r,this.count,tf,er));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ss=class extends hi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hc=new F,Vc=new F,k0=new bt,so=new Ms,gc=new yi,bu=new F,z0=new F,Sa=class extends gn{constructor(e=new Ct,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Hc.fromBufferAttribute(t,r-1),Vc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Hc.distanceTo(Vc);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),gc.radius+=s,e.ray.intersectsSphere(gc)===!1)return;k0.copy(r).invert(),so.copy(e.ray).applyMatrix4(k0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=u.getX(v),x=u.getX(v+1),b=vc(this,e,so,c,p,x);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(m-1),g=u.getX(d),p=vc(this,e,so,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=vc(this,e,so,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=vc(this,e,so,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function vc(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Hc.fromBufferAttribute(a,r),Vc.fromBufferAttribute(a,s),t.distanceSqToSegment(Hc,Vc,bu,z0)>n)return;bu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bu);if(!(c<e.near||c>e.far))return{distance:c,point:z0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var B0=new F,H0=new F,Ts=class extends Sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)B0.fromBufferAttribute(t,r),H0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+B0.distanceTo(H0);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gc=class extends Sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends hi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},V0=new bt,_h=new Ms,xc=new yi,bc=new F,_i=class extends gn{constructor(e=new Ct,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),xc.radius+=s,e.ray.intersectsSphere(xc)===!1)return;V0.copy(r).invert(),_h.copy(e.ray).applyMatrix4(V0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);bc.fromBufferAttribute(h,g),G0(bc,g,c,r,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,v=d;m<v;m++)bc.fromBufferAttribute(h,m),G0(bc,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function G0(i,e,t,n,r,s,a){let o=_h.distanceSqToPoint(i);if(o<t){let c=new F;_h.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ai=class extends Hn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(a-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new be:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,r=[],s=[],a=[],o=new F,c=new bt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new F)}s[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(r[d-1],r[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Un(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Un(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},To=class extends Oi{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mh=class extends To{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hf(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,h){let f=(a-s)/l-(o-s)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,r(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var yc=new F,yu=new hf,wu=new hf,_u=new hf,Rs=class extends Oi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(yc.subVectors(r[0],r[1]).add(r[0]),l=yc);let h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(yc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=yc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),yu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,v,g),wu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,v,g),_u.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(yu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),wu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),_u.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(yu.calc(c),wu.calc(c),_u.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function W0(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function Iw(i,e){let t=1-i;return t*t*e}function Lw(i,e){return 2*(1-i)*i*e}function Fw(i,e){return i*i*e}function fo(i,e,t,n){return Iw(i,e)+Lw(i,t)+Fw(i,n)}function Dw(i,e){let t=1-i;return t*t*t*e}function Nw(i,e){let t=1-i;return 3*t*t*i*e}function Uw(i,e){return 3*(1-i)*i*i*e}function Ow(i,e){return i*i*i*e}function po(i,e,t,n,r){return Dw(i,e)+Nw(i,t)+Uw(i,n)+Ow(i,r)}var Wc=class extends Oi{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(po(e,r.x,s.x,a.x,o.x),po(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends Oi{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(po(e,r.x,s.x,a.x,o.x),po(e,r.y,s.y,a.y,o.y),po(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qc=class extends Oi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends Oi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Oi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(fo(e,r.x,s.x,a.x),fo(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends Oi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(fo(e,r.x,s.x,a.x),fo(e,r.y,s.y,a.y),fo(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return n.set(W0(o,c.x,l.x,u.x,h.x),W0(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Ah=Object.freeze({__proto__:null,ArcCurve:Mh,CatmullRomCurve3:Rs,CubicBezierCurve:Wc,CubicBezierCurve3:Eh,EllipseCurve:To,LineCurve:qc,LineCurve3:Sh,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:Th,SplineCurve:jc}),Rh=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ah[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ah[r.type]().fromJSON(r))}return this}},Ao=class extends Rh{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qc(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Xc(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Wc(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new To(e,t,n,r,s,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ch=class i extends Ct{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Un(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],u=1/t,h=new F,f=new be,d=new F,m=new F,v=new F,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let b=n+x*u*r,y=Math.sin(b),A=Math.cos(b);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*A,a.push(h.x,h.y,h.z),f.x=x/t,f.y=E/(e.length-1),o.push(f.x,f.y);let w=c[3*E+0]*y,S=c[3*E+1],M=c[3*E+0]*A;l.push(w,S,M)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){let y=b+x*e.length,A=y,E=y+e.length,w=y+e.length+1,S=y+1;s.push(A,E,S),s.push(w,S,E)}this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Yc=class i extends Ch{constructor(e=1,t=1,n=4,r=8){let s=new Ao;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Cs=class i extends Ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new F,u=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ta=class i extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,v=[],g=n/2,p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ct(h,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(d,2));function x(){let y=new F,A=new F,E=0,w=(t-e)/n;for(let S=0;S<=s;S++){let M=[],_=S/s,I=_*(t-e)+e;for(let L=0;L<=r;L++){let C=L/r,D=C*c+o,U=Math.sin(D),O=Math.cos(D);A.x=I*U,A.y=-_*n+g,A.z=I*O,h.push(A.x,A.y,A.z),y.set(U,w,O).normalize(),f.push(y.x,y.y,y.z),d.push(C,1-_),M.push(m++)}v.push(M)}for(let S=0;S<r;S++)for(let M=0;M<s;M++){let _=v[M][S],I=v[M+1][S],L=v[M+1][S+1],C=v[M][S+1];(e>0||M!==0)&&(u.push(_,I,C),E+=3),(t>0||M!==s-1)&&(u.push(I,L,C),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){let A=m,E=new be,w=new F,S=0,M=y===!0?e:t,_=y===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let I=m;for(let L=0;L<=r;L++){let D=L/r*c+o,U=Math.cos(D),O=Math.sin(D);w.x=M*O,w.y=g*_,w.z=M*U,h.push(w.x,w.y,w.z),f.push(0,_,0),E.x=U*.5+.5,E.y=O*.5*_+.5,d.push(E.x,E.y),m++}for(let L=0;L<r;L++){let C=A+L,D=I+L;y===!0?u.push(D,D+1,C):u.push(D+1,D,C),S+=3}l.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wc=new F,_c=new F,Mu=new F,Mc=new ar,Ro=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(da*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:g,c:p}=Mc;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Mc.getNormal(Mu),h[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let b=(x+1)%3,y=h[x],A=h[b],E=Mc[u[x]],w=Mc[u[b]],S=`${y}_${A}`,M=`${A}_${y}`;M in f&&f[M]?(Mu.dot(f[M].normal)<=s&&(d.push(E.x,E.y,E.z),d.push(w.x,w.y,w.z)),f[M]=null):S in f||(f[S]={index0:l[x],index1:l[b],normal:Mu.clone()})}}for(let m in f)if(f[m]){let{index0:v,index1:g}=f[m];wc.fromBufferAttribute(o,v),_c.fromBufferAttribute(o,g),d.push(wc.x,wc.y,wc.z),d.push(_c.x,_c.y,_c.z)}this.setAttribute("position",new ct(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Aa=class extends Ao{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ao().fromJSON(r))}return this}},kw={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=yp(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l,u,h,f,d;if(n&&(s=Gw(i,e,s,t)),i.length>80*t){o=l=i[0],c=u=i[1];for(let m=t;m<r;m+=t)h=i[m],f=i[m+1],h<o&&(o=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-o,u-c),d=d!==0?32767/d:0}return Co(s,a,t,o,c,d,0),a}};function yp(i,e,t,n,r){let s,a;if(r===e2(i,e,t,n)>0)for(s=e;s<t;s+=n)a=q0(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=q0(s,i[s],i[s+1],a);return a&&cl(a,a.next)&&(Io(a),a=a.next),a}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cl(t,t.next)||xn(t.prev,t,t.next)===0)){if(Io(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Co(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Yw(i,n,r,s);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?Bw(i,n,r,s):zw(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Io(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Hw(Ps(i),e,t),Co(i,e,t,n,r,s,2)):a===2&&Vw(i,e,t,n,r,s):Co(Ps(i),e,t,n,r,s,1);break}}}function zw(i){let e=i.prev,t=i,n=i.next;if(xn(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=r<s?r<a?r:a:s<a?s:a,h=o<c?o<l?o:l:c<l?c:l,f=r>s?r>a?r:a:s>a?s:a,d=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ua(r,o,s,c,a,l,m.x,m.y)&&xn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bw(i,e,t,n){let r=i.prev,s=i,a=i.next;if(xn(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,u=r.y,h=s.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=u<h?u<f?u:f:h<f?h:f,v=o>c?o>l?o:l:c>l?c:l,g=u>h?u>f?u:f:h>f?h:f,p=Ph(d,m,e,t,n),x=Ph(v,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=x;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&ua(o,u,c,h,l,f,b.x,b.y)&&xn(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ua(o,u,c,h,l,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==a&&ua(o,u,c,h,l,f,b.x,b.y)&&xn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ua(o,u,c,h,l,f,y.x,y.y)&&xn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hw(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!cl(r,s)&&wp(r,n,n.next,s)&&Po(r,s)&&Po(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Io(n),Io(n.next),n=i=s),n=n.next}while(n!==i);return Ps(n)}function Vw(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jw(a,o)){let c=_p(a,o);a=Ps(a,a.next),c=Ps(c,c.next),Co(a,e,t,n,r,s,0),Co(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Gw(i,e,t,n){let r=[],s,a,o,c,l;for(s=0,a=e.length;s<a;s++)o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=yp(i,o,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Zw(l));for(r.sort(Ww),s=0;s<r.length;s++)t=qw(r[s],t);return t}function Ww(i,e){return i.x-e.x}function qw(i,e){let t=Xw(i,e);if(!t)return e;let n=_p(t,i);return Ps(n,n.next),Ps(t,t.next)}function Xw(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,c=r.x,l=r.y,u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&ua(a<l?s:n,a,c,l,a<l?n:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Po(t,i)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&jw(r,t)))&&(r=t,u=h)),t=t.next;while(t!==o);return r}function jw(i,e){return xn(i.prev,i,e.prev)<0&&xn(e.next,i,i.next)<0}function Yw(i,e,t,n){let r=i;do r.z===0&&(r.z=Ph(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Kw(r)}function Kw(i){let e,t,n,r,s,a,o,c,l=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(a>1);return i}function Ph(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zw(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ua(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Jw(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qw(i,e)&&(Po(i,e)&&Po(e,i)&&$w(i,e)&&(xn(i.prev,i,e.prev)||xn(i,e.prev,e))||cl(i,e)&&xn(i.prev,i,i.next)>0&&xn(e.prev,e,e.next)>0)}function xn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cl(i,e){return i.x===e.x&&i.y===e.y}function wp(i,e,t,n){let r=Sc(xn(i,e,t)),s=Sc(xn(i,e,n)),a=Sc(xn(t,n,i)),o=Sc(xn(t,n,e));return!!(r!==s&&a!==o||r===0&&Ec(i,t,e)||s===0&&Ec(i,n,e)||a===0&&Ec(t,i,n)||o===0&&Ec(t,e,n))}function Ec(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function Qw(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Po(i,e){return xn(i.prev,i,i.next)<0?xn(i,e,i.next)>=0&&xn(i,i.prev,e)>=0:xn(i,e,i.prev)<0||xn(i,i.next,e)<0}function $w(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=new Ih(i.i,i.x,i.y),n=new Ih(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function q0(i,e,t,n){let r=new Ih(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function e2(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Kr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];X0(e),j0(n,e);let a=e.length;t.forEach(X0);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,j0(n,t[c]);let o=kw.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function X0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function j0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kc=class i extends Ct{constructor(e=new Aa([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:t2,b,y=!1,A,E,w,S;p&&(b=p.getSpacedPoints(u),y=!0,f=!1,A=p.computeFrenetFrames(u,!1),E=new F,w=new F,S=new F),f||(g=0,d=0,m=0,v=0);let M=o.extractPoints(l),_=M.shape,I=M.holes;if(!Kr.isClockWise(_)){_=_.reverse();for(let J=0,ve=I.length;J<ve;J++){let N=I[J];Kr.isClockWise(N)&&(I[J]=N.reverse())}}let C=Kr.triangulateShape(_,I),D=_;for(let J=0,ve=I.length;J<ve;J++){let N=I[J];_=_.concat(N)}function U(J,ve,N){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ve,N)}let O=_.length,ie=C.length;function z(J,ve,N){let je,Ie,Be,Fe=J.x-ve.x,tt=J.y-ve.y,De=N.x-J.x,P=N.y-J.y,T=Fe*Fe+tt*tt,Q=Fe*P-tt*De;if(Math.abs(Q)>Number.EPSILON){let de=Math.sqrt(T),we=Math.sqrt(De*De+P*P),ge=ve.x-tt/de,ee=ve.y+Fe/de,oe=N.x-P/we,se=N.y+De/we,ce=((oe-ge)*P-(se-ee)*De)/(Fe*P-tt*De);je=ge+Fe*ce-J.x,Ie=ee+tt*ce-J.y;let $=je*je+Ie*Ie;if($<=2)return new be(je,Ie);Be=Math.sqrt($/2)}else{let de=!1;Fe>Number.EPSILON?De>Number.EPSILON&&(de=!0):Fe<-Number.EPSILON?De<-Number.EPSILON&&(de=!0):Math.sign(tt)===Math.sign(P)&&(de=!0),de?(je=-tt,Ie=Fe,Be=Math.sqrt(T)):(je=Fe,Ie=tt,Be=Math.sqrt(T/2))}return new be(je/Be,Ie/Be)}let le=[];for(let J=0,ve=D.length,N=ve-1,je=J+1;J<ve;J++,N++,je++)N===ve&&(N=0),je===ve&&(je=0),le[J]=z(D[J],D[N],D[je]);let H=[],re,Pe=le.concat();for(let J=0,ve=I.length;J<ve;J++){let N=I[J];re=[];for(let je=0,Ie=N.length,Be=Ie-1,Fe=je+1;je<Ie;je++,Be++,Fe++)Be===Ie&&(Be=0),Fe===Ie&&(Fe=0),re[je]=z(N[je],N[Be],N[Fe]);H.push(re),Pe=Pe.concat(re)}for(let J=0;J<g;J++){let ve=J/g,N=d*Math.cos(ve*Math.PI/2),je=m*Math.sin(ve*Math.PI/2)+v;for(let Ie=0,Be=D.length;Ie<Be;Ie++){let Fe=U(D[Ie],le[Ie],je);fe(Fe.x,Fe.y,-N)}for(let Ie=0,Be=I.length;Ie<Be;Ie++){let Fe=I[Ie];re=H[Ie];for(let tt=0,De=Fe.length;tt<De;tt++){let P=U(Fe[tt],re[tt],je);fe(P.x,P.y,-N)}}}let Me=m+v;for(let J=0;J<O;J++){let ve=f?U(_[J],Pe[J],Me):_[J];y?(w.copy(A.normals[0]).multiplyScalar(ve.x),E.copy(A.binormals[0]).multiplyScalar(ve.y),S.copy(b[0]).add(w).add(E),fe(S.x,S.y,S.z)):fe(ve.x,ve.y,0)}for(let J=1;J<=u;J++)for(let ve=0;ve<O;ve++){let N=f?U(_[ve],Pe[ve],Me):_[ve];y?(w.copy(A.normals[J]).multiplyScalar(N.x),E.copy(A.binormals[J]).multiplyScalar(N.y),S.copy(b[J]).add(w).add(E),fe(S.x,S.y,S.z)):fe(N.x,N.y,h/u*J)}for(let J=g-1;J>=0;J--){let ve=J/g,N=d*Math.cos(ve*Math.PI/2),je=m*Math.sin(ve*Math.PI/2)+v;for(let Ie=0,Be=D.length;Ie<Be;Ie++){let Fe=U(D[Ie],le[Ie],je);fe(Fe.x,Fe.y,h+N)}for(let Ie=0,Be=I.length;Ie<Be;Ie++){let Fe=I[Ie];re=H[Ie];for(let tt=0,De=Fe.length;tt<De;tt++){let P=U(Fe[tt],re[tt],je);y?fe(P.x,P.y+b[u-1].y,b[u-1].x+N):fe(P.x,P.y,h+N)}}}V(),ne();function V(){let J=r.length/3;if(f){let ve=0,N=O*ve;for(let je=0;je<ie;je++){let Ie=C[je];Ae(Ie[2]+N,Ie[1]+N,Ie[0]+N)}ve=u+g*2,N=O*ve;for(let je=0;je<ie;je++){let Ie=C[je];Ae(Ie[0]+N,Ie[1]+N,Ie[2]+N)}}else{for(let ve=0;ve<ie;ve++){let N=C[ve];Ae(N[2],N[1],N[0])}for(let ve=0;ve<ie;ve++){let N=C[ve];Ae(N[0]+O*u,N[1]+O*u,N[2]+O*u)}}n.addGroup(J,r.length/3-J,0)}function ne(){let J=r.length/3,ve=0;pe(D,ve),ve+=D.length;for(let N=0,je=I.length;N<je;N++){let Ie=I[N];pe(Ie,ve),ve+=Ie.length}n.addGroup(J,r.length/3-J,1)}function pe(J,ve){let N=J.length;for(;--N>=0;){let je=N,Ie=N-1;Ie<0&&(Ie=J.length-1);for(let Be=0,Fe=u+g*2;Be<Fe;Be++){let tt=O*Be,De=O*(Be+1),P=ve+je+tt,T=ve+Ie+tt,Q=ve+Ie+De,de=ve+je+De;me(P,T,Q,de)}}}function fe(J,ve,N){c.push(J),c.push(ve),c.push(N)}function Ae(J,ve,N){ye(J),ye(ve),ye(N);let je=r.length/3,Ie=x.generateTopUV(n,r,je-3,je-2,je-1);We(Ie[0]),We(Ie[1]),We(Ie[2])}function me(J,ve,N,je){ye(J),ye(ve),ye(je),ye(ve),ye(N),ye(je);let Ie=r.length/3,Be=x.generateSideWallUV(n,r,Ie-6,Ie-3,Ie-2,Ie-1);We(Be[0]),We(Be[1]),We(Be[3]),We(Be[1]),We(Be[2]),We(Be[3])}function ye(J){r.push(c[J*3+0]),r.push(c[J*3+1]),r.push(c[J*3+2])}function We(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n2(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ah[r.type]().fromJSON(r)),new i(n,e.options)}},t2={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new be(s,a),new be(o,c),new be(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new be(a,1-c),new be(l,1-h),new be(f,1-m),new be(v,1-p)]:[new be(o,1-c),new be(u,1-h),new be(d,1-m),new be(g,1-p)]}};function n2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zc=class i extends Ct{constructor(e=new Aa([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ct(r,3)),this.setAttribute("normal",new ct(s,3)),this.setAttribute("uv",new ct(a,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,m=f.holes;Kr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Kr.isClockWise(x)===!0&&(m[g]=x.reverse())}let v=Kr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];d=d.concat(x)}for(let g=0,p=d.length;g<p;g++){let x=d[g];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){let x=v[g],b=x[0]+h,y=x[1]+h,A=x[2]+h;n.push(b,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i2(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];n.push(a)}return new i(n,e.curveSegments)}};function i2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var lr=class i extends Ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new F,f=new F,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let x=[],b=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let E=A/t;h.x=-e*Math.cos(r+E*s)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(r+E*s)*Math.sin(a+b*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(E+y,1-b),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let b=u[p][x+1],y=u[p][x],A=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&d.push(b,y,E),(p!==n-1||c<Math.PI)&&d.push(y,A,E)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Is=class i extends Ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new F,h=new F,f=new F;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,x=(r+1)*d+m;a.push(v,g,x),a.push(g,p,x)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zn=class extends hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends zn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lo=class extends hi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Tc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function r2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s2(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Y0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)r[a++]=i[o+c]}return r}function Mp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Qr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lh=class extends Qr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dd,endingEnd:Dd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nd:s=e,o=2*t-n;break;case Ud:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nd:a=e,c=2*n-t;break;case Ud:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let A=0;A!==o;++A)s[A]=p*a[u+A]+x*a[l+A]+b*a[c+A]+y*a[h+A];return s}},Fh=class extends Qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[l+f]*h+a[c+f]*u;return s}},Dh=class extends Qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ki=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tc(t,this.TimeBufferType),this.values=Tc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tc(e.times,Array),values:Tc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&r2(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wl,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=_a;var $r=class extends ki{constructor(e,t,n){super(e,t,n)}};$r.prototype.ValueTypeName="bool";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=wa;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends ki{};Jc.prototype.ValueTypeName="color";var Tr=class extends ki{};Tr.prototype.ValueTypeName="number";var Nh=class extends Qr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)ui.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ar=class extends ki{InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends ki{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=wa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ki{};Rr.prototype.ValueTypeName="vector";var Qc=class{constructor(e="",t=-1,n=[],r=av){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ui(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(o2(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(ki.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let u=s2(c);c=Y0(c,1,u),l=Y0(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new Tr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(l)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,v){if(d.length!==0){let g=[],p=[];Mp(d,g,p,m),g.length!==0&&v.push(new h(f,g,p))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){let b=f[m];g.push(b.time),p.push(b.morphTarget===v?1:0)}r.push(new Tr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Rr,d+".position",f,"pos",r),n(Ar,d+".quaternion",f,"rot",r),n(Rr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function a2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Tr;case"vector":case"vector2":case"vector3":case"vector4":return Rr;case"color":return Jc;case"quaternion":return Ar;case"bool":case"boolean":return $r;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function o2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=a2(i.type);if(i.times===void 0){let t=[],n=[];Mp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Yr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Uh=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}},c2=new Uh,Cr=class{constructor(e){this.manager=e!==void 0?e:c2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr={},Oh=class extends Error{constructor(e,t){super(e),this.response=t}},Fo=class extends Cr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Yr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yr[e]!==void 0){yr[e].push({onLoad:t,onProgress:n,onError:r});return}yr[e]=[],yr[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=yr[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{v+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let E=0,w=u.length;E<w;E++){let S=u[E];S.onProgress&&S.onProgress(A)}p.enqueue(y),x()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Oh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Yr.add(e,l);let u=yr[e];delete yr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=yr[e];if(u===void 0)throw this.manager.itemError(e),l;delete yr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kh=class extends Cr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=bo("img");function c(){u(),Yr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var $c=class extends Cr{constructor(e){super(e)}load(e,t,n,r){let s=new Hn,a=new kh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ra=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ur=class extends Ra{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eu=new bt,K0=new F,Z0=new F,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;K0.setFromMatrixPosition(e.matrixWorld),t.position.copy(K0),Z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Z0),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zh=class extends Do{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ma*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ca=class extends Ra{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},J0=new bt,ao=new F,Su=new F,Bh=class extends Do{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),Su.copy(n.position),Su.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Su),n.updateMatrixWorld(),r.makeTranslation(-ao.x,-ao.y,-ao.z),J0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J0)}},zi=class extends Ra{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hh=class extends Do{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ts=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pa=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var el=class extends Cr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Yr.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Yr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Yr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Yr.add(e,c),s.manager.itemStart(e)}};var tl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Q0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Q0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Q0(){return performance.now()}var ff="\\[\\]\\.:\\/",l2=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",u2="[^"+ff.replace("\\.","")+"]",h2=/((?:WC+[\/:])*)/.source.replace("WC",df),f2=/(WCOD+)?/.source.replace("WCOD",u2),d2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),p2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),m2=new RegExp("^"+h2+f2+d2+p2+"$"),g2=["material","materials","bones","map"],Vh=class{constructor(e,t,n){let r=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l2,"")}static parseTrackName(e){let t=m2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);g2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=Vh;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var $0=new bt,Ia=class{constructor(e,t,n=0,r=1/0){this.ray=new Ms(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($0),this}intersectObject(e,t=!0,n=[]){return Gh(e,this,n,t),n.sort(ep),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Gh(e[r],this,n,t);return n.sort(ep),n}};function ep(i,e){return i.distance-e.distance}function Gh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Gh(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ti={bg:526607,amber:15250790,champagne:16043918,ember:13201727,ice:9419007,iceHi:14478335},ll={half:5,wallH:3.4,wallT:.3},In={workstation:[.9,0,.7],tableTop:.76,monitorRel:[.35,-.38],island:[.9,0,-2.7],deskX:-4.5,deskStations:[-2.7,-.55,1.6]},Ht={grid:[0,.1],slab:[.03,.12],trim:[.1,.16],tiles:[.08,.22],rug:[.2,.27],wallA:[.15,.25],wallB:[.19,.29],corner:[.24,.3],glazing:[.27,.34],desks:[.24,.37],storage:[.28,.39],island:[.3,.4],workstation:[.33,.43],props:[.36,.5],unity:[.53,.67],screens:[.57,.63],approach:[.72,.9],hover:[.89,.93],select:[.93,.97],preview:[.935,.975]},Pr={fov:[[0,22],[.5,22],[.7,22],[.9,40],[1,42]],az:[[0,64],[.22,55],[.5,45],[.7,47],[.82,28],[.9,12],[1,8]],el:[[0,46],[.25,38],[.5,33],[.7,31],[.82,24],[.9,15],[1,13]],dist:[[0,1.22],[.25,1.1],[.5,1],[.7,.97],[.82,.33],[.9,.085],[1,.075]],tx:[[0,0],[.5,0],[.7,0],[.82,.8],[.9,1.15],[1,1.2]],ty:[[0,.4],[.3,1.1],[.5,1.3],[.7,1.3],[.9,1.3],[1,1.3]],tz:[[0,0],[.5,0],[.7,0],[.82,.4],[.9,.35],[1,.35]]},Ir={label:[0,.3],lights:[0,.55],glow:[.3,.75],az:2,el:7,closer:.62};var v2=i=>i<0?0:i>1?1:i,Ai=(i,e,t)=>i+(e-i)*t,Rt=(i,e,t)=>v2((i-e)/(t-e)),ln=i=>i*i*(3-2*i),Da=i=>1-(1-i)**3,pf=i=>1-(1-i)**4,ul=(i,e=1.5)=>1+(e+1)*(i-1)**3+e*(i-1)**2,hr=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function ns(i){let e=i.length,t=i.map(a=>a[0]),n=i.map(a=>a[1]),r=[];for(let a=0;a<e-1;a++)r[a]=(n[a+1]-n[a])/(t[a+1]-t[a]);let s=new Array(e);s[0]=r[0],s[e-1]=r[e-2];for(let a=1;a<e-1;a++)s[a]=r[a-1]*r[a]<=0?0:(r[a-1]+r[a])/2;for(let a=0;a<e-1;a++){if(r[a]===0){s[a]=s[a+1]=0;continue}let o=s[a]/r[a],c=s[a+1]/r[a],l=o*o+c*c;if(l>9){let u=3/Math.sqrt(l);s[a]=u*o*r[a],s[a+1]=u*c*r[a]}}return a=>{if(a<=t[0])return n[0];if(a>=t[e-1])return n[e-1];let o=0;for(;a>t[o+1];)o++;let c=t[o+1]-t[o],l=(a-t[o])/c,u=l*l,h=u*l;return(2*h-3*u+1)*n[o]+(h-2*u+l)*c*s[o]+(-2*h+3*u)*n[o+1]+(h-u)*c*s[o+1]}}async function hl(i,{objects:e,camera:t,lights:n=null,target:r=null,gap:s}){let a=new Set,o=new Set(i.info.programs),c=[];e.traverse(u=>{if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite)||!u.material)return;let f=[...(Array.isArray(u.material)?u.material:[u.material]).map(d=>d.uuid),!!u.isInstancedMesh,!!u.instanceColor].join();a.has(f)||(a.add(f),c.push(u))});let l=performance.now();for(let u of c){let h=i.getRenderTarget();i.setRenderTarget(r);try{i.compile({traverse:d=>d(u),traverseVisible(){}},t,n||e)}finally{i.setRenderTarget(h)}let f=!1;for(let d of i.info.programs.slice())o.has(d)||(o.add(d),f=!0,d.getUniforms());(f||performance.now()-l>10)&&(await s(),l=performance.now())}}async function fl(i,e,t){let n=new di(i),r=[];if(i.extensions.has("KHR_parallel_shader_compile")&&n._allocateTargets&&n._setSize)try{n._setSize(256);let a=n._allocateTargets();r.push(a);let o=new nn(90,1,.1,100),c=new fi,l=new Xe(new si,new Xt({side:fn,depthWrite:!1,depthTest:!1}));r.push(l.geometry,l.material);let u=i.getRenderTarget(),h=i.toneMapping;i.toneMapping=Ni,i.setRenderTarget(a);let f;try{f=Promise.all([i.compileAsync(e,o),i.compileAsync(l,o),i.compileAsync(new Xe(n._lodPlanes[0],n._blurMaterial),c)])}finally{i.setRenderTarget(u),i.toneMapping=h}await Promise.race([f,new Promise(d=>setTimeout(d,1500))]),await Lr(i,1500)}catch{}let{texture:s}=n.fromScene(e,t);n.dispose();for(let a of r)a.dispose();return s}function Lr(i,e=2500){let t=i.getContext(),n=t.fenceSync?.(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(!n)return Promise.resolve();t.flush();let r=performance.now()+e;return new Promise(s=>{let a=()=>{let o=t.isContextLost();if(!o&&performance.now()<r&&t.getSyncParameter(n,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(a,12);return}o||t.deleteSync(n),s()};setTimeout(a,12)})}function Ep(i=null){let e=(n,r={})=>new Lo({color:n,...r}),t=(n,r=.6,s=.05,a={})=>new zn({color:n,roughness:r,metalness:s,envMap:i,envMapIntensity:.55,userData:{reflects:!0},...a});return{paint:e(12433582),wainscot:e(6650250),baseboard:e(2829878),slab:e(1052950),tile:e(16777215),brass:t(14263889,.32,.85),rug:e(3422534),wood:e(13082478),woodDark:e(7622970),laminate:e(15131612),steel:t(10134189,.42,.35),steelDark:t(3093308,.5,.4),plastic:t(1184536,.45,.05),plasticWhite:t(14869479,.4),fabric:e(2961986),fabricBlue:e(4022159),paper:e(15789799),cardboard:e(11636322),pot:e(11692619),tape:e(14857535),vertex:e(16777215,{vertexColors:!0}),lampBulb:new zn({color:1709064,emissive:16763274,emissiveIntensity:2.2,roughness:.4}),glass:new zn({color:11126510,roughness:.06,metalness:0,transparent:!0,opacity:.22,depthWrite:!1})}}function Sp(){let i=new mn;i.add(new Xe(new lr(60,32,16),new Xt({color:460813,side:fn})));let e=(t,n,r,s,a)=>{let o=new Xe(new jt(t,n),new Xt({color:new ot(r).multiplyScalar(s),side:Nt}));o.position.set(...a),o.lookAt(0,0,0),i.add(o)};return e(30,16,Ti.champagne,4.5,[-24,26,18]),e(10,26,Ti.ice,2.6,[30,10,-14]),e(14,14,16777215,1.8,[0,40,2]),i}function Tp(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}async function Ap(i){let e=Sp();try{return await fl(i,e,.04)}finally{Tp(e)}}function Rp(i){let e=Sp(),t=new di(i),{texture:n}=t.fromScene(e,.04);return t.dispose(),Tp(e),n}function gf(i,e){i.traverse(t=>{let n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let r of n)!r.userData.reflects||r.envMap===e||(r.envMap=e,r.needsUpdate=!0)})}var mf=new Set;function Zn(i,e=512,t=512,{anisotropy:n=4,redraw:r=!1}={}){let s=document.createElement("canvas");s.width=e,s.height=t;let a=s.getContext("2d"),o=new ai(s);o.colorSpace=Jt,o.anisotropy=n,o.needsUpdate=!1;let c=!1;return o.userData.paint=()=>{c||(c=!0,mf.delete(o),i(a,e,t),o.needsUpdate=!0)},mf.add(o),r&&document.fonts&&document.fonts.ready.then(()=>{c&&(a.clearRect(0,0,e,t),i(a,e,t),o.needsUpdate=!0)}),o}var Cp=i=>i.userData.paint?.();function Pp(){for(let i of[...mf])i.userData.paint()}function Fr(i,e=.55,t=.1){return t<.15?new Lo({map:i}):new zn({map:i,roughness:e,metalness:t})}function Ri(i,e=1){return new Xt({map:i,color:new ot().setScalar(e),userData:{picture:e}})}function Ip(i,e){let t=new Mt,n=new ur(11123932,3420202,1.5);t.add(n);let r=new Ei(15988479,1.5);r.position.set(-7,15,10),r.castShadow=!0;let s=e.shadowSize;r.shadow.mapSize.set(s,s);let a=r.shadow.camera;a.left=-9,a.right=9,a.top=9,a.bottom=-9,a.near=2,a.far=42,r.shadow.bias=-4e-4,r.shadow.normalBias=.035,t.add(r,r.target);let o=new Ei(9416938,.35);o.position.set(11,7,-5),t.add(o);let c=new zi(16763274,0,4,2),l=new zi(16763274,0,3.5,2);t.add(c,l),i.add(t);let u=new F,h=l.color.clone(),f=new ot(15988479),d=new ot(16765856),m=new ot(16734805),v="intensity"in r.shadow;return{group:t,setPractical(g,p){c.position.copy(g),u.copy(p)},update({unity:g=0,out:p=0,glow:x=0,glowAt:b=null}={}){let y=1-p;n.intensity=Ai(1.5,.62,g)*(.04+.96*y),r.color.copy(f).lerp(d,g),r.intensity=Ai(2.3,3.4,g)*y,v&&(r.shadow.intensity=Ai(.5,1,g)),o.intensity=Ai(.35,.7,g)*(.06+.94*y),c.intensity=6*g*y;let A=x>0&&b;l.position.copy(A?b:u),l.color.copy(A?m:h),l.intensity=A?.9*x:5*g*Math.max(0,1-p*2)}}}var Lp=Pr.fov[0][1],Fs={fov:ns(Pr.fov),az:ns(Pr.az),el:ns(Pr.el),logDist:ns(Pr.dist.map(([i,e])=>[i,Math.log(e)])),tx:ns(Pr.tx),ty:ns(Pr.ty),tz:ns(Pr.tz)},vf=Math.PI/180;function Fp(i=null){let e=new nn(Lp,1,.5,160),t=40,n=!1;function r(c,l){let u=c/Math.max(1,l);e.aspect=u,n=u<.9;let h=Math.tan(Lp*vf/2),f=n?8.8:9.25,d=n?7.5:9.2;t=Math.max(f/h,d/(h*u)),e.setViewOffset(c,l,0,-Math.round(l*(n?.01:.075)),c,l),e.updateProjectionMatrix()}let s=new F,a=-1;function o(c,l=0){let u=ln(l),h=Ai(Fs.az(c),Ir.az,u)*vf,f=Ai(Fs.el(c),Ir.el,u)*vf,d=Math.exp(Fs.logDist(c)+Math.log(Ir.closer)*u)*t;s.set(Fs.tx(c),Fs.ty(c),Fs.tz(c)),i&&u&&s.lerp(i,u),e.position.set(s.x+d*Math.cos(f)*Math.sin(h),s.y+d*Math.sin(f),s.z+d*Math.cos(f)*Math.cos(h));let m=ln(Rt(c,...Ht.approach))*(1-ln(Rt(c,Ht.approach[1]-.03,Ht.approach[1]+.02)));e.position.y+=(n?0:.015)*m*Math.sin(c*260),e.lookAt(s);let v=Fs.fov(c)*(n?1+.25*Rt(c,...Ht.approach):1);Math.abs(v-a)>.01&&(a=v,e.fov=v,e.updateProjectionMatrix()),e.updateMatrixWorld()}return{camera:e,resize:r,update:o}}var Dp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var nr=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},x2=new fi(-1,1,1,-1,0,1),xf=class extends Ct{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},b2=new xf,is=class{constructor(e){this._mesh=new Xe(b2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,x2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Na=class extends nr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=lf.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Uo=class extends nr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},dl=class extends nr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Na(Dp),this.copyPass.material.blending=or,this.clock=new tl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(a instanceof Uo?n=!0:a instanceof dl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ml=class extends nr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var y2=`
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
  }`,w2=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,_2=`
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
  }`,M2=`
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
  }`,E2={uniforms:{tDiffuse:{value:null},resolution:{value:new be(1/1024,1/512)}},vertexShader:`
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
    }`},S2=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,gl=(i,e)=>new At({vertexShader:S2,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1}),bf=class extends nr{constructor({strength:e=.32,threshold:t=1,knee:n=.5}={}){super();let r=()=>new an(4,4,{type:Sn,depthBuffer:!1});this.near=[r(),r()],this.far=[r(),r()],this.bright=gl(y2,{tDiffuse:{value:null},uTexel:{value:new be},uThreshold:{value:t},uKnee:{value:n}}),this.down=gl(w2,{tDiffuse:{value:null},uTexel:{value:new be}}),this.blur=gl(_2,{tDiffuse:{value:null},uDir:{value:new be}}),this.composite=gl(M2,{tDiffuse:{value:null},tNear:{value:null},tFar:{value:null},uStrength:{value:e},uGrade:{value:0}}),this.composite.toneMapped=!1,this.quad=new is(this.bright)}setSize(e,t){let n=Math.max(2,Math.round(e/4)),r=Math.max(2,Math.round(t/4)),s=Math.max(2,Math.round(e/16)),a=Math.max(2,Math.round(t/16));this.near.forEach(o=>o.setSize(n,r)),this.far.forEach(o=>o.setSize(s,a)),this.srcSize=[e,t]}_run(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}_blur(e,t,n,r){let[s,a]=t;this.blur.uniforms.uDir.value.set(1/n,0),this.blur.uniforms.tDiffuse.value=s.texture,this._run(e,this.blur,a),this.blur.uniforms.uDir.value.set(0,1/r),this.blur.uniforms.tDiffuse.value=a.texture,this._run(e,this.blur,s)}render(e,t,n){let[r,s]=this.srcSize,[a,o]=[this.near[0].width,this.near[0].height],[c,l]=[this.far[0].width,this.far[0].height];this.bright.uniforms.tDiffuse.value=n.texture,this.bright.uniforms.uTexel.value.set(1/r,1/s),this._run(e,this.bright,this.near[0]),this._blur(e,this.near,a,o),this.down.uniforms.tDiffuse.value=this.near[0].texture,this.down.uniforms.uTexel.value.set(1/a,1/o),this._run(e,this.down,this.far[0]),this._blur(e,this.far,c,l),this._blur(e,this.far,c,l);let u=this.composite.uniforms;u.tDiffuse.value=n.texture,u.tNear.value=this.near[0].texture,u.tFar.value=this.far[0].texture,this._run(e,this.composite,this.renderToScreen?null:t)}dispose(){[...this.near,...this.far].forEach(e=>e.dispose()),[this.bright,this.down,this.blur,this.composite].forEach(e=>e.dispose()),this.quad.dispose()}},Np={[Xh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Si]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING"};function Up(i,e){let t=`${e.toneMapping}|${e.outputColorSpace}`;i.userData.outputKey!==t&&(i.userData.outputKey=t,i.defines={},qt.getTransfer(e.outputColorSpace)===sn&&(i.defines.SRGB_TRANSFER=""),Np[e.toneMapping]&&(i.defines[Np[e.toneMapping]]=""),i.needsUpdate=!0)}function Op(i,e,t){let n=new an(4,4,{type:Sn,samples:0}),r=new pl(i,n);r.addPass(new ml(e,t));let s=new bf;r.addPass(s),Up(s.composite,i);let a=new Na(E2);return r.addPass(a),{render:()=>r.render(),sceneTarget:n,programs(){return Up(s.composite,i),[[s.bright,!1],[s.down,!1],[s.blur,!1],[s.composite,!a.enabled],[a.material,!0]]},setSize(o,c,l){r.setPixelRatio(l),r.setSize(o,c),a.enabled=l<1.75,a.material.uniforms.resolution.value.set(1/(o*l),1/(c*l))},setBloom:o=>s.enabled=o,setGrade:o=>s.composite.uniforms.uGrade.value=o,dispose:()=>r.dispose()}}function kp(){let i=new At({transparent:!0,depthWrite:!1,blending:Pn,uniforms:{uOpacity:{value:0},uReveal:{value:0},uColor:{value:new ot(Ti.amber)}},vertexShader:`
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
      }`}),e=new Xe(new jt(140,140),i);return e.rotation.x=-Math.PI/2,e.position.y=-.62,e.renderOrder=-1,e.frustumCulled=!1,{group:e,update(t){i.uniforms.uReveal.value=Ai(0,60,ln(Rt(t,...Ht.grid)));let n=Ai(1,.22,ln(Rt(t,.14,.3)));i.uniforms.uOpacity.value=n*(1-ln(Rt(t,...Ht.unity)))}}}var Oo=new F;function Bi(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let l=.5*a/(a+o),u=1-Oo.angleTo(i)/c;return Math.sign(Oo[t])===1?u*l:o/(a+o)+l+l*(1-u)}var Ua=class extends si{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,m=new F,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=l.x*Math.sign(o.x)+c.x*s,u[g+1]=l.y*Math.sign(o.y)+c.y*s,u[g+2]=l.z*Math.sign(o.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/d)){case 0:m.set(1,0,0),f[p+0]=Bi(m,c,"z","y",s,n),f[p+1]=1-Bi(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[p+0]=1-Bi(m,c,"z","y",s,n),f[p+1]=1-Bi(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[p+0]=1-Bi(m,c,"x","z",s,e),f[p+1]=Bi(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[p+0]=1-Bi(m,c,"x","z",s,e),f[p+1]=1-Bi(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[p+0]=1-Bi(m,c,"x","y",s,e),f[p+1]=1-Bi(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[p+0]=Bi(m,c,"x","y",s,e),f[p+1]=1-Bi(m,c,"y","x",s,t);break}}};function Bp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new Ct,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=zp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][f]);let m=zp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function zp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let a=new e(s),o=new Ut(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let v=u.getComponent(f,m);o.setComponent(f+h,m,v)}}else a.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function yf(i,e){if(e===hp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===No||e===rl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===No)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var wf=new Map;function _f(i,e,t,n,r){let s=`${i},${e},${t},${n},${r}`,a=wf.get(s);return a||wf.set(s,a=new Ua(i,e,t,n,r)),new Ct().copy(a)}function Vp(){wf.clear()}var Hp=()=>new Ss({color:Ti.amber,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1});function Wt({size:i,at:e=[0,0,0],material:t,radius:n=.04,wire:r=!0,keepWire:s=0,fx:a="drop",drop:o=3,dir:c=new F(0,-3,0),geometry:l=null,shadow:u=!0}){let[h,f,d]=i,m=l;if(!m){let A=Math.max(.004,Math.min(n,Math.min(h,f,d)/2-.002));m=_f(h,f,d,A>.03?3:2,A),m.translate(0,f/2,0)}let v=t.clone();v.alphaHash=!0,v.transparent=!1,v.opacity=0;let g=new Xe(m,v);g.receiveShadow=!0,g.userData.shadowCaster=u;let p=new Mt;p.add(g),p.position.set(e[0],e[1],e[2]),p.visible=!1;let x=null;if(r==="edges")x=new Ts(new Ro(m,25),Hp()),p.add(x);else if(r){let A=new si(h,f,d).translate(0,f/2,0);x=new Ts(new Ro(A),Hp()),A.dispose(),p.add(x)}let b=p.position.clone();function y(A){let E=A>5e-4;if(p.visible=E,!E)return;let w=Rt(A,.06,.8);switch(a){case"drop":{p.position.y=b.y+o*(1-pf(w));let S=Math.sin(Math.PI*Rt(A,.62,.9));p.scale.y=1-.035*S;break}case"rise":p.scale.y=Math.max(.001,Da(Rt(A,.04,.85)));break;case"slide":p.position.copy(b).addScaledVector(c,1-pf(w));break;case"pop":p.scale.setScalar(Math.max(.001,ul(Rt(A,.04,.8),1.2)));break}if(v.opacity=ln(Rt(A,.34,.8)),g.castShadow=u&&A>.6,x){let S=ln(Rt(A,.02,.2)),M=ln(Rt(A,.68,1));x.material.opacity=S*(1-(1-s)*M)*.9}}return{root:p,mesh:g,mat:v,set:y,rest:b}}function Pt(i,e,t={}){return Wt({size:[1,1,1],geometry:i,material:e,wire:!1,fx:"drop",drop:2.4,shadow:!1,...t})}function Jn(i){let e=Bp(i.map(t=>t.index?t.toNonIndexed():t));return i.forEach(t=>t.dispose()),e}function gi(i,e,t,n=.55){let r=t>1?e/(t-1)*n:0;return Rt(i,r,r+1-n)}var Gp={blender:{color:"#E87D0D",path:"M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"},unity:{color:"#FFFFFF",path:"m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"}};var T2='"Inter", "Segoe UI", system-ui, sans-serif';function Wp(i,e,t,n,r,s=1){let a=Gp[e];i.save(),i.translate(t,n),i.scale(r/24,r/24),i.globalAlpha=s,i.fillStyle=a.color,i.fill(new Path2D(a.path)),i.restore()}var qp=(i,e,t,n,r,s)=>{if(i.roundRect){i.roundRect(e,t,n,r,s);return}s=Math.min(s,n/2,r/2),i.moveTo(e+s,t),i.arcTo(e+n,t,e+n,t+r,s),i.arcTo(e+n,t+r,e,t+r,s),i.arcTo(e,t+r,e,t,s),i.arcTo(e,t,e+n,t,s),i.closePath()},Bt=(i,e,t,n,r,s,a=0)=>{i.fillStyle=s,a?(i.beginPath(),qp(i,e,t,n,r,a),i.fill()):i.fillRect(e,t,n,r)},Qn=(i,e,t,n,r,s,a=500,o="left")=>{i.font=`${a} ${r}px ${T2}`,i.fillStyle=s,i.textAlign=o,i.textBaseline="middle",i.fillText(e,t,n)};function Xp(i,e,t,n,{fill:r,line:s,outline:a,lit:o}){let c=(u,h,f)=>[e+(u-f)*n*.866,t+(u+f)*n*.5-h*n],l=(u,h,f,d=1.5)=>{i.beginPath(),u.forEach(([m,v],g)=>g?i.lineTo(m,v):i.moveTo(m,v)),i.closePath(),h&&(i.fillStyle=h,i.fill()),f&&(i.strokeStyle=f,i.lineWidth=d,i.stroke())};l([c(-1,0,-1),c(1,0,-1),c(1,0,1),c(-1,0,1)],r.floor,s),l([c(-1,0,-1),c(1,0,-1),c(1,1,-1),c(-1,1,-1)],r.wallB,s),l([c(-1,0,-1),c(-1,0,1),c(-1,1,1),c(-1,1,-1)],r.wallA,s),l([c(-.95,0,-.6),c(-.8,0,-.6),c(-.8,.3,-.6),c(-.95,.3,-.6)],null,null),l([c(-.95,.28,-.6),c(-.8,.28,-.6),c(-.8,.28,.6),c(-.95,.28,.6)],r.desk,s),l([c(-.3,.28,.1),c(.4,.28,.1),c(.4,.28,.6),c(-.3,.28,.6)],r.desk,a||s,a?2.6:1.5),o&&(i.fillStyle=o,i.beginPath(),i.arc(...c(0,.5,.4),n*.05,0,7),i.fill())}function Oa(){return Zn((i,e,t)=>{Bt(i,0,0,e,t,"#232323"),Bt(i,0,0,e,40,"#1d1d1d"),Wp(i,"blender",12,7,26),["File","Edit","Render","Window","Help"].forEach((c,l)=>Qn(i,c,56+l*62,20,15,"#c9c9c9")),["Layout","Modeling","Sculpting","Shading"].forEach((c,l)=>{Bt(i,e-380+l*92,8,84,26,l===1?"#3f3f3f":"#2b2b2b",6),Qn(i,c,e-338+l*92,21,13,l===1?"#f0f0f0":"#a8a8a8",500,"center")});let n=50,r=46,s=e-50-270,a=t-46-90,o=i.createLinearGradient(0,r,0,r+a);o.addColorStop(0,"#404040"),o.addColorStop(1,"#565656"),i.fillStyle=o,i.fillRect(n,r,s,a),i.save(),i.beginPath(),i.rect(n,r,s,a),i.clip(),i.strokeStyle="rgba(255,255,255,0.10)",i.lineWidth=1;for(let c=-14;c<=14;c++)i.beginPath(),i.moveTo(n+s/2+c*60,r+a*.52),i.lineTo(n+s/2+c*200,r+a),i.stroke();for(let c=0;c<9;c++){let l=r+a*.52+c*c*a*.5/60;i.beginPath(),i.moveTo(n,l),i.lineTo(n+s,l),i.stroke()}i.strokeStyle="rgba(203,68,68,0.85)",i.lineWidth=2,i.beginPath(),i.moveTo(n,r+a*.78),i.lineTo(n+s,r+a*.7),i.stroke(),i.strokeStyle="rgba(112,171,58,0.85)",i.beginPath(),i.moveTo(n+s*.52,r+a*.5),i.lineTo(n+s*.62,r+a),i.stroke(),Xp(i,n+s*.5,r+a*.5,150,{fill:{floor:"#6a6a6a",wallA:"#7a7a7a",wallB:"#8b8b8b",desk:"#a0a0a0"},line:"rgba(30,30,30,0.9)",outline:"#f5a623"}),i.restore(),Qn(i,"User Perspective",n+12,r+16,12,"rgba(255,255,255,0.7)"),Qn(i,"(1) Lab",n+12,r+32,11,"rgba(255,255,255,0.5)");for(let c=0;c<9;c++)Bt(i,10,54+c*42,30,30,c===1?"#4772b3":"#333",5);Bt(i,e-264,46,264,210,"#282828"),Qn(i,"Scene Collection",e-250,62,13,"#dcdcdc",600),["Lab","Walls","Desks","Chairs","Workstation","Monitor","Headset"].forEach((c,l)=>{Bt(i,e-250+(l?14:0),82+l*22,6,6,l===5?"#f5a623":"#7a7a7a",3),Qn(i,c,e-236+(l?14:0),86+l*22,12,l===5?"#f5a623":"#bcbcbc")}),Bt(i,e-264,262,264,t-262-90,"#2b2b2b"),["Location","Rotation","Scale"].forEach((c,l)=>{Qn(i,c,e-250,286+l*60,12,"#c4c4c4",600);for(let u=0;u<3;u++)Bt(i,e-250+u*78,298+l*60,72,22,"#3d3d3d",4)}),Bt(i,0,t-84,e,84,"#262626");for(let c=0;c<40;c++)Bt(i,60+c*22,t-60,1,c%5?8:16,"#555");[180,320,470,640].forEach(c=>{i.save(),i.translate(c,t-30),i.rotate(Math.PI/4),Bt(i,-6,-6,12,12,"#f5a623"),i.restore()})},1024,640)}function vl(){return Zn((i,e,t)=>{Bt(i,0,0,e,t,"#383838"),Bt(i,0,0,e,44,"#282828"),Wp(i,"unity",12,8,28),["File","Edit","Assets","GameObject","Window"].forEach((c,l)=>Qn(i,c,56+l*70,22,14,"#cfcfcf")),Bt(i,e/2-70,8,44,28,"#4c8be6",5),i.fillStyle="#fff",i.beginPath(),i.moveTo(e/2-55,15),i.lineTo(e/2-55,29),i.lineTo(e/2-43,22),i.fill(),Bt(i,e/2-20,8,44,28,"#4a4a4a",5),Bt(i,e/2+28,8,44,28,"#4a4a4a",5),Bt(i,0,44,200,t-44-190,"#2f2f2f"),Qn(i,"Hierarchy",12,62,13,"#e0e0e0",600),[["SampleScene",0],["Lab",1],["Walls",2],["Desks",2],["XR Origin",1],["Workstation",1],["Monitor",2],["Headset",2]].forEach(([c,l],u)=>{c==="Monitor"&&Bt(i,0,78+u*24,200,24,"#2c5d87"),Qn(i,c,16+l*16,91+u*24,13,c==="Monitor"?"#ffffff":"#c8c8c8")});let r=204,s=e-204-270,a=t-44-190,o=i.createLinearGradient(0,44,0,44+a);o.addColorStop(0,"#4b6f97"),o.addColorStop(1,"#a9bccd"),i.fillStyle=o,i.fillRect(r,44,s,a),i.save(),i.beginPath(),i.rect(r,44,s,a),i.clip(),Xp(i,r+s*.5,44+a*.55,165,{fill:{floor:"#6f747e",wallA:"#c9c2b6",wallB:"#d6cfc2",desk:"#c79f6e"},line:"rgba(20,24,32,0.55)",outline:"#ff9f1a",lit:"#ffd28a"}),i.restore(),Qn(i,"Scene",r+10,62,13,"#e6e6e6",600),i.strokeStyle="#e04b4b",i.lineWidth=3,i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-30,108),i.stroke(),i.strokeStyle="#7fc043",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-60,62),i.stroke(),i.strokeStyle="#4c8be6",i.beginPath(),i.moveTo(r+s-60,96),i.lineTo(r+s-88,110),i.stroke(),Bt(i,e-266,44,266,t-44-190,"#2f2f2f"),Qn(i,"Inspector",e-254,62,13,"#e0e0e0",600),Qn(i,"Monitor",e-254,92,15,"#ffffff",600),["Transform","Mesh Renderer","XR Simple Interactable"].forEach((c,l)=>{Bt(i,e-258,112+l*88,250,26,"#3c3c3c",3),Bt(i,e-250,121+l*88,8,8,"#4c8be6",2),Qn(i,c,e-234,126+l*88,12,"#dcdcdc",600);for(let u=0;u<3;u++)Bt(i,e-250,146+l*88+u*18,232-u*40,9,"#454545",2)}),Bt(i,0,t-186,e,186,"#2b2b2b"),Qn(i,"Project",12,t-168,13,"#e0e0e0",600),["Models","Materials","Scenes","Scripts","Prefabs","XR"].forEach((c,l)=>{Bt(i,20+l*130,t-138,100,70,"#3a3a3a",6),Bt(i,20+l*130+28,t-128,44,34,"#7f8a99",4),Qn(i,c,70+l*130,t-50,12,"#cfcfcf",500,"center")})},1024,640)}function ka(i=0){return Zn((e,t,n)=>{Bt(e,0,0,t,n,"#1e1f24"),Bt(e,0,0,t,34,"#2a2b31"),Bt(e,0,34,220,n-34,"#232429");for(let s=0;s<14;s++)Bt(e,18+s%3*14,56+s*24,90+(s*37+i*11)%90,8,s===4?"#5b8fd9":"#4a4d57",3);let r=["#c586c0","#9cdcfe","#dcdcaa","#569cd6","#ce9178","#6a9955"];for(let s=0;s<24;s++){let a=250+(s%4===2?30:0)+(s%7===3?30:0);for(let o=0;o<3+(s+i)%3;o++){let c=40+((s+1)*(o+3)*37+i*17)%120;Bt(e,a,60+s*22,c,9,r[(s+o+i)%r.length],3),a+=c+12}}},1024,640)}function jp(){return Zn((i,e,t)=>{Bt(i,0,0,e,t,"#f3f3ef");let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(0,0,0,0.05)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.lineCap="round",i.lineJoin="round",[[90,"Blender","#d0701a"],[380,"Unity","#2a2f3a"],[670,"XR","#2c6db4"]].forEach(([s,a,o])=>{i.strokeStyle=o,i.lineWidth=5,i.beginPath(),qp(i,s,130,220,110,14),i.stroke(),i.font='600 44px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',i.fillStyle=o,i.textAlign="center",i.textBaseline="middle",i.fillText(a,s+110,188)}),i.strokeStyle="#333",i.lineWidth=5,[[318,372],[608,662]].forEach(([s,a])=>{i.beginPath(),i.moveTo(s,186),i.lineTo(a,186),i.moveTo(a-16,170),i.lineTo(a,186),i.lineTo(a-16,202),i.stroke()}),i.strokeStyle="#3a7a3a",i.lineWidth=4,i.strokeRect(120,300,220,150),i.beginPath(),i.moveTo(120,360),i.lineTo(230,360),i.lineTo(230,450),i.moveTo(230,300),i.lineTo(230,330),i.stroke(),i.strokeStyle="#a33",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(440,330+s*34),i.lineTo(600+s*53%110,330+s*34+(s%2*6-3)),i.stroke();i.fillStyle="#f7e27a",i.fillRect(760,300,130,120),i.strokeStyle="rgba(0,0,0,0.35)",i.lineWidth=3;for(let s=0;s<4;s++)i.beginPath(),i.moveTo(776,332+s*20),i.lineTo(870-s%2*28,332+s*20),i.stroke()},1024,460,{redraw:!0})}function Yp(){return Zn((i,e,t)=>{let n=e/2;i.fillStyle="#f4f2ec",i.beginPath(),i.arc(n,n,n,0,7),i.fill(),i.strokeStyle="#2c2f38";for(let r=0;r<12;r++){let s=r/12*Math.PI*2;i.lineWidth=r%3?4:8,i.beginPath(),i.moveTo(n+Math.sin(s)*n*.78,n-Math.cos(s)*n*.78),i.lineTo(n+Math.sin(s)*n*.9,n-Math.cos(s)*n*.9),i.stroke()}i.lineCap="round",i.lineWidth=9,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(-1.05)*n*.5,n-Math.cos(-1.05)*n*.5),i.stroke(),i.lineWidth=6,i.beginPath(),i.moveTo(n,n),i.lineTo(n+Math.sin(.35)*n*.72,n-Math.cos(.35)*n*.72),i.stroke()},256,256)}function Kp(i="#8f9bab"){return Zn((e,t,n)=>{Bt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.35)",e.lineWidth=4,e.strokeRect(6,6,t/2-9,n-12),e.strokeRect(t/2+3,6,t/2-9,n-12),e.fillStyle="rgba(0,0,0,0.42)";for(let r=0;r<2;r++)for(let s=0;s<6;s++)Bt(e,24+r*(t/2),34+s*12,t/2-48,5,"rgba(0,0,0,0.42)",2);Bt(e,t/2-22,n*.5,10,70,"#d9dbe0",4),Bt(e,t/2+12,n*.5,10,70,"#d9dbe0",4)},256,640)}function Zp(i="#dedbd3"){return Zn((e,t,n)=>{Bt(e,0,0,t,n,i),e.strokeStyle="rgba(0,0,0,0.3)",e.lineWidth=4;for(let r=0;r<3;r++){let s=8+r*(n/3);e.strokeRect(8,s,t-16,n/3-12),Bt(e,t/2-40,s+(n/3-12)/2-4,80,8,"#8a8f99",4)}},256,256)}function Jp(){return Zn((i,e,t)=>{for(let n=0;n<9;n++){let r=n/9*t;Bt(i,0,r,e,t/9-8,"#e6e2d8"),Bt(i,0,r+t/9-8,e,8,"rgba(60,55,45,0.55)")}},128,512)}function xl(){return Zn((i,e,t)=>{Bt(i,0,0,e,t,"#1b1c21");for(let n=0;n<5;n++)for(let r=0;r<16;r++)Bt(i,14+r*30,14+n*26,26,22,"#2e3038",4);Bt(i,110,118,260,22,"#2e3038",4)},512,160)}function Qp(){return Zn((i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#5f86b8"),n.addColorStop(.55,"#a9c1dc"),n.addColorStop(1,"#f0d9b5"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="rgba(70,86,100,0.55)";for(let r=0;r<14;r++){let s=40+r*53%60,a=24+r*37%70;i.fillRect(r*(e/14),t-a,s,a)}},1024,256)}function $p(){return Zn((i,e,t)=>{Bt(i,0,0,e,t,"#eef0f2"),i.strokeStyle="#3d6db0",i.lineWidth=2,i.strokeRect(30,30,e-60,t-60),i.beginPath(),i.moveTo(30,t*.45),i.lineTo(e*.55,t*.45),i.lineTo(e*.55,t-30),i.moveTo(e*.55,30),i.lineTo(e*.55,t*.22),i.stroke(),i.strokeStyle="#8fa8c8",i.lineWidth=1;for(let n=1;n<12;n++)i.beginPath(),i.moveTo(30+n*((e-60)/12),30),i.lineTo(30+n*((e-60)/12),t-30),i.stroke();i.fillStyle="#3d6db0",[[70,60],[150,60],[230,60],[e*.7,t*.7]].forEach(([n,r])=>i.fillRect(n,r,34,22))},512,320)}function em(){return Zn((i,e,t)=>{i.strokeStyle="rgba(226,181,63,0.95)",i.lineWidth=16,i.lineCap="butt";let n=20,r=130;[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([s,a,o,c])=>{i.beginPath(),i.moveTo(s+o*r,a),i.lineTo(s,a),i.lineTo(s,a+c*r),i.stroke()})},512,512)}function tm({materials:i}){let e=new Mt,t=ll.half*2,n=Wt({size:[t+.4,.5,t+.4],at:[0,-.6,0],material:i.slab,radius:.08,fx:"slide",dir:new F(0,-6,0),shadow:!1}),r=Wt({size:[t+.46,.05,t+.46],at:[0,-.42,0],material:i.brass,radius:.012,fx:"slide",dir:new F(0,0,0),wire:!1,shadow:!1});e.add(n.root,r.root);let s=t,a=s*s,o=new si(.985,.06,.985).translate(0,.03,0),c=new Jr(o,i.tile,a);c.receiveShadow=!0,c.frustumCulled=!1;let l=new Float32Array(a),u=[],h=new ot(5659496),f=new ot(6580856),d=new ot;for(let y=0;y<s;y++)for(let A=0;A<s;A++){let E=y*s+A,w=y-s/2+.5,S=A-s/2+.5;u.push([w,S]),l[E]=Math.hypot(w-In.workstation[0],S-In.workstation[2])/9*.6+hr(E)*.06,d.copy(h).lerp(f,((y+A)%2?.5:.1)+hr(E+9)*.35),c.setColorAt(E,d)}e.add(c);let m=new gn,v=-1;function g(y){if(y!==v){v=y;for(let A=0;A<a;A++){let E=Rt(y,l[A],l[A]+.4),[w,S]=u[A],M=E<=0?1e-4:Math.max(1e-4,ul(E,1.1));m.position.set(w,-.06-1.3*(1-Da(E)),S),m.scale.set(M,M,M),m.updateMatrix(),c.setMatrixAt(A,m.matrix)}c.instanceMatrix.needsUpdate=!0}}let p=Wt({size:[3.9,.02,3.3],at:[In.workstation[0],0,In.workstation[2]+.55],material:i.rug,radius:.008,fx:"drop",drop:2.2,wire:!1,shadow:!1});e.add(p.root);let x=new Xt({map:em(),transparent:!0,opacity:0,depthWrite:!1,color:12566463}),b=new Xe(new jt(2.9,2.9),x);return b.rotation.x=-Math.PI/2,b.position.set(3.4,.004,3),b.renderOrder=1,e.add(b),{group:e,update(y){n.set(Rt(y,...Ht.slab)),r.set(Rt(y,...Ht.trim)),g(Rt(y,...Ht.tiles));let A=Rt(y,...Ht.rug);p.set(A),x.opacity=ln(Rt(A,.4,1))*.85}}}function Vt(i,e,t,n=[0,0,0],r=.012,s=null){let a=Math.max(.003,Math.min(r,Math.min(i,e,t)/2-.001)),o=_f(i,e,t,a>.03?3:a>.012?2:1,a).translate(0,e/2,0);return s&&(s[0]&&o.rotateX(s[0]),s[1]&&o.rotateY(s[1]),s[2]&&o.rotateZ(s[2])),o.translate(n[0],n[1],n[2])}function ir(i,e,t,n=[0,0,0],r=20){return new Ta(i,e,t,r).translate(0,t/2,0).translate(n[0],n[1],n[2])}function Mf(i,e=[0,0,0],t=10){return new lr(i,t,Math.max(6,t-2)).translate(e[0],e[1],e[2])}function bl(i,e){let t=new ot(e),n=i.attributes.position.count,r=new Float32Array(n*3);for(let s=0;s<n;s++)r.set([t.r,t.g,t.b],s*3);return i.setAttribute("color",new Ut(r,3)),i}function Ft(i,e,t,n,r=0){return r&&i.rotateY(r),i.translate(e,t,n)}function Ds(i,e,t,n,r=0){let s=new jt(i.screen.w,i.screen.h).translate(0,i.screen.y,i.screen.z);return Ft(s,e,t,n,r)}var ko=null;function za(){return ko||(ko=A2()),{base:ko.base.clone(),fabric:ko.fabric.clone()}}function nm(){ko=null}function A2(){let i=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2,s=Vt(.34,.03,.05,[.17,.07,0],.01);s.rotateY(r),i.push(s);let a=Math.cos(r)*.34,o=-Math.sin(r)*.34;i.push(ir(.035,.035,.05,[a,0,o],10))}let e=Jn([...i,ir(.032,.032,.34,[0,.08,0],12),Vt(.44,.03,.4,[0,.4,0],.01),Vt(.04,.24,.05,[0,.4,-.26],.01),Vt(.05,.04,.34,[-.29,.62,-.05],.015),Vt(.05,.04,.34,[.29,.62,-.05],.015),Vt(.03,.2,.03,[-.29,.44,-.05],.008),Vt(.03,.2,.03,[.29,.44,-.05],.008)]),t=Jn([Vt(.5,.09,.48,[0,.42,.02],.04),Vt(.46,.5,.07,[0,.66,-.27],.04,[-.12,0,0])]);return{base:e,fabric:t}}function zo(i,e){return{body:Jn([Vt(i+.06,e+.06,.045,[0,.15,0],.02),Vt(.09,.16999999999999998,.05,[0,0,-.045],.01),Vt(.34,.02,.22,[0,0,0],.01)]),screen:{w:i,h:e,y:.15+.03+e/2,z:.0235},top:.15+e+.06}}var yl=()=>Vt(.46,.022,.16,[0,0,0],.008),wl=()=>Vt(.06,.028,.1,[0,0,0],.025);function Ef(){return{base:Vt(.5,.02,.34,[0,0,0],.01),lid:Vt(.5,.33,.015,[0,.02,-.16],.008,[-.22,0,0])}}var rs=()=>Jn([ir(.045,.04,.1,[0,0,0],14),Vt(.02,.06,.03,[.06,.02,0],.008)]);function _l(){return{body:Jn([ir(.09,.1,.02,[0,0,0],16),Vt(.025,.42,.025,[0,.02,0],.008,[.15,0,0]),Vt(.025,.36,.025,[.04,.4,.06],.008,[-.75,0,0]),ir(.02,.11,.14,[.04,.6,-.16],16).rotateX(0)]),bulb:Mf(.035,[.04,.6,-.14],10)}}function Sf(i=1){let e=i,t=[],n=[5144395,6066002,4288066,6922330];for(let r=0;r<9;r++){let s=r/9*Math.PI*2+r*.7,a=(.1+r%3*.05)*e,o=Mf(.13*e,[Math.cos(s)*a,(.32+r%4*.08)*e,Math.sin(s)*a],8);o.scale(1,1.25,1),t.push(bl(o,n[r%n.length]))}return t.push(bl(Mf(.16*e,[0,.5*e,0],8),n[1])),{pot:Jn([ir(.15*e,.11*e,.24*e,[0,0,0],16),ir(.155*e,.155*e,.03*e,[0,.24*e,0],16)]),leaves:Jn(t)}}function im(){return{shell:Jn([Vt(.4,.22,.26,[0,.02,0],.07),Vt(.46,.05,.04,[0,.13,-.12],.02)]),dark:Jn([Vt(.33,.14,.02,[0,.06,.135],.03),Vt(.3,.13,.05,[0,.055,-.15],.04),new Is(.17,.018,8,24,Math.PI).rotateX(Math.PI/2).translate(0,.14,-.28)])}}var Tf=()=>Jn([new Is(.05,.011,8,20).rotateX(-.9).translate(0,.07,.03),new Yc(.022,.09,4,10).rotateX(Math.PI/2-.25).translate(0,.03,-.03)]);function rm({materials:i}){let e=new Mt,t=ll.wallH,n=b=>(e.add(b.root),b),r=n(Wt({size:[.3,t,10.3],at:[-5.15,0,-.15],material:i.paint,radius:.02,fx:"rise"})),s=n(Wt({size:[10,t,.3],at:[0,0,-5.15],material:i.paint,radius:.02,fx:"rise"})),a=[],o=(b,y,A)=>{n(b),a.push({p:b,wallKey:y,order:A})},c=new F(.6,0,0),l=new F(0,0,.6);o(Wt({size:[.06,1.05,10],at:[-4.97,0,0],material:i.wainscot,radius:.015,fx:"slide",dir:c,wire:!1}),"wallA",0),o(Wt({size:[9.94,1.05,.06],at:[.03,0,-4.97],material:i.wainscot,radius:.015,fx:"slide",dir:l,wire:!1}),"wallB",0),o(Wt({size:[.09,.03,10],at:[-4.955,1.05,0],material:i.brass,radius:.01,fx:"slide",dir:c,wire:!1,shadow:!1}),"wallA",1),o(Wt({size:[9.94,.03,.09],at:[.03,1.05,-4.955],material:i.brass,radius:.01,fx:"slide",dir:l,wire:!1,shadow:!1}),"wallB",1),o(Wt({size:[.04,.12,10],at:[-4.93,0,0],material:i.baseboard,radius:.01,fx:"slide",dir:c,wire:!1}),"wallA",1),o(Wt({size:[9.94,.12,.04],at:[.03,0,-4.93],material:i.baseboard,radius:.01,fx:"slide",dir:l,wire:!1}),"wallB",1),o(Wt({size:[.36,.05,10.36],at:[-5.15,t,-.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallA",2),o(Wt({size:[10.06,.05,.36],at:[0,t,-5.15],material:i.brass,radius:.012,fx:"drop",drop:1.5,wire:!1}),"wallB",2);let u=n(Wt({size:[.4,t+.06,.4],at:[-4.8,0,-4.8],material:i.paint,radius:.03,fx:"rise"})),h=Ri(Qp(),.9),f=[],d=b=>(f.push(n(b)),b),m=d(Wt({size:[.02,1.62,6],at:[-4.985,1.1,-.7],material:h,radius:.004,fx:"slide",dir:new F(.4,0,0),wire:!1,shadow:!1})),v=(b,y,A=i.plasticWhite)=>d(Wt({size:b,at:y,material:A,radius:.01,fx:"drop",drop:1.2,wire:!1}));v([.1,.06,6.2],[-4.95,2.72,-.7]),v([.1,.05,6.2],[-4.95,1.08,-.7]),[-3.7,-1.7,.3,2.3].forEach(b=>v([.1,1.66,.07],[-4.95,1.08,b])),v([.26,.04,6.4],[-4.88,1.04,-.7],i.laminate),d(Wt({size:[.03,.62,6],at:[-4.93,2.1,-.7],material:Ri(Jp(),.95),radius:.004,fx:"drop",drop:1,wire:!1,shadow:!1})),v([.1,.08,6.1],[-4.93,2.72,-.7],i.plasticWhite),d(Wt({size:[3,1.4,.03],at:[1.1,.95,-4.97],material:Ri(jp(),1),radius:.008,fx:"slide",dir:new F(0,0,.5),wire:!1,shadow:!1})),v([3.1,1.5,.02],[1.1,.9,-4.99],i.steel),v([3,.04,.09],[1.1,.9,-4.93],i.steel),d(Wt({size:[.6,.6,.01],at:[3.95,2.72,-4.985],geometry:new Cs(.3,40),material:Ri(Yp(),1),fx:"drop",drop:1,wire:!1,shadow:!1})),d(Wt({size:[.66,.66,.05],at:[3.95,2.72,-4.975],geometry:new Is(.31,.03,8,40),material:i.brass,fx:"drop",drop:1,wire:!1,shadow:!1})),d(Wt({size:[1.3,2.2,.04],at:[3.85,0,-4.98],material:i.slab,radius:.006,fx:"slide",dir:new F(0,0,.5),wire:!1,shadow:!1})),v([.09,2.24,.14],[3.2,0,-4.93],i.woodDark),v([.09,2.24,.14],[4.5,0,-4.93],i.woodDark),v([1.4,.09,.14],[3.85,2.2,-4.93],i.woodDark);let g=d(Wt({size:[1.02,2.1,.05],at:[4.42,0,-4.86],geometry:Vt(1.02,2.1,.05,[-.51,0,0],.012),material:i.wood,radius:.012,fx:"drop",drop:1.4,wire:!1}));g.root.rotation.y=.62;let p=d(Wt({size:[.12,.04,.09],at:[4.42,1,-4.86],geometry:Vt(.12,.04,.09,[-.9,0,0],.01),material:i.brass,radius:.01,fx:"drop",drop:1.4,wire:!1,shadow:!1}));p.root.rotation.y=.62;let x={wallA:Ht.wallA,wallB:Ht.wallB,corner:Ht.corner};return{group:e,update(b){let y=w=>Rt(b,...x[w]);r.set(y("wallA")),s.set(y("wallB")),u.set(y("corner"));for(let{p:w,wallKey:S,order:M}of a)w.set(Rt(y(S),.35+M*.12,.85+M*.08));let A=Rt(b,...Ht.glazing);f.forEach((w,S)=>w.set(gi(A,S,f.length,.7)));let E=ln(Rt(b,...Ht.unity));m.mat.color.setScalar(m.mat.userData.picture=Ai(.8,1.15,E))}}}async function sm({materials:i,rest:e}){let t=new Mt,n=In.deskX,r=[],s=[],a=b=>(t.add(b.root),r.push(b),b),o=b=>(t.add(b.root),s.push(b),b),c=b=>a(Wt({size:[.76,.72,.04],at:[n,0,b],material:i.laminate,radius:.008,fx:"drop",drop:3.2})),l=Fr(Zp(),.6),u=b=>a(Wt({size:[.5,.68,.7],at:[n-.15,0,b],material:l,radius:.012,fx:"drop",drop:3.2}));c(2.67),u(1.9),c(.55),c(-1.65),u(-3.45),c(-3.97),a(Wt({size:[.84,.04,6.7],at:[n,.72,-.65],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1})),await e();let h=[{tex:Oa(),gain:.85},{tex:ka(1),gain:.85},{tex:vl(),gain:.85}],f=[-.12,.28,-.3],d=[-2.3,-.55,.95],m=xl(),v=[],g=[];for(let[b,y]of In.deskStations.entries()){await e();let A=zo(.86,.52);o(Pt(Ft(A.body,n-.05,.76,y,Math.PI/2),i.plastic,{shadow:!0})),o(Pt(Ds(A,n-.05,.76,y,Math.PI/2),Ri(h[b].tex,h[b].gain),{shadow:!1})),o(Pt(Ft(yl(),n+.3,.76,y,Math.PI/2),Fr(m,.5))),o(Pt(Ft(wl(),n+.3,.76,y+.36),i.plastic)),o(Pt(Ft(Vt(.22,.48,.46,[0,0,0],.02),n-.05,0,d[b],Math.PI/2),i.plastic,{drop:3})),await e();let E=za();await e();let w=-Math.PI/2+f[b];o(Pt(Ft(E.base,n+1.15,0,y+.1,w),i.steelDark,{drop:3.4,shadow:!0})),o(Pt(Ft(E.fabric,n+1.15,0,y+.1,w),b===1?i.fabricBlue:i.fabric,{drop:3.4,shadow:!0}))}await e();let p=_l();o(Pt(Ft(p.body,n-.22,.76,In.deskStations[0]-.62,Math.PI/2),i.steelDark));let x=o(Pt(Ft(p.bulb,n-.22,.76,In.deskStations[0]-.62,Math.PI/2),i.lampBulb.clone(),{shadow:!1}));return v.push(x),g.push(new F(n-.02,1.35,In.deskStations[0]-.5)),o(Pt(Ft(rs(),n+.28,.76,In.deskStations[1]-.5),i.plasticWhite)),o(Pt(Ft(Vt(.22,.03,.3,[0,0,0],.004),n+.3,.76,In.deskStations[1]+.55,.3),i.paper)),o(Pt(Ft(rs(),n+.25,.76,In.deskStations[2]-.5,1.2),i.pot)),{group:t,lampPositions:g,bulbs:v,update(b){let y=Rt(b,...Ht.desks);r.forEach((E,w)=>E.set(gi(y,w,r.length,.6)));let A=Rt(b,...Ht.props);s.forEach((E,w)=>E.set(gi(A,w,s.length,.62)))}}}async function am({materials:i,rest:e}){let t=new Mt,n=[],r=[];[[-4.4,"#8593a6"],[-3.55,"#7c8f9c"]].forEach(([p,x])=>{let b=Wt({size:[.8,2,.55],at:[p,0,-4.68],material:Fr(Kp(x),.5,.25),radius:.015,fx:"rise"});t.add(b.root),n.push(b)}),await e();let s=-2.05,a=-4.76,o=[.02,.55,1.05,1.55,2.03],c=Jn([Vt(.04,2.06,.38,[-.83,0,0],.006),Vt(.04,2.06,.38,[.83,0,0],.006),...o.map(p=>Vt(1.66,.03,.38,[0,p,0],.006))]),l=Wt({size:[1.7,2.06,.38],at:[s,0,a],geometry:c,material:i.steel,fx:"rise"});t.add(l.root),n.push(l),await e();let u=[9187129,3103372,3042127,8092546,13672762,3356223,13222836],h=[11636322,10846810,12294768],f=[5597834,7304320,4942691],d=[],m=0,v=()=>hr(m++*1.37+3.1);for(let[p,x]of o.slice(0,4).entries()){let b=-.78,y=x+.03;for(;b<.7;){let A,E,w,S;if(p===0?(A=.28+v()*.12,E=.26+v()*.1,w=.3,S=f[Math.floor(v()*f.length)]):p===2&&v()>.4?(A=.28+v()*.14,E=.3+v()*.12,w=.32,S=h[Math.floor(v()*h.length)]):(A=.05+v()*.04,E=.3+v()*.12,w=.27,S=u[Math.floor(v()*u.length)]),b+A>.8)break;d.push(bl(Vt(A,E,w,[b+A/2,y,0],.004),S)),b+=A+(p===0||p===2?.04:.005),p>=1&&v()>.9&&(b+=.16),await e()}}let g=Wt({size:[1.7,1.7,.38],at:[s,0,a],geometry:Jn(d),material:i.vertex,radius:.01,fx:"drop",drop:2.6,wire:!1});return t.add(g.root),r.push(g),{group:t,update(p){let x=Rt(p,...Ht.storage);n.forEach((b,y)=>b.set(gi(x,y,n.length,.5))),r.forEach(b=>b.set(Rt(x,.55,1)))}}}async function om({materials:i,rest:e}){let[t,,n]=In.island,r=new Mt,s=[],a=[],o=d=>(r.add(d.root),s.push(d),d),c=d=>(r.add(d.root),a.push(d),d);[[-1.5,-.45],[1.5,-.45],[-1.5,.45],[1.5,.45]].forEach(([d,m])=>o(Wt({size:[.07,.71,.07],at:[t+d,0,n+m],material:i.steelDark,radius:.012,fx:"drop",drop:3.2,wire:!1}))),o(Wt({size:[3.2,.05,1.1],at:[t,.71,n],material:i.wood,radius:.012,fx:"drop",drop:2.4,keepWire:.1}));let l=(d,m,v,g)=>{let p=new jt(.46,.3).translate(0,.165,.009).rotateX(-.22).translate(0,.02,-.16);return Ft(p,d,m,v,g)};await e();let u=.76;c(Pt(Ft(Vt(1.5,.006,.95,[0,0,0],.002),t-.25,u,n,.12),Fr($p(),.9,0)));let h=Ef(),f=Ef();await e(),c(Pt(Ft(h.base,t-1.1,u,n+.28),i.steel)),c(Pt(Ft(h.lid,t-1.1,u,n+.28),i.steel)),c(Pt(l(t-1.1,u,n+.28,0),Ri(ka(3),.85),{shadow:!1})),await e(),c(Pt(Ft(f.base,t+1.15,u,n-.22,Math.PI),i.steel)),c(Pt(Ft(f.lid,t+1.15,u,n-.22,Math.PI),i.steel)),c(Pt(l(t+1.15,u,n-.22,Math.PI),Ri(Oa(),.85),{shadow:!1})),await e(),c(Pt(Ft(rs(),t+.55,u,n+.32,.8),i.plasticWhite)),c(Pt(Ft(rs(),t-.1,u,n-.36,2.1),i.pot));for(let[d,m,v,g]of[[t-.45,n+1.1,Math.PI-.2,i.fabric],[t+.75,n+1,Math.PI+.4,i.fabricBlue],[t+.2,n-1.05,.15,i.fabric]]){await e();let p=za();await e(),c(Pt(Ft(p.base,d,0,m,v),i.steelDark,{drop:3.4,shadow:!0})),c(Pt(Ft(p.fabric,d,0,m,v),g,{drop:3.4,shadow:!0}))}return{group:r,update(d){let m=Rt(d,...Ht.island);s.forEach((g,p)=>g.set(gi(m,p,s.length,.5)));let v=Rt(d,...Ht.props);a.forEach((g,p)=>g.set(gi(v,p,a.length,.62)))}}}var cm="data:image/webp;base64,UklGRrhHAABXRUJQVlA4IKxHAACwuAGdASogA+ABPlUokEajojEkpHOaQiAKiWc6NmFnQfWTvBRtUDdphHqU9xpDhr3wobqmaDR5jUUY6XeSc9lyDkD8z7uvOzscf+T9n/e9+sv+57hf69epn/y/sZ8H/6v/4/Uj/Mv8V+1nvEf9/1vf5z1AP6n/suuB9Ajy7/3P+Hb+1f+P91Pay///sAf//26NUhSHoED+vyf7nakOoo/k/Lx6tPhq1Ef2GH6am1DmePUC+bTcfphslW0fsXNJAFO2vaE8l9FEez9/Sg4mOmDDbfMf2gojCfUDihO637mWVY1yIc09fRxav8UbvBFyT3TuLelIHFhOM/S71sv+6deinclRMRKRkkhr80J2bllEp/9lyE3bsl5jtRh0twq0u/iBxLMJ5ZPJoT0eEUaKzCWKGd+HdM85X7Mzs/R6iYqevuaanbuuFCuP1ld/LeOOBI9wT/UhSLdDl8ir6z6uJhK/F6+mslMxSVTj/WoIPazAMBL4fPohelAb34bJH3pzAP7nBv3JtPN8b4PCwEaPB+uDrx/bX8mdwOiBkCHTWm40zmpf9nIHVkxihrY0b6/aeI3ntvjRXuvji5nWP5mXgyCf6Dr4JZQn5btxzWHnP8QVgJ3Zk9nUkyYXQ32z6hqFanPulbG/Viq1avj9hueGyTnlLRRWS+FjVY4EfcaB3e3HSskmrMbd2KpDv31LPGzR9/GCKO3wJ7l3mSugdgklPq/PX5FqKK4Qqgl6QXvvRI1YkDQqcMw60U4+AlB4TSyi6M4QIUp9qQTR9KqvN32gWk6TzLMEyFjQuB08R1choXEnEdJSRRdCDxqrYdNZrZtLfQoVqHLtY9A7v1FBZPzo/410cUZUUPK8l7TxNO3Mubvlf0dmUNrDsJBpH3Bt8dXASyMcd1l0fFUIK3YmvICsCtlVBflV8cajMlCkFdqzqJJG+04di2Zk+AI8xWicl883VBbE30hEraarX3dFqflWtAxynjT8OodSbBJ+jVPlar8yOSUmV7AugyXFVprBWX/mr1QfR+M91RHMME6ojndpBBSnO/WYcePDbJjfIs0X7HYYCQ7JpKcR1ZGESdAhClgTwBMmILshQ0TjKtzk9K2Fj3InC04F0Ho838arOF3DH1kLGluAEWv0LiFbZZxAGBsJJHzYb1hf6k7lQv1f/BS7vG/NWqMAHtManGZO7b47omwey2Bnsn7qETDt7sXP9Qzwo/SmvR1tY17llAIK6snEOlG2jIhlf1w7U5oWOB4e9y9+Bo3Q/XDyhNn6CDOieHi7dnV6MZtO6JZO2QYzsQyx0zCWQhxVbb2O5XZvdwqSDHiIuLawHF3yJuvVIsSKVsImft5eOFZ8ah/muD3cBcygqHUNoXDbhMluFH0ZEUvzVM16o5VwCgd9R2vVv7++3HUidCvhrkn7aZ6VXXBE2WZTvD6Rf1sgOx6R/KQSC3abiPj9xuUjZGMoZ/zaeFAYfsNdqDQaG3RR9v1EuvpnWuiRQ02M6MN38JaBmZPvQd1IxxyzaIsraDaLWFP4DOtcRnJrCTiBknX+Q4OIPWz524AhGPztNQ0hk3ZcO7+EguhY9AWsU6Jiu0E2ENVj/nEYsaUtqp5N34z5wN++F0x6cl+oyxDEIaLkZcpY8xDFEXBqIrhussHc/N+t8OsoxedMVI/krpccfMJ+M4C7bhFJfFkV+ZDx+ZsJNJGK3BAAzB7poAVqAMpaclWO6IY/irrZ847WR7c2Ezsc3Y1PtS4nvhM8XXvfbDnb8dFPbhyWtLuPAlfRFXp/7YKVaxIH07cMFYPQVo9cjyaEERvXATDRd3WEv2mSWXJ4ZwPPcAgLNr5YpuOt4XI0ISmdIu0TeuDFIWKLPmW2k7ZM4h4kEhDEqNQSap8KHo0BjiUI54ehGWfGx3/mD3sYS72LChdGTC8jtG+FOMaF6WIl4VULnZ09RChkjG01wGwf33OCtkSBpa8ZNr5N0xTR23jzFfyn7PUoKhfDNJTJzhNHQOJcwI1Xn1CjwcC51i7muaWy2Vd75K/TzXLg/HsmNZspVnyPcpGu0yM/TUJv7lMvxXUOZ/H0ShfABNilTNdAo9ONy6YrkA++wGU0T0XINzJ60A+vzQtjZLX+onjvoyVMMIE4sbW3wrYqJ5qZWYiMHfUfwe6zg9960g22xKbbm6S+bNNpndYEKURdzHpxTim1B8LwemaPsifUd9ePouRKSQabwhtDq9bJpWJP5bwhdRfRNNPKzL6KYNd/+xgiMs4qQhqWZJSysbdk/MaPa190pTQ9SP2iAplCQpjP14rIxbreUOgnCjxTICs5BqtQOHM0A57gU645dr5x8IwGUBttEt89vmJ6sBo9LmkyoQEn6cSc2iY/RW7m1y2q6Li1R0E7tCDSCfGmE/FKO62ixpof5YJYoMZTqmcBCk2HMHjRTASCbl37yRbeBF9SGVuaX8dTu4EAw7XFUBh4vxGDBrhwdagoRqF+vGLsNpcX2UCZSoFnf5X1l3y0BmNYDv4YuU3S4IhpL75OoTpdtkBZpqhOim91RJ9VKIvETyWu/QhuTeBdrkArQEktPUtA4UzpmsRTT/z23Ssxop44V8LZfdSTOmkEfc3c0HYW3A0qy4uMvAra6IJvRBzAxfoUJPYRRGofh3ASKlwX2OYhIN4bngY96N3VtQDESoqZgGOio1FN8ki3YUovTtwJZsNFGCWI7zZAus7tJVMK2Ve3nYAg8Tliy4Oad9wp3OdySb5RSfzf0YZqhcw13GoCo+Z69nslMr1I8rz3Maxor9SBT6tm6ogRimDJoBx+9XO0A+dARz+7MgTxvxUqLI7eU1D1/IANagPX0/yM84YqdOJCrN9XHOQgIPyLIoNer9enXGrCluZiaQ/Yjoi9g+AHR8OgMNO5QqvGsKy5mWjDX7Xk7WiyxsFLOw2350C9kh+zRG1JOM9BjtG106x9pRtTYBhWr0Sm79gu8izcsw7Uum/aFsMAVOoNEkp64bV7Cu0AMpxY5aYfjo9BRF1onPzwhR12rEgnBmUwSaNGirmNQqgWtOpwzOvPI5Mek6NcCChUzlfudVbYb9NEBZC2uc4UuJt5Wl7nKlTZC35JWtENBdRmACud2rr0M+9G0xylJ8uoRSCPQoOM//4DcLoMP6W08F9rX2V8/zBMBIhPuNvrC/xTx3jYi2F/YU0E6tq/kR1+XNCn/GbYUOxUT0ipJTRCXlzcjVJKPQ2JwFkGLSZJ3jZBRe2Nftu0NzZDIfVg8O+muH0wT6a6OK9PvmOO/aeWcvh8uxYaVDtOez/l7yBjoCR4QYuICFNltPqq08VClatxzZWCRhm5ScXE+/jnS9zpAiFc2ObXaQ3cXQNguIuCbmRE32lI8oaUTBVI/amlgpxaF2iWXCX8bEBWiviAGHPlRRu9dwPzt2UTGKOstze2OR/HcqyXctE4ef/bfVQNMbiOmzk6/UJZ819fnSIy37lF0QA9Xpr6vHVGa1RRFybzKxLvAw0ARCqFfKswPCOr4IPXvXzKxucimQak9R1nkPiWHP/vxZNKm0UHFUQsfaKUWm4RLTs+S5dB90f6Vmv0qLew6i5g4cy09T0SQ22LZDY0ksxNLALt12pOEkWaCyj+/+QAWtLihhVKJ/ylyCL4gofld0surXDbftjnQWkk2xpg79omVHfAaunvGi6950g+Su00vpM1nC4E7xaD1kU61BDwad4JCIHKGhId9Hj96bYo2qxitemIKVZNzd3vtH//6siNSfY3037aWhwgzfPeVW4cn7mEmx7VGQsiogfCsX3BeoeHoPI6Wg8+d4IqH1Y7ROKj8pymqHsRIrGHOPbYl+KpT9D0MoDdkyBt1bCworOPsv/vNIkdmukQ7DvuVj7SPYso9ej5IwSEUEHiQuy2D+dsLiHzCkJLEnxd1xVo6WGdN4GTZQ0UwqMeEFAyC99vbIL/5T4DDtWii9Sizz3eaCCtBHR2oxgWhav0c/zHwn6zamBqiFGfW97tSR1Hxjfo5GQBWCA9zcsuYCeOgy/Cf86tm6mGiGKF2S8p0o28+XYc9iW4GApYeNCpw0WpeAkCOhMsicB91z9KTwAmI9s/Ce2mK4zhqN66u2GQ9wbNv1VKApTvbo4OWSa225zMbjsvEIXC8FBf7ZMgqWSS511Q1Hw2wONKnipJo4jE+zsbAbjR4wLaB697mYCfs3nO9JX3Annl5eXVkIZP3qMwPMe555WUeGhZdz2ErPkKMY4qYQFNpnOm6+fGTAM4xEpxrvFnL6ZOoPtuVlY18KZ/HAY+vAdYEd67/2LamDJhcjn+NbhGN5YGHWWct/xwQHtwBBhCL4gnSobCJEiIq+oYcjIoqHAtkdEA1rJplSjLAFHpOhmMi0jOu2K9+2G6q8kCgU0dQi/SxI7O8HX8n7GOYtw9kP4ULSabf/Aitc9KrXw8KKwRQn7mD/kN990w3tqOLToysiGdyjIPIgeHRNxLCa78baqzn58sZsfdme3GiPoxJMk5oh373G/3l3gcoclb4OGyj8fgJRK2kcL4cfc+0KrTA7Xcz8b+3NSwN7xPM050irOQcpP4DK46i5n26vA6IlBl7RSPuF8KuLOx3wjCInac1GEYEDE1ioYZa/tR5wGPbk65ENgIFUqDlMkBg5GqDunfnW+LixIj4yHOZS0hT3uvq4lCDrRPOonNwvKT+no1v93TkiLR87gLVeBfjiggMW+nqlOOZ5aW9RfOh5NqLAAsZxuZpnAA/v2lBMSjNuqvYuwRQWW+VWoPpjIKM4JDRUm7LuFt3QkShG2s9T8GfAytWP2TwMoFIeMAfyA4E0PaMu/gNcpimtPAG3JOldXlCcj+0MpWtPEFm0rCcxrQFUdmxZoy73zWmi4wo0U9HCQolt2mPc1SqliJbR8J4igMC3xjU5HdnjdweHc9lNVSgZXuuaUX4T5Va68269fEwV7+7OrHGL/gFPohlcuikm7YzGLiAVPqGs/Es0evcQHPrFEL1Zjqj9RvVbXiypXBKihPp5ReVLvsXCF4+1ck4F89e+1Stlux9y56ZEa/5c8imSsw0S74oa2ZBObpXPdbRwC4wtiUrlUOGJqP18At/0BcQaKvciFI6TojO+/2W2Q6N3+Apv1xEbgonF4BUK9HDS/gbWBrt4gqhnOV1p0MO2mYTWa1q7K764k345fNbhqmqDKxbkQwzhF7GCrRyw1ZsFsilvp7fud/9y5C8rKGhdVq0VEmnb/FJ6Ivllo7hrLeIQIE7bvRcMYNAjdYKwj1NRJkUJEcSdGrCt6Fnsi3WJNYO5Xyx6vsMy329ctUK4/yYS9FG8jv70N7RhRIdWaF+2GXHjSXGmkoyEHSlfQsVDkwJ4Feq5m+4MysVHgL9IlLOj5rhr+zXaJh1MDRIVhJVZv3RCyCh1f37I2gUIwW2+J/kfieTJthSzFY8uJLfbjFekWG2Fw7htO25vGiH8o/axonGpMxE38NQdATmWifQmoM/wWkoTY8PWr/Ehaf9V3GNfDE+FsLsPDviS+PW4eBsRidWyzmFAMagB6MHMsZ0IWudmKYp8djzdLDuoff1PobQLDwswE/Elx7e/JP7OybrnSjqHjYNtehIADiVqC0ghJ57jC2DdesSxFTSqwl06dASeIl0yJLrQupSngC4ouTsFKHQoYeSB/QZYsBRmxjw+A4piSpBPJv3Rh4pasCylHvWkimMwpwXOLWVmBxE72LV6SX5aTQQdQG3VC4KTbw4etWY+TAbQaPPIKhdCtGzJZmi69SDUmKRZCfyBKP+8yEJF4IR+vedLn56ejePdC7q3z6gV/Zr3SnwBjdtuaN20LFIcgBfXuHGxNc0zaEPaapENU9Wh0ZzsL8C3ZTnTjvUL2wF2anKvfsVHR1T87tTqrrqf3K4c20nPQIW/Z4tFCF0cN/BZ0vJZ/4DVM9TbvI5krlCojyUSZXWnUz/sCzf5UNNmWKAZbsK3o9Bn6N8F+FDeje5vhFghs9jMjfrIXA9AdWw4f+JtLw+ahtBAglRhMCMfgC0YiStB5fGIr95gihklRCoFXAqM6YB1roeXUJUqogoEE1wI9xHeYu3g0kTOJiBKOLOqP2foR1LHPRhP9wGP0zmHlSStOivaZnu7DALjAWhPWTBScfAFE7sm5OJbHa9hb80oLOZU0X0B7B+Xhy3NTVNVYXcmRnP+E0aN2yPzu55ovhywyngG6b9OsoFlVPzu6hNAVf0Hwm66TI2O7D6U3DQKRAtla9LH6XtoQQ686ZjsjDldaaD7Kz25YgZTHvZJcZ8XG5KJeJtfF3lBTawh9MKd7AKUNdAHv8NuysjJSrwtIrdKB+qQRQ3uM7lFztxS6igOVElLh9BJMbS3dx8f5RHWnG9dpTP9hEUEFyx7qyoJYR3AHNylzUXfFuvkSBNmiciWWnsvFwNFU5bE96Iis1vLBECfng7ZQs5ud6qHdEumWXtYh+c957Q/Ieg6xyO34FcckNOIOupcDQ+0sSGB4835I0yoCEjTYbObCuGIsJlnKYVBvUSYDCQqcrJ3eWAnmoJberpIJTwD3ET2Xr7Imo6kk8A0YZIKFAOFuGdc2ukucRcGjBlH1FkOATuB0n8WIk6UPCBto0GRe775qtu0TLq6LQ3QjtK5mjyZE7Wqf8ssxPT7LI6D0VHf1Kx/SPg9toQ564Y26jQ756QgKnjLZKCqRwMYLzpoJqDPRe4nUdSVUb2Lfpdg73g3PnuUtsJtfcZTay3nUwt1uF4VDtHO439auta8hXg9W8nXdz+H3CFA3cggnbZuOqVC9ChQBnsWdXZlArtWlc1vI57/kiyvNZSzc173/YDVUqXV2v0Xqbtar7iggHrw7XRFyiju57tJUCePS7Mhuq6fQ66UFAR4vsdwNLXWpHqIap8WsYxihJjtUkCe+oD2f5m99byVyNm032OuHdZrbBLTrwa0rr17gaJA/pFB9gCxofNHL1rOP6DRXctSl2PXNxgWd1fwgT9oXuAftsav/dRu/RkwxFv/kOcFSX84vB6asy+NQJBqQpW1a65hQq99gev5Vq3gxWXv0GA3tuhwq4Cl7UGtH6vSL9UmUWOTKSWmc42FoGz9vZ+faeN3GKp9lp6Iu9uH2ihddXzifHnLKMpx6vJgRUoHvrtsFQ7USNOpAh+zIW0I0x8F47nJZrpLlDYhPK+dXkdqvsFtvOo1Aq2YiFJ098ANdYxbEYJJoFGPz33pV/c1px2L6JAjKoUB2d1xlgikmSjzbwDaKxsGvFD+Ttpb2VLdcG+I4UoyHMTeRMsyQyDeQoijuFUfcknRBPXmPCaEXgXkQvckkzeS7WycIue/HirTjjv7s9LBPwwqfJelQpczHYkDOipfRqljvR1VfV8Cw+nXMEqeYs2UDy0YIm1Vrx6Dylvnu6jxeSYQrqKuKNhnB0eFWyMLYK95pBNHhSvwM26e1NuW+7KcNF7CBdoQlCbwognEW5q27w7pVIyepaFyQh1BdsB7ALI23CQ+0ZROyTucJsZeTtaHueLUxh6pMFQQOmp1jM0l6671EfYTtLCjqP5I1Uy5wkM5ypRs4AQaekQvDme0pa6RO4aQbrZ1dba9x7H/+Bm8rR+yU6VxSKz5fsHJISy+ufIEl8xY6qYClQSw90L3QoA45rDU9hC8tnaQn/4Zj/waYFn/GqkVnCUJpAroLNp3Z1rGcl0ufwAxSCAbJsqTIjr+vHSCbNCfF6HUJHuVVhNuza2neRSXh0yqrgAW2v7pec5n5ppfLWv++uTG55K/AX64c75o9HjRqwsrRR1si6a/6m0a1uaGpoDmSB1Ltrg6HyxAHsk4HeEP4xwU+cIoEnOmP/ra/FACUnH8TyT7ecdIRu9565uQT1ge7B9V1nAKoHLm4jWyjN/U4mC1EJtlvR2vxKFxLBgo3qHmo+GZd3u1pMxgu7Td2laaWU4VPG+1OCocX9wJkzL6OV4dt1xBAQvVywZJP9fYBNahwC29uXzQm5camaJMe20JwTE3RStvz07IDnG6p49dFYVQATr1I/pgDlvitvFrczXPiebVomR6qTe6KIxpSakntweItA5+U+9V4bcrWNYGAiScdwFmYqB/eJ+c+TTc0ADKs3DHSAVShJLihttdIjZVJjxxt2rWEL8XO8/lFtdE6rHognO/Y+SlySTmq3WOI/BVVx6fwxAtirZgn9HPdPBOCppZLMdHq+BbYeOeUF3OTSXiTtC5FdQ+8WkxMekVza4XDeJxd8hbf4a2C1TA++dftNpXxn3QjJmAIz1fn2rggFNFXUqcNUtBs3azickwDonkA6qOt0eNjev+3Vc/zDgqcmrFTIkoyspN8cQJarKQMGD8QIciZhAK6FdXPFWK7+7rQ5aH2+XZYkfV5Z1f1XKOibJpMlFGJ3ABPPuucwe0zW1pR8M0FwJYgiLMbccD1aT08/9SESvpsXu9pdVtpE9QneYDIJc+G8/WVVA1sdUxxTfKOGhggZoI6aY/hK6fNVc0eA4nSqXy9te7ySWDWZPfgveLibhm0kx+a12MPfjXHtZtZVPrGXz31PRNWwKKdOEFXPlCO623oYr16BZ1vrC5zTKmu+9cRRqzvxxnjC5As5onvtkoemEUYQRk+4ujOqVBeRtdcxNCVGS17FC/J53kpH5OWSWDwPALMTuXaODhpkzV/Ei9bnkOX24PGDAYBJaiRok4wpL4TyJO3yhDgJMWz2Py3lCgL2X5n/uFOOPzjAFjpgEbKvnH6kDpeD2H+ZLql3ed0cidN3Xgg4V1ZCo2Xob1ZStQhO/JINmEHcCqeDaYCVYUalE/fw/anV1X3fdNNsP9To+5HzHA3bjjhsiE4lJ0l0cC4Evgd4FakC/qRcYhCqKIzLeZo2HxloBkrTBQkl3ErmiwtqIKpPKU4/y7ZkOd8C16Vwr9TJq4oIFbcjsfvA0QcTiRUMb9LXSB3DHevA8ATqUkpZNqT/34uSp+hFrEs84OpiegGOOT2OevXDjlHSvvUNyjfck6tSseBbgmDTeNLajec7cRgtZj3wnx7A3zOUFRcCR1EksbL+mEtpHd8H+bk86jMCZST/RBCNFMbtTEsHcxz10h+YjaJJJ3mlq4B9v0LPTMWKRNZ8TO3nrYLdbxzvM1KgfCwZIfkvxD1ON5NGu5IlhwsTQt++YzxTtD7xZavdVV2+G6Lm9r3LHNa5fTpaR/sCEZxS4PkEndITyptl7D/f1p+qkikOS7ilr14cxh0NsJr4XycCXB6ek5XlOLd8MWU+ePnZ3sDFNEJcss3KfrKDdaT3/ic5UYS35D9adk8wan2i6JDKOiqPXOzuC4BHOiXUNC5j4fhSjQ0Ev7y0+9TlftTGk16XAOlRiTNaDpJ3nBBbBXT7k2hym3Ay7M99fjRvK7E8ATmqVcxe+dLp/W1jRs+5fIpXgJDuO6ptKQeYqLENrrOHbWGRlYmfL/Az2dIg0Gvk6vNJDOCrZp7WzzZD0fD02lctRKNA4JyizAKnCFogNhdS9yiQw9dwYnLhE0L9Bup6d4pAZy7gvjXW4LeKpm9qDZUvIzoK15f5xdZV4UotEW6r8tkb4ZdZUw/VyJUiZELuFm2J9s428aamaTSvpoRhdwDKN7Fcc4lu5KEYPNinqr66LixMU68qKY2M2mCV1jEv5S41C6iLc/hakOKTgaYE/DyTQkXLbndEljdIifBuHNw+enb3sbxXjQpt6YpNqv/YQBXJk2wOka/kPPazhCa537m9XLENKEa8e+FU1qwohqNwJbCvvIoLuKduTEXFJrJbZ72t7AkFezC5DQOttBOq9mCcTmletPAtXqAl45Jc0f2Toz6U+/2RwTxLSxyt2mAsmK+bcb2xfgtvorJdE0lRGzp78nerKL1Toq+0PF5MraP5LYbrvEy9ZEZ88/mLip5YjDu5rNSdjrh2QPDTeIyCu5pHPBlkZnkrt9n+jbYA42x2JGdtD19GKzzbElWUaRUJFgYJI1jYaFwFV1HuUeufA+vgQ28+9+ZjTfweMblvn0WhjPByNh3o6E27zc408+xI8hP73+ZhuB0h3fUXPcyP9NEVr1WzAuZssuPNsL4FroswQ/1Op17s7ya4STyTWXDCfN9cI/oZnr6Q3vX1gUMqsdt40oqIj7pZl642oe+ON7jTZIpYHgK2scTR1dkdOeNgA/gnFXyObtj+n8bP335bBsocNzcabMoZI7vaqGGi+2KwLuPhJNED3euRAu6gAoXuTEO5zQudZTqLCbE7cpVanZRhbdCpMQKTB4Y1CVoLc1D+nTgMqufqB/V6JkfWQR6nQTRDS4y1S18uvOH8kpA75Td1xEqd7X4hJc5Ll3te16y9Nw8IenIlJGgiHeMPCsmwEcSyv7G7/koetII5otR2Zb3uG2AscRDN6+yCnTFGt+LtA+JU95BhPOLWp94CN1KZTrBU5wYU51zoklTRCA/tI7BApYDxAFsgKXzX7HDrvx5UkFp2tPDs+3gO/2b1WuctC9PrjncjE3VYETIYG1DkfagFP+yJAjsALOBjxST+aQ3nITFH1flyl1Xooa/fISvmHmKD+djyQ2fLIr8C6ofrQgY2yZ/JWfTVtQdmZwp0qgMz48lhfG3f1WWkd6mQmb8SCCoKL4B+lGNmZhHvn1xcfDm0kuniAhNOYHYYEhQOsYpdK0jrAwRhu9oXo5/kuqR56yDTJlaUomfTM8aS6fQ2+KanulrE6gzNoGvstgZhGjBYNFYhayMA53nQn1isUmfxf4/NqAjib4rvfoYdbJvgZN9NjaENIccXupQ0aFWma4qZt1C4VJKWMpUpWucxasphy4uoKTOdSYzcD56G6zKoNN9gxcjR1Y2253+mjXnE1B6/EFvtVI7+sEMTYmPCO0llroDfKSaWX4v6WIP7xsV50SwcedqWtZtQ4xGh6kIxQOkDqXgKq5lvGk8LFr7FgTDpRrJbA2cQIvE5a4Lk5WW1vS3B0Jbzpp74Dyjy5pQuTgY9n9FOIrCeTeo/jhvpUNnYWdstBpp32vu7xSNDIbXv88c+iz7q0ai1n3jVIGsrQpFW2X4IS3Vp5vNlxpx4zuOddtCBCFYR7Slj4yLb0qy4Nsi2Aery6PKhGqcKJYY6r8ep9SgeJo3Bb/hVhwg72PyoWd4JbI6DE8/8+FM/JGKch+wWY3m3oSF1hHXaFOnPWKOlWXLhpIZLZlUgRxf1+x+kMTcgSP624NMOd4rnWmty5/O7IcvfAdNcohccfa2f7KdEn8d874U/7cVC822/v6nbTbIZjHPb9xuI9RXdKu2d4xgb0+wQveNoT4wtQskCKvmZuRkYW6H/SxwX7eIdMxAJugp7mMjp3LOx0EH5+EkzNGdDu7ZWbIr3zZ9CwRquPPcCwFXPGR6FVTYLw9u+xPom3A6FVI8roY5+w2BUusNw8NW6fbndwS9qdMIB9TB2qCfOna4Sejt7exSLbli7dUUJsKAVtKVVDhsSOt5UxrEF2Mo33+M3MJsqnFmbSTkir/RJk/bXr19LngpIHkJVHpLQX0VtMBzIIQ9Z1NaYsctdAu0rED9ZW5ZyR7rywGFilehAdRidn+83R4lOC5/fEBDRx053wFbGFewWMZ1c7RkjzOqDyeW5p9h+y6fKNjnyUoQG5lyifKiR58w3xNPoNcvVgx7YhK1KsFNIGFn1JKzmTl8heqHYQyILHMENTGmL8UkQzKvluhxaF0IpG+3KqYzkauNdgQ89G54HKkW4Kmh2Ik7qDVE8d3Rltuwc/WNkqvbJIT74cx9HonBQHKrhIn2YzhygSgwubRl/0pcenYNSK51eUkhK8IFsXef5e2w3U+tGEY6N0NUZVygf7vXHcDNnPBfpMs2F7KWQSj5GpSU9i97eF86SFdHdgHQfBJFZZe1hdXcvSWtDOGehr+nrqJZZunI87TMDARzBk7BiEC09pdqwFpxXLZ0MLt1H7+C5Uddm4HwZ93nFWoFjP2utLv4w1uffY5aqFUnbcgN4DQWqnhGBvq5NFlkuAANpgaTecl898VWy8PY/6J5VNLvBFe0ceORqzixqHISNGvPJK+hgUxxjwe0UU3eSRbFYr6/0516/FYqWkfJgqELRxoxVfqcVcAiwUD1DsXNPloX8QqNNwioVmaiEQs//V2whbXD7UvlbbWF9BeROiQAoX3vRBuEhRAA9Hxj6qJTMKBCPtaM3OOQ/O+tAQbCWgMZ2fSZ3sGVi0kEgf9vo5oEYElg+TO1/DQF+biad0/y2PKNQGxLCPStVXJeRE/87nGmaB494Xsxe2aAGAvJh3lngyFTOGqn1nEsXaD9Eij5wb9F4b/7E6fNruJ1ZWRBjYNsE024x6WWMoDzRtU6j3kKhyj6JtPXs/NIeB0SXwW6PDkJ5t90d8bOJ7RwWSDANPOP6i0OSWSny9CkLZfHqrRgNbBpDI6FQb/bvQgUe+f1HUwZJetMF74x9fY65JCkts+44V9yJs4DmbRX6mxm/uKG/o1OJzAgEzDiXW4QuKsmTbZmN8AUTIdLdoCMWxXr/q5+mxzMyxkcftI++3pGvlBzu/vRz83SwTIguWkF9yZlj+0G3s4Ujoo9quKjJ8DyjNol8aPS5WJO+SW1jTJ2Chm6+bIYX6RyvNisP0vdvx89olgI8I1oNliqVIufyGcC/XQuB21Nkx4WVtSoHKccvWpTmOseC0nTyQWuxCsuF47mMw4m7QMJlLiD/ARTe+7QNLHpJ8QU7H6uOrZMKqtWIgloVV0VgJ2qr4qhdSPReKmiTdOJJ55bSJkJuNkjD+Avel0EZj8vZkZ9ZGx42pEYY9XeEsx3lP1Vik4Ax4SX7XzwO2hgNqG7Y6tLzSlwIg+o3oK9VRZI+iRE93CXmXZNInffTz5nJUEScfEdn1wwhF+ajeKLnzg04PpObeiaQtYGVC47QWVs0uXlANCGEaBoHURyLp8gL0B7xiOIuKObZODRQW822MfHyYGF/QFAAIjvLev/Y566mTh7Jkbnpq4ztj5DD3pN5QLux7U/HW/Su7uMvQQ+cmcU4FoIqvBOv54UnPfEfZRVbhrNXJBftsvrAtxEKPwd8ujhwtaILPlokSdLn/k0ysu1JJUoh+fUMBvkmJ+ixuZJN4C9fQsEMeLUwqzVGqyyq0mlewDgVA5bn7p/PayrnbPRqg1adfXfjzHg1ZxQ0PheofL1+pE1oJYxCJP2X6gUlTgu2rNxseJE1eN3kB01HiqhIvAjd0ARSfeso6STd0TfG079w5WrR3/g7Uzkkq4kHn7V5whxmzYCpe9cWD9xmBbiS5SdswAzKz7yXgODO3/6tlsZT3yvex6faaXtPpyF5lSNugHtZK+NLSn4rRXktVW56TVKe5OTtB6eGTZe9R1FUaoV/qZyulxLybQIQNQQkobw7Huy+ZlGPbCTz0IhJOj2IZsLIHLneD6IX5dxNBkdJa8h1FZCaTy+t6V1EopJDhhs2o3Q6tvS6lccqFfEZw36zfPUZRrZ8lT+NVdVPglyCt7H93AZmZV7FQjUx/I1Z30oKOzgGIupPCVbGFkdAF5KsgOoeEXms7HuxDdknSou93y89YAjrlaCe0IvpIXOadENFLxso3AAcKd4/lzXYDrXP6oxF4j0CCiVEbB8yoFa+awNX28y0gng8OXaq01lEuvjqMEmRxdRE8YLsAQCuZGrNe3DecDkJtAssDgnWjl2JE7CypRXYcNFX5UGvKNgIha83Cbpco0iJeYR5CX3hlFolpK6ed2xV5GvKQgbBmh+gNjkGIBihAEI/pXyOH9kcoC2jFBPeJhiRrqwO+poUEIyg5uSHc4pQPXcpopv+9ACG/+9LU5oILTqcPGC8dXAE7XN0mYYXrYLiZStUjpqIJQyHdXx8RFtgV4hRwmq+MGg1S7gu5eTkjD3iLj9i/07IeIJcGi/2WxVOSOKj+i5kJPMzgoNQFOeekaXLMkioTaLOkm5SGPZelvA8qpgeMxppFRg69rexMrhJZCmwPy2kPuVd52mT8r7MHY1SqEr1aiLTe8XytcvH8HF1Wb52WctPDYwXI85PTrYcilBMBDCljZXeGh+x4nofYTqKFdKaqysGBG7ImiJnMTNJb2sSGvVphmyGihu+fO9XKSaMjIln45ZZoZS0Dqc6a6NS6YgYAcf8gc2inj3ayYfpyzuOLTwDLAlRBtkkjACwMAEZFOYqpYbeNjVIwvHoW4bXRoH/TI/NDgwuWh8ItScSnM5bE9e+ScywjgoHjj6T3SnJuQSUOLEzHcf8RCCV2KaHXwfeEF2kriFOYlW20W9i8mVnInuC4KaGqH5nMQnmQ05Q2cgCwwRSqxRB2kSV1etcIX/rwYLbbPnNKMQiUPXrQPeGeVP0GEkHFdFwREhjKaYw4ZNx5fSsLIRhIx5jQYo9TtNtEFMqExmk68O66tHLXoEwArn6LiiU83RCmQskZCEcdqNphJowQR4AGYg+Nylqjp6V1vBZwWFBb8qUVLoKk22TaeH4ioqWvrCWAhBnmAABlbGrR0IXWmD0/hSnTN6dXIYmYkvy8vRW+Ug/oz4e6EZ8NCRqMkGjylt13BzJlCBXdjikDi67wBH2qVHZ+NSDYOfl+HEAqqOOhxMRquOPe2bsX5B1j8nDi7ccnnIW95mD5D81baA5K+ghv8AwZapnUu5a50sWQq78vaDUw9cC7AxZMqUC2asnvNm7fKYXGOXIFhsYJt7qh6aLb6hTk/zBV72sNKjVgLM+v3ggQ9FraTTqlV6+F4sH7zPPlB2NGNTsFlq2UlCwgJRTuoaUe87iwPOxRRulZfV+ZJ1kyMmubWjKtDLT1x5J/1h085FOnYl1vzZTdBYsWf3OvOZbmeE5o/+/SWOmRtRIM7pAlZDQs05LJSb3dr4G7zznU4Q8zngBN0OarE9RCUh/aICDZ5jXEqExErC3qxc0q7XrauVgH4KkT3iXTwzfLWCsImSBpzQ/jyFwqe9IJRwMupwPHfrNgBkltYaGHCG4XRJZl+VcVR+y2b6W6/5L/pDoGAys+GFFCfCAstQy7+FtP1PHrsk8lQ9HG7GvuTj/w4VmueBs4wQ2NkQYhEm+C5BesBDv6jaOOLTe+fz019E1juAgIxcKBziu8B6UgJVtTB/Ocrxj6SiUEhczzm0fYWiW6NlF488hoZlSFRcHR6umdhs5pp5JcnSpDG35uIdSRPQyHFk6g3qMuA1IyRPMI/rQwH934m/6YTEB3UcIfNDwJBr5J2yDSlSrrSlzZ855fzd9xx2fvVuLA/v2Fr7Xud5rxW/sGjkZ7Rvf2eYBqA90EwUW5mW3X9OAJT63g3SoU+ruujxkhqcmJjiBiebIgpQ52Hd31CqEmzmrgOpMfeaKt35etPA4o00+FfbOmjx6RqPu159s0RczhnvkoLwKzZPGkExZMrR9R2PYpKZ6P0iUEAbUFjmdRBaOHe32McHur87UYxkde69t1etpMODqyF5S5zzjcOE4ec1f44mY1xdUq/gn/zd4jiV0Uf34JdmLilAgUYQWJaGkSino2lijygGx4MMy5MadF/zuhao8ck5egrwzYjd2voweyEP/rCWL8m3kuUWyGCnOquUZLkGs077C2noEcbKS8vmN1oNmHuT+VJ0OW+O8EV2Poww6qKEP/4/Kn5AD32GFYj2xjFZwuwZmT2DccHE0r8KZb7IHsKhAJA9G8alFSqInLWWnub6giW7iBWJlCkgyzdjOqhRIgTWUMhSXeCrDBy5+NjDN2yKBRpZ7GVa0Gmzp7U5lbqvVASut5vSZJUsmSAmSUyxEtwKTBT/nA3OIpnAbklVIRpYIYBRcDWB9Qm4txAlX9ozfYXnIHAJUakk9Ow1I/llcvcQU9nM8uOi/8FsjieuBNslMSsy/u5sgertCrLNK3451xVADqk2FBbp7kHMn3d1L2SQPmeq/FffDlvi15TjpyGwNHZflI53GaN1B0JQqWD170/toL30UOSiy+tehz3A8htfBN49cas9vGdXssgtsUXajIBIxLt94QuUTSYYge2uqO3zk/R8RRrrvJ29gg0+YzZ//K2ptopIvg5PH2ridexLTsPkq4OJYZmYzbJ/VtRXgZl74uPibwmUyDtApmUiFXd0NMDakR4T5ijt35EVQs2XDnXl97/nM5+zkPbgG9V8Jwm30IVcDvdB9/39H7Yuf+CyNXnDshlkghHYbWQiGmufMmYmFWMlk/HbE91i6p3sbeFq3SLL1qUlrco1DgkpUrA9bclj+fTfeu72a40ws2KQ1H4CAKx/IqX5ddkfMTgTB0POTBtMVh8pZMb1HF8zrp85ydJ8kU6eKDbiOByB53+waaxHwMIh0sUZDAVX6D00dNP9VeANXiE609+/lIv0MAHbb9yL6LXE+kP/83H/wFYZk2GF8DQ+7rH2zvJfyYua3x8kqxG9Pyh0vPH4jt2TiZgUgwZhlIAHZBscQPjIQ/fB/PeLOWSaB9bdRJeOnpb268LC7HkQ8GyKc+jMhzWunseKtnSQnDH5gH+BWj6Yq41nAoVc5C0LEGRN6FKrOkuE/tJ9hfB1YSz81LHnFuYhgFbHSgGBElBZALoGtdDFvysG0eNyZGPEln3RNUtUYcrRcCrREGitoemLxu/oa4m3vMUhi40u7QLqbXKg42R7DHpv8QUn3fvyHxrO2yoEFwGEfd65zhOsNvznFod8h6YfHqhS7BLftL/zKeelOxrZ76oOasNN8PcnSkGOVhrOChL7nEGzwxLiKzOuD4srP97Dpj/Os76u1FHNnd2NOORQAeiQi/CVlO1ww0vyhMUzBPfFUJhnGjVDXHZaHxSCdpB1hUi+j41MI+k25fsm4wPb4bHpW4gHnYy3cGfxnP83WinAz2JrMn2sN8BMTuJAm+sUsC/L45oc923M+p8VQR/QE9PYOZPK0UPT1IzkWGBT16SsK4dei8+oiLYhhiac8dK/ld8WykF2lEw30cGkJXExhjJD6CbKH2qFvVQozvnF1XTpXTD1kIG7ObL5DPIOXFCIyD5uUraUlUv/VFYcdqenBkbybeNiI4Uw0A0ODqsrPgd0COpvImx4E9xpIrH6snCyGhV219TqRoDB8cT6mABxKWnEmE1qQB0EzKFpefPUvbqXMlIUcGjsIcZYrLLPXSibTchrOQHJLroLnEIKXyJxXzZ+j74igvLA+KDkgGIkSNSNqMqXEdFXg8g+bhRbLwR1oFHCijOJatlHnKYC/SIQz9zvhAxWArDs2lf7myRTgHGiSPvRLZrlZOIGwmppixwS5oGED10UqukrHtMr3OEnV+mqbFLX9ifFskh1K33XEe95+o4lWe8E75rl8KNevr+NuKnbXHISLrEF0v3WXrmI/jjGcPuxA/QwR/QqNpJEzBug6/Y6egKBbQLHRrcZCPph8IjzUExXu3yC27ySE3s2VzG40EKA/HueacLonPNiGjBx8VEJ4onLUpuvLBoed2LeMtS0E9wo9nnthegiuOVbavZSouPs/KlfFzQ1tMgDMx2bPN8Y2o6nQzL1UdEldWs/p5fZPar3pNAF38rckxd0BuQ4Ds59AZVP0udJLFuQyE6vTomr5E35aQbcDety3YfKkrYG54X/KR6RKJCN5uVZy3BK+oSJqnfjmCmKHUyeOOy5SPpWzpB45YCZvM0rq8XdW9rLqQccWBXF2YV4MJW01BxMDUydVjqhMyiKb1R2rAKy8cs8iAQ+rxRdfRid7zXkWKB8QmFHDfpNtjJh/3XGTdAMX/7tsa2fE8YsTp1tSdrDuR3kzirRSHNA2QqWs082+QNdyci3F1kqUJ+7ot3saECcXlJYRPy4X8SXC0udLA5YCEg+JWyDeh/yw6h8r5QmRymons0prVGfBCOqsjahQx+7v1TwLHkuRh1VCky0keCZ84TVEUJ2raLMLgFjgTGei2TLTxSwzNQIBr5chSN9FYQK6EIFoBsW11j8/pr7I/U3iW2tVFXLBBn2ENFFB3qXu5ya2GgkM5sre22agUnnyw06jy7MKG+6gpTqetw4KspDHbG7rWTc5kevaGrFrrxHPDQqWcJVkv0NqtWTG6aDiH9tjyMUvMQChToKi1FaUD5vw1fCJqsHMj/Dhqi0p5mAt9aRNrYz/LvodbJllOwEC7xCkHPsoUxLwhhBwk/GHtDIq5IRHvsjjXROsR+/EDMuUstrwTPY7uLDf572gB7lTrrIeooC2CSUK1iLbCmZzYNeDzWQeabiG7rEwEsUUCJhcU72QTfXWybdt9RPTeMWeSmItzmiZaOVjDeeuX2AlJOvTY+8m2hGUsm7x71c0DGbY9lwXarxpPUuOr/2fYuqiwC1g7MuRMO1hfl09MMeY+sOZRj7pfE6c53SCYRUH3/ajfKvIhGu8S3ulEyPp3ydTwVSz45cbmjIw9VMh6kX3cV03rsRCUAtraTLRrQvGTj8D96ZazZWeY/OF10CVSxSueFJqqcm5fAM1XsqOb1pBdJiEG1tsbLSS/J6XxpuW0M8I2c18H8AtUD6f3988sJJxNoNEZqO+PkryrkvN4bdcYMivKZe8nsXNHJvOKS37JCV2hxlXXaZKBf5lfbnqomJAu2/3+QbNRleP4usx7Z53a6UN9vPPVwiIUZP/N5Rh9Ms1UmpIu8KPDH9LWhU8SHRgplh0oS4m+i2gs/YubcWIVrOz0P5OLroh9tygWUM1CoLMVnaX1p5VdL4BPBOS//OlzizZxBJLxoaKeuAhQV7nlndvB0Fc7kpfDpjDYqAsEucg2KvMt+8xKa7KQLIcJ6FXFrhnHJ502Xpn6zv8f8z20oWDDyYgP7f/pJbZn68vZyals7NcUmzYvQCgAL2bIGtiDkGDgdkNuMBQlrF1vJ2PI/nUd5/sArv4MIycowF5sExKs19IP8/tqlr7y2VrVuDXTFlqYT8CJPU3Lx4C00ugU2cxGdep4XCVjhzhgjV223gQIoylxuiErY1VW+tjjhoKdMdfiidxfJLDxrMsm6f08e0c5QtCg0xOyfkrPYwrDrzi0QOFnR4X9AiWo3hcNAVCCbg3GHOQMjxNk9OaoiGaGyNLp3o9ntJVsfcjlFqkV1wH1pl4/RDKFqiqKJwnoylnuGFTrrNXlQrZQr0m+0zvVtfWTTPKZYwIzexpQQeFnloWDPygoMOCKN82WwVOQxD5scKIe22v8LJihIP6rnuvKsfKZZrFtN62niXtNS1edJprqaGhI+pNZH7j0pfAVG76OoFIKutl/aJDGk6XCN7Lqj1OSod6I5oCbhKV0bQ75J/ltQluJF9DzUudVxiurZmtXx7hbd7kU8cjSXNZlAmhrTGLUWTgVQ5sEHMFmq87TzQxEvblAwWZzsewRyF4rIfBsvgRu+cTCiKVG/aye4Eup9NV5PAPQ3nhUbiTA+8copO/FMItCwA6Fb7p+JFZxQO5r3yRulsY4lb8q3gBaXwgNj0FJF96JvI+0Q5Pe6aRB6HJdmo2Ox3M0c1J3qtEfZyjjfW2xGNtQxZGqcHsw7ZKSYJYHEnF477009tPKUxy23xfEJ/X+zC0ziiI3Ceq1WgTKjPLDDxaASlcHoKvJqmf0uPgBkIORZaWx56H5xAu+GJfoHrjTMK6eovnkqkRPQYl/px5hlph2/Wz2DqOpnKDCKdH7clgsnbbDWrd4Tboq1LkLZHuRQKFOHszrs9F1yjYHQuvg/2ln454umBfCgsdGPVRHlJnDcTWvwFk7xIh8xm0jktSnOvng1IsRYO0W2VGcRi/JVuvOPgf/uNzm0Q4Z8zMDBkSA1CO84eSCGl7RIVbKp9+uLrWi47+HePH+3YAqTj9tmXhZCCHPlbV1jxvVzRVQaK723vsnQXIa9JRuDdx3naJ1r6CrZVOL1l2477dBjGNvZiGCadtIpqHxm2gAahkp6Exlv9Zklntnmtrgjb3tMQPMwIJaKkWO9JOA4lKVv/PoD7k4ixLL1wAAOuPzd7w4MgsOdRo6laZvxBWs1nkIDQsy0BNOfP6rQHahf9bJk96olQPEPNfaKCHLOkKXqFC2tJ4x+HJdOFZmFWWxQyL83GPBZaEnN0M6N8e6Qg6muNuxRFGQT1u6Q1ZcoFLI7JnvgvA/vowaWAtg4c4yIm2srYA8SMPAdttxfHe/qi14Qi+swwZZ32+qz3lewZoKO+HE6lqzAVzsBQQpDslzIAclKwNEKQ+N3hgRnjRk+RKbRCC80mjsYcSEmmbJlOuCDiG/Q9HZ1wh0ys/6WWDh2/iu7NsrtahxxgZJOkFvzsvHuQs8OBt6Y8TNn5CgamQ+oFQqdK8cHObrKpe1Cp9gmh8DXbMvSPT47x2NEortXASntNy1lUe3m6DtMAvuwddx/NaglU3aTp6AIU/7ntqPFj7JKF43/ZBMyRM5HRew612sp5zcfGl1uXde3+x2HL/c5Q5VKcpji/2nPQC/zfmAV87h6/iEI5+9sIkDLaqxmQJ5R7P2tuEhgbuZ7ituQjRw1YEBRHkpKrqvA0k5W+pavCfAZOoIWfv2w+KirMybbvaV2veg20Yv1ilnYD0SOK0ALABa3Je5qWN8UmNqVfpDe294gX0p7PyM5qhFknCpMDvl0zr9XqwSGZWC1jVTkTBlRjnHUGmCQYxaw66kANxWN7gHheUMcU12T81HaZE/fbbqeqHA1dZXiIXRbQgTlXS712ar790LYqGSomPWuuIYv0B9YLP/GFmkImQ/5sGVCxXKaCzA8vcNceLOlyMH2ONAgnT0Fd1If8InLMcMn1Jn10npF0goy0LMJzmaQzLYpzxuQz/Kh743Xl6holEHQU4smalwl52PAU0uiFZUfbXShTs0cAC690gtFJoHrWFYCNav5KdMlvC3xywm6Kfd0ZQpw4tKc8HesbvKMEcEv7RrIS7uStLmYsiz19StbUWLnXpyLZmxXnVePrGSivvJnkZ5dhgfWPqsZRih/Zq6zDAMjyURU67hXHZaBnpgAZzGXaumoulbRRK5ek1y18VQ8A7bgKH+fEastXJKyxU605wBuOmKl8AcEpZMfDPaNFKfxyZ6uH5LFzhYLNo6FbTvSNgb2xkRKJBgaPAFwc77XZnK6PHeiUR2Rp4W5Yf7nzdJitJ/MaSPou5cip8PJkZ5Phe0Fu/4nr1cjKX9pSV26+vuQXMZDjxnt74fV2AiWV7w3sRZ1qyET5bI/KNqx+G4yPz/yAKG0ZSuX0Wwh5iEee/1wUoDyE0doNYVhu4F/A3mToTIi6Qd5jQbpvNuDKDDfvvMxl+Z3CB3BgyNb+xQaUPkZBUALnNvtsbEURPMjWHl8cc7qj5BN+tOoogkP1Ib/JoFe/6a0Ii7HA+DxgRT5e0CQT3n1KJDSUaGuvndRemuF8Hl0Pr4kM8y7LfB/eNf9v7RACAiO3MdqfzMC3PGk3jOImv71NHwV4z9RkSlGRUrhBz73I+sTwI0PiJ8dBaORhqMhBsPKceh7O6c7lARFjL4+Z0qRPs7BidzeJAJXCLHj6OoclJJQPiMKz5VmvxzD+KAAG4hmeYF0nsHvVuR1hrDoAv5zRo1ne1tdKUt0AAAI2oddQ1kafTRzyzVbFYpZfP2Sg2r2GG9BnXRw6YVXcX2tIEk0If3ucQfuWeyCRg5Owyc4UB6q5eVhpGuTLSl5v3EQdY3HKxNJaXHyszHyWibML+EVO0xclxPttaNzzM6IXRioMFILfvAI1bz+xy/VARC1NnXf89QfjmET8RYWAPpnjEZyVw+A++5ta1lBxxZWUQATK0q8qPdoAi+g6NpDKzf1vQMDIg76cHymaIiODNKE/J0b023FB9XTGIZliRgm0mjy5bycWLxwjnQCGhaf4yZa9e/k6yAqDMQAYkO0DsyqJrypyuzHtfLXbQHWb0Okx70HP1qILwhocsquc+9ZpMK0yV7kWO5MlKCALjUWhbFi676pUyPZJAPYtQB/FNykhop9oIlHw/i9VQwQ2gqml+F24NHdcDbm4gtDKPxy010Xt8wn/NceumfSwM1pxVIkgrxdp+5Owe1AfGgb3ynaDYi/K78hlVyGpfnv89okEZbhJOgnR/gYDEX/jkln/ufVG95uPRfhmP+4qnUizUXXviX+yUzmIxPdxadPzxk/SiFV5wFGNWgzm/p2/2fwxmh5XoxpWuLxFhDhZZTQhJU9/ozsFJ1dwmQthGtSkv2lTBKIWid3eym5FAiUny9P2i39+HdK3LPbud2QZgtqqt0i9NtYhgdOedVjwxzCBvBY+fWedaQC+P4NDRVFXjrbfWLAyO+69USKWpB0w0zm7d+T/5T36/83wEarVfvg1H6LIWDv6uIHXFRI6C3DKy7/DJ8//OjAQdEDqBFpIryi5IuuB4ghyirPYpbYeMrDI94gCcdLY9utcT7bhA/Vof+7lpfj1bKb2eSg0CL/RdqtiXobPXB5sz/Bn1NbfhiEm8E+5dCJ6+CuJftfrGKWrMOaWWm+LfjPHcDGKpvWp7n2Fzj0ryfujyhzl8me0EkO/aXFNZF6r/HfjSWSw+0mFjvyko/oerJj2/Evd5dPBOSWqYe2WbUz/pev10Xl/VzeXDCFv4LvFpUjx7ETAun1Tg4Gt4jNakNwkR/GWX0jMVmG5f+U0gSkWIYM8OATrsPJ9RjMENZWP3HFQrQxZA8Ek8cvk4o66mhWr3l0QUnLj2ywfd+VLr9Ez13uWy0Mx/rwvxUnlwiJQo+/ChoDYz/B/JPWcT5j7XMp/uiI0cbX9J/iDd9SiVXtM5fwiV6+P7IgjYFsKgJhKuCU1V7jr/V60habWlOJf9HpCUPXp0BUHDshD+/XXka8gy+wspwl17DaaO9ysQ6vbNxhiI6sQs4Vv1LoXMqlOkRajyRp5XRWCinh5r50+hHs/it57hyK6uIym37B/dGtTzqw/Q+3q3UB3RR8T/tOs3GyAM9Vkah0ucTfhj5F0aRkVi/o70OsObOEmYKSH1M43+oir/n1lkjsmxSxJ+vfBqI6UaBqaXV3xq+2+iDZfVFdFQRe7283v3p3hyF15/yjUUidmP8xCw5bbXRe8RtMdRyVyBZ6tVwa8saBYsi3vcg9c62RaU12lun43Cg3uzccyflWfV08NKIa0CQexaAQSNBtGzw8T3ub+/zEdNQGwXfulnbqwoEw/UXXvFgTocgiCwBVGED8Woe4c+CQ9if8VPCnE4aGpuQan0zX+ao4ZKEyoveWOB89ruM37w/nF+9Yy9+TaUOiyt5WFjmsRYPsR/7hnaq3ilEPKo3m5hv8mue8DMUJ/24nYQl3vUlouQPQJw+NSBY1X8+m/RQF1xSBr020YMrVCcSfek3hm9VPtql8jw2OEjwxioMaUhOxXTJVvRdK8vj/zPeQKSXZvM2chiCBduSx/AX2YlxJ+uSaND67aInDiO7xdewCavfm15YNdlTCyQ19FH6LzsTqHRa/P7fEK+PZ38+B6AYF5V2IklxnedgYkZFxui65JfbS/j8vqPMZ8qh31jm3FA6JlnFK9KfUvnyM1njm5mGpdGumARbEJine8CHU7kUN5kdxQLM/ZnpvaEjz3rxqPbqNmRjVRXcECH3sAn7xWjHnpc7LeZ2WF1/vG/TTKGbe+Bnptc0vZqBTigt++gOYPuYtfOF8gskk+ajNxac7AX66g0dS30SqT8iW53GPI2hzO3smemUKx/PcsoPQABq3U3T5trEeGaqfhP992OM8UGluI8KBuRIaUPH4AbQYla4KyZ9I7PXJAedLQYYb7wRNWtnxlJ90AAC4Tx2/pMvdQp3F4vMXyf9ZISUNu4Hw4V4PsQtszjIqC+dxDtfF+FX7kkouP4E9EQkyjT1y39upcsvSBwPYRHSALnmUGkyGrWJf6RXQ985b8gYwrz/zPkhqcRVW11oYavr8ky/SgjGi+vMmbWIEto8/dDkU0cY1c1fYmGvy2O7NUqYgIQS5AfWR0dPsgmTNouXotaQ3dmbTcVFX/ex4/yaFnbjC7FkzxnrRaGZPXvkjc8Vg+cUoURcJB43QVxB9Xht1RhoamHVHfwAAAAAjfgDqxyZ15ltL06ExloThHDENUV4NywGWAKphwInlzKapDliBeaGt4ixKxBFwUTW+sl8ltK1vtRPVa3pzeBsZd92tDfScfMXd7NCr/D3arsCRTojVQvXBJKmuGLjxet2ZScRNQqBuxAqsecySB5WrcW+rgbGnumyjZhor8Qxw4hEOXpIZydkhv7GpyetLcFziS/4jJ6Kx3hOYTZoAm9Dq45sOTP/7tznB1VrjKpVYgVn+2VlcQkesoLHl4g8oyzYp7Ntggn46tguEABlc8O6EGsdIMDBTZrLysWlNIUwbeEVB2QPHnRnbCtJz/bIqumiq3Y+BKTBqtrIJvX/ndz1qN3xlN6akYV0L+b1UpkfvYnpDNbP5x3U0hbYtMPJwgkS8kjkzN3Wi4C/oAvCPX9iQ20zfM16wKEeeemIAX1tnWFjRns64AoAClc9SY7hs9cC8DENO8JK1vBtARJXbLoQO2ZLFYWnkgJufH0ZmeK9nDPhIh/WPLHCpeKjukyOAwzB7O4m8lXNfcXzerGEPPINynvFDl0z1dix9LJqk/U0TAVPn7+izVzCX7GT6ISooVjJdrqBiIHhkLyyFQPijZUbDflegZefWVb/opYT+sdtY9AAATms/c9pkRTWeuQAAA=";var lm='"Space Grotesk", "Inter", "Segoe UI", system-ui, sans-serif',Af=1024,Rf=614,Cf={x:.5,y:.58,r:.1};function R2(i,e,t,n,r,s="left"){let a=[...e].map(l=>i.measureText(l).width),o=a.reduce((l,u)=>l+u,0)+r*(e.length-1),c=s==="center"?t-o/2:s==="right"?t-o:t;[...e].forEach((l,u)=>{i.fillText(l,c,n),c+=a[u]+r})}function um(i,e,t,n){if(i.fillStyle="#130c10",i.fillRect(0,0,e,t),n.complete&&n.naturalWidth){let a=Math.max(e/n.naturalWidth,t/n.naturalHeight),o=n.naturalWidth*a,c=n.naturalHeight*a;i.drawImage(n,(e-o)/2,(t-c)/2,o,c)}let r=i.createLinearGradient(0,0,0,t);r.addColorStop(0,"rgba(8,3,4,0.35)"),r.addColorStop(.26,"rgba(8,3,4,0)"),r.addColorStop(.58,"rgba(8,3,4,0)"),r.addColorStop(1,"rgba(8,3,4,0.7)"),i.fillStyle=r,i.fillRect(0,0,e,t);let s=i.createRadialGradient(e/2,t/2,t*.3,e/2,t/2,e*.62);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.4)"),i.fillStyle=s,i.fillRect(0,0,e,t)}function C2(i,e,t){i.textBaseline="alphabetic",i.fillStyle="#ff3355",i.beginPath(),i.arc(50,56,10,0,Math.PI*2),i.fill(),i.font=`700 28px ${lm}`,i.fillStyle="rgba(255,240,240,0.92)",R2(i,"REC",70,66,4),i.save(),i.font=`700 92px ${lm}`,i.shadowColor="rgba(255,51,85,0.75)",i.shadowBlur=28,i.fillStyle="#fff3f3",i.fillText("NeuroMaze",40,t-48),i.restore()}var P2=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,I2=`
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
`;function hm(i){let e=new Image,t=Zn((u,h,f)=>um(u,h,f,e),Af,Rf),n=Zn((u,h,f)=>C2(u,h,f),Af,Rf,{redraw:!0});e.onload=()=>{um(t.image.getContext("2d"),Af,Rf,e),t.needsUpdate=!0},e.src=cm;let r={uPicture:{value:t},uChrome:{value:n},uOn:{value:0},uTime:{value:0},uHover:{value:0},uTap:{value:0},uChromeOpacity:{value:1},uButton:{value:new F(Cf.x,Cf.y,Cf.r)}},s=new At({uniforms:r,vertexShader:P2,fragmentShader:I2}),a=new Xe(i,s);a.renderOrder=3;let o=0,c=-1,l=0;return{mesh:a,setOn(u){r.uOn.value=u},setHover(u){o=u?1:0},press(){c=performance.now()},animate(u){let h=Math.min(.05,Math.max(0,u-l));l=u,r.uTime.value=u,r.uHover.value+=(o-r.uHover.value)*(1-Math.exp(-h*10)),r.uTap.value=c<0?0:Math.min(1,(performance.now()-c)/520),r.uTap.value>=1&&(c=-1)}}}async function fm({materials:i,rest:e}){let[t,,n]=In.workstation,r=In.tableTop,s=new Mt,a=[],o=(w,S=s)=>(S.add(w.root),a.push(w),w);o(Wt({size:[2.8,.05,1.3],at:[t,r-.05,n],material:i.wood,radius:.012,fx:"drop",drop:2.6,keepWire:.1})),[-1.32,1.32].forEach(w=>o(Wt({size:[.05,r-.05,1.1],at:[t+w,0,n],material:i.laminate,radius:.01,fx:"drop",drop:3.2}))),o(Wt({size:[2.56,.42,.03],at:[t,.26,n-.5],material:i.laminate,radius:.008,fx:"drop",drop:3.2,wire:!1})),await e();let[c,l]=In.monitorRel,u=t+c,h=n+l,f=zo(1,.6),d=new Mt;s.add(d),o(Pt(Ft(f.body,u,r,h),i.plastic,{shadow:!0}),d),o(Pt(Ds(f,u,r,h),Ri(Oa(),.9),{shadow:!1}),d);let m=new Xt({map:vl(),transparent:!0,opacity:0,depthWrite:!1}),v=new Xe(Ds(f,u,r,h),m);v.position.z=.0015,v.renderOrder=2,v.visible=!1,d.add(v);let g=hm(Ds(f,u,r,h));g.mesh.position.z=.003,d.add(g.mesh),await e();let p=zo(.86,.52);o(Pt(Ft(p.body,t-.8,r,n-.38,.25),i.plastic,{shadow:!0})),o(Pt(Ds(p,t-.8,r,n-.38,.25),Ri(ka(2),.85),{shadow:!1})),await e(),o(Pt(Ft(yl(),t-.15,r,n+.12),Fr(xl(),.5))),o(Pt(Ft(wl(),t+.34,r,n+.14,.1),i.plastic)),await e();let x=im();await e(),o(Pt(Ft(x.shell,t+1.02,r,n+.1,-.5),i.plasticWhite)),o(Pt(Ft(x.dark,t+1.02,r,n+.1,-.5),i.plastic)),await e(),o(Pt(Ft(Tf(),t+.9,r,n+.47,.6),i.plasticWhite)),o(Pt(Ft(Tf(),t+1.1,r,n+.42,1.05),i.plasticWhite)),await e();let b=_l();o(Pt(Ft(b.body,t-1.2,r,n-.42,.5),i.steelDark));let y=o(Pt(Ft(b.bulb,t-1.2,r,n-.42,.5),i.lampBulb.clone(),{shadow:!1}));await e(),o(Pt(Ft(rs(),t-1.02,r,n+.2,.4),i.plasticWhite)),o(Pt(Ft(Vt(.22,.025,.3,[0,0,0],.004),t-.62,r,n+.32,.25),i.paper)),o(Pt(Ft(Vt(.22,.48,.46,[0,0,0],.02),t+1,0,n-.22,-.2),i.plastic,{drop:3}));for(let[w,S,M,_]of[[t+.5,n+1.35,Math.PI+.3,i.fabric],[t-.85,n+1.7,Math.PI-.55,i.fabricBlue]]){await e();let I=za();await e(),o(Pt(Ft(I.base,w,0,S,M),i.steelDark,{drop:3.4,shadow:!0})),o(Pt(Ft(I.fabric,w,0,S,M),_,{drop:3.4,shadow:!0}))}let A=f.top-.15,E={group:d,unityMat:m,preview:g,center:new F(u,r+.15+.03+.3,h+.03),bezel:{w:1.06,h:A,d:.045,cy:r+.15+A/2,z:h},x:u};return{group:s,target:E,lampPosition:new F(t-1.1,r+.75,n-.5),bulb:y,update(w){let S=Rt(w,...Ht.workstation);a.forEach((_,I)=>_.set(gi(S,I,a.length,.68)));let M=ln(Rt(w,...Ht.screens));v.visible=M>.001,m.opacity=M,g.setOn(ln(Rt(w,...Ht.preview)))},animate(w){g.animate(w)}}}async function dm({materials:i,rest:e}){let t=new Mt,n=[],r=a=>(t.add(a.root),n.push(a),a);for(let[a,o]of[[-2,.7],[.9,.62]]){await e();let c=Sf(o);r(Pt(Ft(c.pot,-4.85,1.08,a),i.pot)),r(Pt(Ft(c.leaves,-4.85,1.08,a),i.vertex))}await e();let s=Sf(1.7);return r(Pt(Ft(s.pot,-4.2,0,3.9),i.pot,{drop:3})),r(Pt(Ft(s.leaves,-4.2,0,3.9),i.vertex,{drop:3})),await e(),r(Pt(ir(.17,.15,.4,[2.75,0,-4.6],18),i.steelDark,{drop:3})),r(Pt(Jn([ir(.075,.075,.42,[3.02,.35,-4.72],14),ir(.03,.03,.08,[3.02,.77,-4.72],10)]),i.tape,{drop:3})),r(Pt(Ft(Vt(.55,.42,.5,[0,0,0],.01),4.6,0,-4.45,.1),i.cardboard,{drop:3})),r(Pt(Ft(Vt(.42,.3,.4,[0,0,0],.01),4.62,.42,-4.42,-.15),i.cardboard,{drop:3})),{group:t,update(a){let o=Rt(a,...Ht.props);n.forEach((c,l)=>c.set(gi(o,l,n.length,.62)))}}}function pm({workstation:i,stage:e,onChange:t=()=>{},onOpen:n=()=>{},isAvailable:r=()=>!0}){let s=i.target,a=s.bezel,o=new Mt,c=new Xt({color:16760938,side:fn,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),l=new Xe(new Ua(a.w,a.h,a.d,2,.02),c);l.position.set(s.x,a.cy,a.z),l.visible=!1,s.group.add(l);let u=new F(0,1,0),h=new Xt({color:16773590,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),f=new Xe(new Ta(.006,.006,1,6).translate(0,.5,0),h);f.visible=!1,f.frustumCulled=!1;let d=new Xt({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),m=new Xe(new lr(.02,12,12),d);m.visible=!1,o.add(f,m);let v=document.createElement("button");v.className="lab-tag",v.type="button",v.disabled=!0,v.tabIndex=-1,v.setAttribute("aria-label","NeuroMaze: go to chapter 04, Creative works"),v.innerHTML='<span class="lab-tag__box"><i class="lab-tag__dot"></i><span class="lab-tag__name">NeuroMaze</span><span class="lab-tag__state">Up next \u2193</span></span>',e.parentElement.appendChild(v);let g=v.firstElementChild,p=!1,x=g.offsetWidth||190,b=()=>{if(p)return;let ce=g.offsetWidth||190;ce!==x&&(x=ce,t())},y=typeof ResizeObserver<"u"?new ResizeObserver(b):null;y?.observe(g),y||window.addEventListener("resize",b,{passive:!0}),document.fonts?.ready.then(b),document.fonts?.addEventListener("loadingdone",b);let A=new F,E=new F,w=new F,S=new F,M=new F,_=new F,I=-1,L=!1,C=!1,D=NaN,U=0,O=NaN,ie=-1,z=-1,le=-1,H=!1,re=0,Pe=-1,Me=null,V=null,ne=!1,pe=0,fe=null,Ae=null,me=e.closest?.(".story")||e.parentElement,ye=new Ia,We=new be,J=()=>!p&&Ae&&r()&&O>=Ht.hover[0],ve=()=>{re++,t()},N=0,je=()=>{!J()||N||(s.preview.press(),v.classList.add("is-opening"),t(),N=setTimeout(()=>{N=0,v.classList.remove("is-opening"),p||n()},220))},Ie=ce=>{ce!==Me&&(Me=ce,s.preview.setHover(ce===!0),me.style.cursor=ce?"pointer":"",ve())};function Be(ce){if(!J())return!1;let $=e.getBoundingClientRect();return!$.width||!$.height||(We.set((ce.clientX-$.left)/$.width*2-1,-(ce.clientY-$.top)/$.height*2+1),Math.abs(We.x)>1||Math.abs(We.y)>1)?!1:(ye.setFromCamera(We,Ae),ye.intersectObject(s.group,!0).some(ue=>ue.object.visible&&ue.object!==l))}function Fe(ce){V&&Math.hypot(ce.clientX-V.x,ce.clientY-V.y)>8&&(V=null),!(ce.pointerType==="touch"||!J())&&(fe={clientX:ce.clientX,clientY:ce.clientY},!pe&&(pe=requestAnimationFrame(()=>{pe=0,!(!fe||!J())&&Ie(Be(fe))})))}function tt(){fe=null,Ie(null)}function De(ce){ne=!1;let $=v.contains(ce.target);ce.isPrimary===!1||ce.pointerType!=="touch"&&ce.button!==0||!J()||!$&&!Be(ce)||(V={id:ce.pointerId,x:ce.clientX,y:ce.clientY,at:performance.now(),progress:O,label:$})}function P(ce){let $=V;if(V=null,!(!$||ce.pointerId!==$.id||O!==$.progress||performance.now()-$.at>500||Math.hypot(ce.clientX-$.x,ce.clientY-$.y)>8||!($.label?v.contains(ce.target):Be(ce)))){if($.label){ne=!0;return}je()}}let T=()=>{V=null,ne=!1},Q=ce=>{ce.detail>0&&"PointerEvent"in window&&!ne||(ne=!1,je())},de=ce=>$=>{v.contains($.target)||ce($)},we=de(Fe),ge=de(De),ee=de(P),oe=de(T);v.addEventListener("click",Q),"PointerEvent"in window&&(me.addEventListener("pointermove",we,{passive:!0}),me.addEventListener("pointerleave",tt,{passive:!0}),me.addEventListener("pointerdown",ge,{passive:!0}),me.addEventListener("pointerup",ee,{passive:!0}),me.addEventListener("pointercancel",oe,{passive:!0}),v.addEventListener("pointermove",Fe,{passive:!0}),v.addEventListener("pointerdown",De,{passive:!0}),v.addEventListener("pointerup",P,{passive:!0}),v.addEventListener("pointercancel",T,{passive:!0}));function se(ce,$,ue,Je=!1,nt=0){Ae=$;let Ue=r();if(!Je&&ce!==O&&(O=ce,V=null,ne=!1,Me!==null&&(Me=null,s.preview.setHover(!1),me.style.cursor="",re++)),ce===D&&nt===U&&ue.w===ie&&ue.h===z&&x===le&&Ue===H&&re===Pe)return!1;D=ce,U=nt;let Qe=ue.w!==ie;ie=ue.w,z=ue.h,le=x,H=Ue,Pe=re;let Ge=ce>=Ht.hover[0],$e=ln(Rt(ce,...Ht.select)),B=Math.max($e,Ge&&Me!==null?Number(Me):ln(Rt(ce,...Ht.hover))),Oe=.0035+.0015*$e;l.visible=B>.001,l.scale.set(1+2*Oe/a.w,1+2*Oe/a.h,1+2*Oe/a.d);let he=1-ln(Rt(nt,...Ir.label));c.opacity=(.55*B-.15*$e)*he,s.group.position.y=.045*$e,s.unityMat.color.setScalar(1+.16*$e),$.matrixWorld.extractBasis(S,M,_),A.copy($.position).addScaledVector(S,.8).addScaledVector(M,-.55).addScaledVector(_,-.7),w.copy(s.center).setY(s.center.y+s.group.position.y),E.subVectors(w,A);let Ee=E.length();E.divideScalar(Ee);let Ke=Da(B);f.visible=B>.001,f.position.copy(A),f.quaternion.setFromUnitVectors(u,E),f.scale.set(1,Ee*Ke,1),h.opacity=.34*B*(1-$e),f.visible=f.visible&&$e<.999,m.visible=Ke>.98&&$e<.999,m.position.copy(w),d.opacity=.9*B*(1-$e),m.scale.setScalar(1-.35*$e);let Ye=$e*he;v.style.opacity=String(Ye);let xt=Ue&&Ge&&Ye>.001;if(v.disabled=!xt,v.tabIndex=xt?0:-1,v.classList.toggle("is-interactive",xt),Ye>.001){L||b(),w.set(s.x+a.w/2,a.cy+a.h/2+s.group.position.y,a.z).project($);let xe=(w.x*.5+.5)*ue.w,X=(-w.y*.5+.5)*ue.h;(!nt||!L||Qe)&&(C=ue.w-xe-30-x-12<0),C?(w.set(s.x,a.cy+a.h/2+s.group.position.y,a.z).project($),xe=Math.min(ue.w-x/2-12,Math.max(x/2+12,(w.x*.5+.5)*ue.w)),X=(-w.y*.5+.5)*ue.h):xe=Math.min(xe,ue.w-42-x),X=Math.max(C?140:96,X),v.classList.toggle("is-above",C),v.style.transform=`translate(${(xe+(ue.x||0)).toFixed(1)}px, ${(X+(ue.y||0)).toFixed(1)}px)`}L=Ye>.001;let Te=Math.round($e*100)/100;return Te!==I&&(I=Te,e.style.setProperty("--lab-focus",String(Te))),!0}return{group:o,update:se,stats:()=>({manualHover:Me}),dispose(){p=!0,clearTimeout(N),me.style.cursor="",y?.disconnect(),window.removeEventListener("resize",b),document.fonts?.removeEventListener("loadingdone",b),cancelAnimationFrame(pe),me.removeEventListener("pointermove",we),me.removeEventListener("pointerleave",tt),me.removeEventListener("pointerdown",ge),me.removeEventListener("pointerup",ee),me.removeEventListener("pointercancel",oe),v.removeEventListener("pointermove",Fe),v.removeEventListener("pointerdown",De),v.removeEventListener("pointerup",P),v.removeEventListener("pointercancel",T),v.removeEventListener("click",Q),v.remove(),e.style.removeProperty("--lab-focus")}}}function gm({quality:i}){let e=new Mt,t=mm([[0,"rgba(232,181,102,0.55)"],[.45,"rgba(201,113,63,0.18)"],[1,"rgba(201,113,63,0)"]]),n=new Xt({map:t,transparent:!0,opacity:0,blending:Pn,depthWrite:!1,toneMapped:!1}),r=new Xe(new jt(30,30).rotateX(-Math.PI/2),n);r.position.y=-.72,r.renderOrder=-2,e.add(r);let s=i.low?110:240,a=new Float32Array(s*3),o=new Float32Array(s),c=new Float32Array(s),l=new Float32Array(s*3);for(let d=0;d<s;d++)a[d*3]=(hr(d*3.1)-.5)*20,a[d*3+1]=-.5,a[d*3+2]=(hr(d*5.7)-.5)*20,o[d]=hr(d*7.3),c[d]=.012+hr(d*11.9)*.02;let u=new Ct;u.setAttribute("position",new Ut(l,3));let h=new As({size:.09,map:mm([[0,"rgba(255,240,215,1)"],[1,"rgba(255,240,215,0)"]]),color:Ti.champagne,transparent:!0,opacity:0,blending:Pn,depthWrite:!1,toneMapped:!1,sizeAttenuation:!0}),f=new _i(u,h);return f.frustumCulled=!1,e.add(f),{group:e,update(d,m){let v=ln(Rt(d,...Ht.slab));n.opacity=v*.12,h.opacity=v*.28;for(let g=0;g<s;g++){let p=(m*c[g]+o[g])%1;l[g*3]=a[g*3]+Math.sin(m*.15+o[g]*6.28)*.5,l[g*3+1]=a[g*3+1]+p*9,l[g*3+2]=a[g*3+2]+Math.cos(m*.12+o[g]*6.28)*.5}u.attributes.position.needsUpdate=!0}}}function mm(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);i.forEach(([s,a])=>n.addColorStop(s,a)),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ai(e);return r.colorSpace=Jt,r}function L2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(screen.width,screen.height)<700,t=i||e;return{low:t,maxDpr:2,shadowSize:t?1024:2048,bloom:!t}}function F2(){return Dt.shadowmap_pars_fragment=Dt.shadowmap_pars_fragment.replace(/#if defined\(\s*SHADOWMAP_TYPE_PCF\s*\)[\s\S]*?#elif defined\(\s*SHADOWMAP_TYPE_PCF_SOFT\s*\)/,`#if defined( SHADOWMAP_TYPE_PCF )
      vec2 at = shadowCoord.xy * shadowMapSize - 0.5, f = fract( at ), d = vec2( 1.0 ) / shadowMapSize;
      vec2 uv = ( floor( at ) + 0.5 ) * d;
      shadow = mix(
        mix( texture2DCompare( shadowMap, uv, shadowCoord.z ), texture2DCompare( shadowMap, uv + vec2( d.x, 0.0 ), shadowCoord.z ), f.x ),
        mix( texture2DCompare( shadowMap, uv + vec2( 0.0, d.y ), shadowCoord.z ), texture2DCompare( shadowMap, uv + d, shadowCoord.z ), f.x ), f.y );
    #elif defined( SHADOWMAP_TYPE_PCF_SOFT )`),nl}async function vm({canvas:i,stage:e,state:t,pause:n=null}){performance.mark("hiwi:start");let r=L2(),s=document.documentElement.classList.contains("has-story"),a=!1,o=!0,c=0,l=new pi({canvas:i,antialias:!r.bloom,powerPreference:"high-performance",alpha:!1,stencil:!1,preserveDrawingBuffer:!s});l.debug.checkShaderErrors=!1,l.outputColorSpace=Jt,l.toneMapping=Si,l.toneMappingExposure=1,l.shadowMap.enabled=!0;let u=!!window.SceneWeak;l.shadowMap.type=u?F2():Wh,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.setClearColor(Ti.bg,1);let h=new mn;h.background=new ot(Ti.bg),h.matrixWorldAutoUpdate=!1;let f=window.SceneIdle,d=Ce=>new Promise(st=>setTimeout(st,Ce));n||(n=(Ce=200,st=900)=>f?f.quiet(Ce,st):d(Ce));let m=t.buildLog=[],v=performance.now(),g=matchMedia("(pointer: coarse)").matches,p=performance.now(),x=async()=>{!g||performance.now()-p<6||t.visible||!f?.nextGap||(await f.nextGap(),p=performance.now())},b=async Ce=>{m.push({step:Ce,ms:Math.round(performance.now()-v)}),await n(),v=p=performance.now()},y=2.5,A=1.5,E=e.closest(".story"),w=(Ce=y,st=A)=>{let wt=(E||e).getBoundingClientRect(),vt=window.innerHeight;return wt.top<vt*(1+Ce)&&wt.bottom>-vt*st},S=typeof IntersectionObserver>"u"||w(),M=!S;M?l.setDrawingBufferSize(4,4,1):l.setDrawingBufferSize(Math.max(1,e.clientWidth),Math.max(1,e.clientHeight),Math.min(window.devicePixelRatio||1,r.maxDpr)),await b("renderer");let _=Ep(),I=new F,L=Fp(I),{camera:C}=L,D=Ip(h,r),U=D.group.children.find(Ce=>Ce.castShadow&&Ce.shadow),O=new Float64Array(48).fill(NaN),ie=U?[U.matrixWorld.elements,U.target.matrixWorld.elements,U.shadow.camera.projectionMatrix.elements]:[],z=kp(),le=tm({materials:_});await b("grid+floor");let H=rm({materials:_});await b("walls");let re=await sm({materials:_,rest:x});await b("desks");let Pe=await am({materials:_,rest:x});await b("storage");let Me=await om({materials:_,rest:x});await b("island");let V=await fm({materials:_,rest:x});await b("workstation");let ne=await dm({materials:_,rest:x});await b("props");let pe=gm({quality:r});Vp(),nm(),await b("atmosphere");let fe=()=>{},Ae=pm({workstation:V,stage:e,onChange:()=>fe(),onOpen:()=>{if(window.WorksPlayer?.showShelf?.(0))return;let Ce=matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("chapter-work")?.scrollIntoView({behavior:Ce?"auto":"smooth",block:"start"})},isAvailable:()=>!a&&o&&!document.hidden&&(!s||R())});[z,pe,le,H,re,Pe,Me,V,ne,Ae].forEach(Ce=>h.add(Ce.group)),D.setPractical(re.lampPositions[0],V.lampPosition),I.copy(V.target.center);let ye=I.clone().add(new F(0,-.12,.42)),We=[...re.bulbs,V.bulb];await b("assemble"),await n(250,800,!0),v=performance.now(),gf(h,await Ap(l)),await b("environment");let J=r.bloom?Op(l,h,C):null,ve=!!J,N=Math.min(window.devicePixelRatio||1,r.maxDpr),je={w:0,h:0,x:0,y:0},Ie=0,Be=new be,Fe=(Ce,st,wt)=>(l.getDrawingBufferSize(Be),Be.x===Math.floor(Ce*wt)&&Be.y===Math.floor(st*wt)&&l.getPixelRatio()===wt);function tt(){if(a)return;let Ce=Math.max(1,e.clientWidth),st=Math.max(1,e.clientHeight),wt=M?[4,4,1]:[Ce,st,N],vt=Fe(...wt),en=Ce===je.w&&st===je.h;if(!(en&&vt))return je.w=Ce,je.h=st,je.x=e.offsetLeft,je.y=e.offsetTop,vt||l.setDrawingBufferSize(...wt),J?.setSize(...wt),en||(L.resize(Ce,st),Ie++),(!s||te>0&&Se)&&Te(),!0}let De=0,P=!1,T=()=>{a||M||S||xe||(clearTimeout(De),De=0,M=!0,tt())};window.SceneIdle?.holds("lab",T);function Q(){clearTimeout(De),De=0,a||window.SceneIdle?.claim("lab"),!(!M||a)&&(M=!1,s&&(ee=W()),tt(),s&&!Se&&Yi())}function de(){M&&P&&w(.25,.25)&&(S=!0,Q())}function we(){S?(window.SceneIdle?.claim("lab"),clearTimeout(De),De=0,P&&M&&(f?f.quiet(120,400):Promise.resolve()).then(()=>{S&&Q()})):!xe&&window.SceneIdle?.leaving("lab")?T():!M&&!De&&(De=setTimeout(()=>{if(De=0,!a){if(xe){we();return}(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{a||M||S||xe||(M=!0,tt())})}},3e3))}let ge=typeof ResizeObserver<"u"?new ResizeObserver(tt):null;ge?.observe(e),ge||window.addEventListener("resize",tt,{passive:!0});let ee=0,oe=0,se=NaN,ce=-1,$=0,ue=!1,Je=!1,nt=0,Ue=0,Qe=[];function Ge(){let Ce=0,st=!1,wt=vt=>{Qe[Ce]!==vt&&(Qe[Ce]=vt,st=!0),Ce++};return h.traverseVisible(vt=>{if(!vt.isMesh||!vt.castShadow)return;wt(vt.id),vt.isInstancedMesh&&wt(vt.instanceMatrix.version);let en=vt.matrixWorld.elements;for(let Gt=0;Gt<15;Gt++)Gt%4!==3&&wt(en[Gt])}),Qe.length!==Ce&&(Qe.length=Ce,st=!0),st}let $e=null,B=0;function Oe(Ce){if(!(Ce===B&&!Ce)){if(B=Ce,!$e){let st=new Set;h.traverse(wt=>{wt.material&&!Array.isArray(wt.material)&&st.add(wt.material)}),$e=[...st].filter(wt=>wt.userData.picture||wt.userData.reflects)}for(let st of $e)st.userData.picture?st.color.setScalar(st.userData.picture*(1-Ce)):st.envMapIntensity=.55*(1-.9*Ce)}}function he(Ce,st,wt=!1){let vt=t.leave||0,en=Ce!==se||ce!==Ie||vt!==$,Gt=ln(Rt(Ce,...Ht.unity));if(en&&z.update(Ce),pe.update(Ce,st),V.animate(st),en){le.update(Ce),H.update(Ce,st),re.update(Ce),Pe.update(Ce),Me.update(Ce),V.update(Ce),ne.update(Ce);let Wn=ln(Rt(vt,...Ir.lights));We.forEach(Ki=>Ki.mat.emissiveIntensity=(.2+2.4*Gt)*(1-Wn)),Oe(Wn),h.background.setHex(Ti.bg).multiplyScalar(1-Wn),L.update(Ce,vt),D.update({unity:Gt,out:Wn,glow:ln(Rt(vt,...Ir.glow)),glowAt:ye}),$=vt}let En=Ae.update(Ce,C,je,wt,vt);en&&(J?.setGrade(Gt),se=Ce,ce=Ie),(en||En)&&(h.updateMatrixWorld(),Ue++,Ge()&&(ue=!0)),ue&&(!u||Je||!en)?(l.shadowMap.needsUpdate=!0,ue=Je=!1):Je=ue}let Ee=!1;function Ke(){if(!U)return;U.updateWorldMatrix(!0,!1),U.target.updateWorldMatrix(!0,!1);let Ce=0;for(let st of ie)for(let wt of st)wt!==O[Ce]&&(O[Ce]=wt,l.shadowMap.needsUpdate=!0),Ce++;U.shadow.needsUpdate&&(l.shadowMap.needsUpdate=!0)}function Ye(){for(;;)try{Pp();return}catch(Ce){console.warn("HiWi lab: a picture could not be drawn \u2014",Ce)}}function xt(Ce=!0){if(a||!o||M)return;Ye(),Ke();let st=l.shadowMap.enabled&&l.shadowMap.needsUpdate;J?J.render():l.render(h,C),st&&nt++,Ce&&!Ee&&(performance.mark("hiwi:live"),Ee=!0,e.classList.add("is-live"))}function Te(){a||(he(ee,oe),xt())}let xe=!1,X=0,k=0,K=0,G=!1,te=0,ae=l.extensions.has("KHR_parallel_shader_compile"),Se=!s,Z=!1,ke=()=>{},ze=null,Re=0,Ne=()=>{},Ze=0,qe=0,et=e.parentElement,ht=()=>getComputedStyle(i).visibility!=="hidden"&&parseFloat(getComputedStyle(et).opacity)>.01,Et=()=>typeof t.visible=="boolean"?t.visible:ht(),R=()=>!a&&o&&G&&!document.hidden&&Et();function W(){return typeof t.override=="number"?t.override:t.progress}fe=()=>{a||!o||!xe&&(!s||R())&&(ee=W(),Te())};function q(Ce){if(a||!xe)return;X=requestAnimationFrame(q);let st=Ce-k,wt=Math.min(.05,st/1e3||.016);if(k=Ce,oe+=wt,!o||!G||document.hidden||(typeof t.visible=="boolean"?!t.visible:K++%10===0&&!ht())){It();return}let vt=ee;ee=W(),ee!==vt&&(j=Ce),Tt(st),!(u&&Ce-j>200&&Ce-Le<27)&&(Le=Ce,Te(),te++)}let Y=0,j=0,Le=0,He=0,at=!1,rt=[];function dt(){if(at)return;at=!0;let Ce=[],st=wt=>requestAnimationFrame(vt=>{wt&&Ce.push(vt-wt),Ce.length<30?st(vt):He=Ce.sort((en,Gt)=>en-Gt)[3]});st(0)}function Tt(Ce){if(u||!He||!(Ce>0)||Ce>250||rt.push(Ce)<40)return;let st=rt.sort((vt,en)=>vt-en).slice(0,35);rt.length=0,Y=st.reduce((vt,en)=>vt+en,0)/st.length>Math.max(21,Math.min(He,34)*1.28)?Y+1:0,!(Y<2)&&(u=!0,window.SceneWeak=1)}function lt(){if(!(a||!o||xe)){if(!Se){if(Z)return;Z=!0,_e=!0,Ve();let Ce=c;he(W(),oe),Yi().then(()=>{a||!o||Ce!==c||(performance.mark("hiwi:primed"),Se=!0,Z=!1,ke())});return}Q(),xe=!0,k=performance.now(),ee=W(),X=requestAnimationFrame(q)}}function It(){xe=!1,cancelAnimationFrame(X),X=0}if(s){let Ce=It;Ne=()=>{if(clearTimeout(Re),Re=0,a||!o||!G||document.hidden){Ce();return}R()?lt():(Ce(),typeof t.visible!="boolean"&&(Re=setTimeout(Ne,200)))},document.addEventListener("visibilitychange",Ne),ke=Ne,It=()=>{Ce(),a||Ne()},typeof IntersectionObserver<"u"?(ze=new IntersectionObserver(([st])=>{a||(G=st.isIntersecting,G?Ne():It())}),ze.observe(e)):(G=!0,Ne()),E?.addEventListener("sceneprogress",Ne)}else ee=1,t.progress=1,Ze=requestAnimationFrame(()=>{Ze=0,tt()}),document.fonts?.ready.then(()=>{a||(qe=requestAnimationFrame(()=>{qe=0,Te()}))});function Yt(Ce){a||(Ce.preventDefault(),o=!1,c++,Se=!1,Z=!1,Nn=null,kt.length=0,It())}function Kt(){a||(o=!0,gf(h,Rp(l)),Ie++,l.shadowMap.needsUpdate=!0,s?ke():Te())}i.addEventListener("webglcontextlost",Yt),i.addEventListener("webglcontextrestored",Kt),tt(),m.push({step:"post+size",ms:Math.round(performance.now()-v)});let vn=new an(1,1),kt=[],mt=t.prepareLog=[],_e=!1,Ve=()=>{},pt=new Promise(Ce=>{Ve=Ce}),it=(Ce,st=4e3)=>_e?Promise.resolve():Promise.race([pt,n(Ce,st)]);function yt(Ce,st,wt=null){let vt=st?null:vn;if(!ae)return hl(l,{objects:Ce,camera:C,lights:wt,target:vt,gap:()=>f?.pauseUntil?f.pauseUntil(()=>_e,80,160):n(0,0)});let en=l.getRenderTarget();l.setRenderTarget(vt);try{return l.compileAsync(Ce,C,wt)}finally{l.setRenderTarget(en)}}function Lt(){let Ce={[ii]:fn,[fn]:ii,[Nt]:Nt},st=new Mt,wt=new Set;return h.traverse(vt=>{if(!vt.isMesh||!(vt.castShadow||vt.userData.shadowCaster)||!vt.material||Array.isArray(vt.material))return;let en=vt.material,Gt=en.shadowSide??Ce[en.side],En=[Gt,!!en.map,!!vt.isInstancedMesh,!!vt.instanceColor].join();if(wt.has(En))return;wt.add(En);let Wn=new _o({depthPacking:af,side:Gt,map:en.map||null}),Ki=vt.isInstancedMesh?new Jr(vt.geometry,Wn,1):new Xe(vt.geometry,Wn);vt.instanceColor&&(Ki.instanceColor=vt.instanceColor),st.add(Ki)}),kt.push(st),st}let gt=null;function $t(Ce){let st=new Mt;gt||(gt=new jt(2,2));for(let[wt,vt]of J.programs())vt===Ce&&st.add(new Xe(gt,wt));return kt.push(st),st}function tn(Ce){Ce.traverse(st=>{let wt=st.material?Array.isArray(st.material)?st.material:[st.material]:[];for(let vt of wt)l.properties.get(vt).currentProgram?.getUniforms()})}function Ot(){let Ce=new Set;return h.traverse(st=>{let wt=st.material?Array.isArray(st.material)?st.material:[st.material]:[];for(let vt of wt){let en=[...Object.values(vt),...Object.values(vt.uniforms||{}).map(Gt=>Gt?.value)];for(let Gt of en)Gt?.isTexture&&!Gt.isRenderTargetTexture&&Ce.add(Gt)}}),[...Ce]}async function ft(Ce){if(Ee||g)return;let st=new mn,wt=J?new an(8,8,{type:Sn}):null;st.matrixWorldAutoUpdate=!1,st.fog=h.fog,st.environment=h.environment;let vt=[],en=[],Gt=[],En=new Set,Wn={visible:{value:!0},frustumCulled:{value:!1},children:{value:[]},matrixWorldAutoUpdate:{value:!1}};h.updateMatrixWorld(),h.traverse(hn=>{if(hn.isLight)vt.push(Object.create(hn,Wn));else if((hn.isMesh||hn.isPoints||hn.isLine||hn.isSprite)&&hn.material){let Xs=Array.isArray(hn.material)?hn.material[0]:hn.material,Cd=[l.properties.get(Xs).currentProgram?.id,Xs.side,Xs.transparent,Xs.blending,!!hn.castShadow].join();(En.has(Cd)?Gt:en).push(Object.create(hn,Wn)),En.add(Cd)}});let Ki=[];for(let hn=0;hn<en.length;hn+=3)Ki.push(en.slice(hn,hn+3));for(let hn=0;hn<Gt.length;hn+=40)Ki.push(Gt.slice(hn,hn+40));dn=Ki.length;try{for(let hn of Ki){if(!Ce())return;let Xs=l.getRenderTarget();l.setRenderTarget(wt);try{st.children=[...vt,...hn],l.shadowMap.needsUpdate=!0,l.render(st,C)}finally{l.setRenderTarget(Xs)}await Lr(l,400),f?.nextGap&&await f.nextGap()}Ce()&&!Ee&&(J?.render(),await Lr(l,400))}finally{st.children=[],wt?.dispose(),l.shadowMap.needsUpdate=!0}}let dn=0,Nn=null;function Yi(){if(Nn)return Nn;let Ce=c;return Nn=(async()=>{let st=[...h.children.filter(Gt=>!Gt.isLight).map((Gt,En)=>[`room${En}`,()=>yt(Gt,!J,h),!0]),["room",()=>yt(h,!J)],["shadows",()=>yt(Lt(),!1,h)],J&&["post",()=>yt($t(!1),!1).then(()=>yt($t(!0),!0))]].filter(Boolean),wt=[],vt=performance.now();for(let[Gt,En,Wn]of st){if(await it(300),a||Ce!==c)return!1;let Ki=performance.now(),hn=En();if(mt.push({step:Gt,sync:Math.round(performance.now()-Ki)}),Wn&&ae){wt.push(hn);continue}await Promise.all(wt.splice(0)),await hn,mt.push({step:Gt,ms:Math.round(performance.now()-vt),programs:l.info.programs?.length})}for(let Gt of[h,...kt]){if(await it(150,1500),a||Ce!==c)return!1;let En=performance.now();tn(Gt),mt.push({step:"firstUse",ms:Math.round(performance.now()-En)})}for(let Gt of Ot()){if(await it(150,1500),a||Ce!==c)return!1;let En=performance.now();try{Cp(Gt)}catch(Wn){console.warn("HiWi lab: a picture could not be drawn \u2014",Wn)}l.initTexture(Gt),mt.push({step:"texture",ms:Math.round(performance.now()-En)})}mt.push({step:"textures",programs:l.info.programs?.length}),await it(150,1500);let en=performance.now();try{await ft(()=>!a&&o&&Ce===c)}catch(Gt){console.warn("HiWi lab: first drawing skipped \u2014",Gt)}return mt.push({step:"firstDrawing",turns:dn,ms:Math.round(performance.now()-en),programs:l.info.programs?.length}),!0})().catch(st=>(a||console.warn("HiWi lab: shader preparation skipped \u2014",st),!1)),Nn}let fs=s?Yi():Promise.resolve(!1);fs.then(()=>{P=!0,we()});let Rn=null;return typeof IntersectionObserver<"u"&&(Rn=new IntersectionObserver(Ce=>{S=Ce[Ce.length-1].isIntersecting,S&&dt(),we()},{rootMargin:`${A*100}% 0px ${y*100}% 0px`}),Rn.observe(E||e),window.addEventListener("scroll",de,{passive:!0})),{warm:fs,renderer:l,scene:h,camera:C,quality:r,workstation:V,screenRect(){let Ce=V.target.preview.mesh,st=e.getBoundingClientRect();Ce.geometry.boundingBox||Ce.geometry.computeBoundingBox();let wt=Ce.geometry.boundingBox;Ce.updateWorldMatrix(!0,!1);let vt=[wt.min.x,wt.max.x].flatMap(En=>[wt.min.y,wt.max.y].map(Wn=>new F(En,Wn,(wt.min.z+wt.max.z)/2).applyMatrix4(Ce.matrixWorld).project(C))),en=vt.map(En=>st.left+(En.x*.5+.5)*st.width),Gt=vt.map(En=>st.top+(-En.y*.5+.5)*st.height);return{x:Math.min(...en),y:Math.min(...Gt),width:Math.max(...en)-Math.min(...en),height:Math.max(...Gt)-Math.min(...Gt)}},stats:()=>({running:xe,inView:G,drawn:te,dpr:N,bloom:ve,L:ee,shadowUpdates:nt,matrixUpdates:Ue,contextAvailable:o,parked:M,light:u,gap:He,manualInput:Ae.stats()}),tune:({dpr:Ce,bloom:st,shadows:wt}={})=>{a||(typeof Ce=="number"&&(N=Ce),typeof st=="boolean"&&J&&(ve=st,J.setBloom(st)),typeof wt=="boolean"&&(l.shadowMap.enabled=wt,l.shadowMap.needsUpdate=!0,h.traverse(vt=>vt.material&&(vt.material.needsUpdate=!0))),!tt()&&!xe&&(!s||te>0)&&Te())},dispose(){a||(a=!0,It(),clearTimeout(Re),Ve(),vn.dispose(),cancelAnimationFrame(Ze),cancelAnimationFrame(qe),ge?.disconnect(),window.removeEventListener("resize",tt),ze?.disconnect(),Rn?.disconnect(),window.removeEventListener("scroll",de),clearTimeout(De),E?.removeEventListener("sceneprogress",Ne),document.removeEventListener("visibilitychange",Ne),i.removeEventListener("webglcontextlost",Yt),i.removeEventListener("webglcontextrestored",Kt),Ae.dispose(),J?.dispose(),l.dispose())}}}var Ci=Kn.clamp,Pf=(i,e,t)=>{let n=Ci((t-i)/(e-i),0,1);return n*n*(3-2*n)};function D2(){let i=matchMedia("(pointer: coarse)").matches,e=Math.min(window.innerWidth,window.innerHeight)<721,t=navigator.deviceMemory||8,n=navigator.hardwareConcurrency||8,r=i||e||t<=4||n<=4;return{low:r,count:t<=2?3500:r?5500:12e3,maxDpr:t<=2?1:r?1.25:1.5,pointSize:r?1.8:1.7}}function bm(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function N2(i){let e=i.bounds,n=e?.min?.length===3&&e?.max?.length===3&&e.min.every((a,o)=>Number.isFinite(a)&&Number.isFinite(e.max[o])&&(o===2?e.max[o]>=a:e.max[o]>a))?new bn(new F().fromArray(e.min),new F().fromArray(e.max)):new bn().setFromBufferAttribute(new Ut(i.positions,3)),r=n.getCenter(new F),s=n.getSize(new F);if(n.isEmpty()||!Number.isFinite(s.x+s.y)||s.x<=0||s.y<=0)throw new Error("Portrait geometry has no visible surface");return{center:r,size:s}}function U2(i,e,t){let n=bm(6270189),r=i.positions,s=i.indices,a=Math.floor(s.length/3),o=new Float64Array(a),c=0;for(let v=0;v<a;v++){let g=s[v*3]*3,p=s[v*3+1]*3,x=s[v*3+2]*3,b=((r[g+1]+r[p+1]+r[x+1])/3-e.center.y)/e.size.y+.5,y=1+2.5*Pf(.45,.82,b),A=Math.abs((r[p]-r[g])*(r[x+1]-r[g+1])-(r[p+1]-r[g+1])*(r[x]-r[g]));c+=A*y,o[v]=c}if(!Number.isFinite(c)||c<=0)throw new Error("Portrait geometry has no triangles");let l=new Float32Array(t*3),u=new Float32Array(t*3),h=new Float32Array(t*3),f=new Float32Array(t*4),d=new ot;for(let v=0;v<t;v++){let g=n()*c,p=0,x=a-1;for(;p<x;){let C=p+x>>>1;o[C]<g?p=C+1:x=C}let b=[s[p*3],s[p*3+1],s[p*3+2]],y=Math.sqrt(n()),A=n(),E=[1-y,y*(1-A),y*A],w=0,S=0,M=0,_=0,I=0;for(let C=0;C<3;C++){let D=b[C]*3,U=E[C];w+=r[D]*U,S+=r[D+1]*U,M+=i.colors[D]*U,_+=i.colors[D+1]*U,I+=i.colors[D+2]*U}l.set([w-e.center.x,S-e.center.y,0],v*3),d.setRGB(M,_,I,Jt),u.set([d.r,d.g,d.b],v*3),h.set([(n()-.5)*1.7,n(),n()-.5],v*3);let L=1-Ci((S-e.center.y)/e.size.y+.5,0,1);f.set([n(),.55+Math.pow(n(),5)*1.4,n()<.045?1:0,L],v*4)}let m=new Ct;return m.setAttribute("position",new Ut(l,3)),m.setAttribute("color",new Ut(u,3)),m.setAttribute("aCloud",new Ut(h,3)),m.setAttribute("aSeed",new Ut(f,4)),m.setDrawRange(0,t),m}var O2=`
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
`,xm=`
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
`;function k2(i){let e=i.groupIds.length,t=new Float32Array(i.colors.length),n=new Float32Array(e*4),r=new ot,s=bm(2119680269);for(let o=0;o<e;o++)r.setRGB(i.colors[o*3],i.colors[o*3+1],i.colors[o*3+2],Jt),t.set([r.r,r.g,r.b],o*3),n.set([s(),s(),s(),s()],o*4);let a=new Ct;return a.setAttribute("position",new Ut(i.positions,3)),a.setAttribute("color",new Ut(t,3)),a.setAttribute("aGroup",new Ut(i.groupIds,1)),a.setAttribute("aSeed",new Ut(n,4)),a}var z2=`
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
`;function ym({canvas:i,container:e=i?.parentElement,state:t,portraitData:n,assetUrl:r,loadPortraitData:s,onError:a,settle:o}){if(!i||!e||!t)throw new Error("Portrait requires canvas, container, and state");let c=D2(),l=new pi({canvas:i,alpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});l.debug.checkShaderErrors=!1,l.outputColorSpace=Jt,l.toneMapping=Ni,l.setClearColor(0,0),l.autoClear=!1,l.debug.onShaderError=(X,k,K,G)=>{let te=X.getProgramInfoLog(k)||X.getShaderInfoLog(K)||X.getShaderInfoLog(G);throw new Error(`Portrait shader compilation failed: ${te||"unknown driver error"}`)};let u=new mn,h=new fi(-1,1,1,-1,.1,2e3);h.position.z=1e3;let f=X=>l.extensions.has("KHR_parallel_shader_compile")?l.compileAsync(X,h):Promise.resolve(l.compile(X,h)),d=Math.min(window.devicePixelRatio||1,c.maxDpr),m=c.count,v,g,p,x,b=64,y=0,A=0,E=0,w=!1,S=!1,M=!1,_=!0,I=0,L=!0,C=!1,D=!1,U=0,O=0,ie=0,z=0,le=0,H=0,re=0,Pe=0,Me=[],V=matchMedia("(prefers-reduced-motion: reduce)"),ne=!V.matches,pe=1e3/(c.low?30:45),fe=0,Ae=0,me=0,ye=new be,We=new be,J=!1,ve=0,N=!1,je=0;function Ie(){return!S&&!M&&w&&_&&!document.hidden}function Be(){return Ci(Number(t.exitProgress)||0,0,1)}function Fe(){return Ci(Number(t.workProgress)||0,0,1)}function tt(X){return t.textEnabled!==!1&&x&&(Number(t.textProgress?.[X])||0)>0&&(Number(t.textOpacity?.[X])||0)<1}function De(){if(t.workActive)return Fe()>0&&Fe()<.85;let X=Be();return X>0?X<1:(Number(t.progress)||0)>0&&(Number(t.photoOpacity)||0)<1}function P(){if(!p||t.textEnabled===!1)return!1;if(t.workActive)return Fe()>0&&(Number(t.workOpacity)||0)<1;let X=Be();return X>0?X<1:[0,1,2].some(tt)}function T(){return Ie()&&t.visible&&(De()||P())}function Q(){if(!T()||!ne)return!1;let X=Number(t.progress)||0;return t.workActive?Fe()>0&&Fe()<.98:Be()>0?Be()<.99:X>.035&&X<.9||[0,1,2].some(k=>tt(k)&&(Number(t.textProgress[k])||0)<.98)}function de(){!I&&Ie()&&(L&&T()||C||Q())&&(I=requestAnimationFrame(ce))}function we(X=!1){if(S)return;let k=t.frame,K=t.viewport,G=t.portal,te=[t.progress,t.visible,t.photoOpacity,t.interactive,k?.x,k?.y,k?.width,k?.height,K?.width,K?.height,G?.x,G?.y,G?.width,G?.height,G?.mix,t.exitProgress,t.exitTarget?.x,t.exitTarget?.y,t.workActive,t.textEnabled,t.workProgress,t.workOpacity,t.workOrigin?.x,t.workOrigin?.y,t.workOrigin?.width,t.workOrigin?.height,t.workOffset?.x,t.workOffset?.y,...[0,1,2].flatMap(ae=>[t.textProgress?.[ae],t.textOpacity?.[ae],t.textOffsets?.[ae]?.x,t.textOffsets?.[ae]?.y])];(X||te.some((ae,Se)=>ae!==Me[Se]))&&(L=!0),Me=te,T()||(I&&cancelAnimationFrame(I),I=0,ie=0,Ae=0,fe=0,C=D,ve=0,ue()),t.interactive===!1&&ue(),K&&(K.width!==U||K.height!==O)&&ge(),de()}function ge(){if(S)return;let X=e.getBoundingClientRect(),k=t.viewport,K=Math.max(1,Math.round(k?.width||X.width||window.innerWidth)),G=Math.max(1,Math.round(k?.height||X.height||window.innerHeight));(K!==U||G!==O||l.getPixelRatio()!==d)&&(U=K,O=G,l.setPixelRatio(d),l.setSize(U,O,!1),h.left=-U/2,h.right=U/2,h.top=O/2,h.bottom=-O/2,h.updateProjectionMatrix(),L=!0),de()}function ee(){let X=t.frame||{x:0,y:0,width:U,height:O},k=Number.isFinite(X.x)?X.x:0,K=Number.isFinite(X.y)?X.y:0,G=Math.max(1,Number.isFinite(X.width)?X.width:U),te=Math.max(1,Number.isFinite(X.height)?X.height:O),ae=Math.max(v.size.y,v.size.x/(G/te))*.55,Se=g.material.uniforms;Se.uTargetScale.value=te/(2*ae),Se.uTargetCenter.value.set(k+G/2-U/2,O/2-K-te/2);let Z=t.portal,ke=Z&&[Z.x,Z.y,Z.width,Z.height].every(Number.isFinite)&&Z.width>0&&Z.height>0,ze=ke?Ci(Number(Z.mix)||0,0,1):1,Re=ke?Kn.lerp(Z.width,U,ze):U,Ne=ke?Kn.lerp(Z.height,O,ze):O,Ze=ke?Z.x*(1-ze):0,qe=ke?Z.y*(1-ze):0;Se.uViewport.value.set(Re,Ne),Se.uFieldCenter.value.set(Ze+Re/2-U/2,O/2-qe-Ne/2);let et=t.exitTarget||{x:U/2,y:O/2};Se.uExitTarget.value.set(et.x-U/2,O/2-et.y);let ht=t.workOrigin||{x:U/2,y:O/2,width:U*.4,height:O*.3};Se.uWorkOrigin.value.set(ht.x+ht.width/2-U/2,O/2-ht.y-ht.height/2,ht.width,ht.height);let Et=t.workOffset||{x:U/2,y:O/2},R=x?.groupBounds?.[3]||{width:1,height:1};if(Se.uWorkTarget.value.set(Et.x+R.width/2-U/2,O/2-Et.y-R.height/2),p){let W=p.material.uniforms;W.uCanvas.value.set(U,O),W.uFieldCenter.value.copy(Se.uFieldCenter.value),W.uFieldSize.value.copy(Se.uViewport.value),W.uExitTarget.value.copy(Se.uExitTarget.value),W.uWorkOrigin.value.copy(Se.uWorkOrigin.value),W.uTextProgress.value.set(...[0,1,2].map(q=>Ci(Number(t.textProgress?.[q])||0,0,1)),Fe()),W.uTextOpacity.value.set(...[0,1,2].map(q=>Ci(Number(t.textOpacity?.[q])||0,0,1)),Ci(Number(t.workOpacity)||0,0,1)),W.uTextOffsets.value.forEach((q,Y)=>{let j=Y===3?Et:t.textOffsets?.[Y];q.set(Number(j?.x)||0,Number(j?.y)||0)})}}function oe(){l.setViewport(0,0,U,O),l.clear(!0,!1,!1),D=!1,C=!1,re=0}function se(){t.noAdapt||H>=2||(m=Math.max(2400,Math.floor(m*.72)),g.geometry.setDrawRange(0,m),d=Math.max(.8,d-.2),H++,ge(),z=0)}function ce(X){if(I=0,!Ie()){ie=0,Ae=0,fe=0;return}if(!T()){C&&oe(),L=!1,ie=0,Ae=0,fe=0;return}let k=Q(),K=L;if(!K&&(!k||X<fe-.5)){k&&de();return}let G=Ae?Math.min(.06,Math.max(0,(X-Ae)/1e3)):0;Ae=X,k&&(me+=G),N&&X>=je&&(N=!1),ye.lerp(We,1-Math.exp(-G*14));let te=N&&k&&t.interactive!==!1?1:0;ve+=(te-ve)*(1-Math.exp(-G*(te?14:4.3))),ve<.001&&!te&&(ve=0);let ae=Ci(Number(t.progress)||0,0,1),Se=t.workActive||Be()>0?1:1-Ci(Number(t.photoOpacity)||0,0,1),Z=g.material.uniforms;if(Z.uProgress.value=ae,Z.uPixelRatio.value=d,Z.uOpacity.value=Se,Z.uTime.value=me,Z.uMotionStrength.value=ne?t.workActive||Be()>0?1:Pf(.035,.12,ae)*(1-Pf(.74,.9,ae)):0,Z.uPointer.value.copy(ye),Z.uPointerStrength.value=ve,Z.uExitProgress.value=Be(),Z.uWorkProgress.value=Fe(),Z.uWorkMode.value=t.workActive?1:0,g.visible=De(),g.geometry.setDrawRange(0,t.workActive?Math.min(m,c.low?280:480):m),p){let Ze=p.material.uniforms;Ze.uTime.value=me,Ze.uPixelRatio.value=d,Ze.uMotionStrength.value=ne?1:0,Ze.uPointerStrength.value=ve,Ze.uPointer.value.copy(ye),Ze.uExitProgress.value=Be(),Ze.uWorkMode.value=t.workActive?1:0,p.visible=P()}ee();let ke=performance.now();oe();try{l.render(u,h)}catch(Ze){Te(),a?.(Ze);return}re=l.info.render.calls,D=g.visible||!!p?.visible,le++,L=!1;let ze=X-ie,Re=performance.now()-ke,Ne=K?1e3/60:pe;ie&&ze<150&&(k||Math.abs(ae-Pe)>5e-4)&&(z=ze>Ne*1.8||Re>20?z+1:Math.max(0,z-2),z>=18&&se()),ie=X,Pe=ae,fe=K||!fe?X+pe:Math.max(fe+pe,X+1),(L||k)&&de()}function $(X){return!!X?.closest?.('nav, .nav-wrap, a, button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable], [data-no-particles]')}function ue(){N=!1,je=0}function Je(X,k,K,G=!1){if(!Q()||t.interactive===!1||$(X.target)){ue();return}We.set(k-U/2,O/2-K),(!J||ve<.001)&&ye.copy(We),J=!0,N=!0,je=G?1/0:performance.now()+700,L=!0,de()}function nt(X){if(X.isPrimary===!1||X.pointerType==="mouse"&&X.buttons>1){ue();return}Je(X,X.clientX,X.clientY,X.pointerType==="touch")}function Ue(X){!X.relatedTarget&&X.pointerType!=="touch"&&ue()}function Qe(X){if(X.touches.length!==1){ue();return}let k=X.touches[0];Je(X,k.clientX,k.clientY,!0)}function Ge(){ne=!V.matches,ue(),ve=0,Ae=0,fe=0,we(!0)}function $e(){ie=0,we(!0)}function B(X){X.preventDefault(),M=!0,we(),a?.(new Error("Portrait WebGL context was lost"))}function Oe(){M=!1,we(!0)}window.addEventListener("pointermove",nt,{passive:!0}),window.addEventListener("pointerdown",nt,{passive:!0}),window.addEventListener("pointerup",ue,{passive:!0}),window.addEventListener("pointercancel",ue,{passive:!0}),window.addEventListener("pointerout",Ue,{passive:!0}),window.addEventListener("touchstart",Qe,{passive:!0}),window.addEventListener("touchmove",Qe,{passive:!0}),window.addEventListener("touchend",ue,{passive:!0}),window.addEventListener("touchcancel",ue,{passive:!0}),window.addEventListener("blur",ue),V.addEventListener?V.addEventListener("change",Ge):V.addListener(Ge),document.addEventListener("visibilitychange",$e),i.addEventListener("webglcontextlost",B),i.addEventListener("webglcontextrestored",Oe);let he=typeof ResizeObserver<"u"?new ResizeObserver(ge):null;he?.observe(e),he||window.addEventListener("resize",ge);let Ee=typeof IntersectionObserver<"u"?new IntersectionObserver(X=>{_=X.some(k=>k.isIntersecting),we(!0)}):null;Ee?.observe(i),ge();let Ke=Promise.resolve().then(()=>n??s?.(r)).then(async X=>{if(S)throw new Error("Portrait was disposed before loading finished");if(!X?.positions?.length||X.positions.length%3||!X.indices?.length||X.indices.length%3||X.colors?.length!==X.positions.length)throw new Error("Portrait asset must include matching positions/colors and triangle indices");v=N2(X),E=X.indices.length/3;let k=U2(X,v,c.count),K=l.getContext();if(b=K.getParameter(K.ALIASED_POINT_SIZE_RANGE)[1],g=new _i(k,new At({uniforms:{uProgress:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uOpacity:{value:0},uPointSize:{value:c.pointSize},uPixelRatio:{value:d},uPointLimit:{value:b},uTargetScale:{value:1},uBottomY:{value:-v.size.y*.5},uPortraitHeight:{value:v.size.y},uPortraitWidth:{value:v.size.x},uExitProgress:{value:0},uWorkProgress:{value:0},uWorkMode:{value:0},uExitTarget:{value:new be},uWorkTarget:{value:new be},uWorkOrigin:{value:new _t},uTargetCenter:{value:new be},uViewport:{value:new be(U,O)},uFieldCenter:{value:new be},uPointer:{value:new be}},vertexShader:O2,fragmentShader:xm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),g.frustumCulled=!1,u.add(g),ge(),ee(),await f(u),await o?.(),S)throw new Error("Portrait was disposed before shader preparation finished");return oe(),l.render(u,h),w=!0,we(!0),xe}).catch(X=>{throw S||(Te(),a?.(X)),X});async function Ye(X){if(await Ke,S)throw new Error("Portrait has been disposed");if(!X?.positions?.length||X.positions.length%3||X.colors?.length!==X.positions.length||X.groupIds?.length!==X.positions.length/3||X.groupBounds?.length!==4)throw new Error("Text targets require matching positions/colors/groups and four group bounds");let k=++A,K=c.low?1800:4e3;if(X.groupIds.length>K)throw new Error(`Text targets exceed the ${K}-point device budget`);let G=k2(X),te=new At({uniforms:{uTextProgress:{value:new _t},uTextOpacity:{value:new _t(1,1,1,1)},uTextOffsets:{value:Array.from({length:4},()=>new be)},uTextBounds:{value:X.groupBounds.map(Z=>new be(Z.width,Z.height))},uCanvas:{value:new be(U,O)},uFieldCenter:{value:new be},uFieldSize:{value:new be(U,O)},uExitTarget:{value:new be},uWorkOrigin:{value:new _t},uPointer:{value:new be},uExitProgress:{value:0},uWorkMode:{value:0},uTime:{value:0},uMotionStrength:{value:0},uPointerStrength:{value:0},uPointSize:{value:c.low?1.65:1.6},uPixelRatio:{value:d},uPointLimit:{value:b},uOpacity:{value:1}},vertexShader:z2,fragmentShader:xm,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),ae=new _i(G,te);ae.frustumCulled=!1,ae.visible=!1;let Se=new mn;Se.add(ae);try{if(ae.visible=!0,await f(Se),ae.visible=!1,await o?.(),S)throw new Error("Portrait disposed while preparing text")}catch(Z){throw Se.remove(ae),G.dispose(),te.dispose(),Z}return Se.remove(ae),k!==A?(G.dispose(),te.dispose(),X.groupBounds):(u.add(ae),p&&(u.remove(p),p.geometry.dispose(),p.material.dispose()),p=ae,x=X,y=X.groupIds.length,ee(),we(!0),X.groupBounds)}function xt(){let X=Ci(Number(t.progress)||0,0,1),k=Ci(Number(t.photoOpacity)||0,0,1),K=t.visible?t.workActive?"work-title":Be()>0&&Be()<1?"intro-disintegration":P()&&k===1?"text-assembly":k===1?"photo":X<=.005?"waiting":X<.58?"rising-stars":X<.9?"face-assembly":X<.94?"settled-dots":"photo-crossfade":"hidden";return{ready:w,visible:!!t.visible,running:!!I,particles:m,textParticles:y,textBudget:c.low?1800:4e3,textEnabled:t.textEnabled!==!1,textGroups:x?.groupBounds.map(G=>G.count)||[],textProgress:[0,1,2].map(G=>Number(t.textProgress?.[G])||0),textOpacity:[0,1,2].map(G=>Number(t.textOpacity?.[G])||0),exitProgress:Be(),workActive:!!t.workActive,workProgress:Fe(),workOpacity:Ci(Number(t.workOpacity)||0,0,1),dpr:d,drawCalls:re,renderedFrames:le,qualityReductions:H,sourceTriangles:E,geometries:l.info.memory.geometries,textures:l.info.memory.textures,kind:"photographic-particles",interactive:Q()&&t.interactive!==!1,motionActive:Q(),motionEnabled:ne,ambientFps:c.low?30:45,motionTime:me,pointerStrength:ve,pointerActive:N,portalFramed:!!t.portal,progress:X,photoOpacity:k,phase:K}}function Te(){S||(S=!0,I&&cancelAnimationFrame(I),I=0,he?.disconnect(),Ee?.disconnect(),window.removeEventListener("resize",ge),window.removeEventListener("pointermove",nt),window.removeEventListener("pointerdown",nt),window.removeEventListener("pointerup",ue),window.removeEventListener("pointercancel",ue),window.removeEventListener("pointerout",Ue),window.removeEventListener("touchstart",Qe),window.removeEventListener("touchmove",Qe),window.removeEventListener("touchend",ue),window.removeEventListener("touchcancel",ue),window.removeEventListener("blur",ue),V.removeEventListener?V.removeEventListener("change",Ge):V.removeListener(Ge),document.removeEventListener("visibilitychange",$e),i.removeEventListener("webglcontextlost",B),i.removeEventListener("webglcontextrestored",Oe),g?.geometry.dispose(),g?.material.dispose(),p?.geometry.dispose(),p?.material.dispose(),l.dispose(),l.forceContextLoss())}let xe={ready:Ke,update:we,resize:ge,setTextTargets:Ye,stats:xt,dispose:Te};return xe}var Ml=new Map,B2=[[439,49],[446,57],[454,61],[457,65],[464,69],[477,73],[515,77],[527,81],[529,85],[531,89],[534,93],[563,97],[570,101],[573,105],[573,109],[572,113],[570,117],[569,121],[569,125],[569,129],[572,133],[573,137],[571,141],[573,145],[575,149],[576,153],[576,157],[576,161],[576,165],[575,169],[575,173],[575,177],[574,181],[576,185],[574,189],[583,193],[588,197],[588,201],[588,205],[588,209],[587,213],[583,217],[580,221],[578,225],[578,229],[577,233],[574,237],[572,241],[570,245],[567,249],[562,253],[561,257],[566,261],[570,265],[572,269],[572,273],[572,277],[572,281],[570,285],[566,289],[559,293],[559,297],[560,301],[559,305],[551,309],[548,313],[546,317],[543,321],[540,325],[538,329],[533,333],[528,337],[517,341],[517,345],[517,349],[517,353],[518,357],[520,361],[522,365],[527,369],[530,373],[532,377],[535,381],[541,385],[545,389],[550,393],[555,397],[559,401],[565,405],[571,409],[577,413],[584,417],[592,421],[598,425],[605,429],[611,433],[618,437],[624,441],[630,445],[636,449],[642,453],[647,457],[652,461],[658,465],[662,469],[667,473],[673,477],[678,481],[682,485],[686,489],[689,493],[692,497],[694,501],[697,505],[699,509],[701,513],[703,517],[705,521],[707,525],[709,529],[710,533],[710,537],[711,541],[711,545],[711,549],[711,553],[711,557],[711,561],[712,565],[712,569],[712,573],[713,577],[714,581],[714,585],[714,589],[714,593],[715,597],[715,601],[715,605],[714,609],[714,613],[713,617],[712,621],[711,625],[710,629],[709,633],[708,637],[707,641],[707,645],[706,649],[705,653],[704,657],[702,661],[701,665],[699,669],[697,673],[696,677],[694,681],[693,685],[692,689],[691,693],[689,697],[689,700],[150,700],[150,697],[150,693],[150,689],[150,685],[150,681],[150,677],[150,673],[150,669],[150,665],[150,661],[150,657],[150,653],[150,649],[150,645],[150,641],[151,637],[153,633],[156,629],[157,625],[157,621],[158,617],[157,613],[157,609],[157,605],[158,601],[159,597],[161,593],[163,589],[165,585],[167,581],[168,577],[169,573],[171,569],[173,565],[175,561],[176,557],[177,553],[178,549],[181,545],[183,541],[185,537],[188,533],[190,529],[193,525],[196,521],[198,517],[200,513],[204,509],[207,505],[211,501],[215,497],[216,493],[218,489],[220,485],[224,481],[231,477],[243,473],[253,469],[262,465],[271,461],[279,457],[290,453],[298,449],[305,445],[314,441],[321,437],[326,433],[332,429],[340,425],[351,421],[358,417],[363,413],[368,409],[373,405],[376,401],[377,397],[377,393],[377,389],[377,385],[376,381],[376,377],[376,373],[376,369],[375,365],[374,361],[375,357],[373,353],[368,349],[364,345],[361,341],[358,337],[357,333],[354,329],[351,325],[351,321],[349,317],[348,313],[346,309],[345,305],[340,301],[333,297],[339,293],[332,289],[327,285],[321,281],[319,277],[330,273],[327,269],[325,265],[325,261],[323,257],[326,253],[328,249],[327,245],[326,241],[325,237],[323,233],[321,229],[318,225],[314,221],[298,217],[295,213],[295,209],[296,205],[297,201],[301,197],[298,193],[299,189],[300,185],[309,181],[311,177],[318,173],[316,169],[308,165],[308,161],[307,157],[305,153],[302,149],[302,145],[303,141],[305,137],[307,133],[310,129],[312,125],[316,121],[333,117],[335,113],[336,109],[344,105],[350,101],[349,97],[359,93],[361,89],[362,85],[368,81],[377,77],[378,73],[395,69],[405,65],[418,61],[423,57],[430,49]];function H2(i,e){let t=[];for(let n=0;n<i.length;n++){let r=i[(n+i.length-1)%i.length],s=i[n],a=r[1]<=e,o=s[1]<=e;if(a!==o){let c=(e-r[1])/(s[1]-r[1]);t.push([r[0]+(s[0]-r[0])*c,e])}o&&t.push(s.slice())}return t}function V2(i,e=1.25){let t=i.map((a,o)=>{let c=i[(o+i.length-1)%i.length],l=i[(o+1)%i.length],u=Math.hypot(a[0]-c[0],a[1]-c[1]),h=Math.hypot(l[0]-a[0],l[1]-a[1]),f=Math.min(e,u*.35,h*.35);return{point:a,enter:a.map((d,m)=>d+(c[m]-d)*f/u),leave:a.map((d,m)=>d+(l[m]-d)*f/h)}}),n=[],r=a=>a.map(o=>Number(o.toFixed(3))).join(","),s=[`M${r(t[0].enter)}`];for(let{point:a,enter:o,leave:c}of t){s.push(`L${r(o)}Q${r(a)} ${r(c)}`),n.push(o);for(let l of[.25,.5,.75,1])n.push(a.map((u,h)=>(1-l)**2*o[h]+2*(1-l)*l*u+l**2*c[h]))}return{samples:n,path:s.join("")+"Z"}}var Mm=V2(B2),Em=H2(Mm.samples,700),fr={left:150,top:37,width:662.9574468085107,height:663},{left:Sm,top:Tm}=fr,wm=Em.map(([i,e])=>[(i-Sm)/fr.width,(e-Tm)/fr.height]),G2=`<svg xmlns="http://www.w3.org/2000/svg" width="1672" height="941" viewBox="0 0 1672 941"><path fill="white" d="${Mm.path}"/></svg>`,W2=`url("data:image/svg+xml,${encodeURIComponent(G2)}")`,If=Object.freeze({sourceWidth:1672,sourceHeight:941,sourceRect:fr,sourceContour:Em,normalizedContour:wm,maskImage:W2,aspect:fr.width/fr.height,clipPath:`polygon(${wm.map(([i,e])=>`${(i*100).toFixed(6)}% ${(e*100).toFixed(6)}%`).join(",")})`,imageCss:{width:`${(1672/fr.width*100).toFixed(6)}%`,height:`${(941/fr.height*100).toFixed(6)}%`,left:`${(-Sm/fr.width*100).toFixed(6)}%`,top:`${(-Tm/fr.height*100).toFixed(6)}%`}});function Bo(i){return i.reason||new DOMException("Portrait loading was cancelled.","AbortError")}function q2(i,e){return e?e.aborted?Promise.reject(Bo(e)):new Promise((t,n)=>{let r=()=>n(Bo(e));e.addEventListener("abort",r,{once:!0}),i.then(t,n).finally(()=>e.removeEventListener("abort",r))}):i}function X2(i){if(Ml.has(i.href))return Ml.get(i.href);let e=new Promise((t,n)=>{let r=document.createElement("script");r.async=!0,r.src=i.href,r.onload=()=>{r.remove();let s=globalThis.PortraitEmbeddedData;if(s?.version!==7||s.encoding!=="base64"||typeof s.data!="string"){n(new Error("Invalid embedded portrait asset."));return}try{let a=atob(s.data),o=new Uint8Array(a.length);for(let c=0;c<a.length;c++)o[c]=a.charCodeAt(c);globalThis.PortraitEmbeddedData===s&&delete globalThis.PortraitEmbeddedData,t(o.buffer)}catch(a){n(a)}},r.onerror=()=>{r.remove(),n(new Error("Embedded portrait asset unavailable."))},document.head.append(r)});return Ml.set(i.href,e),e.catch(()=>Ml.delete(i.href)),e}function _m(i,{textureUrl:e=""}={}){let t=new DataView(i);if(i.byteLength<40||t.getUint32(0,!1)!==1380208689)throw new Error("Invalid portrait asset.");let n=t.getUint32(4,!0),r=t.getUint32(8,!0);if(t.getUint32(36,!0)!==1||!n||n>=65536||r%3||i.byteLength!==40+n*13+r*2)throw new Error("Unsupported portrait asset layout.");let a=[0,1,2].map(d=>t.getFloat32(12+d*4,!0)),o=[0,1,2].map(d=>t.getFloat32(24+d*4,!0));if(a.some((d,m)=>!Number.isFinite(d)||!Number.isFinite(o[m])||o[m]<=d))throw new Error("Invalid portrait bounds.");let c=new Float32Array(n*3),l=new Float32Array(n*3),u=new Float32Array(n*2),h=new Uint16Array(r),f=40;for(let d=0;d<c.length;d++){let m=d%3;c[d]=a[m]+t.getUint16(f,!0)/65535*(o[m]-a[m]),f+=2}for(let d=0;d<u.length;d++)u[d]=t.getUint16(f,!0)/65535,f+=2;for(let d=0;d<l.length;d++)l[d]=t.getUint8(f++)/255;for(let d=0;d<r;d++)if(h[d]=t.getUint16(f,!0),f+=2,h[d]>=n)throw new Error("Invalid portrait triangle.");return{positions:c,colors:l,uvs:u,indices:h,textureUrl:e,bounds:{min:a,max:o},presentation:If,kind:"photo-depth-approximation"}}async function Am({signal:i,baseUrl:e}={}){let t=new URL(e||"assets/face/",document.baseURI),n=new URL("portrait-depth.bin.gz?v=7",t),r=new URL("portrait-depth.bin?v=7",t),s=new URL("../roshan-portrait.webp",t).href;if(i?.aborted)throw Bo(i);if(t.protocol==="file:"){let u=new URL("portrait-data.js?v=7",t),h=await q2(X2(u),i);if(i?.aborted)throw Bo(i);return _m(h,{textureUrl:s})}let o=await fetch(typeof DecompressionStream=="function"?n:r,{signal:i,cache:"force-cache"});if(!o.ok)throw new Error(`Portrait asset unavailable (${o.status}).`);let c=await o.arrayBuffer(),l=new Uint8Array(c,0,Math.min(c.byteLength,2));if(l[0]===31&&l[1]===139&&(c=await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i?.aborted)throw Bo(i);return _m(c,{textureUrl:s})}function j2(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Y2(i){let e=i.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);return e?[Number(e[1])/255,Number(e[2])/255,Number(e[3])/255]:[.9,.91,.94]}function K2(i,e){return e.textTransform==="uppercase"?i.toUpperCase():e.textTransform==="lowercase"?i.toLowerCase():i}function Z2(i,e){if(!i)return null;let t=i.getBoundingClientRect(),n=t.width,r=t.height;if(n<=0||r<=0||t.width<=0||t.height<=0)return null;let s=t.width/n,a=t.height/r,o=3,c=Math.min(1,4096/(n+o*2),4096/(r+o*2)),l=document.createElement("canvas");l.width=Math.max(1,Math.ceil((n+o*2)*c)),l.height=Math.max(1,Math.ceil((r+o*2)*c));let u=l.getContext("2d",{willReadFrequently:!0});if(!u)return null;u.scale(c,c),u.textBaseline="alphabetic";let h=document.createTreeWalker(i,NodeFilter.SHOW_TEXT),f=document.createRange(),d;for(;d=h.nextNode();){let p=d.parentElement;if(!p||p.closest('[aria-hidden="true"], [data-particle-decoration], script, style'))continue;let x=getComputedStyle(p);if(x.display==="none")continue;u.font=`${x.fontStyle} ${x.fontWeight} ${x.fontSize} ${x.fontFamily}`,u.fillStyle=x.color;let b=u.measureText("Hg"),y=parseFloat(x.fontSize)||16,A=b.fontBoundingBoxAscent??b.actualBoundingBoxAscent??y*.8,E=b.fontBoundingBoxDescent??b.actualBoundingBoxDescent??y*.2;for(let w=0;w<d.length;){let M=d.textContent.codePointAt(w)>65535?2:1,_=d.textContent.slice(w,w+M);f.setStart(d,w),f.setEnd(d,w+M);let I=f.getBoundingClientRect();if(w+=M,!_.trim()||I.width<=0||I.height<=0)continue;let L=(I.left-t.left)/s,C=(I.top-t.top)/a,D=I.height/a,U=C+(D-A-E)*.5+A;u.fillText(K2(_,x),L+o,U+o)}}f.detach?.();let m=u.getImageData(0,0,l.width,l.height).data,v=[],g=Math.max(1,Math.round(c*1.7));for(let p=0;p<l.height;p+=g)for(let x=0;x<l.width;x+=g){let b=(p*l.width+x)*4;m[b+3]<80||v.push([(x+.5)/c-o,(p+.5)/c-o,m[b]/255,m[b+1]/255,m[b+2]/255])}return{group:e,width:n,height:r,candidates:v,color:Y2(getComputedStyle(i).color)}}async function Rm(i,{maxPoints:e=4e3}={}){await document.fonts?.ready;let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<721||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,n=Math.max(0,Math.min(t?1800:4e3,Math.floor(e))),r=Array.from({length:4},(v,g)=>Z2(i[g],g)),s=r.reduce((v,g)=>v+(g?.candidates.length||0),0),a=r.map(v=>Math.sqrt(v?.candidates.length||0)),o=a.reduce((v,g)=>v+g,0),c=r.map(v=>({width:v?.width||1,height:v?.height||1,count:0})),l=[],u=Math.min(n,s),h=j2(2119695054);r.forEach((v,g)=>{if(!v?.candidates.length||!u)return;let p=a.slice(g).reduce((b,y)=>b+y,0),x=Math.min(v.candidates.length,p>0?Math.max(1,Math.round(u*a[g]/p)):0);for(let b=0;b<x;b++){let y=Math.min(v.candidates.length-1,Math.floor((b+h())*v.candidates.length/x));l.push({group:g,value:v.candidates[y]})}c[g].count=x,u-=x});let f=new Float32Array(l.length*3),d=new Float32Array(l.length*3),m=new Float32Array(l.length);return l.forEach(({group:v,value:g},p)=>{f.set([g[0],g[1],0],p*3),d.set(g.slice(2,5),p*3),m[p]=v}),{positions:f,colors:d,groupIds:m,groupBounds:c,count:l.length,colorSpace:"srgb",totalWeight:o}}var dr=class extends Cr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Qf(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ts.extractUrlBase(e);a=ts.resolveURL(l,this.path)}else a=ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Fo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Fm){try{a[Zt.KHR_BINARY_GLTF]=new $f(e)}catch(h){r&&r(h);return}s=JSON.parse(a[Zt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ad(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Zt.KHR_MATERIALS_UNLIT:a[h]=new Uf;break;case Zt.KHR_DRACO_MESH_COMPRESSION:a[h]=new ed(s,this.dracoLoader);break;case Zt.KHR_TEXTURE_TRANSFORM:a[h]=new td;break;case Zt.KHR_MESH_QUANTIZATION:a[h]=new nd;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function J2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nf=class{constructor(e){this.parser=e,this.name=Zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new ot(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Yn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ei(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new zi(u),l.distance=h;break;case"spot":l=new Ca(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Dr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Uf=class{constructor(){this.name=Zt.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let r=[];e.color=new ot(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yn),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Jt))}return Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Jt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(o[0],o[1],o[2],Yn),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},qf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(o[0],o[1],o[2],Yn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Jt)),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=Zt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=Zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Mi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=Zt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Kf=class{constructor(e){this.parser=e,this.name=Zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zf=class{constructor(e){this.parser=e,this.name=Zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jf=class{constructor(e){this.name=Zt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Qf=class{constructor(e){this.name=Zt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==Hi.TRIANGLES&&l.mode!==Hi.TRIANGLE_STRIP&&l.mode!==Hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let v=new bt,g=new F,p=new ui,x=new F(1,1,1),b=new Jr(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&x.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,v.compose(g,p,x));for(let y in c)if(y==="_COLOR_0"){let A=c[y];b.instanceColor=new mi(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);gn.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Fm="glTF",Ho=12,Cm={JSON:1313821514,BIN:5130562},$f=class{constructor(e){this.name=Zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ho,s=new DataView(e,Ho),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Cm.JSON){let l=new Uint8Array(e,Ho+a,o);this.content=n.decode(l)}else if(c===Cm.BIN){let l=Ho+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ed=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Zt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=rd[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=rd[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Ba[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(d)},o,l,Yn,f)})})}},td=class{constructor(){this.name=Zt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},nd=class{constructor(){this.name=Zt.KHR_MESH_QUANTIZATION}},El=class extends Qr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,x=1-g,b=p-f+h;for(let y=0;y!==o;y++){let A=a[v+y+o],E=a[v+y+c]*u,w=a[m+y+o],S=a[m+y]*u;s[y]=x*A+b*E+g*w+p*S}return s}},Q2=new ui,id=class extends El{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Q2.fromArray(s).normalize().toArray(s),s}},Hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ba={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pm={9728:jn,9729:wn,9984:Jh,9985:lo,9986:ca,9987:_n},Im={33071:_r,33648:vo,10497:ri},Lf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$2={CUBICSPLINE:void 0,LINEAR:_a,STEP:wa},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function e_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function t_(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function n_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function i_(i){let e,t=i.extensions&&i.extensions[Zt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Df(t.attributes):e=i.indices+":"+Df(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Df(i.targets[n]);return e}function Df(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var s_=new bt,ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new $c(this.options.manager):this.textureLoader=new el(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Ns(s,o,r),Dr(o,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())s(u,o.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Zt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(ts.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Lf[r.type],o=Ba[r.componentType],c=r.normalized===!0,l=new o(r.count*a);return Promise.resolve(new Ut(l,a,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Lf[r.type],l=Ba[r.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==h){let p=Math.floor(f/d),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,b=t.cache.get(x);b||(v=new l(o,p*d,r.count*d/u),b=new Mo(v,d/u),t.cache.add(x,b)),g=new Eo(b,c,f%d/u,m)}else o===null?v=new l(r.count*c):v=new l(o,f,r.count*c),g=new Ut(v,c,m);if(r.sparse!==void 0){let p=Lf.SCALAR,x=Ba[r.sparse.indices.componentType],b=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,A=new x(a[1],b,r.sparse.count*p),E=new l(a[2],y,r.sparse.count*c);o!==null&&(g=new Ut(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,S=A.length;w<S;w++){let M=A[w];if(g.setX(M,E[w*c]),c>=2&&g.setY(M,E[w*c+1]),c>=3&&g.setZ(M,E[w*c+2]),c>=4&&g.setW(M,E[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(s.samplers||{})[a.sampler]||{};return u.magFilter=Pm[f.magFilter]||wn,u.minFilter=Pm[f.minFilter]||_n,u.wrapS=Im[f.wrapS]||ri,u.wrapT=Im[f.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jn&&u.minFilter!==wn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=r.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new Hn(v);g.needsUpdate=!0,f(g)}),t.load(ts.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Dr(h,a),h.userData.mimeType=a.mimeType||r_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Zt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Zt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Zt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new As,hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ss,hi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zn}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Zt.KHR_MATERIALS_UNLIT]){let h=r[Zt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new ot(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Yn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Jt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Nt);let u=s.alphaMode||Ff.OPAQUE;if(u===Ff.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ff.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;o.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&a!==Xt&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Xt){let h=s.emissiveFactor;o.emissive=new ot().setRGB(h[0],h[1],h[2],Yn)}return s.emissiveTexture!==void 0&&a!==Xt&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Jt)),Promise.all(l).then(function(){let h=new a(o);return s.name&&(h.name=s.name),Dr(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ns(r,h,s),h})}createUniqueName(e){let t=pn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Lm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=i_(l),h=r[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Zt.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Lm(new Ct,l,t),r[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?e_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let v=u[d],g=a[d],p,x=l[d];if(g.mode===Hi.TRIANGLES||g.mode===Hi.TRIANGLE_STRIP||g.mode===Hi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new zc(v,x):new Xe(v,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Hi.TRIANGLE_STRIP?p.geometry=yf(p.geometry,rl):g.mode===Hi.TRIANGLE_FAN&&(p.geometry=yf(p.geometry,No));else if(g.mode===Hi.LINES)p=new Ts(v,x);else if(g.mode===Hi.LINE_STRIP)p=new Sa(v,x);else if(g.mode===Hi.LINE_LOOP)p=new Gc(v,x);else if(g.mode===Hi.POINTS)p=new _i(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&n_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Dr(p,s),g.extensions&&Ns(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ns(r,h[0],s),h[0];let f=new Mt;s.extensions&&Ns(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Kn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new fi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new bt;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Bc(o,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,x=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let x=0,b=f.length;x<b;x++){let y=f[x],A=d[x],E=m[x],w=v[x],S=g[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,A,E,w,S);if(M)for(let _=0;_<M.length;_++)p.push(M[_])}return new Qc(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=r.weights.length;c<l;c++)o.morphTargetInfluences[c]=r.weights[c]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,s_)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(s.isBone===!0?u=new So:l.length>1?u=new Mt:l.length===1?u=l[0]:u=new gn,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=a),Dr(u,s),s.extensions&&Ns(n,u,s),s.matrix!==void 0){let h=new bt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Mt;n.name&&(s.name=r.createUniqueName(n.name)),Dr(s,n),n.extensions&&Ns(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(r.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof hi||f instanceof Hn)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,c=[];ss[s.path]===ss.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(ss[s.path]){case ss.weights:l=Tr;break;case ss.rotation:l=Ar;break;case ss.position:case ss.scale:l=Rr;break;default:n.itemSize===1?l=Tr:l=Rr;break}let u=r.interpolation!==void 0?$2[r.interpolation]:_a,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+ss[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sd(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Ar?id:El;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a_(i,e,t){let n=e.attributes,r=new bn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(r.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),o.normalized){let u=sd(Ba[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new F,c=new F;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=sd(Ba[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new yi;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Lm(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=rd[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return qt.workingColorSpace!==Yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qt.workingColorSpace}" not supported.`),Dr(i,e),a_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?t_(i,e.targets,t):i})}var Dm=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(t)?e:i,s,a=WebAssembly.instantiate(o(r),{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),b=0;b<p.length;++b){var y=p.charCodeAt(b);x[b]=y>96?y-97:y>64?y-39:y+4}for(var A=0,b=0;b<p.length;++b)x[A++]=x[b]<60?n[x[b]]:(x[b]-60)*64+x[++b];return x.buffer.slice(0,A)}function c(p,x,b,y,A,E){var w=s.exports.sbrk,S=b+3&-4,M=w(S*y),_=w(A.length),I=new Uint8Array(s.exports.memory.buffer);I.set(A,_);var L=p(M,b,y,_,A.length);if(L==0&&E&&E(M,S,y),x.set(I.subarray(M,M+b*y)),w(M-w(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(b){var y=b.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function m(p){for(var x="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(r))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),b=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(b),A=0;A<p;++A)h[A]=d(y);URL.revokeObjectURL(y)}function v(p,x,b,y,A){for(var E=h[0],w=1;w<h.length;++w)h[w].pending<E.pending&&(E=h[w]);return new Promise(function(S,M){var _=new Uint8Array(b),I=f++;E.pending+=p,E.requests[I]={resolve:S,reject:M},E.object.postMessage({id:I,count:p,size:x,source:_,mode:y,filter:A},[_.buffer])})}function g(p){a.then(function(){var x=p.data;try{var b=new Uint8Array(x.count*x.size);c(s.exports[x.mode],b,x.count,x.size,x.source,s.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:b},[b.buffer])}catch(y){self.postMessage({id:x.id,count:x.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,x,b,y,A){c(s.exports.meshopt_decodeVertexBuffer,p,x,b,y,s.exports[l[A]])},decodeIndexBuffer:function(p,x,b,y){c(s.exports.meshopt_decodeIndexBuffer,p,x,b,y)},decodeIndexSequence:function(p,x,b,y){c(s.exports.meshopt_decodeIndexSequence,p,x,b,y)},decodeGltfBuffer:function(p,x,b,y,A,E){c(s.exports[u[A]],p,x,b,y,s.exports[l[E]])},decodeGltfBufferAsync:function(p,x,b,y,A){return h.length>0?v(p,x,b,u[y],l[A]):a.then(function(){var E=new Uint8Array(p*x);return c(s.exports[u[y]],E,p,x,b,s.exports[l[A]]),E})}}})();var Vo=new F(1,0,0),Nm=new F(0,1,0),o_=i=>Math.min(1,Math.max(0,i)),c_=i=>{let e=o_(i);return e*e*e*(e*(6*e-15)+10)},as=(i,e,t)=>[[i,t],[e,[t[0],[-t[1][0],t[1][1],t[1][2]],(t[2]||[]).map(([n,r,s])=>[n,n===Vo?r:-r,[-s[0],s[1],s[2]]])]]],l_=[[1,[[0,.5],[0,.6,.1],[[Vo,-.13,[0,.95,.65]]]]],[5,[[.06,.55],[0,-.03,.62]]],...as(20,21,[[.16,.62],[.1,.02,.36]]),...as(12,13,[[.1,.62],[.66,0,.04],[[Vo,.9,[.75,.375,1.3]],[Nm,.22,[.75,.375,1.3]]]]),...as(14,15,[[.2,.72],[.62,0,-.04],[[Vo,.9,[.75,.375,-1.51]]]]),...as(16,17,[[.2,.7],[.27,0,.02]]),...as(18,19,[[.28,.78],[.25,0,-.02]]),...as(10,11,[[.2,.68],[.27,.05,.1]]),...as(2,3,[[.16,.7],[.5,.02,0],[[Nm,-.1,[.8,.7,.66]]]]),[28,[[.36,.95],[0,.3,.02]]],[7,[[.3,.85],[0,.34,-.02]]],[8,[[.24,.76],[0,.26,.14]]],[9,[[.28,.8],[0,.24,-.16]]],[4,[[.2,.7],[0,.3,-.36],[[Vo,.12,[0,1.05,-1.95]]]]],[6,[[.16,.66],[0,-.03,-.5]]],...as(22,23,[[.26,.72],[.07,.02,-.24]])],u_=new F(0,Math.sin(.275),-Math.cos(.275)),Um=[24,[.419,.961,.423]],h_=i=>-(4.6*Math.min(1,i/6)+.741*i)*Math.PI/180,Sl=30,f_=.7;function Om(){let i=Array.from({length:Sl},()=>new _t(0,0,0,1)),e=Array.from({length:Sl},()=>new F),t=new ui,n=new ui,r=new F,s=new F,a=(c,l,u)=>{n.setFromAxisAngle(c,l),r.set(...u),s.sub(r).applyQuaternion(n).add(r),t.premultiply(n)},o=c=>{i[c].set(t.x,t.y,t.z,t.w),e[c].copy(s)};return{turns:i,moves:e,pose(c,l){for(let[u,[[h,f],d,m=[]]]of l_){let v=c<=0?0:c_((c-h)/(f-h));if(t.identity(),s.set(0,0,0),v){for(let[g,p,x]of m)a(g,p*v,x);s.x+=d[0]*v,s.y+=d[1]*v,s.z+=d[2]*v}o(u)}t.identity(),s.set(0,0,0),l&&a(u_,h_(l),Um[1]),o(Um[0])}}}var km=`
attribute vec2 _part; uniform vec4 uTurn[${Sl}]; uniform vec3 uMove[${Sl}];
vec3 seated(vec3 p) { if (_part.x > 28.5) p.y = 0.35 + (p.y - 0.35) * ${f_.toFixed(1)}; return p; }
vec3 turned(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 moved(vec3 p) { int i = int(_part.x + 0.5); return turned(uTurn[i], p) + uMove[i]; }
`;var zm=`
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
`,Bm=`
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
`,Hm=`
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
`;var Vm=`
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
  } }`,Gm=i=>`
  { vec3 n_ = ${i}; if (layered()) {
    vec4 on_ = passed(vHome); float open_ = pow(max(0.0, 1.0 - vDark), 1.3), s_ = along(vHome);
    vec3 c = (viewMatrix * vec4(n_, 0.0)).xyz * 0.5 + 0.5; c = pow(c, vec3(1.45)); c = mix(vec3(dot(c, vec3(0.33))), c, 0.78) * 0.66 * mix(0.12, 1.0, open_);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, c, on_.y * (1.0 - on_.z) * step(0.9, diffuseColor.a));   // (not on the windows)
    // each coat has a thickness: its edge catches the light, and shades the one below
    float px = fwidth(s_); vec4 d = vec4(s_) - uLayer;
    vec4 lip = smoothstep(vec4(0.006 + px), vec4(0.0), abs(d - 0.004)) * step(-0.5 * px, d), under = exp(-max(-d, vec4(0.0)) / 0.02) * step(d, vec4(0.0));
    gl_FragColor.rgb *= 1.0 - 0.5 * max(max(under.x, under.y), max(under.z, under.w));
    gl_FragColor.rgb += vec3(0.5, 0.53, 0.58) * max(max(lip.x, lip.y), max(lip.z, lip.w)) * 0.34 * open_;
  } }`;var d_=[[8.6,.7],[6.6,.7],[5.4,.7],[4.2,.7],[3.1,.715],[2.45,.78],[2,.875],[1.6,.975],[1.1,1.05],[.72,1.11],[.42,1.245],[.15,1.385],[-.15,1.455],[-.6,1.475],[-1,1.455],[-1.4,1.385],[-1.8,1.275],[-2.2,1.19],[-2.7,1.13],[-3.4,1.06],[-4.3,.98]],p_=[[8.6,.8,.7],[6.6,.8,.7],[5.4,.8,.7],[4,.8,.71],[2.9,.81,.77],[2.2,.85,.9],[1.5,.93,.99],[.95,.98,1.035],[.45,1.03,1.075],[.1,1,1.085],[-.4,.94,1.08],[-1,.92,1.05],[-1.7,.93,1],[-2.4,.86,.95],[-3.2,.76,.9],[-4.3,.7,.84]];function Wm(i,e){let t=[];for(let u of[-.6,-.3,0,.3,.6])t.push({tear:-2,wide:1,at:d_.map(([h,f])=>{let d=Math.max(0,1-Math.abs(h)/2.6),m=u*u;return new F(u*(.92+.14*d),f-m*(.32*d),h)})});for(let u of[-1,1])t.push({tear:.28,wide:.9,at:p_.map(([h,f,d])=>new F(f*u,d,h))});let n=210,r=[],s=[],a=[],o=[];t.forEach((u,h)=>{let f=new Rs(u.at,!1,"centripetal"),d=new F,m=new F,v=r.length/3,g=0,p=new F;for(let x=0;x<=n;x++){f.getPoint(x/n,d),f.getTangent(x/n,m),x&&(g+=d.distanceTo(p)),p.copy(d);for(let b of[-1,1])r.push(d.x,d.y,d.z),s.push(m.x,m.y,m.z,b),a.push(g,h,Math.max(0,u.tear-d.z),u.wide);if(x){let b=v+x*2;o.push(b-2,b-1,b,b-1,b+1,b)}}});let c=new Ct;c.setAttribute("position",new ct(r,3)),c.setAttribute("along",new ct(s,4)),c.setAttribute("shape",new ct(a,4)),c.setIndex(o);let l=new Xe(c,new At({uniforms:{uAir:i,uFrom:{value:8.2},uClouds:{value:e}},transparent:!0,depthWrite:!1,blending:Pn,side:Nt,vertexShader:`attribute vec4 along, shape; uniform vec4 uAir; uniform sampler2D uClouds; varying vec4 v; varying float at;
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
      }`}));return l.frustumCulled=!1,l.renderOrder=4,l}var Us=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),St=(i,e,t)=>{let n=Us((t-i)/(e-i));return n*n*(3-2*n)},un=(i,e,t)=>i+(e-i)*t,Qt=(i,e,t)=>new F(i,e,t),jm=(i,e,t,n,r,s)=>({at:Qt(i,e,t),to:Qt(i+Math.sin(n)*Math.cos(r)*s,e+Math.sin(r)*s,t+Math.cos(n)*Math.cos(r)*s)}),Nr={...jm(.16483,.72141,5.80415,3.17323,-.03225,4),f:2.08608,cx:.49992,cy:.96024},Os={...jm(.06,1.1,-.62,-.06,-.03,1),f:.772,cx:.49636,cy:.94434},cd=.012,m_=[[.5625,.658,1.872,.0562,.0485,0],[.6925,.679,1.796,.0605,.0523,.123]],Tl={at:Qt(-.0085,1.084,.437),turn:.1305,lean:.22,w:.292,h:.157},ld=[[0,Nr.at,Nr.to,[1,0,0],[1,0,0]],[.03,Nr.at,Nr.to,[1,0,0],[1,0,0]],[.12,Qt(1,.8,5.75),Qt(.05,.62,1.55),[1,.12,.03],[1,0,.02]],[.17,Qt(1.75,.92,4.5),Qt(.16,.64,1.45),[1.04,.16,.05],[1.2,-.01,.05]],[.245,Qt(2.1,1.1,2.95),Qt(.55,.7,1.35),[.99,.18,.09],[1.2,-.02,.12]],[.315,Qt(2.22,1.13,2.83),Qt(.55,.7,1.29),[.99,.18,.09],[1.2,-.02,.12]],[.38,Qt(3.7,1.35,3.15),Qt(.05,.66,.35),[.95,.16,.05],[1.2,0,.05]],[.45,Qt(4.15,1.75,2.75),Qt(0,.72,.2),[.86,.16,.04],[1.12,0,.05]],[.56,Qt(4.6,1.6,.9),Qt(0,.68,0),[.86,.15,.04],[1.04,0,.05]],[.67,Qt(3.35,1.35,-4),Qt(0,.5,-.85),[1.03,.185,.04],[1.37,0,.1]],[.77,Qt(2.2,1.6,-5),Qt(0,.42,-1.5),[1.1,.18,.06],[1.56,.03,.135]],[.822,Qt(2.7,1.22,-2.5),Qt(.1,.95,-.1),[1,0,0],[1,0,0]],[.856,Qt(1.02,1.2,-1.28),Qt(.18,1.05,.2),[1,0,0],[1.1,0,0]],[.895,Qt(.36,1.2,-1.1),Qt(.08,1.07,.35),[1,0,0],[1.06,0,0]],[.94,Qt(.12,1.15,-.84),Qt(.02,1.07,.4),[1,0,0],[1,0,0]],[.984,Os.at,Os.to,[1,0,0],[1,0,0]],[1,Os.at,Os.to,[1,0,0],[1,0,0]]],Ym=[[.185,.365,.209],[.4,.6,.139],[.655,.785,.165,[.738,.755]]],Al=[.212,.24],qm=[...Ym,[.976,.9935,.044]];function Rl(i){let e=ld.length,t=ld.map(s=>s[0]),n=ld.map(s=>Array.isArray(s[i])?Qt(...s[i]):s[i]),r=n.map((s,a)=>{if(a<2||a>=e-2)return Qt(0,0,0);let o=t[a]-t[a-1],c=t[a+1]-t[a],l=n[a].clone().sub(n[a-1]).divideScalar(o),u=n[a+1].clone().sub(n[a]).divideScalar(c);return l.multiplyScalar(c/(o+c)).add(u.multiplyScalar(o/(o+c)))});return(s,a)=>{let o=0;for(;o<e-2&&s>t[o+1];)o++;let c=t[o+1]-t[o],l=Us((s-t[o])/c),u=l*l,h=u*l;return a.set(0,0,0).addScaledVector(n[o],2*h-3*u+1).addScaledVector(r[o],(h-2*u+l)*c).addScaledVector(n[o+1],3*u-2*h).addScaledVector(r[o+1],(h-u)*c)}}var g_=Rl(1),v_=Rl(2),x_=Rl(3),b_=Rl(4),Km=`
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
}`,hd=`
const vec3 SCREEN = 1.0 - vec3(8.0, 9.0, 15.0) / 255.0;
float theFrame() {
  vec2 f = (gl_FragCoord.xy - uWindow.xy) / uWindow.zw;
  vec2 a = clamp(min(f, 1.0 - f) / vec2(0.06, 0.14), 0.0, 1.0);
  return a.x * a.y * smoothstep(0.012, 0.09, (gl_FragCoord.y - uFoot.x) / uFoot.y);
}
float grain() { return (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0; }`,y_=`
uniform vec4 uBeam; uniform vec2 uFlank; uniform float uFrame;
uniform vec4 uWindow; uniform vec2 uFoot; uniform vec3 uTint; varying vec3 vSpot; uniform float uOpen, uTail; uniform vec2 uOn;
// How far the light has come: from the car's nose, where it waits, to its tail. (uBeam: where the
// bar of light overhead is, its power, how far the long lights behind it are on, and how far back
// the car is out of the dark.)
float arrived() { return smoothstep(uBeam.w - 0.75, uBeam.w + 0.35, vSpot.z); }
${Km}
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
${hd}
${Vm}`,w_=`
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
`,__={body:"gl_FragColor.rgb = graded(gl_FragColor.rgb) * arrived();",cabin:`gl_FragColor.rgb = cabined(gl_FragColor.rgb);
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
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl_FragColor.r, gl_FragColor.g + 0.1 * gl_FragColor.b, 0.86 * gl_FragColor.b), blue);`},M_=Dt.envmap_physical_pars_fragment.replace("vec3 getIBLIrradiance(",`uniform float uEven;
  vec4 studio(vec3 v, float rough) {
    vec4 c = textureCubeUV(envMap, envMapRotation * v, rough);
    return uEven > 0.0 ? mix(c, textureCubeUV(envMap, envMapRotation * vec3(-abs(v.x), v.yz), rough), uEven) : c;
  }
  vec3 getIBLIrradiance(`).replace("textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 )","studio(worldNormal, 1.0)").replace("textureCubeUV( envMap, envMapRotation * reflectVec, roughness )","studio(reflectVec, roughness)"),E_=new Set(["body","paint","tail","logo","lamp"]);function ud(i,e,t="body"){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot, vHome; flat varying vec3 vCorner; varying float vDark, vSeat;`+km).replace("#include <project_vertex>",`vHome = seated((modelMatrix * vec4(transformed, 1.0)).xyz); vCorner = vHome; vSpot = moved(vHome); vDark = _part.y / 255.0; vSeat = step(28.5, _part.x);
        vec4 mvPosition = viewMatrix * vec4(vSpot, 1.0); gl_Position = projectionMatrix * mvPosition;
        #ifdef STANDARD
          vNormal = normalize(mat3(viewMatrix) * turned(uTurn[int(_part.x + 0.5)], transpose(mat3(viewMatrix)) * vNormal));
        #endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vHome; varying float vDark, vSeat;`+y_+(t==="paint"?zm:"")).replace("#include <envmap_physical_pars_fragment>",M_).replace("#include <normal_fragment_maps>",t==="weave"?w_:"#include <normal_fragment_maps>"+(t==="paint"?od+Bm:t==="body"&&i.isMeshStandardMaterial?od:"")).replace("#include <map_fragment>",t==="light"||t==="screen"?Dt.map_fragment.replace("vMapUv )","vMapUv, -0.8 )"):t==="sign"?`vec4 sign = texture2D(map, vMapUv, -0.7); float half_ = 0.6 * fwidth(sign.a);
        diffuseColor *= vec4(sign.rgb, smoothstep(0.42 - half_ - 0.02, 0.42 + half_ + 0.02, sign.a));`:"#include <map_fragment>").replace("#include <opaque_fragment>",(t==="paint"?Hm:t==="body"&&i.isMeshStandardMaterial?`{ vec3 n = inverseTransformDirection(normal, viewMatrix);
            vec3 f = mix(vec3(fresnel(normalize(vSpot - cameraPosition), n)), diffuseColor.rgb, metalnessFactor * metalnessFactor);
            outgoingLight += shine(n, roughnessFactor) * f * (diffuseColor.a < 0.9 ? 1.5 : hollow()); outgoingLight *= hollow(); }`:t==="weave"?"outgoingLight = (outgoingLight * mix(1.0, tone, 0.8) + getIBLRadiance(normalize(vViewPosition), nonPerturbedNormal, 0.16) * 0.03) * mix(1.0, hollow(), 0.6);":t==="cabin"&&i.isMeshStandardMaterial?"outgoingLight *= mix(1.0, hollow(), 0.3);":"")+`
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
      { ${__[{paint:"body",weave:"cabin",sign:"cabin"}[t]||t]}
        ${E_.has(t)?Gm(t==="paint"?"coatN":i.isMeshStandardMaterial?"inverseTransformDirection(normal, viewMatrix)":"facet(vSpot)"):""}
        gl_FragColor.rgb *= mix(1.0, theFrame(), uFrame) * SCREEN; }`)},i.customProgramCacheKey=()=>`drive-${t}`,i}var S_=[[.7,11,2.6,5,0,9],[.35,9,-3.4,4.6,0,5],[9,.3,7,1.5,0,4.5,13290186],[5,.35,0,2.6,-7,5],[5,12,0,6,1,.5],[7,2.4,0,3.4,8,.32],[2.4,.22,2.2,2.2,7,3,13290186]],T_=[[7,1.1,0,3.4,2.2,3.2],[.35,5,-4.2,2.4,1.5,6],[.35,5,4.2,2.4,1.5,6],[6,5,0,4,-2.5,.8],[8,1.2,0,.7,-5,1]];function Xm(i,e,t,n=0){let r=new mn;r.background=new ot(n,n,n);for(let[o,c,l,u,h,f,d=15263976]of e){let m=new Xe(new jt(o,c),new Xt({color:new ot(d).multiplyScalar(f),side:Nt}));m.position.set(l,u,h),m.lookAt(0,0,0),r.add(m)}let s=new di(i),a=s.fromScene(r,t).texture;return s.dispose(),r.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),a}function Zm({canvas:i,state:e,model:t,display:n,low:r=!1,onFrame:s,onError:a,settle:o=()=>Promise.resolve()}){let c=new pi({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.debug.checkShaderErrors=!1,c.setClearColor(0,0),c.toneMapping=Si;let l=new mn,u=new nn(40,1,.03,30),h=!1,f=!1,d=0,m=e.progress,v=0,g=!1,p=!0,x=1,b=1,y=1,A=0,E=!0,w=!0,S=(k,K,G=0,te={})=>new zn({color:k,roughness:K,metalness:G,...te}),M=(k,K)=>new Xt({color:new ot(k).multiplyScalar(K),toneMapped:!1}),_={uBeam:{value:new _t(3,1,9,1.8)},uFlank:{value:new be(7,0)},uFrame:{value:0},uEven:{value:0},uWindow:{value:new _t(0,0,1,1)},uFoot:{value:new be(-1e5,1)},uTint:{value:new F(1,1,1)},uFlake:{value:.008},uLayer:{value:new _t(9,9,9,9)},uWet:{value:new F(9,9,0)},uBar:{value:new be(0,0)},uOpen:{value:0},uTail:{value:0},uTurn:{value:null},uMove:{value:null},uOn:{value:new be(0,0)},uAir:{value:new _t(9,9,0,0)}},I=Om();I.pose(0,0),_.uTurn.value=I.turns,_.uMove.value=I.moves;let L=[],C=0,D=0,U=0,O=0,ie=k=>50+70*St(.698,.742,k),z=k=>(50*St(.665,.698,k)+ie(k)-50)*(1-St(.87,.95,k)),le={carbon:S(526344,.28,.3,{side:Nt}),trim:S(460551,.5,.1,{side:Nt}),metal:S(9671571,.26,1,{side:Nt}),rim:S(2302756,.3,.85,{side:Nt}),tyre:S(328965,.85,0,{side:Nt}),caliper:S(7999247,.4,.2),glass:S(460551,.28,.2,{transparent:!0,opacity:.32,depthWrite:!1,side:Nt}),brow:S(723982,.22,.2),lens:S(393730,.12,.1,{transparent:!0,opacity:.42,depthWrite:!1}),plastic:S(855310,.46,.1),alloy:S(7829884,.42,.95),under:S(1118739,.55,.6)},H=(k,K)=>{for(let G of Object.values(K))ud(G,_,k),G.side=Nt;return K};H("body",le),Object.assign(le,H("paint",{paint:S(789516,.2,.55)}),H("tail",{tail:M(16777215,1)})),le.halo=M(15004671,1),H("lamp",{halo:le.halo});let re=H("cabin",{cabin:S(855309,.6),leather:S(921102,.52),soft:S(657930,.8),gloss:S(657930,.36),steel:S(8158332,.3,1),mirror:S(1052690,.35,.6),stitch:S(8002588,.7,0,{transparent:!0,depthWrite:!1})});Object.assign(re,H("weave",{weave:S(1184275,.32,.35)}),H("sign",{symbols:new Xt({color:11842740,toneMapped:!1,transparent:!0,depthWrite:!1})})),Object.assign(le,re,H("light",{needle:M(14689818,1)}),H("strip",{strip:M(16722460,1)}));let Pe=new zi(15332095,0,3,2);Pe.position.set(0,.55,2.7);let Me=[[16738908,.022,.42,-.012,.99,.2],[13902113,.05,.9,-.05,.5,.1]];for(let k of[-.5,-.28,.42])Me.push([14688026,.012,.42,k,.88,.24]);for(let[k,K,G,te,ae,Se]of Me){let Z=new zi(k,K,G,2);Z.position.set(te,ae,Se),l.add(Z)}l.add(Pe);let V=Qt(0,0,0),ne=Qt(0,0,0),pe=Qt(1,0,0);function fe(k){let K=e.source,G=e.target,te=b>x;g_(k,V),v_(k,ne);let ae=St(.06,te?.24:.2,k)*(1-St(.775,.84,k)),Se=St(.17,.245,k)*(1-St(.315,.4,k)),Z=1+(te?.42:.12)*ae*(1-Se);(te?b_:x_)(k,pe),pe.z+=x<600&&te?.11*Us((2-b/x)/.3,0,1.5):b<500?.07:0;let ke=(te?x*1.02:Math.min(b*1.3,x*.8))*pe.x,ze=St(.03,te?.24:.2,k),Re=St(.962,.984,k),Ne=(Ze,qe,et)=>un(un(Ze,qe,ze),et,Re);return[V.x*Z,V.y*(1+.12*(te?ae*(1-Se):0)),V.z*Z,ne.x,ne.y,ne.z,Ne(Math.log(Nr.f*K.width),Math.log(ke),Math.log(Os.f*G.width)),Ne(K.x+Nr.cx*K.width,x*(.5+pe.y),G.x+Os.cx*G.width),Ne(K.y+Nr.cy*K.width,b*(.5+pe.z),G.y+Os.cy*G.width)]}let Ae=960,me=[],ye=null,We=1;function J(){let k=Array.from({length:Ae+1},(q,Y)=>fe(Y/Ae)),K=(q,Y)=>q.map((j,Le)=>{let He=Math.min(Y,Le,q.length-1-Le),at=0,rt=new Array(q[0].length).fill(0);for(let dt=-He;dt<=He;dt++){let Tt=Math.cos(dt/(He+1)*Math.PI/2)**2;at+=Tt;let lt=q[Le+dt];for(let It=0;It<rt.length;It++)rt[It]+=lt[It]*Tt}return rt.map(dt=>dt/at)}),G=K(k,26),te=Qt(0,0,0),ae=[0],Se=null;ye={soft:G};for(let q=0;q<=Ae;q+=4){N(q/Ae),u.matrixWorldInverse.copy(u.matrixWorld).invert();let Y=me.map(j=>(te.copy(j).applyMatrix4(u.matrixWorldInverse),te.z>-.12?null:(te.applyMatrix4(u.projectionMatrix),Math.abs(te.x)<1&&Math.abs(te.y)<1?[te.x,te.y*b/x]:null)));if(Se){let j=Y.map((Le,He)=>Le&&Se[He]?Math.hypot(Le[0]-Se[He][0],Le[1]-Se[He][1]):-1).filter(Le=>Le>=0).sort((Le,He)=>Le-He);ae.push(j.length?j[j.length>>1]:0)}Se=Y}let Z=K(ae.map(q=>[q]),5).map(q=>q[0]),ke=Math.max(...Z),ze=Z.length-1,Re=[0],Ne=Z.map(q=>Math.max(q,ke*.004)**.92),Ze=Ne.reduce((q,Y)=>q+Y),qe=qm.reduce((q,Y)=>q+Y[2],0);for(let[q,Y,j]of qm){let Le=Ne.map((at,rt)=>St(q,un(q,Y,.35),rt/ze)*(1-St(un(q,Y,.65),Y,rt/ze))),He=Le.reduce((at,rt)=>at+rt);Le.forEach((at,rt)=>{Ne[rt]+=at/He*Ze*j/(1-qe)})}for(let q=1;q<=ze;q++)Re.push(Re[q-1]+Ne[q]);let et=q=>St(-.02,.08,q)*(1-.6*St(.9,1.03,q)),ht=800,Et=[0];for(let q=1;q<=ht;q++)Et.push(Et[q-1]+et((q-.5)/ht));let R=[];for(let q=0,Y=0;q<=ht;q++){let j=Et[q]/Et[ht]*Re[ze];for(;Y<ze-1&&Re[Y+1]<j;)Y++;R.push([(Y+Us((j-Re[Y])/(Re[Y+1]-Re[Y])))/ze])}let W=K(R,8).map(q=>q[0]);ye={soft:G,when:W}}function ve(k){let K=Us(k)*(ye.when.length-1),G=Math.min(ye.when.length-2,Math.floor(K));return un(ye.when[G],ye.when[G+1],K-G)}function N(k){let K=Us(k)*Ae,G=Math.min(Ae-1,Math.floor(K)),te=K-G,ae=ye.soft[G],Se=ye.soft[G+1],Z=ae.map((Re,Ne)=>Re+(Se[Ne]-Re)*te);u.position.set(Z[0],Z[1],Z[2]),u.lookAt(Z[3],Z[4],Z[5]),u.updateMatrixWorld(!0),We=Math.exp(Z[6]);let ke=u.near,ze=ke/We;u.projectionMatrix.makePerspective(-Z[7]*ze,(x-Z[7])*ze,Z[8]*ze,-(b-Z[8])*ze,ke,u.far),u.projectionMatrixInverse.copy(u.projectionMatrix).invert()}function je(k){let K=b>x?1:.6*Us((1.85-x/b)/.5),G=[-3.9,un(.52,.35,K),un(.95,1,K),un(1.33,1.35,K),un(1.72,1.75,K)],te=Se=>k<.28?un(3.1,G[Se],St(Al[0]+.009*Se,Al[1]+.0085*Se,k)):un(G[Se],-3.9,St(.316+.004*Se,.348+.005*Se,k));k<.18?_.uLayer.value.set(9,9,9,9):k>.37?_.uLayer.value.set(-9,-9,-9,-9):_.uLayer.value.set(te(0),te(1),te(2),te(3)),_.uWet.value.set(te(4),un(3.6,-3.9,St(.358,.392,k)),k>.2&&k<.392?1:0),D=St(.205,.235,k)*(1-St(.33,.365,k));let ae=U%4.6/3.1;_.uBar.value.set(un(3.1,-1.3,ae),ae<1?1.1*D*St(0,.12,ae)*(1-St(.85,1,ae)):0)}function Ie(k){let K=St(.78,.87,k);l.environmentIntensity=un(un(.6,3.6,St(.04,.2,k)),1.1,K),_.uEven.value=1-St(.06,.2,k),l.environmentRotation.y=le.glass.envMapRotation.y=un(-.5,.45,St(0,.82,k)),le.glass.opacity=un(.34,0,St(.79,.832,k)),le.glass.visible=le.glass.opacity>.01,le.glass.envMapIntensity=.45*l.environmentIntensity,Pe.intensity=.7*(1-K);let G=St(.15,.85,k);_.uTint.value.set(un(.95,1,G),1,un(.94,1,G)),_.uBeam.value.set(un(3,-6,St(.02,.21,k)),1-St(.785,.845,k),un(9,-9,St(.045,.27,k)),un(1.75,-3.4,St(.03,.19,k))),_.uFlank.value.set(un(6,-8,St(.13,.36,k)),St(.12,.17,k)*(1-St(.775,.825,k))),je(k);let te=St(.375,.5,k)*(1-St(.52,.64,k));_.uOpen.value=te,I.pose(un(0,1,St(.365,.49,k))*(k<.52?1:1-St(.525,.645,k)),z(k)),_.uTail.value=St(.6,.665,k)*(1-St(.785,.83,k)),_.uOn.value.set(St(.89,.965,k),St(.968,.987,k)),C=St(.665,.7,k)*(1-St(.765,.8,k)),_.uAir.value.set(un(8.4,-5,St(.625,.705,k)),un(9.2,-5,St(.755,.81,k)),O,(ie(k)-50)/70),de.material.uniforms.uFrom.value=b>x?8.2:4.4,de.visible=k>.625&&k<.81,_.uFrame.value=Math.max(1-St(.035,.11,k),St(.955,.98,k));let ae=e.sourceFrame;k>=.5?_.uWindow.value.set(-1e5,-1e5,2e5,2e5):ae&&_.uWindow.value.set(ae.x*y,(b-ae.y-ae.height)*y,ae.width*y,ae.height*y),k<.5?_.uFoot.value.set(-1e5,1):_.uFoot.value.set((b-e.target.y-e.target.height)*y,e.target.height*y);for(let Z of Fe){let ke=Z.position.distanceTo(u.position),ze=(u.position.z-Z.position.z)/ke,Re=Z.material.uniforms.uGlow;Re.value=St(Z.position.x*u.position.x<0?.55:.1,.95,ze)*(1-St(.02,.3,te)),Z.visible=Re.value>.004}for(let Z of tt){let ke=Z.position.distanceTo(u.position),ze=(Z.position.z-u.position.z)/ke,Re=Z.material.uniforms.uGlow;Re.value=_.uTail.value*St(Z.position.x*u.position.x<0?.6:.15,.95,ze),Z.visible=Re.value>.004}let Se=Q.material.uniforms;Se.uLight.value=St(.04,.2,k),Se.uClear.value=1-St(.785,.82,k),Se.uSound.value=C,Se.uTime.value=U,Se.uTail.value=_.uTail.value,Q.visible=k<.82,ge.material.uniforms.uLight.value=St(.79,.875,k),ge.visible=k>.79}let Be=(()=>{let k=[],K=[],G=[],te=[],Se=[[-.0062,.36,.62,1],[-.0034,.82,.94,1],[0,1,1,1],[.0034,.82,.94,1],[.0062,.36,.62,1]];for(let Re of[-1,1])for(let[Ne,Ze,qe,et,ht,Et]of m_){let R=k.length/3,W=Math.atan(Et);for(let q=0;q<=96;q++){let Y=q/96*Math.PI*2,j=Math.cos(Y-W),Le=j>.05?ht/j:9,He=Math.max(.007-Math.abs(et-Le),0)/.007,at=Math.min(et,Le)-He*He*.007/4;for(let[rt,...dt]of Se)k.push(Re*(Ne+Math.sin(Y)*(at+rt)),Ze-Math.cos(Y)*(at+rt),qe+.0016),K.push(...dt),G.push(Re>0?20:21,0)}for(let q=0;q<96;q++)for(let Y=0;Y<4;Y++){let j=R+q*5+Y;k[j*3+1]<.701+.157*(Math.abs(k[j*3])-.547)&&te.push(j,j+1,j+5,j+1,j+6,j+5)}}let Z=new Ct;Z.setAttribute("position",new ct(k,3)),Z.setAttribute("color",new ct(K,3)),Z.setAttribute("_part",new ct(G,2)),Z.setIndex(te);let ke=new Xt({vertexColors:!0,toneMapped:!1});H("lamp",{m:ke});let ze=new Xe(Z,ke);return l.add(ze),ze})(),Fe=[-1,1].map(k=>{let K=new Xe(new jt(2.3,1.5),new At({uniforms:{..._,uGlow:{value:1},uSide:{value:k}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Pn,side:Nt,vertexShader:"varying vec2 q; varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; q = position.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 q; varying vec3 vSpot; uniform float uGlow, uSide, uFrame; uniform vec4 uWindow; uniform vec2 uFoot;
        ${hd}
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
        }`}));return K.position.set(k*.63,.67,1.84),K.renderOrder=3,l.add(K),K});{let k=document.createElement("canvas");k.width=1040,k.height=224;let K=k.getContext("2d");K.fillStyle="#08090b",K.fillRect(0,0,1040,224),K.strokeStyle="#8d9198",K.lineWidth=6,K.beginPath(),K.roundRect(12,12,1016,200,20),K.stroke(),K.fillStyle="#e9ebee",K.font="600 138px 'Space Grotesk', 'Inter', sans-serif",K.textAlign="center",K.textBaseline="middle";let G="ROSHAN",te=22,ae=[...G].map(Re=>K.measureText(Re).width+te),Se=520-(ae.reduce((Re,Ne)=>Re+Ne)-te)/2;[...G].forEach((Re,Ne)=>{K.fillText(Re,Se+(ae[Ne]-te)/2,120),Se+=ae[Ne]});let Z=new ai(k);Z.colorSpace=Jt,Z.anisotropy=8;let ke=new jt(.52,.112).rotateY(Math.PI).rotateX(.27).translate(0,.838,-2.424);ke.setAttribute("_part",new ct(new Array(ke.attributes.position.count).fill(0).flatMap(()=>[4,0]),2));let ze=new Xe(ke,ud(S(16777215,.35,0,{map:Z}),_,"body"));l.add(ze)}let tt=[-1,1].map(k=>{let K=new Xe(new jt(1.7,.9),new At({uniforms:{uGlow:{value:0},uSide:{value:k}},depthWrite:!1,depthTest:!1,transparent:!0,blending:Pn,side:Nt,vertexShader:"varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`varying vec2 q; uniform float uGlow, uSide;
        void main() {
          vec2 p = vec2(q.x * uSide, q.y); vec2 a = vec2(-0.17, -0.012), b = vec2(0.14, 0.008), l = b - a;
          float d = length(p - a - l * clamp(dot(p - a, l) / dot(l, l), 0.0, 1.0));
          float edge = smoothstep(1.0, 0.4, length(q / vec2(0.85, 0.45)));
          gl_FragColor = vec4((vec3(1.0, 0.07, 0.04) * exp(-d / 0.03) * 0.3 + vec3(0.9, 0.05, 0.035) * exp(-d / 0.12) * 0.26) * edge * uGlow, 1.0);
        }`}));return K.position.set(k*.6,.865,-2.36),K.renderOrder=3,l.add(K),K}),De=new nn,P=new an(4,4,{generateMipmaps:!0,minFilter:_n,colorSpace:Jt});P.isXRRenderTarget=!0;let T=(()=>{let K=new Uint8Array(262144),G=(ke,ze)=>{let Re=(Ne,Ze)=>{let qe=Math.sin(Ne%ke*127.1+Ze%ke*311.7+ze)*43758.5453;return qe-Math.floor(qe)};return(Ne,Ze)=>{let qe=Ne*ke/256,et=Ze*ke/256,ht=Math.floor(qe),Et=Math.floor(et),R=St(0,1,qe-ht),W=St(0,1,et-Et);return un(un(Re(ht,Et),Re(ht+1,Et),R),un(Re(ht,Et+1),Re(ht+1,Et+1),R),W)}},te=G(14,1),ae=G(38,2),Se=G(32,3);for(let ke=0,ze=0;ke<256;ke++)for(let Re=0;Re<256;Re++,ze+=4)K[ze]=255*St(.22,.72,.65*te(Re,ke)+.35*ae(Re,ke)),K[ze+1]=255*Se(Re,ke),K[ze+3]=255;let Z=new tr(K,256,256);return Z.wrapS=Z.wrapT=ri,Z.magFilter=wn,Z.minFilter=_n,Z.generateMipmaps=!0,Z.needsUpdate=!0,Z})(),Q=(()=>{let k=new Xe(new jt(40,40),new At({uniforms:{..._,uLight:{value:0},uPool:{value:P.texture},uClouds:{value:T},uSize:{value:new be(1,1)},uFocal:{value:1},uClear:{value:1},uSound:{value:0},uTime:{value:0},uTail:{value:0}},depthWrite:!1,transparent:!0,blending:Pn,vertexShader:"varying vec3 vSpot; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vSpot = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 vSpot; uniform float uLight, uFocal, uFrame, uClear, uSound, uTime, uTail; uniform sampler2D uPool, uClouds; uniform vec2 uSize, uFoot; uniform vec4 uBeam, uWindow, uAir;
        ${hd}
        ${Km}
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
          float near = smoothstep(0.40, 0.24, ${(Nr.at.y-cd).toFixed(5)} / max(0.1, ${Nr.at.z.toFixed(5)} - g.y));
          float end = smoothstep(17.0, 8.0, length(g)) * mix(smoothstep(0.0, 0.17, gl_FragCoord.y / uSize.y), near, uFrame);
          gl_FragColor = vec4((o * end * mix(1.0, theFrame(), uFrame)) * SCREEN + grain() * end, 1.0);
        }`}));return k.rotation.x=-Math.PI/2,k.position.y=cd,k.renderOrder=-1,l.add(k),k})(),de=Wm(_.uAir,T);l.add(de);function we(k){if(!Q.visible)return;let G=u.matrixWorld.elements,te=De.matrix.elements;for(let Re=0;Re<4;Re++)for(let Ne=0;Ne<4;Ne++)te[Re*4+Ne]=G[Re*4+Ne]*(Ne===1?-1:1)*(Re===0?-1:1);te[13]+=2*cd,De.matrixAutoUpdate=!1,De.matrixWorldNeedsUpdate=!0,De.near=u.near,De.far=u.far,De.projectionMatrix.copy(u.projectionMatrix),De.projectionMatrix.elements[8]*=-1,De.projectionMatrixInverse.copy(De.projectionMatrix).invert();let ae=.5,Se=Math.max(4,Math.round(x*y*ae)),Z=Math.max(4,Math.round(b*y*ae));(P.width!==Se||P.height!==Z)&&P.setSize(Se,Z),Q.material.uniforms.uSize.value.set(x*y,b*y),Q.material.uniforms.uFocal.value=We*y*ae;let ke=_.uFrame.value,ze=[Q,ge,...L].filter(Re=>Re.visible);_.uFrame.value=0;for(let Re of ze)Re.visible=!1;c.setRenderTarget(P),c.clear(),c.render(l,De),c.setRenderTarget(null),_.uFrame.value=ke;for(let Re of ze)Re.visible=!0}let ge=(()=>{let k=new Xe(new jt(60,14),new At({uniforms:{uLight:{value:0}},depthWrite:!1,transparent:!0,blending:Pn,vertexShader:"varying vec2 g; void main() { vec4 p = modelMatrix * vec4(position, 1.0); g = p.xy; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec2 g; uniform float uLight;
        void main() {
          float up = g.y - 0.6;
          float haze = exp(-abs(up) * (up > 0.0 ? 0.62 : 2.0)) * exp(-g.x * g.x * 0.012);
          gl_FragColor = vec4(vec3(0.052, 0.066, 0.098) * haze * uLight, 1.0);
        }`}));return k.rotation.y=Math.PI,k.position.set(0,6,9),k.renderOrder=-2,l.add(k),k})(),ee=new Mt;function oe(){let{w:k,h:K}=Tl,G=(ke,ze,Re,Ne)=>{let Ze=new Aa,qe=ke/2,et=ze/2,ht=Re;return Ze.moveTo(-qe+ht,-et),Ze.lineTo(qe-ht,-et),Ze.absarc(qe-ht,-et+ht,ht,-Math.PI/2,0),Ze.lineTo(qe,et-ht),Ze.absarc(qe-ht,et-ht,ht,0,Math.PI/2),Ze.lineTo(-qe+ht,et),Ze.absarc(-qe+ht,et-ht,ht,Math.PI/2,Math.PI),Ze.lineTo(-qe,-et+ht),Ze.absarc(-qe+ht,-et+ht,ht,Math.PI,Math.PI*1.5),Ne?new Kc(Ze,{depth:Ne,bevelThickness:.0016,bevelSize:.0016,bevelSegments:3,curveSegments:10}):new Zc(Ze,10)},te=(ke,ze,Re)=>{let Ne=new Xe(ke,ze);return Ne.position.z=Re,ee.add(Ne),Ne},ae=H("cabin",{rim:S(6184542,.4,1),glass:S(131586,.3)});te(G(k+.022,K+.022,.011,.012),ae.rim,-.014),te(G(k+.018,K+.018,.0095),ae.glass,4e-4),te(G(.27,.05,.004,.006),le.gloss,-.02).position.y=-K/2-.022;let Se=new ai(n);Se.colorSpace=Jt,Se.anisotropy=4;let Z=H("screen",{picture:new Xt({map:Se,toneMapped:!1})});te(new jt(k,K),Z.picture,.0012).name="picture",ee.position.copy(Tl.at),ee.rotation.set(-Tl.lean,Math.PI-Tl.turn,0,"YXZ"),l.add(ee)}let se=!1,ce=()=>Math.min(devicePixelRatio||1,r?E?Math.max(1.75,Math.min(2.25,Math.sqrt(24e5/(x*b)))):1.75:2);function $(){let k=devicePixelRatio||1;return A?Math.min(k,r?1.75:2)*.7:w&&E?Math.max(ce(),Math.min(k,3,Math.sqrt(4e6/(x*b)))):ce()}function ue(){se=!1,ye=null,x=Math.max(1,e.viewport.width),b=Math.max(1,e.viewport.height),y=$(),c.setPixelRatio(y),c.setSize(x,b,!1),p=!0,xe()}function Je(k){ye||J();let K=ve(k);w=K>(w?.83:.86)||K<(w?.07:.05),Math.abs($()-y)>.01&&(y=$(),c.setPixelRatio(y),p=!0)}function nt(k){if(!ye.rest){let K=ye.soft[Ae],G=Ae;for(;G>.95*Ae&&ye.soft[G-1].every((te,ae)=>Math.abs(te-K[ae])<(ae>6?.01:1e-5));)G--;ye.rest=Math.max(G/Ae,.992)}return ve(k)>=ye.rest}function Ue(k,K,G){if(!e.source||!e.target)return;ye||J();let te=K??ve(k);N(te),G?.(u),Ie(te),we(te),c.render(l,u);let ae=c.getContext();ae.colorMask(!1,!1,!1,!0),ae.clearColor(0,0,0,0),ae.clear(ae.COLOR_BUFFER_BIT),ae.colorMask(!0,!0,!0,!0),c.state.reset(),c.setClearColor(0,0)}let Qe=0,Ge=0,$e=0,B=0,Oe="",he=!1,Ee=-1e9,Ke=0;function Ye(){if(he)return;he=!0;let k=[],K=0,G=te=>{if(d||!f||h){he=!1;return}if(K&&k.push(te-K),K=te,k.length<9){requestAnimationFrame(G);return}let ae=Oe;he=!1,Oe="",k.sort((Se,Z)=>Se-Z)[4]<26?(E=!1,ae!=="close"&&(A=1),ue()):Ee=te,xt()&&xe()};requestAnimationFrame(G)}let xt=()=>C>.004||D>.004;function Te(k){if(d=0,!f||!g||h)return;let K=v,G=K?k-K:16,te=Math.min(64,G||16);v=k,A||(Ge++,$e+=G,G>30&&Qe++,$e>700&&Ge>5&&(Qe>Ge/2&&(Oe||(Oe=y>Math.min(devicePixelRatio||1,r?1.75:2)+.01?"close":"all")),Ge=Qe=$e=0));let ae=e.progress,Se=15,Z=te/1e3,ke=m-ae,ze=Math.exp(-Se*Z),Re=(B+Se*ke)*Z,Ne=ae+(ke+Re)*ze;B=(B-Se*Re)*ze,(Math.abs(ke)>.5||(Ne-ae)*ke<=0||Math.abs(Ne-ae)<4e-4&&Math.abs(B)<.02)&&(Ne=ae,B=0);let Ze=Ne!==m;m=Ne,Je(m);let qe=xt();qe&&(U+=te/1e3,O+=te/1e3*ie(ve(m))/34),(Ze||p||qe)&&((p||qe||!nt(m)||!nt(Ke))&&(p=!1,Ue(m),Ke=m),s?.(m)),m!==e.progress||xt()&&!(Oe&&!he&&k-Ee>2e4)?d=requestAnimationFrame(Te):(v=0,Ge=Qe=$e=0,Oe&&Ye())}function xe(){f&&g&&!d&&!h&&(d=requestAnimationFrame(Te))}let X=(async()=>{l.environment=le.glass.envMap=Xm(c,S_,.012);let k=Xm(c,T_,.04,.02);await o();let K=await new Promise((te,ae)=>new dr().setMeshoptDecoder(Dm).parse(t,"",te,ae));if(h)return;K.scene.updateMatrixWorld(!0),K.scene.traverse(te=>{if(!te.isMesh)return;let ae=[te.name,te.parent?.name].find(Re=>Re==="logo"||le[Re]),{map:Se,normalMap:Z}=te.material;if(ae==="logo")te.material=ud(S(16777215,.35,0,{map:Se}),_,"logo");else{te.material=le[ae]||le.trim;for(let Re of[Se,Z])Re&&(Re.anisotropy=8);Se&&(te.material.map=Se),Z&&(te.material.normalMap=Z)}(ae==="symbols"||ae==="stitch")&&(te.renderOrder=1),ae==="glass"&&(te.renderOrder=2);let ke=te.geometry.attributes.position,ze=Math.max(1,Math.floor(ke.count/14));if(ke.count>300)for(let Re=0;Re<ke.count;Re+=ze)me.push(Qt(0,0,0).fromBufferAttribute(ke,Re).applyMatrix4(te.matrixWorld))}),l.add(K.scene),K.scene.traverse(te=>{te.isMesh&&Object.values(re).includes(te.material)&&L.push(te)});let G=new Xt({color:0});for(let[te,ae,Se,Z,ke]of[[0,.45,1.74,.92,.56],[-.64,.33,1.76,.36,.34],[.64,.33,1.76,.36,.34]]){let ze=new Xe(new jt(Z,ke),G);ze.position.set(te,ae,Se),l.add(ze)}for(let[te,ae]of[[1.3,3.9],[1.5,3.3]]){let Se=new Xe(new jt(te,ae),G);Se.rotation.x=Math.PI/2,Se.position.set(0,.2,0),l.add(Se)}L.push(ee),oe(),l.traverse(te=>{let ae=te.material;ae?.isMeshStandardMaterial&&(Object.values(re).includes(ae)||te.parent===ee)&&(ae.envMap=k,ae.envMapIntensity=1.45)}),await o(),ue(),await c.compileAsync(l,u),!h&&(await o(!0),Ue(.5),Ue(0),g=!0,xe())})();return X.catch(k=>{h||a?.(k)}),{ready:X,resize:ue,wake:xe,get shown(){return m},get place(){return ye||J(),ve(m)},when(k){ye||J();let K=0,G=1;for(let te=0;te<18;te++){let ae=(K+G)/2;ve(ae)<k?K=ae:G=ae}return(K+G)/2},moments:Ym,wind:ie,laid:k=>[0,1,2,3,4].map(K=>St(Al[0]+.009*K+.012,Al[1]+.0085*K,k)),snap(k){m=k,B=0,p=!0,xe()},setActive(k){if(k===f){k&&xe();return}f=k,k?(se&&ue(),p=!0,v=0,xe()):d&&(cancelAnimationFrame(d),d=0)},release(){f||se||(se=!0,c.setSize(1,1,!1))},draw:Ue,stand(k){ye||J(),N(k),Ie(k)},scene:l,camera:u,screen:ee,indoors:L,uniforms:_,stats:()=>({q:m,dpr:y,slow:A,triangles:c.info.render.triangles,calls:c.info.render.calls}),dispose(){h||(h=!0,d&&cancelAnimationFrame(d),l.traverse(k=>{k.geometry?.dispose();for(let K of[].concat(k.material||[]))K.map?.dispose(),K.dispose()}),P.dispose(),T.dispose(),l.environment?.dispose(),c.dispose(),c.forceContextLoss())}}}var A_=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,R_=`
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
  }`,C_=`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, -1.0)).rgb
           + texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tDiffuse, vUv + uTexel * vec2(1.0, 1.0)).rgb;
    gl_FragColor = vec4(c * 0.25, 1.0);
  }`,P_=`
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
  }`,I_=`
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
  }`,L_=`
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
  }`,Ha=(i,e)=>new At({vertexShader:A_,fragmentShader:i,uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1});function Cl(i){let e=w=>new an(4,4,{type:Sn,depthBuffer:w}),t=new Map,n=[4,4],r=w=>{if(!t.has(w)){let S=e(!0);S.samples=w,S.setSize(n[0],n[1]),t.set(w,S)}return t.get(w)},s=r(0),a=[e(!1),e(!1)],o=[e(!1),e(!1)],c=new an(4,4,{depthBuffer:!1}),l=Ha(R_,{tDiffuse:{value:s.texture},uTexel:{value:new be},uThreshold:{value:1}}),u=Ha(C_,{tDiffuse:{value:null},uTexel:{value:new be}}),h=Ha(P_,{tDiffuse:{value:null},uDir:{value:new be}}),f=Ha(I_,{tDiffuse:{value:s.texture},tNear:{value:a[0].texture},tFar:{value:o[0].texture},uNear:{value:0},uFar:{value:0},uVig:{value:0},uGrain:{value:0},uLine:{value:new _t},uGlow:{value:new be(1,0)},uSize:{value:new be(1,1)},uBlack:{value:new F}});f.defines={ACES_FILMIC_TONE_MAPPING:""},qt.getTransfer(i.outputColorSpace)===sn&&(f.defines.SRGB_TRANSFER="");let d=Ha("uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = texture2D(tDiffuse, vUv); }",{tDiffuse:{value:null}}),m=Ha(L_,{tDiffuse:{value:c.texture},uTexel:{value:new be}}),v=new is(l),g=!0,p=!0,x=0,b=()=>{let[w,S]=g?n:[4,4];(c.width!==w||c.height!==S)&&c.setSize(w,S)},y=(w,S)=>{v.material=w,i.setRenderTarget(S),v.render(i)},A=([w,S])=>{h.uniforms.uDir.value.set(1/w.width,0),h.uniforms.tDiffuse.value=w.texture,y(h,S),h.uniforms.uDir.value.set(0,1/w.height),h.uniforms.tDiffuse.value=S.texture,y(h,w)},E=f.uniforms;return{uniforms:E,setGlow(w,S,M){l.uniforms.uThreshold.value=M;let _=I=>I+(1.2-2*I)*S;E.uNear.value=w*(_(1)+_(.8)),E.uFar.value=w*(_(.6)+_(.4)+_(.2)),p=w>.001},render(w,S,M=null){if(i.setRenderTarget(s),M){let[_,I]=n,[L,C,D,U]=M.box;i.clear(),i.autoClear=!1,s.scissor.set(Math.floor(L*_),Math.floor(C*I),Math.ceil(D*_)+1,Math.ceil(U*I)+1),s.scissorTest=!0,i.setRenderTarget(s),i.render(w,S),s.scissor.set(0,0,_,I),s.scissorTest=!1,i.setRenderTarget(s),i.clearDepth(),M.first(),i.render(M.scene,M.camera),i.autoClear=!0}else i.render(w,S);p?(l.uniforms.uTexel.value.set(1/s.width,1/s.height),y(l,a[0]),A(a),u.uniforms.tDiffuse.value=a[0].texture,u.uniforms.uTexel.value.set(1/a[0].width,1/a[0].height),y(u,o[0]),A(o),A(o)):E.uNear.value=E.uFar.value=0,y(f,g?c:null),g&&y(m,null)},keep(w,S,M){i.setRenderTarget(s),i.render(w,S),d.uniforms.tDiffuse.value=s.texture,y(d,M)},setSize(w,S,M){let _=Math.max(1,Math.round(w*M)),I=Math.max(1,Math.round(S*M));n=[_,I],t.forEach(L=>L.setSize(_,I)),a.forEach(L=>L.setSize(Math.max(2,Math.round(_/4)),Math.max(2,Math.round(I/4)))),o.forEach(L=>L.setSize(Math.max(2,Math.round(_/16)),Math.max(2,Math.round(I/16)))),g=x===0,b(),m.uniforms.uTexel.value.set(1/_,1/I)},programs:()=>[[l,!1],[u,!1],[h,!1],[d,!1],[f,!1],[f,!0],[m,!0]],setSamples(w){if(w===x)return;let S=x,M=t.get(S);x=w,s=r(w),l.uniforms.tDiffuse.value=f.uniforms.tDiffuse.value=s.texture,g=x===0,b(),M&&(t.delete(S),M.dispose())},dispose(){t.forEach(w=>w.dispose()),t.clear(),[...a,...o,c].forEach(w=>w.dispose()),[l,u,h,d,f,m].forEach(w=>w.dispose()),v.dispose()}}}var os=class extends mn{constructor(){super();let e=new si;e.deleteAttribute("uv");let t=new zn({side:fn}),n=new zn,r=new zi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Xe(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Xe(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Xe(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xe(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xe(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Xe(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Xe(e,Va(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Xe(e,Va(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new Xe(e,Va(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new Xe(e,Va(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let g=new Xe(e,Va(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new Xe(e,Va(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Va(i){let e=new Xt;return e.color.setScalar(i),e}var fd=new WeakMap;function Ga(i){if(fd.has(i))return fd.get(i);let e=F_(i);return fd.set(i,e),e}function F_(i){let e=new DataView(i),t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,20,t))),r=n.extensions&&n.extensions.RM_packed;if(!r)return i;let s=28+t,a=new Uint8Array(i,s+n.bufferViews[r.view].byteOffset,n.bufferViews[r.view].byteLength),o=r.vertices,c=r.triangles,l=0,u=H=>{let re=a.subarray(l,l+H);return l+=H,re},h=u(c),f=u(r.refs),d=u(r.refs),m=r.widths.map(H=>Array.from({length:H},()=>u(o))),v=new Uint16Array(c*3),g=r.widths.map(()=>new Int32Array(o)),p=0,x=0;for(let H=0;H<c;H++){let re=h[H],Pe=re!==255,Me=H*3,V=-1;if(Pe){let ne=(H-1-Math.floor(re/3))*3,pe=re%3;v[Me]=v[ne+(pe+1)%3],v[Me+1]=v[ne+pe],V=v[ne+(pe+2)%3]}for(let ne=Pe?2:0;ne<3;ne++){let pe=f[x]|d[x]<<8;if(x++,pe){v[Me+ne]=p-pe;continue}let fe=ne>=1?v[Me]:p-1,Ae=ne===2?v[Me+1]:-1;for(let me=0;me<7;me++){let ye=g[me],We=m[me],J=We[0][p]|We[1][p]<<8;We.length>2&&(J|=We[2][p]<<16);let ve=J&1?-(J+1>>1):J>>1,N=fe<0?0:Ae<0?ye[fe]:Pe&&me!==3&&me!==4?ye[fe]+ye[Ae]-ye[V]:ye[fe]+ye[Ae]>>1;ye[p]=N+ve}v[Me+ne]=p++}}let b=n.images.map(H=>n.bufferViews[H.bufferView]),y=H=>H+3&-4,A=[o*12,o*12,o*8,c*6,...b.map(H=>H.byteLength)],E=0,w=A.map(H=>{let re={buffer:0,byteOffset:E,byteLength:H};return E+=y(H),re}),S={...n,bufferViews:w,buffers:[{byteLength:E}],images:n.images.map((H,re)=>({...H,bufferView:4+re})),accessors:[{bufferView:0,componentType:5126,count:o,type:"VEC3",min:r.min,max:r.max},{bufferView:1,componentType:5126,count:o,type:"VEC3"},{bufferView:2,componentType:5126,count:o,type:"VEC2"},{bufferView:3,componentType:5123,count:c*3,type:"SCALAR"}],meshes:[{...n.meshes[0],primitives:[{...n.meshes[0].primitives[0],attributes:{POSITION:0,NORMAL:1,TEXCOORD_0:2},indices:3}]}]};delete S.extensions,delete S.extensionsUsed,delete S.extensionsRequired;let M=new TextEncoder().encode(JSON.stringify(S)),_=y(M.length),I=new ArrayBuffer(28+_+E),L=new DataView(I),C=28+_;new Uint8Array(I,20,_).fill(32),new Uint8Array(I,20).set(M),[1179937895,2,I.byteLength,_,1313821514].forEach((H,re)=>L.setUint32(re*4,H,!0)),L.setUint32(20+_,E,!0),L.setUint32(24+_,5130562,!0);let D=new Float32Array(I,C+w[0].byteOffset,o*3),U=new Float32Array(I,C+w[1].byteOffset,o*3),O=new Float32Array(I,C+w[2].byteOffset,o*2),ie=r.size/(2**r.bits.p-1),z=2/(2**r.bits.n-1),le=1/(2**r.bits.u-1);for(let H=0;H<o;H++){D[H*3]=r.lo[0]+g[0][H]*ie,D[H*3+1]=r.lo[1]+g[1][H]*ie,D[H*3+2]=r.lo[2]+g[2][H]*ie;let re=g[3][H]*z-1,Pe=g[4][H]*z-1,Me=1-Math.abs(re)-Math.abs(Pe);if(Me<0){let ne=(1-Math.abs(Pe))*(re>=0?1:-1);Pe=(1-Math.abs(re))*(Pe>=0?1:-1),re=ne}let V=Math.hypot(re,Pe,Me)||1;U[H*3]=re/V,U[H*3+1]=Pe/V,U[H*3+2]=Me/V,O[H*2]=g[5][H]*le,O[H*2+1]=g[6][H]*le}return new Uint16Array(I,C+w[3].byteOffset,c*3).set(v),b.forEach((H,re)=>new Uint8Array(I,C+w[4+re].byteOffset,H.byteLength).set(new Uint8Array(i,s+H.byteOffset,H.byteLength))),I}var ks=(i,e,t)=>new F(i,e,t);function Go(){let i=()=>[ks(0,0,0),ks(0,0,0),ks(0,0,0)],e={lC:{value:i()},lU:{value:i()},lV:{value:i()},lE:{value:i()},uRoom:{value:1},uFade:{value:0}},t={uMid:{value:new _t(0,0,1,1)},uWall:{value:0},uPx:{value:new be(1,1)}},n=ks(0,0,0),r=ks(0,0,0),s=ks(0,1,0),a=ks(0,0,1);return{U:e,wall:t,set(o,c,l,u,h,f,d,m){let v=e.lC.value[o].copy(c),g=n.copy(l).sub(v).normalize(),p=r.crossVectors(m||(Math.abs(g.y)>.98?a:s),g).normalize();e.lV.value[o].crossVectors(g,p).multiplyScalar(h/2),e.lU.value[o].copy(p).multiplyScalar(u/2),e.lE.value[o].set(f[0],f[1],f[2]).multiplyScalar(d)}}}var Jm=`
uniform vec4 uMid; uniform float uWall; uniform vec2 uPx;
vec3 wall() { vec2 d = (gl_FragCoord.xy / uPx * 2.0 - 1.0 - uMid.xy) * uMid.zw; return vec3(0.0160, 0.0172, 0.0205) * uWall * exp(-dot(d, d)); }
`,rr=`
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
`;var cs=.15,Pl=.0011,Vi=.012,Il=-Math.PI/2,dd=.0042,D_=Math.PI*2,N_=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646);function U_(i){let e=[],t=Math.asin(dd/cs)*1.12;for(let o=0;o<=i;o++){let c=Il+t+(D_-2*t)*(o/i);e.push([Math.cos(c)*cs,Math.sin(c)*cs])}let n=Math.cos(Il)*cs,r=Math.sin(Il)*cs,s=Il-Math.PI/2,a=9;for(let o=1;o<a;o++){let c=s-Math.PI*(o/a);e.push([n+Math.cos(c)*dd,r+Math.sin(c)*dd])}return e}async function O_(i,e){let t=document.createElement("canvas");t.width=t.height=i;let n=t.getContext("2d",{alpha:!1}),r=N_(4211),s=(L,C,D)=>{n.fillStyle=`rgb(${L*255|0},${C*255|0},${D*255|0})`},a=(L,C,D,U)=>{let O=Math.round(L*i),ie=Math.round(C*i);n.fillRect(O,ie,Math.max(1,Math.round((L+D)*i)-O),Math.max(1,Math.round((C+U)*i)-ie))};s(.24,.5,0),n.fillRect(0,0,i,i);let o=.011;s(.62,.62,0),a(o,o,1-2*o,1-2*o),s(.2,.45,.35),a(o+.004,o+.004,1-2*o-.008,1-2*o-.008);for(let L=0;L<2;L++)for(let C=0;C<62;C++){let D=.036+(C+.5*L)*.015,U=.0205+L*.0135,O=.0088;D>.955||(s(.86+.1*r(),.1,.05),a(D,U,O,O),a(D,1-U-O,O,O),a(U,D,O,O),a(1-U-O,D,O,O))}await e();let c=(L,C,D,U,O,ie,z,le,H=.6)=>{s(.16,z,le*.6),a(L,C,D,U);let re=D/O,Pe=U/ie,Me=Math.min(re,Pe)*.07;for(let V=0;V<ie;V++)for(let ne=0;ne<O;ne++){let pe=H*(.94+.12*r()),fe=L+ne*re+Me,Ae=C+V*Pe+Me,me=re-2*Me,ye=Pe-2*Me;s(pe,z,le),a(fe,Ae,me,ye),s(pe*.55,z+.06,le),me>ye?a(fe+me*.485,Ae,me*.03,ye):a(fe,Ae+ye*.485,me,ye*.03),s(pe*.8,z,le);for(let We=1;We<4;We++)me>ye?a(fe+me*We/4-4e-4,Ae,8e-4,ye):a(fe,Ae+ye*We/4-4e-4,me,8e-4)}},l=(L,C,D,U,O,ie,z=.36)=>{s(z*.8,O,ie),a(L,C,D,U);let le=Math.max(4,Math.round(U/.0032)),H=U/le,re=[r()*9,r()*9,14+r()*16,10+r()*18];for(let Pe=0;Pe<le;Pe++)for(let Me=L;Me<L+D-8e-4;){let V=Math.min(L+D-Me,.0014+r()*r()*.012),ne=C+Pe*H,pe=.5+.5*Math.sin(Me*re[2]*3+re[0])*Math.sin(ne*re[3]*3+re[1]);s(z*(.5+.6*r()+.45*pe),O+.12*(pe-.5),ie*(.7+.3*pe)),a(Me,ne,V*.94,H*.86),Me+=V}},u=.056,h=.944,f=h-u;s(.13,.5,.3),a(u-.004,u-.004,f+.008,f+.008);for(let L of[u,h-.05])for(let C=0;C<8;C++){let D=u+C*f/8;l(L,D+.002,.03,f/8-.004,.72,.75,.5),c(L+(L<.5?.032:-0),D+.002,.016,f/8-.004,1,6,.3,.9,.7)}await e();let d=u+.058,m=h-.058,v=m-d,g=.232,p=(v-.018)/4;for(let L=0;L<4;L++){let C=d+L*(p+.006),D=u,U=(O,ie,z,le,H,...re)=>O(C+ie*p,D+z*g,le*p,H*g,...re);U(l,0,0,.44,.4,.42,.55,.42),U(l,.46,0,.54,.24,.56,.5,.38),U(c,.46,.26,.26,.3,2,5,.22,.85,.54),U(l,.74,.26,.26,.3,.38,.6,.4),U(c,0,.42,.44,.14,5,1,.26,.8,.52),U(c,0,.58,1,.42,7,5,.12,.95,.6),await e()}let x=u+g+.01,b=.118;c(d,x,v*.485,b,14,5,.05,1,.64),c(d+v*.515,x,v*.485,b,14,5,.05,1,.64),l(d+v*.488,x,v*.024,b,.6,.3,.5),await e();let y=x+b+.01,A=h-y,E=d+v*.56,w=(m-E-.006)/2,S=A/5;for(let L=0;L<5;L++)for(let C=0;C<2;C++){let D=E+C*(w+.006),U=y+L*S;l(D,U,w*.62,S-.005,.86,.4,.42),c(D+w*.64,U,w*.36,S-.005,3,6,.94,.75,.52)}await e();let M=v*.55/7;for(let L=0;L<3;L++)for(let C=0;C<7;C++)c(d+C*M,h-(L+1)*M,M*.95,M*.95,5,5,.34,.65,.5);await e();let _=(L,C,D,U,O)=>{if(!O||Math.max(D,U)<.05){let z=r(),le=.002;if(z<.36)c(L+le,C+le,D-2*le,U-2*le,Math.max(1,Math.round(D/.022)),Math.max(1,Math.round(U/.018)),r(),.6+.4*r(),.44+.16*r());else if(z<.92)l(L+le,C+le,D-2*le,U-2*le,r(),.3+.5*r(),.3+.16*r());else{s(.4,.6,.1),a(L+le,C+le,D-2*le,U-2*le),s(.66,.2,.1);for(let H=0;H<6;H++)a(L+D*(.1+H*.14),C+U*.15,D*.08,U*.7)}return}let ie=.32+.36*r();D>U?(_(L,C,D*ie,U,O-1),_(L+D*ie,C,D*(1-ie),U,O-1)):(_(L,C,D,U*ie,O-1),_(L,C+U*ie,D,U*(1-ie),O-1))};_(d,y,v*.55,A-3*M-.004,5),await e(),n.globalAlpha=.16,s(.75,.25,.4);for(let L=0;L<34;L++)a(u+L*f/34,u,.0011,f);for(let L=0;L<34;L++)a(u,u+L*f/34,f,.0011);n.globalAlpha=1;let I=new ai(t);return I.wrapS=I.wrapT=ri,I.anisotropy=8,I.generateMipmaps=!0,I.minFilter=_n,I}function k_(){let i=[0,0,0,0,0,-Pl],e=[0,0,1,0,0,-1],t=[0,1],n=[],r=U_(300),s=r.length,a=5e-4,o=(u,h,f,d,m,v,g)=>(i.push(u,h,f),e.push(d,m,v),t.push(g),t.length-1),c=r.map(([u,h])=>{let f=Math.hypot(u,h),d=u*(1-a/f),m=h*(1-a/f),v=u/cs,g=h/cs;return[o(d,m,0,0,0,1,0),o(d,m,-Pl,0,0,-1,1),o(d,m,0,v*.5,g*.5,.86,2),o(u,h,-Pl/2,v,g,0,2),o(d,m,-Pl,v*.5,g*.5,-.86,2)]});for(let u=0;u<s;u++){let h=c[u],f=c[(u+1)%s];n.push(0,h[0],f[0],1,f[1],h[1],h[2],h[3],f[2],f[2],h[3],f[3],h[3],h[4],f[3],f[3],h[4],f[4])}let l=new Ct;return l.setAttribute("position",new ct(i,3)),l.setAttribute("normal",new ct(e,3)),l.setAttribute("aKind",new ct(t,1)),l.setIndex(n),l}var z_=`
attribute float aKind;
varying vec3 vP, vN, vT, vO, vH;   // (vO: outwards from its middle; vH: where on the disc, and which kind of face)
void main() {
  vH = vec3(position.xy, aKind);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vT = mat3(modelMatrix) * vec3(1.0, 0.0, 0.0); vO = mat3(modelMatrix) * vec3(position.xy, 0.0);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,B_=`
${rr}
uniform sampler2D tChip; uniform float uBow, uLit, uDark;   // (uDark: 0 near its chips, 1 from where all of it is seen. Its edge is polished then, and past violet is black)
varying vec3 vP, vN, vT, vO, vH;
vec3 hump(vec3 x, vec3 y) { return clamp(1.0 - x * x - y, 0.0, 1.0); }
vec3 colour(float l) {   // (of light with waves this long, in thousandths of a millimetre)
  float w = clamp((l - 0.395) / 0.31, 0.0, 1.0);
  return mix(1.0, smoothstep(0.385, 0.415, l), uDark) * (hump(vec3(3.546, 2.932, 2.416) * (w - vec3(0.695, 0.492, 0.277)), vec3(0.023, 0.152, 0.526)) + hump(vec3(3.903, 3.212, 3.966) * (w - vec3(0.117, 0.868, 0.661)), vec3(0.849, 0.884, 0.739)));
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
  for (int m = 1; m <= 2; m++) {
    float q = d / float(m), z = wide * q * 0.5, w = z + all * q / len, x = u * q;
    vec3 white = vec3(0.42) * max(0.0, min(x + w, 0.705) - max(x - w, 0.395)) / w;
    s += mix(colour(x - z) + colour(x + z), white, smoothstep(0.05, 0.25, w - z)) * (m == 1 ? 0.5 : 0.24);
  }
  return lE[i] * s * exp(-off * off * 26.0) * c;
}
// its polished edge is round, and thinner than a pixel: each light draws one line there, as long as the light is wide, where the edge faces halfway to it
vec3 polished(vec3 v) {
  vec3 o = normalize(vO), t = normalize(cross(o, vN)), c = vec3(0.022);
  for (int i = 0; i < 3; i++) {
    vec3 l = lC[i] - vP; float d = length(l); vec3 h = normalize(l / d + v); float a = dot(h, t) / (0.05 + 0.35 * (length(lU[i]) + length(lV[i])) / d);
    c += lE[i] * exp(-a * a) * smoothstep(-0.02, 0.12, dot(h, o)) * 0.12;
  }
  return min(c, vec3(0.42));
}
void main() {
  vec3 v = normalize(cameraPosition - vP);
  vec3 n = normalize(vN), tx = normalize(vT), ty = cross(n, tx), c; int kind = int(vH.z + 0.5);
  if (kind == 0) {
    vec2 g = vH.xy / TILE + 0.5, gx = dFdx(g), gy = dFdy(g); float px = max(length(gx), length(gy));
    vec3 chip = textureGrad(tChip, g, gx, gy).rgb;
    // the finest lines, once the camera is near enough to tell them apart
    float far = length(vH.xy), rim = smoothstep(RADIUS - 0.0019, RADIUS - 0.0023, far);
    float fine = smoothstep(0.0011, 0.0003, px), rows = chip.b > 0.5 ? g.y : g.x;
    chip.r *= 1.0 + fine * 0.35 * (smoothstep(0.25, 0.4, abs(fract(rows * 640.0) - 0.5)) - 0.45) * step(0.3, chip.b);
    // (a disc this thin is never quite flat)
    vec3 nb = normalize(n + (tx * vH.x + ty * vH.y) / RADIUS * uBow);
    float cosv = max(0.0, dot(n, v)), F = 0.34 + 0.66 * pow(1.0 - cosv, 5.0);
    vec3 r = reflect(-v, nb);
    // what the polished silicon mirrors, tinted by the coats on it
    float tone = mix(0.62, chip.r, rim);
    vec3 film = 0.5 + 0.5 * cos(6.2832 * (chip.g * 1.7 * (0.75 + 0.25 * cosv) + vec3(0.02, 0.36, 0.70)));
    vec3 tint = mix(vec3(1.0), 0.55 + 0.75 * film, 0.62 * rim);
    c = mirrored(vP, r, vec2(0.03)) * F * (0.22 + 1.05 * tone) * tint;
    // and the rainbows: the memory's even fields have the strongest
    float dx = mix(1.05, 1.75, chip.b), dy = mix(1.35, 2.1, chip.g), power = 1.12 * rim * (0.12 + chip.b) * (0.25 + tone);
    vec3 pr = vec3(0.0);
    for (int i = 0; i < 3; i++) pr += rainbow(i, vP, nb, v, tx, ty, dx) + 0.8 * rainbow(i, vP, nb, v, ty, tx, dy);
    c += pr * power;
    // (a little of everything is scattered, so no chip is ever quite black)
    c += (falls(0, vP, n) * lE[0] + falls(1, vP, n) * lE[1]) * (0.014 + 0.05 * tone * tone) * mix(vec3(0.92, 0.95, 1.0), film, 0.35);
    // its rounded edge, a hair wide: drawn here as well, as wide as a pixel at least, so that it never breaks up into dots
    float hair = fwidth(far), edge = smoothstep(RADIUS - 0.0009 - hair * 2.2, RADIUS - 0.0008 - hair * 0.6, far);
    if (edge > 0.0) { vec3 o = normalize(n * 0.75 + (tx * vH.x + ty * vH.y) / far); // (never very bright: a dot of it would show as a white one)
      c = mix(min(c, mix(vec3(9.0), vec3(0.45), edge)), clamp((mirrored(vP, reflect(-v, o), vec2(0.30)) + 0.05) * 0.55, vec3(0.0), vec3(0.30)), edge); if (uDark > 0.0) c = mix(c, polished(v), edge * uDark); }
    c *= uLit;
  } else {
    vec3 al = kind == 2 ? vec3(0.42, 0.43, 0.45) : vec3(0.24, 0.245, 0.255), r = reflect(-v, n); float F = pow(1.0 - max(0.0, dot(n, v)), 5.0);
    c = mirrored(vP, r, vec2(kind == 2 ? 0.22 : 0.32)) * mix(al * 0.8, vec3(1.0), F * 0.5);
    if (kind == 2) c = mix(min(c + 0.02, vec3(0.30)), polished(v), uDark); else for (int i = 0; i < 3; i++) c += falls(i, vP, n) * lE[i] * al * 0.3;
    c *= uLit;
  }
  gl_FragColor = vec4(c, 1.0);
}`;async function Qm({studio:i,coarse:e,pause:t}){let n=await O_(e?1024:2048,t),r={...i.U,tChip:{value:n},uBow:{value:.035},uLit:{value:1},uDark:{value:0}},s=new At({uniforms:r,vertexShader:z_,fragmentShader:B_,side:Nt,defines:{TILE:Vi.toFixed(4),RADIUS:cs.toFixed(3)}}),a=new Xe(k_(),s);a.frustumCulled=a.matrixAutoUpdate=!1;function o(c){a.matrix.copy(c),a.matrixWorldNeedsUpdate=!0}return{mesh:a,U:r,place:o,mat:s}}var Gi=Math.PI*2,Wi=Math.PI/2,Wo=(i,e)=>{let t=e[1]-i[1],n=-(e[0]-i[0]),r=Math.hypot(t,n)||1;return[[i[0],i[1],t/r,n/r],[e[0],e[1],t/r,n/r]]},Wa=(i,e,t,n,r,s=5)=>Array.from({length:s+1},(a,o)=>{let c=n+(r-n)*(o/s);return[i+Math.cos(c)*t,e+Math.sin(c)*t,Math.cos(c),Math.sin(c)]}),qa=(i,e,t=0)=>[[t,i,1,0],[t,e,1,0]],Ll=(i,e)=>[.2,.4,.6,.8,1].map(t=>{let n=t*Wi;return[i*(1-Math.cos(n)),e-i+i*Math.sin(n),Math.cos(n),Math.sin(n)]});function Fl(){let i=[],e=[],t=[],n=[],r=(u,h,f,d,m,v,g)=>(i.push(u,h,f),e.push(d,m,v),t.push(g),i.length/3-1),s=(u,h,f=0,d=0,m=96)=>{let v=i.length/3;for(let[g,p,x,b]of u)for(let y=0;y<=m;y++){let A=y/m*Gi,E=Math.cos(A),w=Math.sin(A);r(f+E*g,p,d+w*g,E*x,b,w*x,h)}for(let g=0;g<u.length-1;g++)if(!(Math.abs(u[g][0]-u[g+1][0])+Math.abs(u[g][1]-u[g+1][1])<1e-7))for(let p=0;p<m;p++){let x=v+g*(m+1)+p,b=x+m+1;n.push(x,b,x+1,x+1,b,b+1)}},a=(u,h,f)=>{let d=i.length/3,m=u.length;for(let[p,x,b,y]of h)for(let[A,E,w,S]of u)r(A-w*p,x,E-S*p,w*b,y,S*b,f);for(let p=0;p<h.length-1;p++)for(let x=0;x<m;x++){let b=(x+1)%m,y=d+p*m+x,A=d+p*m+b,E=y+m,w=A+m;n.push(y,E,A,A,E,w)}let v=0,g=0;for(let[p,x]of u)v+=p/m,g+=x/m;for(let[p,x,b]of[[d+(h.length-1)*m,h[h.length-1][1],1],[d,h[0][1],-1]]){let y=[];for(let E=0;E<m;E++)y.push(r(i[(p+E)*3],x,i[(p+E)*3+2],0,b,0,f));let A=r(v,x,g,0,b,0,f);for(let E=0;E<m;E++)n.push(A,y[(E+1)%m],y[E])}};return{lathe:s,pull:a,slab:(u,h,f,d,m,v=0,g=0,p=8)=>{let x=[];for(let[b,y,A]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let E=0;E<=p;E++){let w=(A+E/p)*Wi,S=Math.cos(w),M=Math.sin(w);x.push([v+b*(u/2-f)+S*f,g+y*(h/2-f)+M*f,S,M])}a(x,d,m)},ribbon:(u,h,f,d)=>{let m=i.length/3;u.forEach(([v,g],p)=>{let x=u[Math.max(0,p-1)],b=u[Math.min(u.length-1,p+1)],y=Math.hypot(b[0]-x[0],b[1]-x[1])||1,A=-(b[1]-x[1])/y,E=(b[0]-x[0])/y;r(v,g,h,A,E,0,d),r(v,g,f,A,E,0,d)});for(let v=0;v<u.length-1;v++){let g=m+v*2;n.push(g,g+2,g+1,g+1,g+2,g+3)}},done:()=>{let u=new Ct;return u.setAttribute("position",new ct(i,3)),u.setAttribute("normal",new ct(e,3)),u.setAttribute("aKind",new ct(t,1)),u.setIndex(n),u}}}var ls=(i,e,t)=>new F(i,e,t),$m=i=>()=>(i=i*16807%2147483647,(i-1)/2147483646),pd="vec3(1.0, 0.93, 0.80)",H_=[[-.0316,.12389,-.036],[1e-4,.12592,0],[.0317,.1239,.036]],V_=-.0229,G_=.31,us=.069,zs=.0372,qi=[0,.0085],pr=.025,W_=[[-.0245,.0085],[.0245,.0085]],Xa=[[-.047,.007,.0185,.0235],[.047,.007,.0185,.0235]],eg=[-.032,0,.032];async function q_(i,e){let t=Math.round(i*zs/us),n=document.createElement("canvas");n.width=i,n.height=t;let r=n.getContext("2d",{alpha:!1}),s=$m(90211),a=i/(2*us),o=m=>(m+us)*a,c=m=>(zs-m)*a,l=(m,v)=>{r.fillStyle=r.strokeStyle=`rgb(${m*255|0},${v*255|0},0)`};l(0,.3),r.fillRect(0,0,i,t);for(let m=0;m<26;m++){l(0,.36+.12*s());let v=.006+s()*.024,g=.004+s()*.014;r.fillRect(o((s()-.5)*2*us),c((s()-.5)*2*zs),v*a,g*a)}await e();let u=(m,v,g,p,x,b,y=!1,A=.34)=>{l(A,.62),r.lineWidth=Math.max(1,b*.46*a),r.lineJoin="round";for(let E=0;E<x;E++){let w=(E-(x-1)/2)*b,S=[m,v],M=[g,p];y&&(S=[v,m],M=[p,g]);let _=M[0]-S[0],I=M[1]-S[1],L=Math.abs(I),C=Math.sign(_)||1,D=Math.sign(I)||1,U=(Math.abs(_)-L)/2;if(U<0)continue;let O=-C*D*w*.4142,ie=[[S[0],S[1]+w],[S[0]+C*U+O,S[1]+w],[S[0]+C*(U+L)+O,M[1]+w],[M[0],M[1]+w]];r.beginPath(),ie.forEach(([z,le],H)=>{let[re,Pe]=y?[le,z]:[z,le];H?r.lineTo(o(re),c(Pe)):r.moveTo(o(re),c(Pe))}),r.stroke();for(let[z,le]of[ie[0],ie[3]]){let[H,re]=y?[le,z]:[z,le];l(.95,.5),r.beginPath(),r.arc(o(H),c(re),Math.max(1.2,b*.42*a),0,Gi),r.fill(),l(A,.62)}}},h=pr/2;for(let m of[-1,1])u(m*(h-.001),.0125,m*.056,.0215,16,36e-5),u(m*(h-.001),.003,m*.06,-.0065,18,36e-5),u(m*(h-.001),.0085,m*.0185,.0085,26,4e-4),u(m*.004,qi[1]-h,m*.029,-.0135,14,36e-5,!1),u(m*.018,.018,m*.033,.0305,12,36e-5),u(-.005,m*.0075,-.013,m*.031,11,36e-5,!0),u(m*.034,-.0225,m*.056,-.0135,10,36e-5),u(m*.009,-.0235,m*.024,-.0225,9,36e-5),u(m*.046,-.006,m*.062,-.002,9,36e-5),await e();u(.0205,.006,.03,0,13,36e-5,!0),u(-.005,.0045,-.017,.001,13,36e-5,!0);for(let m=0;m<i*.42;m++){let v=(s()-.5)*2*us,g=(s()-.5)*2*zs,p=1e-4+s()*12e-5;l(.75,.5),r.beginPath(),r.arc(o(v),c(g),Math.max(.9,p*a),0,Gi),r.fill(),l(0,.2),r.beginPath(),r.arc(o(v),c(g),Math.max(.4,p*.45*a),0,Gi),r.fill()}await e();let f=(m,v,g,p,x,b,y=.6)=>{l(1,.5);for(let A=0;A<b;A++)for(let E=0;E<x;E++)r.fillRect(o(m+(E+(1-y)/2)*g/x),c(v-(A+(1-y)/2)*p/b),Math.max(1,g/x*y*a),Math.max(1,p/b*y*a))};for(let m of[-1,1])f(m*.015-.004,.0335,.008,.0016,14,1),f(m*.061-.0012,.001,.0024,.01,1,12),f(m*.047-.0035,-.0115,.007,.003,8,3),f(m*.0165-.003,-.0065,.006,.004,6,4);r.lineWidth=9e-4*a,l(1,.5);for(let[m,v,g,p]of Xa)r.strokeRect(o(m-g/2-4e-4),c(v+p/2+4e-4),(g+8e-4)*a,(p+8e-4)*a);for(let m of eg)r.beginPath(),r.arc(o(m),c(-.0168),.0074*a,Math.PI,Gi),r.arc(o(m),c(-.0276),.0074*a,0,Math.PI),r.closePath(),r.stroke();let d=new ai(n);return d.anisotropy=8,d}function X_(){let i=Fl(),{lathe:e,slab:t,pull:n,ribbon:r}=i,s=$m(5113),a=(h,f,d,m,v,g,p=3e-4,x=12e-5,b=3)=>t(d,m,p,[...qa(0,v-x),...Ll(x,v)],g,h,-f,b),o=[];for(let h=0;h<120;h++){let f=h/120*Gi,d=Math.cos(f),m=Math.sin(f),v=2/2.7,g=Math.sign(d)*Math.abs(d)**v*us,p=Math.sign(m)*Math.abs(m)**v*zs,x=Math.sign(d)*Math.abs(d)**(2-v)/us,b=Math.sign(m)*Math.abs(m)**(2-v)/zs,y=Math.hypot(x,b)||1;o.push([g,p,x/y,b/y])}n(o,[...qa(-.0012,-1e-4),[1e-4,0,.6,.8]],0),a(...qi,pr,pr,.001,9,6e-4);let c=pr/2+4e-4;for(let[h,f,d,m]of[[0,c,pr+.0024,8e-4],[0,-c,pr+.0024,8e-4],[c,0,8e-4,pr],[-c,0,8e-4,pr]])a(qi[0]+h,qi[1]+f,d,m,.0013,2,2e-4,1e-4,2);for(let[h,f]of W_)a(h,f,.0125,.015,.0011,1,2e-4);for(let[h,f,d,m]of Xa)a(h,f,d,m,.0022,2,.0012,5e-4,6);for(let[h,f,d,m]of[[-.033,.0275,.013,.0075],[.033,.0275,.013,.0075],[-.047,-.013,.0095,.007],[.047,-.013,.0095,.007],[0,.03,.01,.0055],[-.016,-.013,.006,.006],[.016,-.013,.006,.006]])a(h,f,d,m,9e-4,1,2e-4);for(let h=0;h<6;h++)a(-.01+h*.004,-.0083,.0031,.0031,.0017,6,5e-4,3e-4);for(let h of[-1,1]){a(h*.015,.0333,.011,.003,.0012,6,4e-4);for(let d=0;d<16;d++)for(let m of[.0327,.0339])a(h*.015-.0046+d*613e-6,m,3e-4,7e-4,.00145,3,5e-5,5e-5,1);a(h*.06,-.004,.0036,.012,.0013,6,4e-4);let f=[];for(let d=0;d<=14;d++){let m=d/14*Wi*1.15;f.push([h*(.0605+Math.sin(m)*.0085),.002-(1-Math.cos(m))*.0085])}f.push([h*.0705,-.023]),r([[h*.0585,.002],...f],-.001+2e-4,.0088,8)}for(let h of eg){t(.014,.0248,.007,[...qa(0,.0026),...Ll(6e-4,.0032)],6,h,.0222,10);for(let f of[-.0165,-.0279])e([...Wo([.0052,.003],[.0052,.006]),...Wa(.0047,.006,5e-4,0,Wi,4),...Wo([.0047,.0065],[.0036,.0065]),...Wo([.0036,.0065],[.0032,.0056])],2,h,-f,40),e(Wa(0,.0056-.006,.0068,.49*Math.PI,Math.PI/2,1).concat(Wo([.0034,.0057],[0,.0062])),5,h,-f,32)}let l=(h,f,d,m=.001,v=55e-5)=>{let g=m*.24,p=m-2*g,x=v*.95,b=(y,A,E,w)=>a(h+(d?0:y),f+(d?y:0),d?v:A,d?A:v,w,E,6e-5,5e-5,1);b(-(p+g)/2,g,7,x),b((p+g)/2,g,7,x),b(0,p,4,x*.94)};for(let h of[-1,1])for(let f=0;f<9;f++)Math.abs(f-4)<4&&l(h*(pr/2-.0014),qi[1]-.0088+f*.0022,!0),l(-.0088+f*.0022,qi[1]+h*(pr/2-.0014),!1);for(let[h,f,d,m]of[[-.036,.019,4,2],[.033,.019,4,2],[-.0225,-.005,5,2],[.018,-.005,5,2],[-.0345,.001,2,6],[.033,.001,2,6],[-.057,.0215,3,3],[.054,.0215,3,3],[-.0185,-.0275,3,5],[.014,-.0275,3,5],[-.048,-.023,5,3],[.043,-.023,5,3],[-.0075,.0255,7,1],[-.027,-.011,4,2],[.022,-.011,4,2]])for(let v=0;v<m;v++)for(let g=0;g<d;g++)s()>.14&&l(h+g*.0016,f-v*.0012,s()>.86);let u=i.done();return u.rotateX(Wi),u}var tg=`
vec3 camera(vec3 p, vec3 v, vec2 q) {
  float d = length(q); vec3 m = normalize(vec3(q * 0.62, 1.0)), k = normalize(vec3(-q * 0.80, 1.0));
  vec3 c = mirrored(p, reflect(-v, m), vec2(0.05)) * vec3(0.17, 0.10, 0.24) + mirrored(p, reflect(-v, k), vec2(0.12)) * vec3(0.030, 0.055, 0.040);
  c *= smoothstep(1.02, 0.90, d); c += vec3(0.010, 0.008, 0.014) * smoothstep(0.35, 0.95, d);
  return c * (1.0 - 0.75 * smoothstep(0.50, 0.46, d) * smoothstep(0.38, 0.42, d));
}`,j_="attribute float aKind; varying vec3 vP, vN, vL; varying float vKind; void main() { vL = position; vKind = aKind; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",Y_=`
${rr}
${tg}
uniform sampler2D tBoard; uniform float uLit; varying vec3 vP, vN, vL; varying float vKind;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  vec3 r = reflect(-v, n), c, matt = vec3(0.0); int kind = int(vKind + 0.5);
  for (int i = 0; i < 3; i++) matt += falls(i, vP, n) * lE[i]; matt += room(n) * 2.0;
  float F = 0.045 + 0.955 * pow(1.0 - max(0.0, dot(n, v)), 5.0), low = smoothstep(0.0, 0.0012, vL.z), up = step(0.7, n.z);
  if (kind == 0) {
    // lacquer over copper; where the lacquer is left out, gold
    vec3 t = texture2D(tBoard, vec2(vL.x / ${(2*us).toFixed(4)} + 0.5, vL.y / ${(2*zs).toFixed(4)} + 0.5)).rgb; float bare = smoothstep(0.55, 0.85, t.r) * up;
    c = matt * mix(vec3(0.026, 0.030, 0.033) * (0.3 + 1.6 * t.g), vec3(0.44, 0.25, 0.090), smoothstep(0.1, 0.4, t.r) * 0.62) + mirrored(vP, r, vec2(0.10)) * F * 0.7;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.75 + matt * vec3(0.34, 0.20, 0.07), bare);
  } else if (kind == 1) c = matt * vec3(0.022, 0.0225, 0.024) + mirrored(vP, r, vec2(0.34)) * (F * 0.7 + 0.012);
  else if (kind == 2) {
    // (the shields: drawn from sheet, with a step near the edge and a few rows of holes)
    vec2 q = vec2(abs(vL.x) - ${Xa[1][0].toFixed(4)}, vL.y - ${Xa[1][1].toFixed(4)}), g = abs(q) - vec2(${(Xa[1][2]/2).toFixed(5)}, ${(Xa[1][3]/2).toFixed(5)}), h = q / 0.0029; float e = max(g.x, g.y), px = fwidth(e), tin = step(e, 0.0) * step(0.0018, vL.z) * up, hole = 0.0;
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
    vec2 q = vL.xy - vec2(${qi[0].toFixed(4)}, ${qi[1].toFixed(4)}), g = q / 0.00046; float px = length(fwidth(g)), d = length(fract(g) - 0.5), m = max(abs(q.x), abs(q.y));
    float dot_ = smoothstep(0.27 + px * 0.7, 0.27 - px * 0.7, d) * smoothstep(1.4, 0.5, px) * step(0.0068, m) * step(m, 0.0098) * up;
    c = matt * vec3(0.012, 0.030, 0.024) + mirrored(vP, r, vec2(0.12)) * F;
    c = mix(c, mirrored(vP, r, vec2(0.20)) * vec3(1.0, 0.70, 0.34) * 0.8 + matt * vec3(0.32, 0.19, 0.07), dot_);
    c *= 1.0 - 0.7 * smoothstep(0.0016, 0.0, m - ${(Vi/2).toFixed(4)});
  }
  c *= mix(0.55, 1.0, max(low, up)) * uLit * 2.6;   // (it is lit from close by, more than what stands in the studio)
  c /= 1.0 + 0.35 * max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c, 1.0);
}`,K_=`
${rr}
${tg}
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
}`,Z_=`
${rr}
uniform float uScan, uClear; uniform vec3 uScanAx; varying vec3 vP, vN;
void main() {
  float s = uScan - dot(vP, uScanAx); if (s < 0.0) discard;
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
  float e = 1.0 - max(0.0, dot(n, v)), F = 0.035 + 0.965 * e * e * e * e * e;
  vec3 c = mirrored(vP, reflect(-v, n), vec2(0.10)) * F * 0.55 + vec3(0.92, 0.95, 1.0) * 0.085 * e * e * e;
  c += ${pd} * exp(-s / max(0.06, 1.0 - abs(dot(n, uScanAx))) * 1000.0) * 0.8;
  gl_FragColor = vec4(c * uClear, 1.0);
}`;async function ng({quest:i,renderer:e,pause:t,coarse:n,studio:r,wafer:s}){let a=new Mt,o={uLampA:{value:ls(0,0,1)},uLampB:{value:ls(0,1,1)},uLamp:{value:0},uScan:{value:-1},uScanAx:{value:ls(1,.16,.06).normalize()},uClear:{value:1},uBoxes:{value:0},uLit:{value:1}},c=Ga(i);await t();let l=await new Promise((me,ye)=>new dr().parse(c,"",We=>me(We.scene),ye));await t(),l.updateMatrixWorld(!0);let u=[];l.traverse(me=>{me.isMesh&&u.push(me)});let h=new bn().setFromObject(l),f=h.getCenter(ls(0,0,0)),d=ls(0,0,0);l.position.sub(f),l.updateMatrixWorld(!0),h.translate(f.clone().negate());let m=h.getSize(ls(0,0,0)),v=-1e9,g=new bn,p=(me,ye)=>{for(let We of u){let J=We.geometry.attributes.position;for(let ve=0;ve<J.count;ve+=me)ye(d.fromBufferAttribute(J,ve).applyMatrix4(We.matrixWorld))}};p(7,me=>{v=Math.max(v,me.z)}),p(3,me=>{me.z>v-.03&&me.y<.012&&Math.abs(me.x)<.0835&&g.expandByPoint(me)});let x=g.getCenter(ls(0,0,0));await t();let b=new At({uniforms:{...r.U,...o},vertexShader:"varying vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Z_,transparent:!0,depthWrite:!1,blending:Pn,side:n?ii:Nt}),y=new Mt;for(let me of u){let ye=new Xe(me.geometry,b);me.matrixWorld.decompose(ye.position,ye.quaternion,ye.scale),ye.renderOrder=5,y.add(ye)}a.add(y),await t(!0);let A=await fl(e,new os,.04);await t();let E=new Set;for(let me of u){let ye=me.material;E.has(ye)||(E.add(ye),ye.envMap=A,ye.envMapIntensity=0,ye.roughness!==void 0&&(ye.roughness=Math.max(ye.roughness,.42)),ye.onBeforeCompile=We=>{Object.assign(We.uniforms,r.U,o),We.vertexShader=We.vertexShader.replace("void main() {",`varying vec3 vScW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vScW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),We.fragmentShader=We.fragmentShader.replace("void main() {",`${rr}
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
          #include <opaque_fragment>`)},ye.customProgramCacheKey=()=>"now-headset")}a.add(l);let w=Fl();w.slab(.0139,.0287,.00694,[...qa(-.001,2e-4),...Ll(3e-4,5e-4)],0,0,0,18);let S=w.done();S.rotateX(Wi);let M=new At({uniforms:{...r.U,...o},fragmentShader:K_,vertexShader:"varying vec3 vP, vN, vL, vE; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; vE = transpose(mat3(modelMatrix)) * (cameraPosition - vP); gl_Position = projectionMatrix * viewMatrix * w; }"}),_=new Mt;a.add(_);for(let[me,ye,We]of H_){let J=new Xe(S,M);J.position.set(x.x+me,x.y+V_,ye),J.rotation.set(G_,We,0,"YXZ"),_.add(J)}let I=new Mt,L=[];a.add(I),((me,ye)=>{L.push([me,ye]),I.add(me)})(new ur(15330802,1710099,1),.035);let D=new Mt;D.position.set(x.x,x.y,v-.0225),a.add(D);let U=await q_(n?2048:3072,t);await t();let O=new At({uniforms:{...r.U,tBoard:{value:U},uLit:o.uLit},vertexShader:j_,fragmentShader:Y_,side:Nt}),ie=new Xe(X_(),O);ie.frustumCulled=!1,D.add(ie);let z=ls(x.x+qi[0],x.y+qi[1],D.position.z+.0018),le=Vi/2,H=new Ct;H.setAttribute("position",new ct([-le,-le,0,le,-le,0,le,le,0,-le,le,0],3)),H.setAttribute("normal",new ct([0,0,1,0,0,1,0,0,1,0,0,1],3)),H.setAttribute("aKind",new ct([0,0,0,0],1)),H.setIndex([0,1,2,0,2,3]);let re=new Xe(H,s.mat);re.position.copy(z),re.frustumCulled=!1,a.add(re);let Pe=Fl();Pe.slab(Vi,Vi,1e-4,qa(9e-4,.00178),1,qi[0],-qi[1],1);let Me=Pe.done();Me.rotateX(Wi);let V=new Xe(Me,O);V.frustumCulled=!1,D.add(V),await t();let ne=-m.x*.62,pe=m.x*.62;function fe(me,ye,We,J){o.uScan.value=me<=0?-1:ne+(pe-ne)*me,o.uClear.value=ye,o.uLamp.value=J,o.uBoxes.value=We,l.visible=_.visible=me<1,y.visible=me>0&&ye>.002,D.visible=re.visible=me>0;for(let[ve,N]of L)ve.intensity=N*We;for(let ve of E)ve.envMapIntensity=.12*We}function Ae(){l.visible=_.visible=y.visible=D.visible=re.visible=!0}return{group:a,update:fe,showAll:Ae,U:o,SOCW:z,q3:l,panes:_}}function Pi(i,e){let t=i.length,n=[],r=[],s=new Array(t).fill(0);for(let a=0;a<t-1;a++)n[a]=i[a+1]-i[a],r[a]=(e[a+1]-e[a])/n[a];for(let a=1;a<t-1;a++)if(r[a-1]*r[a]>0){let o=2*n[a]+n[a-1],c=n[a]+2*n[a-1];s[a]=(o+c)/(o/r[a-1]+c/r[a])}return a=>{if(a<=i[0])return e[0];if(a>=i[t-1])return e[t-1];let o=0;for(;a>i[o+1];)o++;let c=(a-i[o])/n[o],l=c*c,u=l*c;return(2*u-3*l+1)*e[o]+(u-2*l+c)*n[o]*s[o]+(-2*u+3*l)*e[o+1]+(u-l)*n[o]*s[o+1]}}var xd=(()=>{let e=[[.44,-2.4],[.33,-2.1],[.235,0],[.165,1]],t=[];for(let n=1;n<10;n++){let r=n/10*Math.PI;t.push([-Math.cos(r)*.165,1+Math.sin(r)*.165])}return[...e.map(([n,r])=>[-n,r]),...t,...e.slice().reverse()]})(),sg=xd.slice(2,-2),ag=[[-.19,.42],[-.42,.84],[-.4,.98],[-.17,1.34],[.17,1.34],[.4,.98],[.42,.84],[.19,.42]],ig=1.72,Ul=.52,rg=0,md=1,J_=2,gd=[2,2.6,3,3.8,5.2,7.2,10,14.4,21,31,46],vd=7.6,$n=[];{let i=vd;gd.forEach((e,t)=>{let n=e*(t<1?.7:.82),r=gd[t+1]?e*.35+gd[t+1]*.32:0;$n.push({p:e,along:t%2?"x":"y",z0:i,z1:i+n,deep:t?Math.max(7*e,22):66,at:[0,1/2.6,0,.55,0,.12,0,.5,0,.62][t]||0}),i+=n+r})}var Dl=[-12,34],Q_={"-11":[[1.6,66]],"-9":[[0,11.5],[33,66]],"-7":[[.9,66]],"-5":[[3.1,9.6],[36,66]],"-3":[[15.4,21.4],[37,66]],"-1":[[1.3,7.4],[40,66]],1:[[3.4,9.3],[43,66]],3:[[11.4,17.3],[46,66]],9:[[18.6,27],[49,66]],15:[[26.4,32],[50,66]]},Nl=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},hs=[-26,30];async function og(i){var S,M,_,I;let e=[],t=[],n=[],r=[],s=(L,C,D,U,O,ie,z,le,H,re=-1,Pe=0,Me=Pe,V=!1,ne=!1)=>{let pe=[C-L,U-D,ie-O].map(fe=>Math.max(2,Math.min(200,Math.round(fe*H))));return ne&&(pe[1]=18),e.push({deep:ne,c:[(L+C)/2,(D+U)/2,(O+ie)/2],h:[(C-L)/2,(U-D)/2,(ie-O)/2],mat:z,rnd:le,n:pe,tx:Pe,ty:Me,round:V&&D>0,shared:re}),e.length-1},a=[];$n.forEach((L,C)=>{let D=Nl(911+C*77),U=L.p,O=[],ie=-Math.min(1186,300*U),z=Math.min(1186,150*U),le=e.length;if(L.near=[Math.max(ie,-56*U),Math.min(z,30*U)],L.along==="y")for(let H=Math.ceil(ie/U);(H+.5)*U<z;H++){let re=(H+.5)*U,Pe=C>1&&(H%9+9)%9===4,Me=D(),V=D(),ne=D(),pe=U*(.46+.1*(D()-.5)),fe=0,Ae=L.deep;if(Pe)pe=U*1.02;else{if(C>0&&Me<(C>7?.06:.1))continue;C>0&&Me<.24&&(fe=U*(.6+3*V))}let me=[];if(!Pe&&ne<.3&&!(C===0&&Math.abs(re)<19)){let We=fe+U*(1.2+3.2*D());me.push([fe,We],[We+U*.75,Ae])}else me.push([fe,Ae]);C===0&&re>Dl[0]&&re<Dl[1]&&(me.length=0,me.push(...Q_[re]||[[38+14*V,Ae]]));for(let[We,J]of me)O.push({x0:re-pe/2,x1:re+pe/2,y0:We,y1:J,m:re,w:pe,power:Pe})}else for(let H=0;(H+L.at+.5)*U<L.deep;H++){let re=(H+L.at)*U,Pe=U*(.46+.05*(D()-.5)),Me=C>2&&H===(C%3?1:3),V=ie-D()*20*U;for(;V<z;){let ne=U*(Me?60+60*D():5+26*D()*D()),pe=Me?U*.98:Pe,fe=Math.max(ie,V),Ae=Math.min(z,V+ne),me=C===1&&re<12?[Dl[0]+1.5+5*D()+re*.3,Dl[1]-7*D()]:null,ye=me&&Ae>me[0]&&fe<me[1]?[[fe,Math.min(Ae,me[0])],[Math.max(fe,me[1]),Ae]]:[[fe,Ae]];for(let[We,J]of ye)J>We+U&&re+pe/2>U*.12&&O.push({x0:We,x1:J,y0:Math.max(0,re-pe/2),y1:re+pe/2,m:re,w:pe,power:Me});V+=ne+U*(D()<.25?1.5+4*D():.7)}}a.push(O)}),await i();let o=(L,C)=>C>L.near[0]&&C<L.near[1];for(let[L,C]of $n.entries()){L===3&&await i();let D=e.length,U=Nl(5077+L*131),O=C.p,ie=3.8/O,z=[],le=[];for(let H of a[L]){let re=[H.x0];if(C.along==="x")for(let Me of C.near)H.x0<Me-O&&H.x1>Me+O&&re.push(Me);re.push(H.x1);let Pe=U();for(let Me=0;Me<re.length-1;Me++){let V=o(C,(re[Me]+re[Me+1])/2),ne=V?-1:z,pe=s(re[Me],re[Me+1],H.y0,H.y1,C.z0,C.z1,rg,Pe,ie,ne,C.along==="y"?.1:0,C.along==="y"?0:.1,!1,C.along==="y");V&&z.push(pe)}}if(L>0){let H=$n[L-1],re=C.along==="y"?a[L]:a[L-1],Pe=C.along==="y"?a[L-1]:a[L],Me=new Map;for(let V of Pe){let ne=Me.get(V.m)||[];ne.push(V),Me.set(V.m,ne)}for(let V of re)for(let[ne,pe]of Me){if(ne-V.y0<.02*O||V.y1-ne<H.p*.3||U()>(V.power||pe[0].power?.62:.34))continue;let Ae=pe.find(Ie=>V.m-Ie.x0>H.p*.3&&Ie.x1-V.m>H.p*.3);if(!Ae)continue;let me=Math.min(V.w,H.p*.62)*.86,ye=Math.min(Ae.w,H.p*.62)*.86,We=o(C,V.m)&&V.m>-34*O&&V.m<20*O,J=le[S=ne>3.2*O?1:0]||(le[S]=[]),ve=We&&(ne<3.2*O||J.length<40)?-1:J,N=Math.max(ne,ye/2+.16*H.p),je=s(V.m-me/2,V.m+me/2,N-ye/2,N+ye/2,H.z1-.02*H.p,C.z0+.02*O,rg,U(),5/H.p,ve,.12,.12,!0);ve===-1&&J.push(je)}}r.push([D,e.length])}await i();let c=-540,l=270,u=Nl(40961),h=L=>L>hs[0]&&L<hs[1],f=e.length,d=2.35+60+1.9,m=2.35+(5-.5)*4,v=[];for(let L=c;L<l;L++){let C=(L%12+12)%12;if(C===4||C===5||C>9)continue;let D=L+.5,U=h(D),O=u();for(let ie=0,z=0;ie<d-.1;z++){let le=z?Math.min(d,ie+20):m,H=U&&z<2&&le-ie>19,re=v[M=Math.min(z,1)]||(v[M]=[]),Pe=t.length;if(z&&Math.abs(D)>130)break;t.push({x:D,y0:ie,y1:le,rnd:O,n:[Math.round((le-ie)*(z?4:8)),z?10:16],near:U,shared:H?-1:re,m:C}),H&&re.push(Pe),ie=le}}let g=(L,C)=>a[0].some(D=>Math.abs(D.m-L)<.1&&D.y0<C-.3&&D.y1>C+.3),p=[],x=[],b=[],y=[],A=18,E=[{gates:[[-18,1],[-12,3],[6,2]],up:[-1],on:[-11,-5,1,9],bars:[]},{gates:[[-18,2],[-6,3],[12,1]],up:[-1],on:[-11,-5,1,7,15],bars:[7]},{gates:[[-18,1],[-12,2],[0,3]],up:[],on:[-11,-5,3,13],bars:[-11]},{gates:[[-18,2],[-6,2],[6,2]],up:[],on:[-9,-3,3,9],bars:[]},{gates:[[-18,3],[0,1],[6,2]],up:[],on:[-9,-3,3,9,13],bars:[]}];for(let L=0;L<16;L++){let C=2.35+L*4,D=c-(u()*3|0)*6,U=L<3?1:L<5?.42:.24,O=L<5,ie=L>=10;for(D*=U,D=Math.round(D/6)*6;D<l*U;){let H=u()<.45?2:u()<.6?1:u()<.7?4:3;D<-A?H=Math.min(H,(-A-D)/6):D<A&&O&&(H=E[L].gates.find(ne=>ne[0]===D)[1]);let re=D-.62,Pe=D+H*6-1.38,Me=Math.max(c,re),V=Math.min(l,Pe);if(V>Me+2){let ne=V>hs[0]&&Me<hs[1]&&!ie,pe=p[_=O?0:1]||(p[_]=[]),fe=s(Me,V,C-Ul,C+Ul,0,ig,J_,u(),ne?O?8:4:3,ne?-1:pe);ne&&pe.push(fe)}for(let ne=0;ne<H;ne++){let pe=D+ne*6+5;if(pe<V-.2&&pe>Me&&(Math.abs(pe)<A&&O?E[L].up.includes(pe):u()<.62&&g(pe,C))){let fe=h(pe)&&O,Ae=s(pe-.36,pe+.36,C-.33,C+.33,ig-.03,vd+.03,md,u(),fe?5:2,fe?-1:b,.2,.2,!0);fe&&b.push(Ae)}}D+=H*6}let z=C+4/2,le=new Set;for(let H=Math.round(c*U/2)*2+1;H<l*U;H+=2){let re=(H%12+12)%12;if(![1,3,7,9].includes(re)||(Math.abs(H)<A&&O?!E[L].on.includes(H):u()>.52))continue;let Pe=(re===1||re===7)&&(Math.abs(H)<A&&O?E[L].bars.includes(H):u()<.36);le.add(H-1),le.add(H),Pe&&(le.add(H+1),le.add(H+2));let Me=h(H)&&!ie,V=u(),ne=x[I=O?0:1]||(x[I]=[]),pe=s(H-.76,H+(Pe?2.76:.76),z-.46,z+.46,1.18,2.04,md,V,Me?O?9:5:2,Me?-1:ne,.08);if(Me&&ne.push(pe),g(H,z)){let fe=h(H)&&O,Ae=s(H-.38,H+.38,z-.38,z+.38,2,vd+.03,md,V,fe?6:2,fe?-1:b,.2,.2,!0);fe&&b.push(Ae)}Pe&&(H+=2)}for(let H=c;H<l;H++){let re=(H%12+12)%12;if(re===4||re===5||re>9)continue;let Pe=H+.5,Me=h(Pe)&&O;if(!le.has(H))continue;let V=n.length;n.push({x:Pe,y0:z-.95,y1:z+.95,rnd:u(),n:[16,12],shared:Me?-1:y,m:re}),Me&&y.push(V)}}r.push([f,e.length]);let w=Nl(77);for(let L of[e,t,n])for(let C of L)C.shared!==-1&&(C.shared=C.shared[w()*C.shared.length|0]);return{boxes:e,fins:t,epis:n,groups:r,deep:d,side:[c,l]}}var Bs=1024;function cg({boxes:i,fins:e,epis:t}){let n=[];i.forEach(c=>{if(c.shared<0){let[l,u,h]=c.n;if(c.a={w:l+2*u,h},c.round){c.b=c.a,n.push(c.a);return}c.b={w:2*l,h:u},c.b.h>c.b.w&&(c.b={w:u,h:2*l,turned:!0}),n.push(c.a,c.b)}});for(let c of[e,t])c.forEach(l=>{l.shared<0&&(l.a={w:l.n[0],h:l.n[1]},n.push(l.a))});let r=n.map((c,l)=>[c,l]).sort((c,l)=>l[0].h-c[0].h||l[0].w-c[0].w||c[1]-l[1]),s=0,a=0,o=0;for(let[c]of r)s+c.w>Bs&&(s=0,a+=o,o=0),c.x=s,c.y=a,s+=c.w,o=Math.max(o,c.h);return a+o}var Ol=[{at:[-.66,-.84,.66],up:[0,0,1],w:.6,h:1.15,c:[1,.95,.88],p:3.3},{at:[-.5,-.22,1.05],up:[0,1,0],w:1.7,h:.3,c:[1,.97,.93],p:3.2},{at:[-.42,-.95,-.5],up:[.42,0,1],w:1.05,h:1,c:[.95,.98,1],p:.85}],lg={at:[-.62,.86,.72],up:[0,0,1],w:1.3,h:.4,c:[1,.97,.93],p:2},ug={at:[.84,-.66,.5],up:[0,0,1],w:.42,h:.62,c:[1,.985,.96],p:4.2};var pg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Mn=(i,e,t)=>i+(e-i)*t,Tn=(i,e,t)=>{let n=pg((i-e)/(t-e));return n*n*(3-2*n)},Ln=(i,e,t)=>new F(i,e,t),ja=-180,yd=[[0,90,0,2184,2184,0,213,0,0,0],[.05,85,1,2160,2184,0,213,0,0,0],[.1,67,3,1830,2010,0,185,0,0,0],[.15,45,7,1290,1480,0,118,0,0,.04],[.22,32,8.5,820,820,0,104,.02,0,.11],[.3,24.5,10,425,372,0,121,.05,0,.18],[.4,20,13,200,188,0,80,.1,0,.2],[.5,17,18,91,93,0,36,.15,0,.21],[.6,17.5,23,48,52,.4,12,.2,.5,.24],[.72,22,27,33,35,1,4.8,.25,1.6,.28],[.86,29.5,31,29.5,31,1.8,2.8,.27,3.2,.33],[1,33.5,34,28,29,2.6,2.2,.28,4,.35]],Ur=(i,e=t=>t)=>Pi(yd.map(t=>t[0]),yd.map(t=>e(t[i]))),Or={el:Ur(1),az:Ur(2),wide:Ur(3,Math.log),tall:Ur(4,Math.log),x:Ur(5),z:Ur(6),put:Ur(7),y:Ur(8),low:Ur(9)},eM=Pi([0,.3,.45,.6,.75,.88,1],[0,0,4,6,4,2,0]),bd=Pi([0,.03,.055,.1,.15,.22,.32],[0,0,8,122,300,400,440]);function tM(){let i=[],e=[],t=[],n=[],r=[],s=(a,o,c,l)=>{let u=i.length/3;for(let[h,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.push(...[0,1,2].map(d=>a[d]+o[d]*h+c[d]*f)),n.push(...a),e.push(l),t.push((h+1)/2,(f+1)/2);r.push(u,u+1,u+2,u,u+2,u+3)};s([0,-1,0],[1,0,0],[0,0,1],0),s([1,0,0],[0,1,0],[0,0,1],1),s([-1,0,0],[0,1,0],[0,0,1],2),s([0,0,1],[1,0,0],[0,1,0],3),s([0,0,-1],[1,0,0],[0,1,0],4);for(let a=0;a<r.length;a+=3){let o=u=>Ln(...i.slice(r[a+u]*3,r[a+u]*3+3)),c=o(0),l=Ln(...n.slice(r[a]*3,r[a]*3+3));o(1).sub(c).cross(o(2).sub(c)).dot(l)<0&&([r[a+1],r[a+2]]=[r[a+2],r[a+1]])}return{P:i,F:e,T:t,N:n,I:r}}function dg(i){let e=[],t=[],n=[],r=[],s=[];for(let[a,o,c]of[[0,0,1],[1,Math.PI/2,1],[2,-Math.PI/2,-1]]){let l=e.length/3;for(let u=0;u<=i;u++)for(let h of[-1,1]){let f=o+c*(u/i-.5)*Math.PI/2;e.push(Math.sin(f),-Math.cos(f),h),r.push(Math.sin(f),-Math.cos(f),0),t.push(a),n.push(u/i,(h+1)/2)}for(let u=0;u<i;u++){let h=l+u*2;c>0?s.push(h,h+2,h+3,h,h+3,h+1):s.push(h,h+3,h+2,h,h+1,h+3)}}return{P:e,F:t,T:n,N:r,I:s}}function nM(i,e,t=i){let n=[],r=[],s=[],a=[],o=[],c=[0];for(let f=1;f<i.length;f++)c.push(c[f-1]+Math.hypot(i[f][0]-i[f-1][0],i[f][1]-i[f-1][1]));let l=c[c.length-1],u=i.slice(1).map((f,d)=>{let m=f[0]-i[d][0],v=f[1]-i[d][1],g=Math.hypot(m,v);return[-v/g,m/g]});for(let f=0;f<i.length-1;f++){let d=n.length/3,m=v=>{let g=u[Math.max(0,v-1)],p=u[Math.min(u.length-1,v)],x=e?.82:.5,b=u[f],y=v===f?g:p,A=b[0]*x+y[0]*(1-x),E=b[1]*x+y[1]*(1-x),w=Math.hypot(A,E);return[A/w,0,E/w]};for(let[v,g]of[[f,0],[f+1,0],[f+1,1],[f,1]])n.push(i[v][0],g,i[v][1]),r.push(...m(v)),s.push(g,c[v]/l),a.push(1);o.push(d,d+1,d+2,d,d+2,d+3)}let h=n.length/3;t.forEach(([f,d])=>{n.push(f,0,d),r.push(0,-1,0),s.push(0,.5),a.push(0)});for(let f=0;f<t.length/2-1;f++){let d=h+f,m=h+f+1,v=h+t.length-2-f,g=v+1;o.push(d,v,m,d,g,v)}return{P:n,F:a,T:s,N:r,I:o}}var qo=({P:i,F:e,T:t,N:n,I:r})=>{let s=new Pa;return s.setAttribute("position",new ct(i,3)),s.setAttribute("normal",new ct(n,3)),s.setAttribute("aF",new ct(e,1)),s.setAttribute("aT",new ct(t,2)),s.setIndex(r),s},Bl=`
${rr}
uniform sampler2D tBake, tGrain; uniform vec3 uEye, uS; uniform vec4 uPool, uSide, uKey, uDark; uniform vec2 uTop, uSlit; uniform vec3 uCu; uniform vec4 uGain; uniform float uK, uFar, uPx, uSink;
// (uGain: how strong the four parts of the light are; uEye, uPool, uKey: in units; uK: metres of the studio in one unit; uFar: one over the camera's distance; uPx: what one dot of the picture covers, one unit away)
varying vec3 vP;
// the square roots of: how much is seen of the main light, what comes from the room, what is thrown back, how much is seen of the light behind
// (that one only the bottom has: further up the one overhead reaches as far as the room does). As x: main, y: second, z: room, w: thrown back
vec4 baked(vec2 at) { vec4 l = texture2D(tBake, at / vec2(float(BAKE_W), float(BAKE_H))); l *= l; l.yz *= 0.625;
  #ifdef LOW
    return l.xwyz;
  #else
    return vec4(l.x, smoothstep(0.22, 0.55, l.y), l.yz);
  #endif
}
// how far the light reaches: a pool round what one looks at, less of it to the left (where the words are) and upwards (what is close to the lens, and on a tall screen the words)
float pool() {
  vec3 q = (vP - uPool.xyz) * uFar; float s = max(0.0, dot(q, uSide.xyz) - 0.02), t = max(0.0, q.z - uTop.x);
  float w = exp(-dot(q, q) * uPool.w - s * s * uSide.w - t * t * uTop.y);
  // (and nothing at all where the words stand: uDark, in shares of the picture)
  vec2 g = gl_FragCoord.xy * uDark.xy; w *= mix(1.0, smoothstep(0.0, 1.0, uDark.x > 0.0 ? g.x - uDark.z : uDark.z - g.y), uDark.w);
  // (and while the gap is narrow, little of it falls in, the less the deeper: the copper dawns as the front part goes)
  if (uSlit.y > 0.0) w *= pow(uSlit.x / (uSlit.x + 0.55 * max(0.0, FACE_Z - vP.z)), uSlit.y);
  #ifdef LOW
    vec2 k = (vP.xy - uKey.xy) * uKey.z; w *= 1.0 + uKey.w * exp(-dot(k, k));
  #endif
  return w;
}
// the large card in front, as what is cut and polished mirrors it: a soft fall from one side to the other, and two bright tubes in it, a wide one and a narrow one
vec3 card(vec3 p, vec3 r, float rough) {
  vec3 n = cross(lU[2], lV[2]); float d = dot(r, n); if (d > -1e-9) return vec3(0.0); float t = dot(lC[2] - p, n) / d; if (t <= 0.0) return vec3(0.0);
  vec3 q = p + r * t - lC[2]; vec2 h = vec2(length(lU[2]), length(lV[2])), at = vec2(dot(q, lU[2]), dot(q, lV[2])) / (h * h), s = (rough * t + 0.006) / h; float x = (at.x + 0.30) / (0.12 + s.x), y = (at.x - 0.42) / (0.05 + s.x);
  return lE[2] * across(at.x, s.x) * across(at.y, s.y) * (0.235 + 0.13 * at.x + 1.45 * exp(-x * x) * 0.12 / (0.12 + s.x) + 1.5 * exp(-y * y) * 0.05 / (0.05 + s.x));
}
// metal: what it mirrors, spread by how rough it is; the wide foot of that; the room; and the warm light between two wires
vec3 metal(vec3 n, vec3 v, vec3 f0, float rough, float wide, vec4 l) {
  vec3 p = uS + vP * uK, r = reflect(-v, n); float c = max(0.0, dot(n, v)); vec3 F = f0 + (1.0 - f0) * pow(1.0 - c, 5.0) * (1.0 - rough);
  vec3 s = lamp(0, p, r, vec2(rough)) * l.x + lamp(1, p, r, vec2(rough)) * l.y + card(p, r, rough) * min(1.0, l.z * 1.6);
  vec3 b = lE[0] * falls(0, p, n) * l.x + lE[1] * falls(1, p, n) * l.y;
  return F * (s * uGain.x + b * wide * uGain.y) + f0 * l.z * uGain.z + f0 * sqrt(f0) * l.w * lE[0] * uGain.w;
}
// the fine lines of the last polish, all one way over the whole cut: always as fine as the picture shows, whatever the distance (two sizes of them, one giving way to the other)
float polish(vec2 p) {
  float s = log2(uFar) + 20.0, k = floor(s), f = s - k, a = exp2(k - 20.0) * 2.2; p = vec2(p.x + p.y * 0.21, p.y - p.x * 0.21);
  return mix(texture2D(tGrain, p * a * vec2(0.012, 1.0)).r, texture2D(tGrain, p * a * 2.0 * vec2(0.012, 1.0)).r, f) - 0.5;
}
`,mg=`
vec3 silicon(vec3 v) { // cut through and polished: the block and the fins that stand on it are one piece
  float g = polish(vP.xz); vec3 n = normalize(vec3(0.0, -1.0, g * 0.016));
  return metal(n, v, vec3(0.120, 0.146, 0.190), 0.12, 0.16, vec4(1.0, 1.0, 0.8, 0.0)) * pool() * mix(1.0, exp(min(0.0, vP.z + 1.8) * 0.55), uSink);   // (uSink: down in the block it grows dark, once one is among the fins)
}
// fins too narrow for the picture: they and the oxide between them are one even grey, or the row of them would crawl
float blend(float px) { return smoothstep(0.10, 0.32, px); }`,kl=`
uniform vec3 uEye; uniform float uFar; attribute float aF; attribute vec2 aT; attribute vec3 aC, aH, aN; attribute vec4 aA, aM;   // (middle, half its size, its patches; where its light is; [what, chance, how much narrower below in x and in y])
varying vec3 vP, vN, vL, vH; varying vec4 vM, vT, vR;   // (vT: where on its side, and which way its patches lie closer at the cut; vR: that side's piece of the picture of the light)
void main() {
  vec3 q = position * aH; vN = normal;
  // (at the cut everything stays flush with it)
  float flush = step(aC.y - aH.y, 0.0005); vL = q; vH = aH;
  q.xy *= 1.0 - aM.zw * vec2(1.0, position.y < 0.0 ? 1.0 - flush : 1.0) * 0.5 * (1.0 - position.z);
  vP = aC + q; vM = vec4(aM.x, aM.y, aF, flush);
  // where on the picture of the light: the front, right and left lie side by side, top and bottom in a second piece
  vec3 n = abs(aN); float sq = step(aN.y, 0.0);
  if (aF < 0.5) { vR = vec4(aA.xy, n.xz); vT = vec4(aT, 0.0, 0.0); }
  else if (aF < 2.5) { vR = vec4(aA.x + n.x + (aF - 1.0) * n.y, aA.y, n.yz); vT = vec4(aT, sq, 0.0); }
  else if (aN.x < 0.0) { vR = vec4(aA.z, aA.w + (aF - 3.0) * n.x, n.yx); vT = vec4(aT.yx, sq, 0.0); }
  else { vR = vec4(aA.z + (aF - 3.0) * n.x, aA.w, n.xy); vT = vec4(aT, 0.0, sq); }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
  #ifndef ROUND
    // (a side seen exactly along itself is thinner than a dot: left out, or it leaves specks on what is in front of it)
    if (dot(uEye - aC - normal * aH, normal) * uFar < 0.0008) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
}`,zl=`
${Bl}
varying vec3 vN, vL, vH; varying vec4 vM, vT, vR;
void main() {
  vec2 on = mix(vT.xy, sqrt(max(vec2(0.0), vT.xy)), vT.zw);
  #ifdef ROUND
    on = vec2(mix(0.5, vR.z - 0.5, on.x), clamp(on.y * vR.w, 0.5, vR.w - 0.5));
  #else
    on = clamp(on * vR.zw, vec2(0.5), vR.zw - 0.5);
  #endif
  vec4 l = baked(vR.xy + on);
  vec3 v = normalize(uEye - vP), n = normalize(vN), a = abs(n); float what = vM.x, small = min(vH.x, min(vH.y, vH.z)), px = uPx * distance(uEye, vP);
  float cut = vM.w * step(0.5, a.y) * step(vN.y, -0.5), shows = 1.0; vec3 f0; float rough, wide;
  #ifdef ROUND
    vec2 uv = vec2(atan(vL.x, -vL.y) * vH.x, vL.z); float thick = vH.x / px;
    n = normalize(n + vec3(0.0, 0.0, texture2D(tGrain, uv / small * vec2(0.5, 0.02) + vM.y * 7.0).r - 0.5) * 0.03);
  #else
    // its edges are round. Each draws a line where it mirrors a light: never finer than the picture can show, but weaker then, until there is none
    vec3 flat_ = 1.0 - step(0.5, a), e = vH - abs(vL), w = max(fwidth(vL), vec3(px * 0.5)); float edge = small * 0.16;
    vec3 x = clamp(e / max(vec3(edge), w * 2.0), 0.0, 1.0), k = 1.0 - x; k = mix(1.0 - smoothstep(0.55, 1.0, x), k * k, smoothstep(1.6, 5.0, edge / w)) * smoothstep(0.30, 1.3, edge / w) * flat_ * (1.0 - cut);
    if (vL.y < 0.0) k.y *= 1.0 - vM.w;   // (where it was cut an edge is sharp)
    // (seen so flat that it is hardly a dot thick, a side is no brighter than what is round it, or it breaks up into dots)
    vec3 t = mix(vec3(9.0), 2.0 * vH / w, flat_); shows = smoothstep(0.8, 2.6, min(t.x, min(t.y, t.z)));
    vec2 uv = a.x > 0.5 ? vL.yz : a.y > 0.5 ? vL.xz : vL.xy; if (vH.y > vH.x && a.z > 0.5) uv = uv.yx;
    // (drawn metal: fine lines along it; and no face is quite flat, nor quite square to the next)
    float g = texture2D(tGrain, uv / small * vec2(0.008, 0.45) + vM.y * 7.0).r - 0.5, near = smoothstep(0.10, 0.02, px / small);
    vec3 across_ = a.z > 0.5 ? (vH.y > vH.x ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)) : vec3(0.0, 0.0, 1.0), tilt = fract(vM.y * vec3(17.3, 31.7, 53.9)) - 0.5;
    if (cut > 0.5) n += flat_ * (vL / vH * 0.045 * min(vec3(1.0), 3.0 * small / vH) + tilt * 0.022) + vec3(0.0, 0.0, polish(vP.xz)) * 0.045;
    else n += flat_ * (vL / vH * vec3(0.05, 0.03, 0.10) * min(vec3(1.0), 3.0 * small / vH) + tilt * 0.05) + across_ * g * 0.05 * near;
    // (where it is hardly wider than a dot, a turned normal would run through all it mirrors within that dot, and break up: there the line is simply drawn, in one tone)
    float line = max(k.x, max(k.y, k.z)), thin = smoothstep(6.0, 3.0, dot(edge / w, k) / max(1e-3, dot(k, vec3(1.0)))), tone = 0.10 + 0.62 * smoothstep(0.0, 0.3, k.z * sign(vL.z)); n = normalize(n + sign(vL) * k * (1.0 - thin)); line *= thin;
  #endif
  if (what < 0.5) { f0 = uCu * (0.92 + 0.14 * vM.y); rough = 0.13 + 0.04 * vM.y; wide = 0.20; if (cut > 0.5) { rough = 0.045; wide = 0.10; } }
  else if (what < 1.5) { f0 = vec3(0.29, 0.305, 0.34); rough = 0.13 + 0.03 * vM.y; wide = 0.24; }
  else { f0 = vec3(0.52, 0.335, 0.135); rough = 0.15; wide = 0.30; }
  #if defined(LOW) && !defined(ROUND)
    if (what > 1.5) { // a gate: metal between two thin clear walls, with a finer lining of gold just inside them. From above one sees all of it; from the side the metal through the wall
      float h = abs(vL.y), py = max(w.y, 1e-4), top = 1.0 - step(0.5, a.y), wall = smoothstep(GATE - 0.12 - py * 0.5, GATE - 0.12 + py * 0.5, h) * top, gold = (1.0 - smoothstep(0.016, 0.016 + py, abs(h - GATE + 0.148))) * min(1.0, 0.032 / py) * top;
      f0 = mix(f0, vec3(0.80, 0.50, 0.17) * 1.5, gold); f0 = mix(f0, vec3(0.085, 0.098, 0.12), wall); f0 = mix(f0, vec3(0.235, 0.180, 0.105), 1.0 - top); rough = mix(rough, 0.12, max(wall, 1.0 - top));
    }
  #endif
  if (cut > 0.5) f0 *= mix(0.62, 1.0, max(smoothstep(0.012, 0.022 + px / small, min(vH.x - abs(vL.x), vL.z + vH.z) / small), smoothstep(0.02, 0.06, px / small)));   // (the thin lining a copper wire lies in)
  vec3 c = metal(n, v, f0, rough, wide, l);
  #ifndef ROUND
    if (cut > 0.5) { vec2 q = vec2(min(vL.x + vH.x, 9.0), vH.z - vL.z), w2 = fwidth(vL.xz); q = smoothstep(w2 * 1.5, w2 * 0.6, q); c += f0 * max(q.y, 0.45 * q.x) * 0.34 * smoothstep(5.0, 16.0, small / px); }
    c *= mix(0.42, 1.0, max(shows, cut)); c = mix(c, f0 * tone * (0.2 + 0.8 * max(l.x, l.y)), line);
  #endif
  c *= pool();
  gl_FragColor = vec4(c, 1.0);
}`,iM=`
attribute float aF; attribute vec2 aT; attribute vec4 aC, aA;   // (aC: x, from, to, chance; aA: where its light is, and how large)
varying vec3 vP, vN; varying vec2 vB; varying vec4 vM;   // (vM: 0 for its end at the cut; chance; how far from its own middle)
void main() {
  vP = vec3(aC.x + position.x, mix(aC.y - 0.008, aC.z, max(0.0, position.y)), position.z); vN = normal; vM = vec4(aF + step(0.01, aC.y), aC.w, position.x, 0.0);
  vB = aA.xy + clamp(aT * aA.zw, vec2(0.5), aA.zw - 0.5);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
}`,rM=`
${Bl}
${mg}
varying vec3 vN; varying vec2 vB; varying vec4 vM;
void main() {
  vec3 v = normalize(uEye - vP), n = normalize(vN), c; float px = uPx * distance(uEye, vP);
  if (vM.x < 0.5) { // its end, cut and polished, with a fine bright edge round the top
    c = silicon(v) * (1.0 - 0.55 * blend(px));
    float x = abs(vM.z), in_ = vP.z > 1.0 ? 0.165 - length(vec2(x, vP.z - 1.0)) : mix(0.235, 0.165, vP.z) - x;
    c += vec3(0.62, 0.70, 0.84) * smoothstep(0.007 + px * 1.3, 0.007 + px * 0.3, in_) * smoothstep(0.10, 0.95, vP.z) * smoothstep(0.045, 0.012, px) * 0.42 * pool();
  } else {
    float g = texture2D(tGrain, vec2(vP.y * 0.01, vP.z * 0.35 + vM.y * 3.0)).r - 0.5; n = normalize(n + vec3(0.0, 0.0, g * 0.04 * smoothstep(0.06, 0.015, px)));
    c = metal(n, v, SILICON, 0.09, 0.42, baked(vB)) * pool();
  }
  gl_FragColor = vec4(c, 1.0);
}`,sM=`
attribute float aF; varying vec3 vP, vN; varying float vF;
void main() { vP = position; vN = normal; vF = aF; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
  gl_Position.z += 1.8e-4 * gl_Position.w; // six steps of a 16-bit depth buffer further back: the ends of the fins lie in the very same plane, and must win everywhere
}`,aM=`
${Bl}
${mg}
varying vec3 vN; varying float vF;
void main() {
  vec3 v = normalize(uEye - vP), n = normalize(vN), c; float px = uPx * distance(uEye, vP); int kind = int(vF + 0.5);
  if (kind == 0) c = silicon(v);
  else if (kind == 1) { // the oxide between the fins: glass with little light in it (behind the front rows their light comes again)
    vec4 l = vec4(0.35, 0.2, 0.3, 0.1); vec2 q = vP.xy; if (q.y > FLOOR_Y) q.y = FLOOR_Y - CPP + mod(q.y - FLOOR_Y, CPP); q = (q - vec2(FLOOR_X, 0.0)) / vec2(FLOOR_W, FLOOR_Y);
    if (q.x > 0.0 && q.x < 1.0) l = baked(vec2(q.x * 512.0, float(FLOOR_AT) + clamp(q.y * 160.0, 0.5, 159.5)));
    c = metal(n, v, vec3(0.045, 0.05, 0.058), 0.20, 0.6, l) * pool();
  } else if (kind == 2) { c = metal(n, v, vec3(0.022, 0.026, 0.033), 0.12, 0.4, vec4(1.0, 1.0, 0.8, 0.0)) * pool(); float f = blend(px); if (f > 0.0) c = mix(c, silicon(v) * 0.45, f); }
  else if (kind == 3) c = vec3(0.0030, 0.0024, 0.0022) * pool();
  else c = metal(n, v, vec3(0.10, 0.10, 0.11), 0.30, 0.4, vec4(1.0, 1.0, 0.8, 0.0));
  gl_FragColor = vec4(c, 1.0);
}`,oM=`
${Bl}
uniform vec3 uStorey[N], uMean[N]; uniform float uLine;   // (uStorey: from, to, distance between two wires)
void main() {
  vec3 v = normalize(uEye - vP); float px = uPx * distance(uEye, vP);
  vec3 c = vec3(0.0); float a = 0.0, z = vP.z;
  for (int k = 0; k < N; k++) {
    vec3 s = uStorey[k]; if (z < s.x || z >= s.y) continue;
    float b = smoothstep(0.13, 0.24, px / s.z), t = (z - s.x) / (s.y - s.x), e = px / (s.y - s.x) + 0.03; a = b; c = uMean[k] * b * mix(0.35, 1.25, smoothstep(0.24 - e, 0.24 + e, t) * smoothstep(0.80 + e, 0.80 - e, t));
  }
  float w = pool(); c *= w;
  float h = fwidth(z), line = smoothstep(h * 2.0, h * 1.0, FACE_Z - z); c = mix(c, vec3(0.62, 0.66, 0.72) * w, line * uLine); a = max(a, line * uLine);
  gl_FragColor = vec4(c, a);
}`;function cM(i,e){let t=i.mat.clone(),n=(r,s,a)=>{if(!r.includes(s))throw new Error("inside.js: wafer.js has changed: "+s);return r.replace(s,a)};return t.uniforms={...i.U,...e},t.depthFunc=mo,t.vertexShader=n(n(t.vertexShader,"vP = w.xyz;","vP = uHome + position; vS = w.xyz;"),"attribute float aKind;","attribute float aKind; uniform vec3 uHome; varying vec3 vS;"),t.fragmentShader=n(n(n(n(t.fragmentShader,"textureGrad(tChip, g, gx, gy)","textureGrad(tChip, crisp(g, gx, gy), gx, gy)"),"cameraPosition - vP","uFaceEye - vP"),"uniform sampler2D tChip;",`uniform sampler2D tChip; uniform vec3 uFaceEye; uniform vec4 uLip, uFall; uniform float uCrisp; varying vec3 vS;
  vec2 crisp(vec2 g, vec2 gx, vec2 gy) {
    vec2 size = vec2(textureSize(tChip, 0)), t = g * size - 0.5, k = floor(t), w = clamp((abs(gx) + abs(gy)) * size, 0.02, 1.0);
    return mix(g, (k + clamp((t - k - 0.5) / w + 0.5, 0.0, 1.0) + 0.5) / size, uCrisp);
  }`),"gl_FragColor = vec4(c, 1.0);",`
  // (as the cut opens, each side of it catches the light on its edge; and the light falls off towards the back)
  c *= exp(-pow(max(0.0, (vS.y - uFall.x) * uFall.y), 2.0)) * mix(1.0, uFall.w, uFall.z);
  float q = abs(vH.y - uLip.x), w_ = fwidth(vH.y); c = mix(c, uLip.w * vec3(0.62, 0.66, 0.72), uLip.z * smoothstep(w_ * 2.0, w_ * 0.9, q));
  gl_FragColor = vec4(c, 1.0);`),t}async function gg({studio:i,wafer:e,light:t,pause:n}){let r=new Mt,s=await og(n);await n();let a=cg(s),o=document.createElement("canvas");o.width=t.width,o.height=t.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(t,0,0),t.close(),await n();let l=o.height/4,u=new Uint8Array(Bs*l*4);for(let ee=0;ee<4;ee++){let oe=c.getImageData(0,ee*l,Bs,l).data;for(let se=0;se<Bs*l*4;se+=4)u[se+ee]=oe[se];await n()}o.width=o.height=1;let h=new tr(u,Bs,l);h.minFilter=h.magFilter=wn,h.needsUpdate=!0,await n();let f=256,d=new Uint8Array(f*f*4),m=new Float32Array(f*f);{let ee=7,oe=()=>((ee=ee*16807%2147483647)-1)/2147483646;for(let se=0;se<3;se++){m.fill(0);for(let[ce,$]of[[8,.2],[32,.35],[128,.45]]){let ue=Float32Array.from({length:ce*ce},oe),Je=ce/f;for(let nt=0;nt<f;nt++)for(let Ue=0;Ue<f;Ue++){let Qe=Ue*Je,Ge=nt*Je,$e=Qe|0,B=Ge|0,Oe=Qe-$e,he=Ge-B,Ee=Oe*Oe*(3-2*Oe),Ke=he*he*(3-2*he),Ye=(xt,Te)=>ue[Te%ce*ce+xt%ce];m[nt*f+Ue]+=$*Mn(Mn(Ye($e,B),Ye($e+1,B),Ee),Mn(Ye($e,B+1),Ye($e+1,B+1),Ee),Ke)}}for(let ce=0;ce<f*f;ce++)d[ce*4+se]=m[ce]*255;await n()}for(let se=0;se<f*f;se++)d[se*4+3]=255}let v=new tr(d,f,f);v.wrapS=v.wrapT=ri,v.minFilter=_n,v.magFilter=wn,v.generateMipmaps=!0,v.anisotropy=4,v.needsUpdate=!0,await n();let g={...i.U,tBake:{value:h},tGrain:{value:v},uEye:{value:Ln(0,0,1)},uS:{value:Ln(0,0,0)},uPool:{value:new _t(0,0,0,0)},uSide:{value:new _t(-1,0,0,0)},uTop:{value:new be(0,0)},uSlit:{value:new be(1,0)},uK:{value:5e-6},uFar:{value:1},uPx:{value:1},uSink:{value:0},uKey:{value:new _t(2.4,1.6,1/4.6,0)},uDark:{value:new _t(1,1,0,0)},uCu:{value:Ln(.95,.43,.215)},uGain:{value:new _t(.85,.7,.028,.12)}},p=Go(),x={...p.U,uRoom:i.U.uRoom},b=Go(),y={BAKE_W:Bs,BAKE_H:l,FLOOR_AT:a,FLOOR_X:hs[0].toFixed(1),FLOOR_W:(hs[1]-hs[0]).toFixed(1),FLOOR_Y:(2.35+(5-.5)*4).toFixed(3),CPP:4 .toFixed(1),FACE_Z:213 .toFixed(1),GATE:Ul.toFixed(3)},A=(ee,oe,se={},ce={})=>new At({uniforms:{...g,...se},vertexShader:ee,fragmentShader:oe,defines:{...y,...ce.defines||{}},...ce.is}),E=new Mt;E.scale.setScalar(5e-6),r.add(E);let w=(ee,oe,se=0)=>{let ce=new Xe(ee,oe);return ce.frustumCulled=!1,ce.renderOrder=se,E.add(ce),ce},S=tM(),M={defines:{ROUND:""}},_=A(kl,zl),I=A(kl,zl,x,{defines:{LOW:""}}),L=A(kl,zl,{},M),C=A(kl,zl,x,{defines:{ROUND:"",LOW:""}}),D=(ee,oe)=>{let se=oe.length,ce=new Float32Array(se*3),$=new Float32Array(se*3),ue=new Float32Array(se*3),Je=new Float32Array(se*4),nt=new Float32Array(se*4);oe.forEach((Ue,Qe)=>{let Ge=Ue.shared<0?Ue:s.boxes[Ue.shared];ce.set(Ue.c,Qe*3),$.set(Ue.h,Qe*3),ue.set([Ge.b.turned?-Ge.n[0]:Ge.n[0],Ge.deep?-Ge.n[1]:Ge.n[1],Ge.n[2]],Qe*3),Je.set([Ue.mat,Ue.rnd,Ue.tx,Ue.ty],Qe*4),nt.set([Ge.a.x,Ge.a.y,Ge.b.x,Ge.b.y],Qe*4)});for(let[Ue,Qe,Ge]of[["aC",ce,3],["aH",$,3],["aN",ue,3],["aM",Je,4],["aA",nt,4]])ee.setAttribute(Ue,new mi(Qe,Ge));return ee.instanceCount=se,ee},U=s.groups.map(([ee,oe],se)=>{let ce=s.boxes.slice(ee,oe),$=ce.filter(Je=>Je.round),ue=ce.filter(Je=>!Je.round);return se<$n.length?{mesh:[w(D(qo(S),ue),_),w(D(qo(dg(5)),$),L)],p:$n[se].p}:{mesh:[w(D(qo(S),ue),I),w(D(qo(dg(6)),$),C)],p:1.6}});await n();let O=(ee,oe,se,ce,$)=>{let ue=qo(nM(ee,se,$)),Je=oe.length,nt=new Float32Array(Je*4),Ue=new Float32Array(Je*4);return oe.forEach((Ge,$e)=>{let B=Ge.shared<0?Ge:oe[Ge.shared];nt.set([Ge.x,Ge.y0,Ge.y1,Ge.rnd],$e*4),Ue.set([B.a.x,B.a.y,B.a.w,B.a.h],$e*4)}),ue.setAttribute("aC",new mi(nt,4)),ue.setAttribute("aA",new mi(Ue,4)),ue.instanceCount=Je,w(ue,A(iM,rM,x,{defines:{SILICON:ce,LOW:""}}))};U[U.length-1].mesh.push(O(sg,s.fins,!1,"vec3(0.29, 0.355, 0.465)",xd),O(ag,s.epis,!0,"vec3(0.27, 0.30, 0.36)")),await n();let ie=ee=>{let oe=[],se=[],ce=[],$=[];for(let[Je,nt,Ue,Qe,Ge,$e]of ee){let B=oe.length/3;oe.push(...Je,...nt,...Ue,...Qe);for(let Oe=0;Oe<4;Oe++)se.push(...Ge),ce.push($e);$.push(B,B+1,B+2,B,B+2,B+3)}let ue=new Ct;return ue.setAttribute("position",new ct(oe,3)),ue.setAttribute("normal",new ct(se,3)),ue.setAttribute("aF",new ct(ce,1)),ue.setIndex($),ue},z=1200,le=1380,H=(ee,oe,se,ce=0)=>[[-z,ce,ee],[z,ce,ee],[z,ce,oe],[-z,ce,oe],[0,-1,0],se],re=[H(-170,-2.2,0),H(-2.2,0,2),[[-z,.004,0],[z,.004,0],[z,s.deep+2,0],[-z,s.deep+2,0],[0,0,1],1]];{let ee=0,oe=s.deep+.5;$n.forEach((se,ce)=>{let $=ce+1<$n.length?(se.z1+$n[ce+1].z0)/2:213-.5,ue=se.deep*1.01;ce||(re.push([[-z,oe,0],[z,oe,0],[z,oe,se.z0],[-z,oe,se.z0],[0,-1,0],3]),ee=se.z0),re.push([[-z,ue,ee],[z,ue,ee],[z,ue,$],[-z,ue,$],[0,-1,0],3],[[-z,oe,ee],[z,oe,ee],[z,ue,ee],[-z,ue,ee],[0,0,1],3]),oe=ue,ee=$})}for(let ee of[-1,1])re.push([[ee*z,0,-170],[ee*z,le,-170],[ee*z,le,213],[ee*z,0,213],[ee,0,0],4]);let Pe=A(sM,aM,x,{defines:{LOW:""},is:{side:Nt}});w(ie(re),Pe);let Me=w(ie([[[-z,0,-170],[z,0,-170],[z,0,213],[-z,0,213],[0,1,0],4],...[-1,1].map(ee=>[[ee*z,0,-170],[ee*z,-1020,-170],[ee*z,-1020,213],[ee*z,0,213],[ee,0,0],4])]),Pe),V=$n.length+2,ne=[],pe=[];{let ee=$n.map((oe,se)=>se?($n[se-1].z1+oe.z0)/2:oe.z0);ne.push(Ln(0,$n[0].z0,2.2)),pe.push(Ln(.05,.05,.055)),$n.forEach((oe,se)=>{ne.push(Ln(ee[se],ee[se+1]??oe.z1+2,oe.p)),pe.push(Ln(.17,.095,.062))}),ne.push(Ln($n.at(-1).z1+2,213,900)),pe.push(Ln(0,0,0))}let fe={uStorey:{value:ne},uMean:{value:pe},uLine:{value:0}},Ae=w(new Ct().setAttribute("position",new ct([-z,0,0,z,0,0,z,0,213,-z,0,213],3)).setIndex([0,1,2,0,2,3]),A("varying vec3 vP; void main() { vP = position; vP.y -= 0.0004 / 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0); gl_Position.z -= 1.2e-4 * gl_Position.w; }",oM,fe,{defines:{N:V},is:{transparent:!0,depthWrite:!1,blending:La,blendSrc:Ls,blendDst:_s,side:Nt}}),5),me={uHome:{value:Ln(0,0,0)},uFaceEye:{value:Ln(0,0,1)},uLip:{value:new _t(ja*5e-6,0,0,1)},uFall:{value:new _t(0,0,0,.9)},uCrisp:{value:0}},ye=cM(e,{...b.U,...me}),We=(ee,oe)=>{let se=Vi/2,ce=new Ct;ce.setAttribute("position",new ct([-se,ee,0,se,ee,0,se,oe,0,-se,oe,0],3)),ce.setAttribute("normal",new ct([0,0,1,0,0,1,0,0,1,0,0,1],3)),ce.setAttribute("aKind",new ct([0,0,0,0],1)),ce.setIndex([0,1,2,0,2,3]);let $=new Xe(ce,ye);return $.frustumCulled=!1,$.renderOrder=2,r.add($),$},J=We(ja*5e-6,Vi/2),ve=We(-Vi/2,ja*5e-6),N=Ln(0,0,0),je=Ln(0,0,0),Ie=Ln(0,0,0),Be=Ln(0,0,0),Fe=Ln(0,0,0),tt=Ln(0,0,0),De=Ln(0,0,0),P=[0,0,0],T={...Ol[2],at:[0,0,0]},Q=[Ol[0],Ol[1],T],de=[ug,lg,T],we=(ee,oe,se,ce,$)=>{let ue=se.base[oe];Be.set(Mn(ue.at[0],se.at.x+ce.at[0],$),Mn(ue.at[1],se.at.y+ce.at[1],$),Mn(ue.at[2],se.at.z+ce.at[2],$)),De.set(Mn(0,ce.up[0],$),Mn(1,ce.up[1],$),Mn(0,ce.up[2],$)).normalize();for(let Je=0;Je<3;Je++)P[Je]=Mn(ue.c[Je],ce.c[Je],$);ee.set(oe,Be,se.at,Mn(ue.w,ce.w,$),Mn(ue.h,ce.h,$),P,Mn(ue.p,ce.p,$),$>0?De:null)};function ge(ee){let oe=pg(ee.d),se=ee.camera,ce=ee.w/ee.h,$=ce<1,ue=$?50:34,Je=Math.tan(Kn.degToRad(ue)/2),nt=Je*ce,Ue=Math.exp($?Or.tall(oe):Or.wide(oe)),Qe=Ue/(2*($?Je:nt)),Ge=Kn.degToRad(Or.el(oe)+($?eM(oe):0)),$e=Kn.degToRad(Or.az(oe)),B=Tn(oe,.02,.3);N.set(Or.x(oe),Mn(-ja,0,B)+Or.y(oe),Or.z(oe)),je.set(Math.sin($e)*Math.cos(Ge),-Math.cos($e)*Math.cos(Ge),Math.sin(Ge)),Ie.set(-Math.sin($e)*Math.sin(Ge),Math.cos($e)*Math.sin(Ge),Math.cos(Ge)),tt.set(ee.at.x,ee.at.y+ja*5e-6,ee.at.z-213*5e-6),E.position.copy(tt),Me.position.set(0,-bd(oe),0),J.position.copy(ee.at),ve.position.set(ee.at.x,ee.at.y-bd(oe)*5e-6,ee.at.z),g.uEye.value.copy(N).addScaledVector(je,Qe),g.uPx.value=2*nt/(ee.w*ee.dpr),Fe.copy(tt).addScaledVector(N,5e-6),se.fov=ue,se.aspect=ce,se.near=Qe*5e-6*.25,se.far=(Qe*7+120)*5e-6,se.position.copy(Fe).addScaledVector(je,Qe*5e-6),se.up.copy(Ie),se.lookAt(Fe),se.updateProjectionMatrix();let Oe=$?Math.max(0,ee.low-.29)*Tn(oe,.66,.96):0,he=$?0:Or.put(oe),Ee=$?-Or.low(oe)-2*Oe:0,Ke=se.projectionMatrix.elements;Ke[8]=-he,Ke[9]=-Ee,se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.updateMatrixWorld();let Ye=Tn(oe,.03,.16);T.at[0]=-je.x*1.1+Mn(.2,-.3,Tn(oe,.14,.64)),T.at[1]=je.y*1.1,T.at[2]=-je.z*1.1+.1;for(let xe=0;xe<3;xe++){we(i,xe,ee,Q[xe],Ye),we(p,xe,ee,de[xe],Ye);let X=ee.base[xe];b.set(xe,Be.fromArray(X.at),ee.at,X.w,X.h,X.c,X.p,null)}me.uHome.value.copy(ee.at),Be.copy(se.position);let xt=yd[0][$?4:3]/(2*($?Je:nt))*5e-6;me.uFaceEye.value.set(ee.at.x,ee.at.y,ee.at.z+xt).lerp(Be,.05*Tn(oe,.05,.4)),me.uCrisp.value=Tn(oe,.05,.13),me.uLip.value.z=.8*Tn(oe,.032,.055),me.uLip.value.w=Mn(1,.7,Tn(oe,.2,.4)),me.uFall.value.set(ee.at.y+ja*5e-6,Tn(oe,.02,.14)/(Mn(3e3,420,Tn(oe,.1,.36))*5e-6),Tn(oe,.08,.3),.72),g.uS.value.copy(ee.at),g.uK.value=Mn(5e-6,.42/Qe,Tn(oe,.2,.5)),g.uFar.value=1/Qe,g.uPool.value.set(N.x,N.y,N.z,Mn(0,.75,Tn(oe,.3,.6))),g.uSide.value.set($?0:-Math.cos($e),$?0:-Math.sin($e),0,10*Tn(oe,.62,.95)),g.uSink.value=.9*Tn(oe,.52,.86),g.uKey.value.z=1/Math.max(4.6,.25*Ue),g.uKey.value.w=.7*Tn(oe,.3,.55),g.uSlit.value.set(Math.max(1,bd(oe)),2.2*(1-Tn(oe,.06,.17)));{let xe=Tn(oe,.66,.96),X=ee.w*ee.dpr,k=ee.h*ee.dpr;$?g.uDark.value.set(0,1/(.1*k),(.7-Oe)/.1,xe):g.uDark.value.set(1/(.18*X),0,.285/.18,xe)}{let xe=Tn(oe,.42,.6),X=Tn(oe,.82,.98);$?g.uTop.value.set(Mn(.2,.31,X),xe*Math.exp(Mn(Math.log(13),Math.log(420),X))):g.uTop.value.set(.12,xe*Mn(26,8,X))}let Te=ee.w*ee.dpr/Ue;for(let xe of U)for(let X of xe.mesh)X.visible=xe.p*Te>(xe===U[U.length-1]?1.7:2.6)&&oe>.05;E.visible=oe>0,Ae.visible=oe>0,J.visible=ve.visible=g.uEye.value.z>213+.5,fe.uLine.value=.8*Tn(oe,.05,.1)}return{group:r,set:ge}}var ci=(i,e,t)=>new F(i,e,t),Gs=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),lM=(i,e,t)=>Gs((i-e)/(t-e)),Md=i=>i*i*(3-2*i),kr=(i,e,t)=>i+(e-i)*t,Vs=(i,e,t)=>Md(lM(i,e,t)),Fn=[.0366,-.0386],vi=.0745,wd=.112,Ka=.04,Ed=.034,Ya=-.125,xg=.62,_d=[25.88,.051,.285,-.733,-.715,.22,.345,-.046,-.491,-.013,.061],vg=(i,e)=>{let t=e>0?i:Math.PI-i,n=_d[0];for(let r=1;r<6;r++)n+=_d[2*r-1]*Math.cos(r*t)+_d[2*r]*Math.sin(r*t);return n/1e3};function uM(i,e,t){let n=new Map,r=new Uint32Array(i.count),s=[],a=[];for(let c=0;c<i.count;c++){let l=i.getX(c),u=i.getY(c),h=i.getZ(c),f=`${Math.round(l/t)},${Math.round(u/t)},${Math.round(h/t)}`,d=n.get(f);d===void 0&&(d=s.length/3,n.set(f,d),s.push(l,u,h)),r[c]=d}let o=new Set;for(let c=0;c<e.count;c+=3){let l=r[e.getX(c)],u=r[e.getX(c+1)],h=r[e.getX(c+2)];if(l===u||u===h||l===h)continue;let f=[l,u,h].sort((d,m)=>d-m).join();o.has(f)||(o.add(f),a.push(l,u,h))}return[s,a]}var Xo=`
${rr}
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
}`,hM="uniform mat4 uOwn; centroid varying vec3 vP, vN, vL; centroid varying vec2 vUv2; void main() { vUv2 = uv; vL = (uOwn * vec4(position, 1.0)).xyz; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fM=`
${Xo}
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
  gl_FragColor = vec4(c * (1.0 - 0.85 * behind * smoothstep(0.0325, 0.0300, length(off))), 1.0);
}`,dM="attribute float aKind; attribute vec2 aOff; varying vec3 vP, vN; varying vec2 vO; varying float vK; void main() { vK = aKind; vO = aOff; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",pM=`
${Xo}
uniform sampler2D tPicture; uniform float uNear; varying vec3 vP, vN; varying vec2 vO; varying float vK;
void main() {
  vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.0) n = -n; vec3 r = reflect(-v, n);
  float F = 0.05 + 0.95 * pow(1.0 - max(0.0, dot(n, v)), 5.0);
  vec3 c = (lamp(0, vP, r, vec2(0.16)) + lamp(1, vP, r, vec2(0.16)) + lamp(2, vP, r, vec2(0.16)) + room(r) * 0.4) * (0.04 + 0.5 * F) + (lE[0] * falls(0, vP, n) + lE[1] * falls(1, vP, n)) * 0.007;
  c += (textureLod(tPicture, vec2(-vO.x, vO.y) * KEEP_ + 0.5, 4.6).rgb * 0.55 + 0.004) * vK * vK;   // (its inner side stands in the light of the picture)
  gl_FragColor = vec4(c * uNear, 1.0);
}`,mM="attribute vec3 aAt; attribute float aSide; varying vec3 vP, vL, vN, vAt; varying float vSide; void main() { vL = position; vAt = aAt; vSide = aSide; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",gM=`
${Xo}
uniform sampler2D tPicture; uniform vec3 uCam; uniform float uLive, uSoft, uNear, uBend; varying vec3 vP, vL, vN, vAt; varying float vSide;
void main() {
  vec3 d = normalize(vL - uCam), v = normalize(cameraPosition - vP), n = normalize(vN);
  float rim = 1.0 - smoothstep(1.0 - uSoft, 1.0, vAt.z), aside = smoothstep(0.50, 0.90, d.z);
  vec2 hit = vL.xy + d.xy * (${(vi+Ka).toFixed(4)} - vL.z) / max(0.08, d.z) - vec2(vSide * ${Fn[0]}, ${Fn[1]}), q = vec2(-hit.x, hit.y) / ${Ed.toFixed(4)};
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
}`,vM=`
attribute vec4 aRay; attribute vec3 aAdd; uniform float uTable, uCount; varying vec3 vAdd;
void main() {
  vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float h = p.y - uTable, w = 1.0; vec2 at = p.xz; vAdd = aAdd; vec4 ray = aRay;
  if (ray.w > 1.5) ray = vec4((modelMatrix * vec4(ray.xyz, 1.0)).xyz, 1.0);
  if (ray.w > 0.5) { float H = ray.y - uTable; w = H - h; at = ray.xz * w + (p.xz - ray.xz) * H; }
  else at -= ray.xz * h / ray.y;
  gl_Position = vec4(at / ${xg.toFixed(3)}, (0.9 - 1.8 * (float(gl_InstanceID) + 0.5) / uCount) * w, w);
}`,xM="varying vec3 vAdd; void main() { gl_FragColor = vec4(vAdd, 1.0); }",bM=`
${Xo}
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
  vec2 at = vP.xz / ${xg.toFixed(3)} * 0.5 + 0.5; vec3 kept = vec3(0.0);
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
}`,yM=`
${Xo}
varying vec3 vD; void main() { gl_FragColor = vec4(around(normalize(vD)), 1.0); }`;function wM(i=256){let e=new Uint8Array(i*i*4),t=(o,c)=>{let l=c,u=new Float32Array(o*o);for(let h=0;h<u.length;h++)l=l*16807%2147483647,u[h]=l/2147483647;return u},n=[[4,5],[8,7],[16,11],[32,13],[64,17],[128,19]].map(([o,c])=>[o,t(o,c*7919),t(o,c*104729)]),r=(o,c,l,u)=>{let h=l/i*c,f=u/i*c,d=Math.floor(h),m=Math.floor(f),v=Md(h-d),g=Md(f-m),p=(d+1)%c,x=(m+1)%c;return kr(kr(o[m*c+d],o[m*c+p],v),kr(o[x*c+d],o[x*c+p],v),g)},s=(o,c,l,u)=>{let h=0,f=0;return n.forEach((d,m)=>{l[m]&&(h+=r(d[u],d[0],o,c)*l[m],f+=l[m])}),Gs((h/f-.5)*1.7+.5)*255};for(let o=0;o<i;o++)for(let c=0;c<i;c++){let l=(o*i+c)*4;e[l]=s(c,o,[1,.6,.35,.15,0,0],1),e[l+1]=s(c,o,[0,.4,.7,1,.8,.5],1),e[l+2]=s(c,o,[0,0,.3,.6,1,1],2),e[l+3]=s(c,o,[0,0,0,.5,1,.8],1)}let a=new tr(e,i,i);return a.wrapS=a.wrapT=ri,a.magFilter=wn,a.minFilter=_n,a.generateMipmaps=!0,a.anisotropy=8,a.needsUpdate=!0,a}async function bg({xr:i,renderer:e,pause:t,coarse:n,studio:r,through:s}){let a=new mn,o=new nn(34,1,.004,12),c=new Mt;a.add(c),c.matrixAutoUpdate=!1;let l={...r.U,uEyeA:{value:ci(0,0,0)},uEyeB:{value:ci(0,0,0)},uEyeN:{value:ci(0,0,-1)},uGlow:{value:ci(0,0,0)},uWarm:{value:ci(.55,.05,-.83).normalize()},uRoomLit:{value:1},uTable:{value:Ya},uNear:{value:0},uKeyM:{value:new bt},uKeyV:{value:new bt}},u=null;i.q3.traverse(G=>{G.isMesh&&(u=G)});let h=u.material,f=u.geometry,d=new bt().copy(u.matrixWorld),m=(G,te)=>(G.matrixAutoUpdate=!1,G.matrix.copy(te),G.frustumCulled=!1,c.add(G),G),v=n?768:1024,g=new Es(v,v,cr);g.compareFunction=al,g.minFilter=g.magFilter=wn;let p=new an(v,v,{depthTexture:g,generateMipmaps:!1}),x=new At({uniforms:{...l,tMap:{value:h.map},tOrm:{value:h.roughnessMap},tNor:{value:h.normalMap},uNor:{value:h.normalScale},uOwn:{value:d},tKey:{value:g}},vertexShader:hM,fragmentShader:fM,side:Nt,defines:{EX:Fn[0].toFixed(5),EY:`(${Fn[1].toFixed(5)})`,LZ:vi.toFixed(5)}});m(new Xe(f,x),d);let b=i.panes.children[0].material,y=new At({uniforms:{...b.uniforms,uScan:{value:-9},uLamp:{value:0},uBoxes:{value:1}},vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,defines:b.defines,side:b.side});for(let G of i.panes.children)G.updateMatrixWorld(!0),m(new Xe(G.geometry,y),G.matrixWorld);await t();let A=96,E=new bt,w=new Ct,S=new Ct;{let G=[[1.125,.0052,-.8,.6],[.985,4e-4,-.8,.6],...Wa(.95,4e-4,.015,0,Wi,4).map(([ze,Re,Ne,Ze])=>[ze,4e-4+(Re-4e-4)*.05,Ne,Ze]),...Wa(.905,4e-4,.015,Wi,Math.PI,4).map(([ze,Re,Ne,Ze])=>[ze,4e-4+(Re-4e-4)*.05,Ne,Ze]),[.89,4e-4,-.55,.83],[.8,-.0018,-.55,.83]],te=[],ae=[],Se=[],Z=[],ke=[];for(let ze of[-1,1]){let Re=te.length/3;G.forEach(([Ne,Ze,qe,et],ht)=>{for(let Et=0;Et<=A;Et++){let R=Et/A*Gi,W=vg(R,ze)*Ne,q=Math.cos(R)*W,Y=Math.sin(R)*W;te.push(ze*Fn[0]+q,Fn[1]+Y,vi+4e-4-Ze+wd*Y),ae.push(Math.cos(R)*qe,Math.sin(R)*qe,-et),Se.push(ht>G.length-2?1:ht>G.length-3?.3:0),Z.push(q,Y)}});for(let Ne=0;Ne<G.length-1;Ne++)for(let Ze=0;Ze<A;Ze++){let qe=Re+Ne*(A+1)+Ze,et=qe+A+1;ke.push(qe,et,qe+1,qe+1,et,et+1)}}w.setAttribute("position",new ct(te,3)),w.setAttribute("normal",new ct(ae,3)),w.setAttribute("aKind",new ct(Se,1)),w.setAttribute("aOff",new ct(Z,2)),w.setIndex(ke)}{let G=[],te=[],ae=[],Se=[],Z=[];for(let ze of[-1,1]){let Re=G.length/3;for(let Ne=0;Ne<=10;Ne++)for(let Ze=0;Ze<=A;Ze++){let qe=Ne/10,et=Ze/A*Gi,ht=vg(et,ze)*.842*qe,Et=Math.cos(et)*ht,R=Math.sin(et)*ht,W=ci(Et/.026,R/.026-wd,-1).normalize();G.push(ze*Fn[0]+Et,Fn[1]+R,vi-3e-4+wd*R+.003*qe*qe),te.push(W.x,W.y,W.z),ae.push(Et,R,qe*.842/.81),Se.push(ze)}for(let Ne=0;Ne<10;Ne++)for(let Ze=0;Ze<A;Ze++){let qe=Re+Ne*(A+1)+Ze,et=qe+A+1;Z.push(qe,qe+1,et,qe+1,et+1,et)}}S.setAttribute("position",new ct(G,3)),S.setAttribute("normal",new ct(te,3)),S.setAttribute("aAt",new ct(ae,3)),S.setAttribute("aSide",new ct(Se,1)),S.setIndex(Z)}let M=new an(n?704:896,n?704:896,{type:Sn,depthBuffer:!1,generateMipmaps:!0,minFilter:_n});M.texture.anisotropy=4,m(new Xe(w,new At({uniforms:{...l,tPicture:{value:M.texture}},defines:{KEEP_:(.42/Ed).toFixed(3)},vertexShader:dM,fragmentShader:pM,side:Nt})),E);let _={...l,tPicture:{value:M.texture},uCam:{value:ci(0,0,0)},uLive:{value:0},uSoft:{value:.2},uBend:{value:0}};m(new Xe(S,new At({uniforms:_,vertexShader:mM,fragmentShader:gM,side:Nt,transparent:!0,depthWrite:!1,blending:La,blendSrc:Ls,blendDst:_s})),E);let I=new Ct;I.setAttribute("position",S.attributes.position),I.setIndex([...S.index.array.slice(0,S.index.count/2)]);let L=m(new Xe(I,new Xt({colorWrite:!1,side:Nt})),new bt().makeTranslation(0,0,2e-4));L.renderOrder=-10,await t();let C=f.attributes.position,D=ci(0,0,0),U=-.3633,O=[];{let G=new Float32Array(C.count),te=new Float32Array(C.count);for(let ae=0;ae<C.count;ae++)D.fromBufferAttribute(C,ae).applyMatrix4(d),G[ae]=D.y,te[ae]=D.z;for(let ae=0;ae<=12;ae++){let Se=U*ae/12,Z=Math.cos(Se),ke=Math.sin(Se),ze=9;for(let Re=0;Re<G.length;Re++){let Ne=Z*G[Re]-ke*te[Re];Ne<ze&&(ze=Ne)}O.push(ze)}}await t();let ie=G=>{let te=Gs(G)*12,ae=Math.min(11,Math.floor(te));return kr(O[ae],O[ae+1],te-ae)},[z,le]=uM(C,f.index,.0042/d.getMaxScaleOnAxis()),H=new an(n?512:768,n?512:768,{type:Sn}),re={uTable:l.uTable,uCount:{value:1}},Pe=new Pa;Pe.setAttribute("position",new ct(z,3)),Pe.setIndex(le);let Me=G=>[(.5+G*.7548776662)%1,(.5+G*.569840291)%1],V=n?[24,32,8]:[32,48,16],ne=V[0]+V[1]+V[2],pe=new mi(new Float32Array(ne*4),4),fe=new mi(new Float32Array(ne*3),3);Pe.setAttribute("aRay",pe),Pe.setAttribute("aAdd",fe),Pe.instanceCount=re.uCount.value=ne;let Ae=new bt().copy(d).invert();for(let G=0;G<ne;G++){let te=G<V[0]?0:G<V[0]+V[1]?1:2,[ae,Se]=Me(G);if(te===1){let Z=Math.sqrt(ae)*.985,ke=Se*Gi;pe.setXYZW(G,Math.cos(ke)*Z,Math.sqrt(1-Z*Z),Math.sin(ke)*Z,0)}if(te===2){let Z=Math.sqrt(ae)*.018,ke=Se*Gi;D.set((G%2?1:-1)*Fn[0]+Math.cos(ke)*Z,Fn[1]+Math.sin(ke)*Z,vi-.004).applyMatrix4(Ae),pe.setXYZW(G,D.x,D.y,D.z,2)}fe.setXYZ(G,te===0?1/V[0]:0,te===1?1/V[1]:0,te===2?1/V[2]:0)}let me=new Xe(Pe,new At({uniforms:re,vertexShader:vM,fragmentShader:xM,side:Nt,blending:La,blendSrc:Ls,blendDst:Ls,depthFunc:go}));me.frustumCulled=!1,me.matrixAutoUpdate=!1;let ye=new mn;ye.add(me),await t();let We=new an(512,512,{type:Sn,generateMipmaps:!0,minFilter:_n,depthTexture:new Es(512,512,cr)}),J=new nn,ve=new an(128,128,{type:Sn,depthBuffer:!1,generateMipmaps:!0,minFilter:_n}),N=new bt,je=new mn,Ie=new Xe(new jt(2,2),new At({uniforms:{tFar:{value:We.depthTexture},uMirrorI:{value:N},uTable:l.uTable},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform highp sampler2D tFar; uniform mat4 uMirrorI; uniform float uTable; varying vec2 vUv; void main() { vec2 s = vec2(0.0);
      for (int i = 0; i < 16; i++) { vec2 u = vUv + (vec2(i % 4, i / 4) - 1.5) / 512.0; float z = texture2D(tFar, u).r; if (z < 1.0) { vec4 q = uMirrorI * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); s += vec2(max(0.0, q.y / q.w - uTable), 1.0); } }
      gl_FragColor = vec4(s / 16.0, 0.0, 1.0); }`}));Ie.frustumCulled=!1,je.add(Ie);let Be={...l,tNoise:{value:wM()},tMirror:{value:We.texture},tLaid:{value:H.texture},uMirrorM:{value:new bt},tHigh:{value:ve.texture},uMirrorPx:{value:new be(1/512,1/512)},uMirrorS:{value:new be(1,1)},uFocus:{value:ci(1,0,0)},uCoc:{value:5}},Fe=new Xe(new jt(8,8),new At({uniforms:Be,vertexShader:"varying vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:bM}));Fe.rotation.x=-Wi,Fe.position.y=Ya,Fe.renderOrder=4,a.add(Fe);let tt=new Xe(new jt(2,2),new At({uniforms:{...l,uInv:{value:new bt}},depthWrite:!1,vertexShader:"uniform mat4 uInv; varying vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1.0, 1.0); vD = a.xyz / a.w - cameraPosition; gl_Position = vec4(position.xy, 0.99999, 1.0); }",fragmentShader:yM}));tt.renderOrder=5,tt.frustumCulled=!1,a.add(tt),await t();let De=[ci(.62,.36,-.62),ci(0,-.05,0)],P=[1,.78,.54],T=new fi(-.19,.19,.19,-.19,.5,1.7);T.position.copy(De[0]),T.lookAt(De[1]),T.updateMatrixWorld(),l.uKeyM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(T.projectionMatrix).multiply(T.matrixWorldInverse),l.uKeyV.value.copy(T.matrixWorldInverse);let Q=new mn,de=new Xe(f,new Xt({colorWrite:!1,side:Nt}));de.matrixAutoUpdate=!1,de.frustumCulled=!1,Q.add(de);function we(G,te){let ae=kr(.55,1,Vs(G,.12,.55));r.set(0,De[0],De[1],.4,.4,P,19*ae),r.set(1,D.set(-.75,.7,.95),De[1],.9,.5,[1,.94,.87],4.2*Vs(G,.3,.66)),r.set(2,D.set(-.95,.55,-1.55),De[1],1.7,.42,[1,.8,.62],1.7*ae),l.uFade.value=0,l.uGlow.value.set(.84,.91,1).multiplyScalar(te)}r.set(0,De[0],De[1],.4,.4,P,1);for(let G=0;G<V[0];G++){let[te,ae]=Me(G);D.copy(r.U.lC.value[0]).addScaledVector(r.U.lU.value[0],te*2-1).addScaledVector(r.U.lV.value[0],ae*2-1),pe.setXYZW(G,D.x,D.y,D.z,1)}let ge=[.5,.215,-.058],ee=ci(0,0,0),oe=new bt,se="",ce=null,$=.03,ue=[.5,1,0,1];function Je(G){ue=G,se=""}function nt(G,te){let ae=`${G}|${te.toFixed(3)}`;if(ae===se)return;se=ae;let Se=Math.tan(Kn.degToRad(G)/2),Z=Se*te,ke=te<1,[ze,Re,Ne,Ze]=ue;$=.0166/Math.hypot(Se,Z);let qe=-Fn[0],et=Fn[1],[ht,Et,R]=ge,W=(Re-ze)*(ke?.96:.74),q=ke?(Ze-Ne)*.9:.44,Y=.8,j=0,Le=0;Ye(1),B.multiplyMatrices($e,d);for(let dt=0;dt<4;dt++){let Tt=9,lt=-9,It=9,Yt=-9;ee.set(Math.sin(ht)*Math.cos(Et)*Y,R+Math.sin(Et)*Y,Math.cos(ht)*Math.cos(Et)*Y),oe.lookAt(ee,Ge.set(0,R,0),o.up).setPosition(ee).invert().multiply(B);for(let Kt=0;Kt<z.length;Kt+=3){D.set(z[Kt],z[Kt+1],z[Kt+2]).applyMatrix4(oe);let vn=-D.x/D.z,kt=-D.y/D.z;vn<Tt&&(Tt=vn),vn>lt&&(lt=vn),kt<It&&(It=kt),kt>Yt&&(Yt=kt)}Y*=Math.max((lt-Tt)/(2*Z*W),(Yt-It)/(2*Se*q)),j=(Tt+lt)/2/Z,Le=(It+Yt)/2/Se}let He=Math.max(.36,.118/Z),at=[[0,qe,et,vi,Math.PI,0,$,0],[.05,qe,et,vi,Math.PI,0,$*1.16,0],[.13,qe,et,vi,Math.PI,0,Math.max(.066,$*1.9),0],[.2,qe*.93,et,vi,Math.PI,0,Math.max(.115,$*3),0],[.27,qe*.55,et-.001,vi-.01,Math.PI,0,kr(.115,He,.42),0],[.35,0,-.04,vi-.04,Math.PI-.1,.03,He,0],[.46,.004,-.03,0,Math.PI-.95,.1,kr(He,Y,.55),.1],[.58,.004,-.038,0,1.22,.17,kr(He,Y,.88),.55],[.72,0,R,0,ht,Et,Y,1],[1,0,R,0,ht,Et,Y,1]],rt=at.map(dt=>dt[0]);ce=[1,2,3,4,5,6,7].map(dt=>s(rt,at.map(Tt=>dt===6?Math.log(Tt[dt]):Tt[dt]))),ce.put=[ze+Re-1-j,(ke?1-Ne-Ze:-.09)-Le]}function Ue(G,te){nt(G,te);let ae=Math.tan(Kn.degToRad(G)/2)*($+Ka)/Ed;return[ae*te,ae]}let Qe={live:!1,k:1,x:0,y:0,u:0},Ge=ci(0,0,0),$e=new bt,B=new bt,Oe=new bt,he=new bt,Ee=ci(0,0,0),Ke=!0;function Ye(G){let te=Vs(G,.44,.71),ae=Math.pow(te,1.25),Se=.0397*(1-Vs(G,.4,.645));B.makeRotationX(U*ae),$e.makeTranslation(0,Ya-ie(ae)+Se,0).multiply(B),c.matrix.copy($e),c.matrixWorldNeedsUpdate=!0}function xt(G,te,ae,Se=1){nt(te,ae),Ye(G);let Z=ce.map(Le=>Le(G)),ke=Math.exp(Z[5]),ze=Z[3],Re=Z[4],Ne=Math.tan(Kn.degToRad(te)/2);Ge.set(Z[0],Z[1],Z[2]),o.fov=te,o.aspect=ae,o.near=Math.min(.02,ke*.2),o.far=9,o.position.set(Ge.x+Math.sin(ze)*Math.cos(Re)*ke,Ge.y+Math.sin(Re)*ke,Ge.z+Math.cos(ze)*Math.cos(Re)*ke),o.up.set(0,1,0),o.lookAt(Ge),o.updateProjectionMatrix();let Ze=o.projectionMatrix.elements;Ze[8]=-ce.put[0]*Z[6],Ze[9]=-ce.put[1]*Z[6],o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld();let qe=vi-o.position.z;Qe.live=G<.2,Qe.u=G,Qe.k=($+Ka)/(qe+Ka),Qe.x=(o.position.x+Fn[0])/((qe+Ka)*Ne*ae),Qe.y=(Fn[1]-o.position.y)/((qe+Ka)*Ne);let et=.0225/(qe*Ne*ae),ht=.0235/(qe*Ne),Et=(o.position.x+Fn[0])/(qe*Ne*ae),R=(Fn[1]-o.position.y)/(qe*Ne),W=Gs((Et-et+1)/2),q=Gs((Et+et+1)/2),Y=Gs((R-ht+1)/2),j=Gs((R+ht+1)/2);return Qe.box=[W,Y,q-W,j-Y],_.uLive.value=Qe.live?1:0,L.visible=Qe.live,_.uSoft.value=kr(.2,.05,Vs(qe,.05,.22)),l.uNear.value=Vs(qe,.045,.16),_.uBend.value=Vs(G,.2,.3),_.uCam.value.copy(o.position).applyMatrix4(Oe.copy($e).invert()),l.uEyeA.value.set(-Fn[0],Fn[1],vi-.002).applyMatrix4($e),l.uEyeB.value.set(Fn[0],Fn[1],vi-.002).applyMatrix4($e),l.uEyeN.value.set(0,0,-1).transformDirection($e),we(G,Se),Be.uFocus.value.x=o.position.distanceTo(X),tt.material.uniforms.uInv.value.copy(o.matrixWorld).multiply(o.projectionMatrixInverse),Qe}function Te(){let G=9,te=-9,ae=9,Se=-9,Z=B.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse).multiply($e),ke=xe;for(let et=0;et<8;et++){if(ke.set(et&1?.1:-.1,et&2?.088:-.087,et&4?.13:-.134,1).applyMatrix4(Z),ke.w<.03){G=ae=-1,te=Se=1;break}G=Math.min(G,ke.x/ke.w),te=Math.max(te,ke.x/ke.w),ae=Math.min(ae,ke.y/ke.w),Se=Math.max(Se,ke.y/ke.w)}G=Math.max(-1.3,G-.03),te=Math.min(1.3,te+.03),ae=Math.max(-1.3,ae-.03),Se=Math.min(1.3,Se+.03);let ze=2/Math.max(.1,te-G),Re=2/Math.max(.1,Se-ae),Ne=-(G+te)/2*ze,Ze=-(ae+Se)/2*Re,qe=J.projectionMatrix.elements;Be.uMirrorS.value.set(ze*qe[0]*.5,Re*qe[5]*.5);for(let et=0;et<16;et+=4)qe[et]=qe[et]*ze+qe[et+3]*Ne,qe[et+1]=qe[et+1]*Re+qe[et+3]*Ze;J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}let xe=new _t,X=ci(0,Ya+.05,0);function k(){if(e.setClearColor(0,0),(Ke||!he.equals($e))&&(Ke=!1,he.copy($e),me.matrix.multiplyMatrices($e,d),de.matrix.copy(me.matrix),e.setRenderTarget(H),e.render(ye,o),e.setRenderTarget(p),e.render(Q,T)),Qe.live)return;J.position.set(o.position.x,2*Ya-o.position.y,o.position.z),J.up.set(0,-1,0),J.lookAt(Ge.x,2*Ya-Ge.y,Ge.z),J.near=o.near,J.far=o.far,J.projectionMatrix.copy(o.projectionMatrix),J.projectionMatrix.elements[8]*=-1,J.projectionMatrix.elements[9]*=-1,J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.updateMatrixWorld(),Te(),Be.uMirrorM.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N.copy(Be.uMirrorM.value).invert();let G=L.visible,te=_.uLive.value;Ee.copy(_.uCam.value),Fe.visible=tt.visible=L.visible=!1,_.uLive.value=0,_.uCam.value.copy(J.position).applyMatrix4(Oe),e.setRenderTarget(We),e.render(a,J),e.setRenderTarget(ve),e.render(je,J),Fe.visible=tt.visible=!0,L.visible=G,_.uLive.value=te,_.uCam.value.copy(Ee)}function K(){Ke=!0;for(let G of[M,p,H,We,ve])G.dispose()}return{scene:a,camera:o,share:Ue,place:Je,letGo:K,update:xt,light:we,before:k,picture:M,scenes:[a,ye,Q,je]}}var Ja=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Sd=(i,e,t)=>Ja((i-e)/(t-e)),wg=i=>i*i*(3-2*i),Ii=(i,e,t)=>i+(e-i)*t,Gn=(i,e,t)=>wg(Sd(i,e,t)),Ws=(i,e,t)=>new F(i,e,t),yg=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0))),_M=i=>new Promise((e,t)=>setTimeout(()=>t(new Error("it takes too long")),i)),zr=.05,qs=[1.42,1.8],Hl=[2.8,3,3.4,3.62],Xi=3.8,MM=[[1.79,-.03],[1.8,0],[1.82,.05],[1.86,.074],[1.92,.1],[1.98,.127],[2.04,.158],[2.1,.207],[2.16,.258],[2.25,.335],[2.34,.41],[2.46,.495],[2.58,.578],[2.67,.666],[2.76,.788],[2.85,.91],[2.92,.975],[3,1]],EM=[[3.35,1],[3.4,.925],[3.455,.72],[3.51,.595],[3.59,.47],[3.665,.35],[3.72,.262],[3.77,.195],[3.815,.15],[3.87,.1],[3.905,.05],[3.92,0],[3.93,-.03]],Za=[1.8,3.35,3.92],SM=[[-.02,1.765],[0,1.8],[.03,1.862],[.06,1.902],[.1,1.952],[.15,2.014],[.2,2.074],[.25,2.133],[.3,2.193],[.35,2.259],[.4,2.345],[.45,2.465],[.52,2.66],[.6,2.82],[.69,2.95],[1.52,3.37],[1.93,Xi]],Td=i=>Pi(i.map(e=>e[0]),i.map(e=>e[1])),TM=Td(MM),AM=Td(EM),RM=Td(SM);async function _g({canvas:i,stage:e,state:t,words:n,quest:r,light:s,pause:a=yg}){let o=_e=>performance.mark(`now:${_e}`),c=performance.now(),l=()=>window.scheduler?.yield?window.scheduler.yield():new Promise(_e=>setTimeout(_e,0)),u=async()=>{performance.now()-c>8&&(await l(),c=performance.now())},h=new pi({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});h.debug.checkShaderErrors=!1;let f=matchMedia("(pointer: coarse)").matches,d=Math.min(devicePixelRatio||1,2);h.setPixelRatio(d),h.toneMapping=Si,o("renderer"),await a();let m=new mn;m.background=new ot(0);let v=new nn(40,1,.02,60),g=Go(),p=await Qm({studio:g,coarse:f,pause:a});o("wafer"),await a(!0);let x=null;if(r)try{x=await ng({quest:r,renderer:h,pause:a,coarse:f,studio:g,wafer:p}),m.add(x.group)}catch(_e){console.warn("Now chapter: no headset \u2014",_e),x=null}x||n.noHeadset(),o("xray"),await a(!0),m.add(p.mesh);let b=new Xe(new jt(2,2),new At({uniforms:g.wall,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${Jm} void main() { gl_FragColor = vec4(wall(), 1.0); }`})),y=new Mt;y.renderOrder=-10,y.add(b),b.frustumCulled=!1,m.add(y),o("wall"),await a();let A=null;if(x)try{A=await gg({studio:g,wafer:p,light:await Promise.race([s,_M(8e3)]),pause:a}),m.add(A.group)}catch(_e){console.warn("Now chapter: the chip stays shut \u2014",_e),A=null}A||await n.shut(),o("inside"),await a();let E=x?await bg({xr:x,renderer:h,pause:a,coarse:f,studio:g,through:Pi}):null;o("rest"),await a();let w=x?x.SOCW.clone():Ws(0,-.029,.109),S={on:!1,x:0,y:0,sx:0,sy:0,x0:0,y0:0,drag:!1},M=_e=>{let Ve=_e.touches[0];Ve&&(S.x=Ve.clientX,S.y=Ve.clientY,(!S.on||!S.drag)&&(S.x0=S.x,S.y0=S.y),S.drag=!0),S.on=!!Ve};for(let _e of["touchstart","touchmove","touchend","touchcancel"])window.addEventListener(_e,M,{passive:!0});window.addEventListener("pointermove",_e=>{_e.pointerType==="mouse"&&(S.on=!0,S.drag=!1,S.x=_e.clientX,S.y=_e.clientY)},{passive:!0}),document.documentElement.addEventListener("mouseleave",()=>{S.on=!1});let _=new wi(0,0,0,"YXZ"),I=new bt,L=new bt,C=Pi([1.8,2.22,2.62,3,3.3,Xi],[0,-.19,-.41,-.6,-.7,-.36]),D=Pi([1.8,2.22,2.42,2.78,3.24,Xi],[0,.47,.525,.465,.22,0]),U=Pi([1.8,2.32,2.62,Xi],[0,.1,.12,0]),O={x:0,y:0,vx:0,vy:0},ie=4.4,z=.52,le=(_e,Ve)=>Ve*Math.tanh(_e/Ve);function H(_e,Ve){let pt=Gn(_e,Hl[0],Hl[1])*(1-Gn(_e,Hl[2],Hl[3])),it=0,yt=0;if(S.on&&pt>0){let Lt=Math.min(Me,V);[it,yt]=S.drag?[le((S.x-S.x0)/Lt*.9,.2),le((S.y-S.y0)/Lt*.6,.12)]:[.17*Ja(S.x/Me*2-1,-1,1),.1*Ja(S.y/V*2-1,-1,1)]}for(let Lt=Math.min(Ve,.25);Lt>0;Lt-=.017){let gt=Math.min(Lt,.017);O.vy+=(ie*ie*(it*pt-O.y)-2*z*ie*O.vy)*gt,O.y+=O.vy*gt,O.vx+=(ie*ie*(yt*pt-O.x)-2*z*ie*O.vx)*gt,O.x+=O.vx*gt}return Math.abs(O.x)+Math.abs(O.y)+Math.abs(O.vx)+Math.abs(O.vy)>2e-4}function re(_e,Ve){let pt=Gn(_e,2.62,3)*(1-Gn(_e,3.5,Xi));_.set(C(_e)+pt*.009*Math.sin(Ve*.41+1),D(_e)+pt*.014*Math.sin(Ve*.29),U(_e)),I.makeRotationFromEuler(_),(O.x||O.y)&&(_.set(O.x,O.y,0),I.premultiply(L.makeRotationFromEuler(_))),I.setPosition(w.x,w.y,w.z),p.place(I)}let Pe=[[0,[0,-.004,0],-.47,.07,[.112,.092],.1,1,0],[.95,[0,-.004,0],-.4,.08,[.11,.09],.1,1,0],[1.2,[0,-.012,.02],-.3,.1,[.106,.078],.1,1,0,.6],[qs[0],[0,-.018,.04],-.2,.1,[.1,.07],.09,1,.004,.55],[qs[1],[w.x,w.y,w.z],0,0,null,0,0,0],[2.22,[w.x,w.y,w.z],-.054,.018,[.0995,.1077],.0136,.905,0,.507],[2.34,[w.x,w.y,w.z],-.058,.0194,[.129,.14],.018,.969,0,.543],[2.62,[w.x,w.y,w.z],-.02,.03,[.144,.156],.02,1,0,.56],[3,[w.x,w.y-.002,w.z],-.02,.12,[.152,.146],.07,1,0],[3.28,[w.x,w.y,w.z],-.02,.11,[.148,.148],.05,1,0],[Xi,[w.x,w.y,w.z],0,.06,null,0,0,0]];x||(Pe[5][8]=Pe[6][8]=Pe[7][8]=.9);let Me=1,V=1,ne=.3,pe=.4,fe=34,Ae=null,me=0;function ye(){let _e=Me/V<1;fe=_e?50:34,ne=Math.tan(Kn.degToRad(fe)/2),pe=ne*Me/V;let Ve=_e?.96:.6,pt=(ft,dn,Nn)=>_e?Ja((1.93-2*ft)/dn,.36,Nn):.88,it=pt(n.low("few")+(Me<600?52.5:29)/V+.042,2.21,.56),yt=pt(n.low(),2,.6),Lt=ft=>ft<2.9?it:yt;me=_e&&A?n.low(":nth-child(2)"):0;let gt=_e?Pe.map(ft=>[...ft.slice(0,6),ft[8]??ft[6],ft[7]]):Pe,$t=gt.map(([ft,,,,dn,Nn])=>dn?Math.max(dn[0]/(pe*Ve),dn[1]/(ne*Lt(ft)))+Nn:ft<3?.455*Vi/Math.max(ne,pe):Math.max((_e?.16:.205)/pe,.168/ne)+.02),tn=gt.map(ft=>ft[0]),Ot=ft=>Pi(tn,gt.map(ft));Ae={x:Ot(ft=>ft[1][0]),y:Ot(ft=>ft[1][1]),z:Ot(ft=>ft[1][2]),az:Ot(ft=>ft[2]),el:Ot(ft=>ft[3]),d:Ot((ft,dn)=>Math.log($t[dn])),putX:Ot(ft=>_e?0:.37*ft[6]),putY:Ot(ft=>(_e?Lt(ft[0])-.96:-.01)*ft[6]),lean:Ot(ft=>ft[7]),far:$t}}let We=Ws(0,0,0);function J(_e){let Ve=Math.exp(Ae.d(_e)),pt=Ae.az(_e),it=Ae.el(_e);if(We.set(Ae.x(_e),Ae.y(_e),Ae.z(_e)),_e>qs[0]&&_e<qs[1]){let $t=Ae.far[3],tn=Ae.far[4],Ot=(Ve-tn)/($t-tn),ft=Pe[3][1];We.set(Ii(w.x,ft[0],Ot),Ii(w.y,ft[1],Ot),Ii(w.z,ft[2],Ot))}v.fov=fe,v.aspect=Me/V,v.near=Math.max(3e-4,Ve*.03),v.far=Ve*12+3,v.position.set(We.x+Math.sin(pt)*Math.cos(it)*Ve,We.y+Math.sin(it)*Ve,We.z+Math.cos(pt)*Math.cos(it)*Ve),v.up.set(0,1,0),v.lookAt(We),v.rotateZ(Ae.lean(_e));let yt=Ae.putX(_e),Lt=Ae.putY(_e),gt=Math.min(1,Me/V);ve(yt,Lt),g.wall.uMid.value.set(yt,Lt+.12,1.15*Math.max(1,gt),1/Math.max(.62,gt))}function ve(_e,Ve){v.updateProjectionMatrix(),v.projectionMatrix.elements[8]=-_e,v.projectionMatrix.elements[9]=-Ve,v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),v.updateMatrixWorld()}let N=(_e,Ve,pt,it)=>[_e.x+Ve,_e.y+pt,_e.z+it],je=[w.x,w.y,w.z],Ie=[[N(w,-1.05,.4,-.3),je,.45,1.5,5],[N(w,.9,.45,.8),je,.75,1.5,3.6],[N(w,0,1,.1),je,1.5,.45,2.8]],Be=[[N(w,-1,.9,.2),je,.4,1.8,2.2],[N(w,.9,.9,.9),je,1.6,.12,2],[N(w,1.3,.2,-.3),je,.2,1.4,2]],Fe=[Be[0],[N(w,.35,.42,1),je,1.9,.9,1.5],Be[2]],tt=[[.9,Ie],[1.2,Ie],[1.42,[Be[0],[N(w,.55,.35,1.1),je,.5,1.4,2.2],Be[2]]],[1.74,Fe],[1.86,Fe],[2.26,Be]],De=Pi([1.8,2.22,2.3,2.44,2.61,2.785,2.886,3,Xi],[1.8,2.22,2.64,2.754,2.825,2.892,2.935,3,Xi]),P=2.62,T=[[[P,-1,.9,.2,.4,1.8,2.2],[2.9,-1.1,.65,-.2,.35,1.7,1.2],[3.1,-1.15,.45,-.5,.3,1.6,1.8],[Xi,-1.15,.45,-.6,.3,1.6,2]],[[P,.9,.9,.9,1.6,.12,2],[2.78,.66,1.21,.81,1.1,.18,2.4],[2.92,.2,1.5,.51,.7,.28,3],[3.06,-.16,1.58,.21,.5,.35,3.8],[3.18,-.36,1.56,-.05,.46,.35,4],[3.3,-.48,1.51,-.24,.42,.34,4.2],[3.45,-.55,1.49,-.15,.39,.34,4.3],[3.62,-.58,1.45,.33,.36,.33,4.3],[Xi,-.59,1.35,.62,.32,.3195,4.3]],[[P,1.3,.2,-.3,.2,1.4,2],[2.78,1.54,.43,-.11,.4,1.4,.7],[2.92,1.4,.76,.15,.9,1.3,.3],[3.06,1.17,1.04,.34,1.4,1.2,.15],[3.18,.99,1.18,.43,1.4,1.2,.15],[3.3,.85,1.26,.49,1.4,1.2,.15],[3.45,.7,1.21,.78,1.4,1.2,.15],[3.62,.51,.91,1.21,1.4,1.2,.15],[Xi,.4,.69,1.39,1.4,1.2,.15]]].map(_e=>[1,2,3,4,5,6].map(Ve=>Pi(_e.map(pt=>pt[0]),_e.map(pt=>pt[Ve])))),Q=[[1,.95,.88],[1,.97,.93],[.92,.96,1]],de=Q.map(_e=>({at:[0,0,0],w:0,h:0,c:_e,p:0})),we=Ws(0,0,0),ge=Ws(0,0,0),ee=Ws(0,1,0);function oe(_e,Ve,pt){let it=_e<2.22||_e>3?_e:De(_e),yt=1-Math.exp(-pt*3.5);S.sx+=((S.on?Ja(S.x/Me*2-1,-1,1):0)-S.sx)*yt,S.sy+=((S.on?Ja(1-S.y/V*2,-1,1):0)-S.sy)*yt,g.U.uFade.value=Gn(it,2.66,3);let Lt=Gn(it,2.8,3.06);ee.set(0,1-Lt,-Lt);let gt=0;for(;gt<tt.length-2&&it>tt[gt+1][0];)gt++;let $t=tt[gt],tn=tt[gt+1],Ot=Gn(it,$t[0],tn[0]);for(let ft=0;ft<3;ft++){let dn,Nn,Yi;if(it>P){let Rn=T[ft];we.set(w.x+Rn[0](it),w.y+Rn[1](it),w.z+Rn[2](it)),ge.copy(w),dn=Rn[3](it),Nn=Rn[4](it),Yi=Rn[5](it)}else{let Rn=$t[1][ft],Ce=tn[1][ft];we.set(Ii(Rn[0][0],Ce[0][0],Ot),Ii(Rn[0][1],Ce[0][1],Ot),Ii(Rn[0][2],Ce[0][2],Ot)),ge.set(Ii(Rn[1][0],Ce[1][0],Ot),Ii(Rn[1][1],Ce[1][1],Ot),Ii(Rn[1][2],Ce[1][2],Ot)),dn=Ii(Rn[2],Ce[2],Ot),Nn=Ii(Rn[3],Ce[3],Ot),Yi=Ii(Rn[4],Ce[4],Ot)}we.x+=Math.sin(Ve*.31+ft*2.1)*.045+S.sx*.24,we.y+=Math.sin(Ve*.23+ft*1.3)*.035+S.sy*.16,g.set(ft,we,ge,dn,Nn,Q[ft],Yi,ft===1&&Lt>0?ee:null);let fs=de[ft];we.toArray(fs.at),fs.w=dn,fs.h=Nn,fs.p=Yi}}let se=Cl(h),ce=se.uniforms;se.setGlow(.3,.45,.9),ce.uBlack.value.set(5.2/255,5.2/255,7.2/255);let $=Ws(0,0,0),ue=Ws(0,0,0),Je=.36;function nt(_e){let Ve=Sd(_e,zr,.47),pt=Ve*Ve*(1.9-.9*Ve),it=1+.2*pt,yt=Ii(0,1.34,pt),Lt=-v.projectionMatrix.elements[8],gt=-v.projectionMatrix.elements[9],$t=Je*Ae.lamp,tn=V,Ot=Math.max(1.25,.0016*tn)*it;if(ce.uLine.value.set((yt*.5+.5)*Me,Ot,tn*(.5-.28*it),tn*(.5+.28*it)),ce.uGlow.value.set(.018*tn*it,yt<1.3&&_e>=zr?1:0),!x)return 0;let ft=(yt-Lt)*pe*$t;return $.set(ft,(.56*it-gt)*ne*$t,-$t).applyMatrix4(v.matrixWorld),ue.set(ft,(-.56*it-gt)*ne*$t,-$t).applyMatrix4(v.matrixWorld),x.U.uLampA.value.copy(ue),x.U.uLampB.value.copy($),wg(Sd(_e,zr,.2))*(1-Gn(_e,.42,.6))}let Ue=new _t;function Qe(_e,Ve,pt,it){let yt=v.projectionMatrix.elements;for(let gt=0;gt<16;gt+=4)yt[gt]=yt[gt]*_e+yt[gt+3]*pt,yt[gt+1]=yt[gt+1]*Ve+yt[gt+3]*it;v.projectionMatrixInverse.copy(v.projectionMatrix).invert();let Lt=g.wall.uMid.value;Ue.copy(Lt),Lt.set(Lt.x*_e+pt,Lt.y*Ve+it,Lt.z/_e,Lt.w/Ve)}function Ge(){v.projectionMatrix.copy($e),v.projectionMatrixInverse.copy($e).invert(),g.wall.uMid.value.copy(Ue)}let $e=new bt,B=!1;function Oe(_e,Ve,pt=!0){if($e.copy(v.projectionMatrix),!B&&_e>(pt?.004:.05)&&_e<.76){B=!0;let[yt,Lt]=E.share(fe,Me/V);Qe(yt,Lt,0,0),se.keep(m,v,E.picture),Ge()}let it=E.update(_e,fe,Me/V,he.now);E.before(),it.live?(Ve(),Qe(it.k,it.k,it.x,it.y),se.render(m,v,{scene:E.scene,camera:E.camera,box:it.box,first:()=>E.light(_e,he.now)}),Ge()):se.render(E.scene,E.camera)}let he={now:1},Ee={t:0},Ke="1",Ye=!1,xt=-1,Te=-1,xe=0,X=-1,k=1,K=-1;function G(_e=!0){let Ve=Ee.t,pt=xt<0?1:Math.max(0,Ve-xt);xt=Ve;let it=n.clock(pt),yt=E&&t.exit||0;if(n.draw(it),n.line(it<zr),!E){let Yi=(1-.9*Gn(t.exit||0,.2,.6)).toFixed(3);Yi!==Ke&&(i.style.opacity=Ke=Yi)}if(!_e||it<zr&&Te===0)return;let Lt=t.reached?2.4:1;if(he.now+=(Lt-he.now)*(1-Math.exp(-pt*(t.reached?7:2.2))),Math.abs(he.now-Lt)<.004&&(he.now=Lt),yt>0){if(xe+=pt,yt===X&&he.now===k)return;X>0||E.place(n.room())}X=yt,k=he.now;let gt=A!==null&&it>Za[0]&&it<Za[2],$t=gt?it<Za[1]?TM(it):AM(it):0;if($t>.5&&$t===K)return;K=$t;let tn=it<=Za[0]?it:gt?Za[0]:RM(it-Za[A?2:0]);!x&&tn<2.56&&(tn=2.56-(2.56-tn)*.04),Ye=H(tn,yt>0?0:pt),re(tn,Ve-xe),J(tn),oe(tn,Ve-xe,yt>0?0:pt);let Ot=tn<qs[1],ft=it<zr?0:1,dn=x?1:Gn(it,zr,.45),Nn=nt(it);x&&(x.group.visible=Ot&&ft>0,Ot&&x.update(Gn(tn,.94,1.22),1-Gn(tn,qs[0]+.02,qs[0]+.17),Gn(it,.18,.48),Nn)),p.mesh.visible=ft>0&&(!Ot||!x)&&$t===0,A&&(A.group.visible=$t>0,$t>0&&A.set({d:$t,at:w,camera:v,w:Me,h:V,dpr:h.getPixelRatio(),base:de,low:me})),p.U.uLit.value=dn,p.U.uDark.value=Gn(De(tn),2.6,2.8),g.wall.uWall.value=ft*Gn(it,.1,.6),ce.uVig.value=ft*Gn(it,zr,.4),ce.uGrain.value=ft*Gn(it,zr,.3),Te=ft,yt>0?Oe(yt,()=>oe(tn,Ve-xe,0),tn>Xi-.002):(B=!1,se.render(m,v))}let te=()=>{try{let _e=h.getContext(),Ve=_e.getExtension("WEBGL_debug_renderer_info");return String(Ve?_e.getParameter(Ve.UNMASKED_RENDERER_WEBGL):_e.getParameter(_e.RENDERER))}catch{return""}},ae=f?[{samples:2},{samples:2,dpr:1.6},{samples:2,dpr:1.6,half:!0}]:[{samples:4},{samples:2},{samples:0}],Se=f&&window.SceneWeak?1:0,Z={level:Se,top:Se,good:0,slow:0,blocked:new Map,fails:new Map},ke=()=>ae[Z.level],ze="",Re=!0,Ne=0;function Ze(){Me=Math.max(1,e.clientWidth),V=Math.max(1,e.clientHeight),ye(),Ae.lamp=Ae.far[0]/.62,se.setSamples(ke().samples);let[_e,Ve,pt]=Re?[4,4,1]:[Me,V,Math.min(d,ke().dpr||9)];ce.uSize.value.set(Me,V);let it=`${_e}x${Ve}@${pt}`;it!==ze&&(ze=it,Te=X=K=-1,B=!1,Re&&E?.letGo(),h.setDrawingBufferSize(_e,Ve,pt),se.setSize(_e,Ve,pt),g.wall.uPx.value.set(h.domElement.width,h.domElement.height))}function qe(){t.visible||t.soon||Re||(clearTimeout(Ne),Re=!0,Ze())}function et(){if(clearTimeout(Ne),t.visible||t.soon){if(window.SceneIdle?.claim("now"),!Re)return;Re=!1,Ze(),Et&&G()}else window.SceneIdle?.leaving("now")?qe():Re||(Ne=setTimeout(()=>{(window.SceneIdle?window.SceneIdle.quiet(250,8e3):Promise.resolve()).then(()=>{t.visible||t.soon||Re||(Re=!0,Ze())})},3e3))}window.SceneIdle?.holds("now",qe);let ht=0,Et=!1,R=new ResizeObserver(()=>{clearTimeout(ht),ht=setTimeout(()=>{Ze(),Et&&!Re&&G()},120)});await Lr(h),Ze();let W={best:1e3,n:0,buf:new Array(40).fill(0)};function q(_e,Ve){if(!(_e>0)||_e>250||(W.best=Math.min(W.best,Math.max(_e,4)),W.buf[W.n++]=_e,W.n<W.buf.length))return;W.n=0;let pt=W.buf.slice().sort((Lt,gt)=>Lt-gt).slice(0,-3),it=Math.max(W.best,16.4),yt=pt.reduce((Lt,gt)=>Lt+gt,0)/pt.length;if(W.m=yt,f){if(!(yt>20&&W.best<28&&Z.level<ae.length-1)){Z.slow=0;return}if(++Z.slow<2)return;Z.slow=0,Z.level++,Ze(),window.SceneWeak=1;return}if(Z.trial){let Lt=Z.trial;if(Z.trial=null,yt>Lt.m*.85){Z.miss=(Z.miss||0)+1,Z.hold=Z.miss>=3?1/0:Ve+6e4*4**(Z.miss-1),Z.level=Lt.from,Z.good=0,Ze();return}}if(yt>20&&Z.level<ae.length-1&&Ve>(Z.hold||0)){let Lt=(Z.fails.get(Z.level)||0)+1;Z.fails.set(Z.level,Lt),Z.blocked.set(Z.level,Ve+3e4*2**(Lt-1)),Z.trial={from:Z.level,m:yt},Z.level++,Z.good=0,Ze()}else yt<it*1.05&&Z.level>Z.top?++Z.good>=3&&Ve>(Z.blocked.get(Z.level-1)||0)&&(Z.level--,Z.good=0,Ze()):Z.good=0}let Y=0,j=0,Le=0,He=0;function at(_e){if(Y=0,!t.visible)return;Y=requestAnimationFrame(at);let Ve=j?_e-j:0,pt=Math.min(Ve/1e3,Math.max(.05,He));He=Math.min(.5,Ve/1e3),j=_e,Ee.t+=pt,Et&&!document.hidden&&q(Ve,_e);let it=!(ke().half||f&&!Ye&&n.still())||_e-Le>30;it&&(Le=_e),G(it)}function rt(){!Y&&t.visible&&(j=0,Y=requestAnimationFrame(at))}let dt=new an(1,1),Tt=!!h.extensions.get("KHR_parallel_shader_compile"),lt=(_e,Ve,pt=!1,it=null)=>{let yt=pt?null:dt;if(!Tt)return hl(h,{objects:_e,camera:Ve,lights:it,target:yt,gap:()=>window.SceneIdle?.pauseUntil?window.SceneIdle.pauseUntil(()=>t.visible,80,160):yg()});h.setRenderTarget(yt);try{return h.compileAsync(_e,Ve,it)}finally{h.setRenderTarget(null)}},It=new jt(2,2),Yt=_e=>{let Ve=new Mt;for(let[pt,it]of se.programs())it===_e&&Ve.add(new Xe(It,pt));return Ve},Kt=()=>{m.traverse(_e=>{_e.visible=!0}),re(3,0),J(1),oe(1,0,1),m.traverse(_e=>{_e.visible=!0})};Kt();let vn=[...x?[["xray",()=>lt(x.group,v,!1,m)]]:[],["wafer",()=>lt(p.mesh,v,!1,m)],...A?[["inside",()=>lt(A.group,v,!1,m)]]:[],...E?E.scenes.map(_e=>["rest",()=>lt(_e,E.camera)]):[],["wall",()=>lt(b,v,!1,m)],["post",()=>lt(Yt(!1),v).then(()=>lt(Yt(!0),v,!0))]],kt=[];for(let[_e,Ve]of vn){let pt=Ve().then(()=>o(`compiled-${_e}`));t.visible?kt.push(pt):await pt,await a()}await Promise.all(kt);for(let _e of h.info.programs.slice())_e.getUniforms(),await u();o("first-use");let mt=new Set;m.traverse(_e=>{for(let Ve of _e.material?Array.isArray(_e.material)?_e.material:[_e.material]:[])for(let pt of[...Object.values(Ve),...Object.values(Ve.uniforms||{}).map(it=>it&&it.value)])pt&&pt.isTexture&&!pt.isRenderTargetTexture&&mt.add(pt)});for(let _e of mt)h.initTexture(_e),await u();return o("textures"),await a(!0),se.setSamples(ke().samples),Kt(),se.render(m,v),await Lr(h),await a(),E&&(Oe(.1,()=>{}),await Lr(h),await a(),Oe(.6),await Lr(h),B=!1,await a()),et(),R.observe(e),Et=!0,Te=-1,G(),o("ready"),{wake:rt,fit:et,render:G,renderer:h,view:Ee,scene:m,camera:v,stats:()=>({frameMs:W.m,dpr:d,level:Z.level,samples:ke().samples,gpu:te(),programs:h.info.programs.length})}}var Mg=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Dn=(i,e,t)=>new F(i,e,t),Qa=Math.PI,Br=[[0,Dn(.02,-.3,-.36),.35,.5],[.24,Dn(0,-.045,-.29),.18,.32],[.4,Dn(0,-.042,-.28),.14,.18],[.62,Dn(0,-.04,-.25),-.05,Qa*.62],[.78,Dn(0,-.02,-.15),-.12,Qa],[.95,Dn(0,-.003,-.075),-.02,Qa],[1,Dn(0,0,-.068),0,Qa]];async function Eg({canvas:i,quest:e,pause:t=()=>Promise.resolve()}){let n=new pi({canvas:i,antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.setClearColor(0,0),n.toneMapping=Si,n.toneMappingExposure=.8,n.outputColorSpace=Jt,n.localClippingEnabled=!0;let r=new mn,s=new nn(50,16/9,.005,20);{let C=new di(n);r.environment=C.fromScene(new os,.04).texture,C.dispose()}r.environmentIntensity=.22,await t();let a=new Ei(11128831,2.4);a.position.set(-.5,.5,-1.2);let o=new Ei(11128831,1.5);o.position.set(.6,.6,-1.2);let c=new Ei(14674175,.9);c.position.set(-.4,1,.7);let l=new ur(10465480,263430,.12);r.add(a,o,c,l);let u=await new Promise((C,D)=>new dr().parse(Ga(e),"",C,D));await t();let h=u.scene,f=new bn().setFromObject(h),d=Dn(0,-.03,.075);h.position.sub(f.getCenter(Dn(0,0,0))).sub(d);let m=new Mt;m.add(h);let v=new Mt;v.add(m),r.add(v);let g=[new li,new li,new li,new li],p=[[Dn(0,0,1),Dn(0,0,-.08)],[Dn(0,-1,0),Dn(0,.05,0)],[Dn(1,0,0),Dn(-.09,0,0)],[Dn(-1,0,0),Dn(.09,0,0)]];h.traverse(C=>{if(C.isMesh)for(let D of[].concat(C.material))D.clippingPlanes=g,D.side=Nt});let x=Dn(0,0,0),b=Dn(0,0,0);function y(){v.updateMatrixWorld(!0),p.forEach(([C,D],U)=>g[U].setFromNormalAndCoplanarPoint(x.copy(C).transformDirection(m.matrixWorld),b.copy(D).applyMatrix4(m.matrixWorld)))}let A=Br.map(C=>C[0]),E=new Rs(Br.map(C=>C[1]),!1,"centripetal"),w=Br.length,S=C=>C*C*(3-2*C),M=1;function _(C,D,U){let O=Math.max(1,C),ie=Math.max(1,D);n.setPixelRatio(Math.min(U,2)),n.setSize(O,ie,!1),s.aspect=O/ie;let z=2*Math.atan(Math.tan(50/2*Qa/180)*(16/9));s.fov=s.aspect>=16/9?50:Math.min(100,2*Math.atan(Math.tan(z/2)/s.aspect)*180/Qa),s.updateProjectionMatrix(),M=s.aspect<1?.7:1}y(),await n.compileAsync(r,s),await t();let I=Dn(0,0,0);function L(C){let D=Mg(C),U=0;for(;U<w-2&&D>A[U+1];)U++;let O=S(Mg((D-A[U])/(A[U+1]-A[U])));E.getPoint((U+O)/(w-1),I),v.position.set(I.x,I.y*(.6+.4*M),I.z*M),v.rotation.set(Br[U][2]+(Br[U+1][2]-Br[U][2])*O,0,.04*(1-D)),m.rotation.y=Br[U][3]+(Br[U+1][3]-Br[U][3])*O,y(),n.render(r,s)}return{render:L,resize:_}}var yn=new ar,Vl=new F,Sg=new be,Tg=new be,Ag=new be,jo=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,s=new Float32Array(r);for(let c=0;c<r;c++){let l=1,u=3*c,h=3*c+1,f=3*c+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),n&&(l=n.getX(u)+n.getX(h)+n.getX(f)),yn.a.fromBufferAttribute(t,u),yn.b.fromBufferAttribute(t,h),yn.c.fromBufferAttribute(t,f),l*=yn.getArea(),s[c]=l}let a=new Float32Array(r),o=0;for(let c=0;c<r;c++)o+=s[c],a[c]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let s=this.sampleFaceIndex();return this.sampleFace(s,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,s=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){s=a;break}else e<t[a]?r=a-1:n=a+1}return s}sampleFace(e,t,n,r,s){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let c=this.indexAttribute,l=e*3,u=e*3+1,h=e*3+2;return c&&(l=c.getX(l),u=c.getX(u),h=c.getX(h)),yn.a.fromBufferAttribute(this.positionAttribute,l),yn.b.fromBufferAttribute(this.positionAttribute,u),yn.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(yn.a,a).addScaledVector(yn.b,o).addScaledVector(yn.c,1-(a+o)),n!==void 0&&(this.normalAttribute!==void 0?(yn.a.fromBufferAttribute(this.normalAttribute,l),yn.b.fromBufferAttribute(this.normalAttribute,u),yn.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(yn.a,a).addScaledVector(yn.b,o).addScaledVector(yn.c,1-(a+o)).normalize()):yn.getNormal(n)),r!==void 0&&this.colorAttribute!==void 0&&(yn.a.fromBufferAttribute(this.colorAttribute,l),yn.b.fromBufferAttribute(this.colorAttribute,u),yn.c.fromBufferAttribute(this.colorAttribute,h),Vl.set(0,0,0).addScaledVector(yn.a,a).addScaledVector(yn.b,o).addScaledVector(yn.c,1-(a+o)),r.r=Vl.x,r.g=Vl.y,r.b=Vl.z),s!==void 0&&this.uvAttribute!==void 0&&(Sg.fromBufferAttribute(this.uvAttribute,l),Tg.fromBufferAttribute(this.uvAttribute,u),Ag.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(Sg,a).addScaledVector(Tg,o).addScaledVector(Ag,1-(a+o))),this}};var Rd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),An=(i,e,t)=>Rd((i-e)/(t-e)),Vn=i=>i*i*(3-2*i),Ad=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,ji=(i,e,t)=>i+(e-i)*t,Li=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},on=(i,e,t)=>new F(i,e,t),Rg=`
  varying float vPx, vS;
  float softPoint(float size, float e) {
    float sig = max(size * 0.19, 0.42);
    e = max(size * 0.19, e);
    vPx = max(size, sig * 5.0); vS = 1.0 / (2.0 * sig * sig);
    gl_PointSize = vPx;
    return (e * e) / (sig * sig);
  }`,Cg=`
  varying float vPx, vS;
  float softPointA() { vec2 d = (gl_PointCoord - 0.5) * vPx; return exp(-dot(d, d) * vS); }`;function Pg(i,e,t){let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t}async function Ig(i){let e={};try{return await CM(i,e)}catch(t){let n=e.renderer;throw n&&(e.post?.dispose?.(),n.dispose(),n.forceContextLoss()),t}}async function CM({canvas:i,quest:e,pause:t=()=>Promise.resolve(),mark:n=()=>{}},r){let s=matchMedia("(pointer: coarse)").matches,a=r.renderer=new pi({canvas:i,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});a.debug.checkShaderErrors=!1;let o=Math.min(devicePixelRatio||1,3);a.toneMapping=Si;let c=(()=>{try{let Te=a.getContext(),xe=Te.getExtension("WEBGL_debug_renderer_info");return String(xe?Te.getParameter(xe.UNMASKED_RENDERER_WEBGL):Te.getParameter(Te.RENDERER))}catch{return""}})(),l=/intel|iris|uhd|hd graphics|swiftshader|llvmpipe|basic render/i.test(c)&&!/nvidia|geforce|quadro|radeon (rx|pro)/i.test(c),u=s||l?2:4,h=u>2?2:0,f=!!window.SceneWeak,d=new di(a),m=d.fromScene(new os,.04).texture;d.dispose();let v=a.capabilities.getMaxAnisotropy();n("env");let g=24,p=new mn;p.background=new ot(197380);let x=new nn(40,1,.005,30),b=new Mt;p.add(b);let y=await e;await t();let A=await new Promise((Te,xe)=>new dr().parse(Ga(y),"",X=>Te(X.scene),xe));n("parsed"),await t(),A.updateMatrixWorld(!0);let E=[],w={uF:{value:10},uAx:{value:on(.86,-.36,.36).normalize()},uW:{value:.05},uCut:{value:10},uCutL:{value:-10},uHsInv:{value:new bt}},S=`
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
    }`,M=new Set;A.traverse(Te=>{if(Te.isMesh){E.push(Te),M.has(Te.material)||(M.add(Te.material),Te.material.onBeforeCompile=xe=>{xe.uniforms.uSwF=w.uF,xe.uniforms.uSwAx=w.uAx,xe.uniforms.uSwW=w.uW,xe.uniforms.uCut=w.uCut,xe.uniforms.uCutL=w.uCutL,xe.uniforms.uHsInv=w.uHsInv,xe.vertexShader=xe.vertexShader.replace("void main() {",`varying vec3 vSwW;
void main() {`).replace("#include <project_vertex>",`#include <project_vertex>
  vSwW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),xe.fragmentShader=xe.fragmentShader.replace("void main() {",`uniform float uSwF, uSwW, uCut, uCutL; uniform vec3 uSwAx; uniform mat4 uHsInv; varying vec3 vSwW;
          ${S}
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
            gl_FragColor.rgb += vec3(1.0, 0.8, 0.52) * 0.7 * max(exp(-max(cutW + 1.0, 0.0) * 1.1) * step(-9.0, -uCut), exp(-max(cutL + 1.0, 0.0) * 1.1) * step(-9.0, uCutL));`)},Te.material.customProgramCacheKey=()=>"opening-sweep"),Te.material.envMap=m,Te.material.envMapIntensity=.12,Te.material.roughness!==void 0&&(Te.material.roughness=Math.max(Te.material.roughness,.42));for(let xe of["map","normalMap","roughnessMap","aoMap"])Te.material[xe]&&(Te.material[xe].anisotropy=f?Math.min(2,v):v)}});let _=new bn;{let Te=-1e9,xe=[];for(let X of E){let k=X.geometry.attributes.position;for(let K=0;K<k.count;K++){let G=on(0,0,0).fromBufferAttribute(k,K).applyMatrix4(X.matrixWorld);xe.push(G),Te=Math.max(Te,G.z)}}for(let X of xe)X.z>Te-.075&&_.expandByPoint(X)}let I=_.getCenter(on(0,0,0));A.position.sub(I),b.add(A),b.updateMatrixWorld(!0),_.translate(I.clone().negate());let L=new bn().setFromObject(A),C=new Ia;function D(Te,xe,X){C.set(on(Te,xe,X?1:-1),on(0,0,X?-1:1));let k=C.intersectObjects(E,!1).map(K=>K.point);return X?k[0]:k.filter(K=>K.z>_.min.z-.03)[0]}n("centred");let U=-.022,O=.02,ie=[-.032,.032].map(Te=>D(Te,U,!1)||on(Te,U,-.01)),z=new zn({color:461068,roughness:.1,metalness:0,envMap:m,envMapIntensity:.7});z.onBeforeCompile=E[0].material.onBeforeCompile,z.customProgramCacheKey=()=>"opening-sweep";for(let Te of ie){let xe=new Xe(new Cs(O,64),z);xe.position.copy(Te).add(on(0,0,-.004)),xe.rotation.y=Math.PI,b.add(xe)}let le=(Te,xe=256,X=256)=>{let k=document.createElement("canvas");k.width=xe,k.height=X,Te(k.getContext("2d"),xe,X);let K=new ai(k);return K.colorSpace=Jt,K},H=Te=>(xe,X,k)=>{let K=xe.createRadialGradient(X/2,k/2,0,X/2,k/2,X/2);Te.forEach(([G,te])=>K.addColorStop(G,te)),xe.fillStyle=K,xe.fillRect(0,0,X,k)},re=new zn({color:1776671,roughness:.72,metalness:0,alphaMap:le(H([[0,"#fff"],[.45,"#bbb"],[1,"#000"]])),transparent:!0}),Pe=new Xe(new Cs(1.8,96),re);Pe.rotation.x=-Math.PI/2,Pe.position.y=-.16,p.add(Pe);let Me=new Xe(new jt(.42,.42),new Xt({map:le(H([[0,"rgba(0,0,0,.75)"],[.45,"rgba(0,0,0,.35)"],[1,"rgba(0,0,0,0)"]])),transparent:!0,depthWrite:!1}));Me.rotation.x=-Math.PI/2,Me.position.set(0,-.159,-.04),Me.scale.set(1,1.25,1),p.add(Me);let V={uA:{value:0}},ne=new Xe(new lr(4,48,24),new At({side:fn,depthWrite:!1,uniforms:V,vertexShader:"varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uA; varying vec3 vD;
      void main() {
        float h = vD.y;
        vec3 base = mix(vec3(0.010, 0.011, 0.013), vec3(0.042, 0.044, 0.050), (1.0 - smoothstep(-0.05, 0.75, h)) * smoothstep(-0.6, -0.02, h));
        float pool = pow(max(0.0, -vD.z), 6.0) * smoothstep(-0.25, 0.25, h) * (1.0 - smoothstep(0.05, 0.7, h));
        vec3 c = base * 0.8 + vec3(0.055, 0.056, 0.06) * pool;
        gl_FragColor = vec4(c * uA, 1.0);
      }`}));ne.renderOrder=-1,p.add(ne);let pe=new Ca(16773602,0,4,.55,1,1.4);p.add(pe,pe.target),pe.target.position.set(0,-.02,0);let fe=(Te,xe)=>{let X=new Ei(Te,0);return X.position.copy(xe),X.target.position.set(0,.02,0),p.add(X,X.target),X},Ae=fe(16777215,on(.05,.62,.42)),me=fe(14411519,on(-.55,.25,-.45)),ye=fe(14411519,on(.55,.25,-.45)),We=new ur(14673648,1446927,0);p.add(We);let J=s?26e3:46e3,ve=new At({uniforms:{uForm:{value:0},uFade:{value:0},uIn:{value:0},uT:{value:0},uH:{value:500},uRing:{value:1},uYaw:{value:0},uSwF:w.uF,uSwAx:w.uAx,uSwW:w.uW},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`attribute float aD, aR; attribute vec3 aS, aN;
      uniform float uForm, uFade, uIn, uT, uH, uRing, uYaw, uSwF, uSwW; uniform vec3 uSwAx; varying float vA; varying vec3 vC;
      ${Rg}
      ${S}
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
        vec3 c = vec3(${L.getCenter(on(0,0,0)).x.toFixed(4)}, 0.0, ${L.getCenter(on(0,0,0)).z.toFixed(4)});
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
      }`}),N=await(async()=>{let Te=new Float32Array(J*3),xe=new Float32Array(J*3),X=new Float32Array(J*3),k=new Float32Array(J),K=new Float32Array(J),G=E.map(qe=>{let et=new jo(qe).build(),ht=qe.matrixWorld.getMaxScaleOnAxis();return{m:qe,s:et,nm:new zt().getNormalMatrix(qe.matrixWorld),area:et.distribution[et.distribution.length-1]*ht*ht}});await t();let te=G.reduce((qe,et)=>qe+et.area,0),ae=on(0,0,0),Se=on(0,0,0),Z=on(0,0,0),ke=L.getCenter(on(0,0,0)),ze=0,Re=performance.now();for(let qe of G){let et=qe===G[G.length-1]?J-ze:Math.round(J*qe.area/te);for(let ht=0;ht<et&&ze<J;ht++,ze++){for(let W=0;W<8&&(qe.s.sample(ae,Se),ae.applyMatrix4(qe.m.matrixWorld),Se.applyMatrix3(qe.nm).normalize(),!(Se.dot(Z.subVectors(ae,ke))>0));W++);Te.set([ae.x,ae.y,ae.z],ze*3),X.set([Se.x,Se.y,Se.z],ze*3);let Et=Li(ze);K[ze]=Et;let R=.1+.04*Math.sqrt(Li(ze+7));xe.set([Li(ze+3)*Math.PI*2,R,ke.y-.02+(Li(ze+13)-.5)*.02],ze*3),k[ze]=Rd(.65*(R-.1)/.04+.35*Li(ze+17)),performance.now()-Re>g&&(await t(),Re=performance.now())}}let Ne=new Ct;Ne.setAttribute("position",new Ut(Te,3)),Ne.setAttribute("aS",new Ut(xe,3)),Ne.setAttribute("aN",new Ut(X,3)),Ne.setAttribute("aD",new Ut(k,1)),Ne.setAttribute("aR",new Ut(K,1));let Ze=new _i(Ne,ve);return Ze.frustumCulled=!1,Ze.renderOrder=3,Ze})();b.add(N),n("points");let je={uA:{value:0}},Ie=new Xe(new jt(2,2),new At({uniforms:je,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform float uA; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, uA); }"}));Ie.frustumCulled=!1,Ie.renderOrder=20,Ie.visible=!1,p.add(Ie);let Be=s?1600:2800,Fe={uA:{value:0},uRun:{value:0},uT:{value:0},uH:ve.uniforms.uH,uAsp:{value:1},uLA:{value:new F(0,0,1)},uLB:{value:new F(0,0,1)},uHalf:{value:new be(1,1)},uOpen:{value:0},uRush:{value:0}},tt=(()=>{let Te=new Float32Array(Be*4);for(let k=0;k<Be;k++)Te.set([Li(k+101)*Math.PI*2,.18+.82*Math.sqrt(Li(k+211)),Li(k+307),Li(k+409)],k*4);let xe=new Ct;xe.setAttribute("position",new Ut(new Float32Array(Be*3),3)),xe.setAttribute("aF",new Ut(Te,4));let X=new _i(xe,new At({uniforms:Fe,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pn,vertexShader:`attribute vec4 aF; uniform float uA, uRun, uT, uH, uAsp, uOpen, uRush; uniform vec3 uLA, uLB; uniform vec2 uHalf; varying float vA; varying vec3 vC; varying float vR; varying float vE;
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return X.frustumCulled=!1,X.renderOrder=21,X.visible=!1,X})();p.add(tt);let De=.42,P=0,T=Te=>{let xe=An(Te,P,.38);return ji(-.226,-.095,1-(1-xe)*(1-xe))},Q={z:-.1,a:L.max.x,b:-.1-L.min.z,end:1.66},de=s?5e3:6500,we={uD:{value:0},uT:{value:0},uH:ve.uniforms.uH,uA:{value:0}},ge=await(async()=>{let Te=new Float32Array(de*3),xe=new Float32Array(de*4),X=new Float32Array(de*3),k=new Float32Array(de*2),K=new jo(E[0]).build();await t();let G=on(0,0,0),te=Ze=>ji(.25,.095,Vn(An(Ze,.06,.38))),ae=Ze=>Pg(De,Math.PI,Vn(An(Ze,0,.36))),Se=(Ze,qe)=>{for(let et=P+.002;et<=.4;et+=.002){let ht=ae(et);if(qe<T(et)||-Math.sin(ht)*Ze+Math.cos(ht)*qe>te(et))return et}return-1},Z=0,ke=0,ze=performance.now();for(;Z<de&&ke<de*40;){ke++,K.sample(G),G.applyMatrix4(E[0].matrixWorld);let Ze=G.x/Q.a,qe=(G.z-Q.z)/Q.b,et=Math.hypot(Ze,qe),ht=et<.86;if(ht&&G.y<.03||G.z>-.098)continue;let Et=Se(G.x,G.z);if(Et<0)continue;let R=Li(Z+901),W=Li(Z+977),q=Li(Z+1031),Y=Li(Z+1103),j=Math.atan2(Ze,qe),Le=ie[G.x<0?0:1],He=W*Math.PI*2,at=O*.78*Math.sqrt(q),rt=Math.max(Et+.13,.47+.16*R);Te.set([G.x,G.y,G.z],Z*3),xe.set([j,et-.06,Et,rt],Z*4),X.set([Le.x+Math.cos(He)*at,Le.y+Math.sin(He)*at,Le.z-.005],Z*3),k.set([Y,ht?1:0],Z*2),Z++,performance.now()-ze>g&&(await t(),ze=performance.now())}let Re=new Ct;Re.setAttribute("position",new Ut(Te.subarray(0,Z*3),3)),Re.setAttribute("aJ",new Ut(xe.subarray(0,Z*4),4)),Re.setAttribute("aT",new Ut(X.subarray(0,Z*3),3)),Re.setAttribute("aK",new Ut(k.subarray(0,Z*2),2));let Ne=new _i(Re,new At({uniforms:we,transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`attribute vec4 aJ; attribute vec3 aT; attribute vec2 aK;
        uniform float uD, uT, uH, uA; varying float vA; varying vec3 vC; varying float vR; varying float vE;
        const float ZH = ${Q.z.toFixed(4)}, EA = ${Q.a.toFixed(4)}, EB = ${Q.b.toFixed(4)}, PE = ${Q.end.toFixed(3)};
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
        void main() { float a = vA * clamp((vR - length(gl_PointCoord - 0.5) * (2.0 * vR + 2.0 + 1.667 * (vE - 1.0))) / vE + 0.5, 0.0, 1.0); if (a < 0.003) discard; gl_FragColor = vec4(vC * a, 1.0); }`}));return Ne.frustumCulled=!1,Ne.renderOrder=4,Ne.visible=!1,Ne})();b.add(ge),n("dust");let ee=r.post=Cl(a);ee.setSamples(f?h:u);function oe(){if(f)return;f=!0,ee.setSamples(h);let Te=a.getContext(),xe=Te.getExtension("EXT_texture_filter_anisotropic");if(!xe)return;let X=new Set;for(let k of E)for(let K of["map","normalMap","roughnessMap","aoMap"]){let G=k.material[K],te=G&&a.properties.get(G).__webglTexture;!te||X.has(te)||(X.add(te),G.anisotropy=Math.min(2,v),a.state.bindTexture(Te.TEXTURE_2D,te),Te.texParameterf(Te.TEXTURE_2D,xe.TEXTURE_MAX_ANISOTROPY_EXT,G.anisotropy))}}let se=1,ce=1,$=40,ue={p0:on(0,0,.35),p1:on(0,0,.1),p1b:on(0,0,.1),p2:on(0,0,0),l0:on(0,0,0),l1:on(0,0,0),l2:on(0,0,0)};function Je(){let Te=se/ce<1,xe=(ie[0].z+ie[1].z)/2,X=(L.max.y+L.min.y)/2,k=Te?.16:.115,K=-xe+.004,G=-ie[1].x;ue.p0.set(0,X+.03,Te?.46:.35),ue.l0.set(0,X-.006,0),ue.p1.set(0,U,K+k),ue.l1.set(0,U,-.3),ue.p1b.set(0,U,K+k*.82),ue.p2.set(G,U,K+.0015),ue.l2.set(G,U,-.3)}let nt="";function Ue(Te,xe){se=Math.max(1,Te),ce=Math.max(1,xe);let X=`${se}x${ce}`;X!==nt&&(nt=X,a.setDrawingBufferSize(se,ce,o),ee.setSize(se,ce,o),ve.uniforms.uH.value=ce*o*.5,x.aspect=se/ce,$=se/ce<1?62:40,Fe.uAsp.value=Math.max(1,se/ce),ve.uniforms.uRing.value=se/ce<1?.68:1,Je())}let Qe=on(0,0,0),Ge=on(0,0,0),$e=on(0,0,0),B=on(0,0,0),Oe=on(0,0,0),he=on(0,0,0),Ee=0;function Ke({t:Te=0,intro:xe=1,form:X=1,reveal:k=1,d:K=0,p:G=K,run:te,w:ae=0}={}){Ee=K;let Se=De-.55*(1-Ad(Rd(X*.6+k*.4)))+.035*Math.sin(Te*.4)*(1-Vn(An(K,0,.1))),Z=Vn(An(K,0,.36)),ke=Ad(An(K,.18,.56)),ze=Vn(An(K,.5,.78)),Re=Vn(An(K,.74,1)),Ne=Vn(An(K,.06,.38));w.uCut.value=Ne<=0?10:ji(.25,.095,Ne),w.uCutL.value=K<=P?-10:T(K),b.rotation.y=Pg(Se,Math.PI,Z),b.updateMatrixWorld(!0),w.uHsInv.value.copy(b.matrixWorld).invert();let Ze=Vn(An(k,.05,.9)),qe=.17,et=w.uAx.value.dot(L.getCenter($e));w.uF.value=Ze>=1?10:et+ji(-qe-.1,qe+.1,Ze),A.visible=Ze>0,ve.uniforms.uYaw.value=b.rotation.y;let ht=1-Vn(An(k,.8,.95));ve.uniforms.uForm.value=X,ve.uniforms.uIn.value=xe,ve.uniforms.uFade.value=ht,ve.uniforms.uT.value=Te,N.visible=ht>.001&&xe>0;let Et=Vn(An(k,0,.2)),R=Vn(An(k,.15,1)),W=1-Vn(An(K,.74,.86)),q=1-Vn(An(K,.77,.92)),Y=ji(1.35,-.62,Ad(An(k,.05,1)));pe.position.set(Math.sin(Y)*.85,.55,Math.cos(Y)*.85);let j=ji(.6,1,q)*(1-Vn(An(K,.84,.95)));pe.intensity=1.15*Et*ji(.1,1,W)*q,Ae.intensity=.09*Et*W*q,me.intensity=ye.intensity=.26*Et*W*q,We.intensity=.04*R*W*q;for(let Le of E)Le.material.envMapIntensity=.12*Et*j;if(z.envMapIntensity=.5*ji(.9,1,q),je.uA.value=ji(.6*Vn(An(K,.76,.94)),1,Vn(An(K,.86,.95))),Ie.visible=je.uA.value>0,Fe.uA.value=Vn(An(K,.48,.66)),Fe.uOpen.value=Vn(An(K,.88,.99)),Fe.uRun.value=te??2.6*G+2.5*G*G*G,Fe.uT.value=Te,Fe.uRush.value=ae,tt.visible=Fe.uA.value>0,we.uD.value=K,we.uT.value=Te,we.uA.value=1,ge.visible=K>P&&K<.72,V.uA.value=.45*R*q,re.opacity=.7*R*q,Me.material.opacity=Et*q,ee.setGlow(ji(.34,.3,Et),ji(.3,.15,Et),ji(.9,1,Et)),ee.uniforms.uVig.value=0,x.position.lerpVectors(ue.p0,ue.p1,ke),Ge.lerpVectors(ue.l0,ue.l1,ke),x.position.lerp(ue.p1b,ze),x.position.lerp(ue.p2,Re),Ge.lerp(ue.l2,Re),x.up.set(0,1,0),x.lookAt(Ge),x.fov=$,x.updateProjectionMatrix(),x.updateMatrixWorld(),tt.visible){let Le=(He,at)=>{B.set(He.x,He.y,He.z-.004).applyMatrix4(b.matrixWorld).project(x),Oe.set(He.x+O,He.y,He.z-.004).applyMatrix4(b.matrixWorld).project(x);let rt=B.x*se/2,dt=B.y*ce/2;at.set(rt,dt,Math.hypot(Oe.x*se/2-rt,Oe.y*ce/2-dt))};Le(ie[1],Fe.uLA.value),Le(ie[0],Fe.uLB.value),Fe.uHalf.value.set(se/2,ce/2)}}function Ye(Te){Ke(Te),ee.render(p,x)}Ye.pose=Ke;function xt(){let Te=ie[0],xe=(Z,ke,ze)=>Z.set(Te.x+ke,Te.y+ze,Te.z-.0015).applyMatrix4(b.matrixWorld).project(x);xe(B,0,0),xe(Oe,O,0),xe(he,0,O);let X=Z=>[(Z.x*.5+.5)*se,(.5-Z.y*.5)*ce],[k,K]=X(B),[G,te]=X(Oe),[ae,Se]=X(he);return{x:k,y:K,rx:Math.hypot(G-k,te-K),ry:Math.hypot(ae-k,Se-K),d:Ee}}Ue(i.clientWidth||innerWidth,i.clientHeight||innerHeight),Ye.pose({t:0,intro:1,form:.5,reveal:.5,d:0});{let Te=new an(1,1,{type:Sn}),xe=new jt(2,2),X=K=>{let G=new Mt;for(let[te,ae]of ee.programs())ae===K&&G.add(new Xe(xe,te));return G},k=[[p,x,Te],[X(!1),x,Te],[X(!0),x,null]].map(([K,G,te])=>{a.setRenderTarget(te);try{return a.compileAsync(K,G)}finally{a.setRenderTarget(null)}});await Promise.all(k),Te.dispose(),xe.dispose(),await t()}n("compiled");for(let Te of[{form:.5,reveal:.5},{reveal:1,d:.3},{reveal:1,d:.65},{reveal:1,d:.9},{intro:1,form:0,reveal:0}])Ye(Te),await t();return n("warm"),{render:Ye,resize:Ue,lens:xt,lighten:oe,renderer:a,dispose(){p.traverse(Te=>{Te.geometry?.dispose?.();for(let xe of[].concat(Te.material||[])){for(let X of[...Object.values(xe),...Object.values(xe.uniforms||{}).map(k=>k&&k.value)])X&&X.isTexture&&X.dispose();xe.dispose()}}),m.dispose(),ee.dispose?.(),a.dispose(),a.forceContextLoss()}}}return Og(PM);})();
