(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ic="175",Cd=0,Ac=1,Pd=2,Mh=1,wh=2,Hn=3,$n=0,Gt=1,Ht=2,di=0,Ji=1,Rc=2,Cc=3,Pc=4,Ld=5,Si=100,Id=101,Dd=102,Nd=103,Ud=104,kd=200,Fd=201,Od=202,Bd=203,ha=204,da=205,zd=206,Hd=207,Vd=208,Gd=209,Wd=210,Xd=211,qd=212,Yd=213,$d=214,ua=0,fa=1,pa=2,ns=3,ma=4,ga=5,va=6,_a=7,bh=0,Kd=1,jd=2,ui=0,Zd=1,Jd=2,Qd=3,Sh=4,eu=5,tu=6,nu=7,Lc="attached",iu="detached",Th=300,is=301,ss=302,xa=303,ya=304,rr=306,Wt=1e3,An=1001,Qo=1002,jt=1003,Eh=1004,Ds=1005,rn=1006,Xo=1007,Xn=1008,Kn=1009,Ah=1010,Rh=1011,Gs=1012,sc=1013,Ei=1014,Mn=1015,Qs=1016,oc=1017,rc=1018,Ws=1020,Ch=35902,Ph=1021,Lh=1022,dn=1023,Ih=1024,Dh=1025,Xs=1026,qs=1027,ac=1028,cc=1029,Nh=1030,lc=1031,hc=1033,qo=33776,Yo=33777,$o=33778,Ko=33779,Ma=35840,wa=35841,ba=35842,Sa=35843,Ta=36196,Ea=37492,Aa=37496,Ra=37808,Ca=37809,Pa=37810,La=37811,Ia=37812,Da=37813,Na=37814,Ua=37815,ka=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,Ha=37821,jo=36492,Va=36494,Ga=36495,Uh=36283,Wa=36284,Xa=36285,qa=36286,Ys=2300,$s=2301,Mr=2302,Ic=2400,Dc=2401,Nc=2402,su=2500,ou=0,kh=1,Ya=2,ru=3200,au=3201,Fh=0,cu=1,ci="",_t="srgb",Jt="srgb-linear",er="linear",gt="srgb",Pi=7680,Uc=519,lu=512,hu=513,du=514,Oh=515,uu=516,fu=517,pu=518,mu=519,$a=35044,gu=35048,kc="300 es",qn=2e3,tr=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fc=1234567;const ks=Math.PI/180,os=180/Math.PI;function un(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[o&255]+Ot[o>>8&255]+Ot[o>>16&255]+Ot[o>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function tt(o,e,t){return Math.max(e,Math.min(t,o))}function dc(o,e){return(o%e+e)%e}function vu(o,e,t,n,i){return n+(o-e)*(i-n)/(t-e)}function _u(o,e,t){return o!==e?(t-o)/(e-o):0}function Fs(o,e,t){return(1-t)*o+t*e}function xu(o,e,t,n){return Fs(o,e,1-Math.exp(-t*n))}function yu(o,e=1){return e-Math.abs(dc(o,e*2)-e)}function Mu(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function wu(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function bu(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Su(o,e){return o+Math.random()*(e-o)}function Tu(o){return o*(.5-Math.random())}function Eu(o){o!==void 0&&(Fc=o);let e=Fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(o){return o*ks}function Ru(o){return o*os}function Cu(o){return(o&o-1)===0&&o!==0}function Pu(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Lu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Iu(o,e,t,n,i){const s=Math.cos,r=Math.sin,a=s(t/2),c=r(t/2),l=s((e+n)/2),h=r((e+n)/2),d=s((e-n)/2),u=r((e-n)/2),f=s((n-e)/2),p=r((n-e)/2);switch(i){case"XYX":o.set(a*h,c*d,c*u,a*l);break;case"YZY":o.set(c*u,a*h,c*d,a*l);break;case"ZXZ":o.set(c*d,c*u,a*h,a*l);break;case"XZX":o.set(a*h,c*p,c*f,a*l);break;case"YXY":o.set(c*f,a*h,c*p,a*l);break;case"ZYZ":o.set(c*p,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ft(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Du={DEG2RAD:ks,RAD2DEG:os,generateUUID:un,clamp:tt,euclideanModulo:dc,mapLinear:vu,inverseLerp:_u,lerp:Fs,damp:xu,pingpong:yu,smoothstep:Mu,smootherstep:wu,randInt:bu,randFloat:Su,randFloatSpread:Tu,seededRandom:Eu,degToRad:Au,radToDeg:Ru,isPowerOfTwo:Cu,ceilPowerOfTwo:Pu,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Iu,normalize:ft,denormalize:vn};class ye{constructor(e=0,t=0){ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qe{constructor(e,t,n,i,s,r,a,c,l){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l)}set(e,t,n,i,s,r,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],x=i[4],_=i[7],R=i[2],C=i[5],I=i[8];return s[0]=r*v+a*y+c*R,s[3]=r*m+a*x+c*C,s[6]=r*g+a*_+c*I,s[1]=l*v+h*y+d*R,s[4]=l*m+h*x+d*C,s[7]=l*g+h*_+d*I,s[2]=u*v+f*y+p*R,s[5]=u*m+f*x+p*C,s[8]=u*g+f*_+p*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*s*h+n*a*c+i*s*l-i*r*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*r-a*l,u=a*c-h*s,f=l*s-r*c,p=t*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*r)*v,e[3]=u*v,e[4]=(h*t-i*c)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-i*l,i*c,-i*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wr.makeScale(e,t)),this}rotate(e){return this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wr=new Qe;function Bh(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ks(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Nu(){const o=Ks("canvas");return o.style.display="block",o}const Oc={};function Zo(o){o in Oc||(Oc[o]=!0,console.warn(o))}function Uu(o,e,t){return new Promise(function(n,i){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:i();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ku(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fu(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bc=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){const o={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===gt&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===gt&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Jt]:{primaries:e,whitePoint:n,transfer:er,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),o}const rt=Ou();function Yn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Qi(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Li;class Bu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Ks("canvas")),Li.width=e.width,Li.height=e.height;const i=Li.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ks("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Yn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zu=0;class uc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(br(i[r].image)):s.push(br(i[r]))}else s=br(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function br(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Bu.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hu=0;class Rt extends fs{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=An,i=An,s=rn,r=Xn,a=dn,c=Kn,l=Rt.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=un(),this.name="",this.source=new uc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wt:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wt:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Th;Rt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(f+1)/2,R=(g+1)/2,C=(h+u)/4,I=(d+v)/4,D=(p+m)/4;return x>_&&x>R?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=C/n,s=I/n):_>R?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=C/i,s=D/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=I/s,i=D/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vu extends fs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new uc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends Vu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zh extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gu extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=s[r+0],f=s[r+1],p=s[r+2],v=s[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(d!==v||c!==u||l!==f||h!==p){let m=1-a;const g=c*u+l*f+h*p+d*v,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const R=Math.sqrt(x),C=Math.atan2(R,g*y);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const _=a*y;if(c=c*m+u*_,l=l*m+f*_,h=h*m+p*_,d=d*m+v*_,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[r],u=s[r+1],f=s[r+2],p=s[r+3];return e[t]=a*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-a*f,e[t+2]=l*p+h*f+a*u-c*d,e[t+3]=h*p-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=c(n/2),f=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+i*l-s*c,this._y=i*h+r*c+s*a-n*l,this._z=s*h+r*l+n*c-i*a,this._w=r*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,r=this._w;let a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class S{constructor(e=0,t=0,n=0){S.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*i-a*n),h=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+c*l+r*d-a*h,this.y=n+c*h+a*l-s*d,this.z=i+c*d+s*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,r=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sr.copy(this).projectOnVector(e),this.sub(Sr)}reflect(e){return this.sub(Sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sr=new S,Hc=new bn;class Zn{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,pn):pn.fromBufferAttribute(s,r),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),ro.subVectors(this.max,ws),Ii.subVectors(e.a,ws),Di.subVectors(e.b,ws),Ni.subVectors(e.c,ws),ei.subVectors(Di,Ii),ti.subVectors(Ni,Di),pi.subVectors(Ii,Ni);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-pi.z,pi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,pi.z,0,-pi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-pi.y,pi.x,0];return!Tr(t,Ii,Di,Ni,ro)||(t=[1,0,0,0,1,0,0,0,1],!Tr(t,Ii,Di,Ni,ro))?!1:(ao.crossVectors(ei,ti),t=[ao.x,ao.y,ao.z],Tr(t,Ii,Di,Ni,ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Un=[new S,new S,new S,new S,new S,new S,new S,new S],pn=new S,oo=new Zn,Ii=new S,Di=new S,Ni=new S,ei=new S,ti=new S,pi=new S,ws=new S,ro=new S,ao=new S,mi=new S;function Tr(o,e,t,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){mi.fromArray(o,s);const a=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),c=e.dot(mi),l=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Wu=new Zn,bs=new S,Er=new S;class Ln{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);const t=bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(Er)),this.expandByPoint(bs.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new S,Ar=new S,co=new S,ni=new S,Rr=new S,lo=new S,Cr=new S;class ar{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ar.copy(e).add(t).multiplyScalar(.5),co.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Ar);const s=e.distanceTo(t)*.5,r=-this.direction.dot(co),a=ni.dot(this.direction),c=-ni.dot(co),l=ni.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*c-a,u=r*a-c,p=s*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*a)+u*(r*d+u+2*c)+l}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ar).addScaledVector(co,u),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,s=e.radius*e.radius;if(i>s)return null;const r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,s){Rr.subVectors(t,e),lo.subVectors(n,e),Cr.crossVectors(Rr,lo);let r=this.direction.dot(Cr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ni.subVectors(this.origin,e);const c=a*this.direction.dot(lo.crossVectors(ni,lo));if(c<0)return null;const l=a*this.direction.dot(Rr.cross(ni));if(l<0||c+l>r)return null;const h=-a*ni.dot(Cr);return h<0?null:this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,n,i,s,r,a,c,l,h,d,u,f,p,v,m){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,r,a,c,l,h,d,u,f,p,v,m)}set(e,t,n,i,s,r,a,c,l,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),r=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=r*h,f=r*d,p=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=p+f*l,t[10]=r*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,p=l*h,v=l*d;t[0]=u+v*a,t[4]=p*a-f,t[8]=r*l,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=v+u*a,t[10]=r*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,p=l*h,v=l*d;t[0]=u-v*a,t[4]=-r*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=v-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){const u=r*h,f=r*d,p=a*h,v=a*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){const u=r*c,f=r*l,p=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=r*c,f=r*l,p=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=r*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,qu)}lookAt(e,t,n){const i=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ii.crossVectors(n,nn),ii.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ii.crossVectors(n,nn)),ii.normalize(),ho.crossVectors(nn,ii),i[0]=ii.x,i[4]=ho.x,i[8]=nn.x,i[1]=ii.y,i[5]=ho.y,i[9]=nn.y,i[2]=ii.z,i[6]=ho.z,i[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],x=n[7],_=n[11],R=n[15],C=i[0],I=i[4],D=i[8],T=i[12],M=i[1],U=i[5],G=i[9],W=i[13],j=i[2],B=i[6],F=i[10],Y=i[14],V=i[3],Z=i[7],he=i[11],me=i[15];return s[0]=r*C+a*M+c*j+l*V,s[4]=r*I+a*U+c*B+l*Z,s[8]=r*D+a*G+c*F+l*he,s[12]=r*T+a*W+c*Y+l*me,s[1]=h*C+d*M+u*j+f*V,s[5]=h*I+d*U+u*B+f*Z,s[9]=h*D+d*G+u*F+f*he,s[13]=h*T+d*W+u*Y+f*me,s[2]=p*C+v*M+m*j+g*V,s[6]=p*I+v*U+m*B+g*Z,s[10]=p*D+v*G+m*F+g*he,s[14]=p*T+v*W+m*Y+g*me,s[3]=y*C+x*M+_*j+R*V,s[7]=y*I+x*U+_*B+R*Z,s[11]=y*D+x*G+_*F+R*he,s[15]=y*T+x*W+_*Y+R*me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15];return p*(+s*c*d-i*l*d-s*a*u+n*l*u+i*a*f-n*c*f)+v*(+t*c*f-t*l*u+s*r*u-i*r*f+i*l*h-s*c*h)+m*(+t*l*d-t*a*f-s*r*d+n*r*f+s*a*h-n*l*h)+g*(-i*a*h-t*c*d+t*a*u+i*r*d-n*r*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=d*m*l-v*u*l+v*c*f-a*m*f-d*c*g+a*u*g,x=p*u*l-h*m*l-p*c*f+r*m*f+h*c*g-r*u*g,_=h*v*l-p*d*l+p*a*f-r*v*f-h*a*g+r*d*g,R=p*d*c-h*v*c-p*a*u+r*v*u+h*a*m-r*d*m,C=t*y+n*x+i*_+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return e[0]=y*I,e[1]=(v*u*s-d*m*s-v*i*f+n*m*f+d*i*g-n*u*g)*I,e[2]=(a*m*s-v*c*s+v*i*l-n*m*l-a*i*g+n*c*g)*I,e[3]=(d*c*s-a*u*s-d*i*l+n*u*l+a*i*f-n*c*f)*I,e[4]=x*I,e[5]=(h*m*s-p*u*s+p*i*f-t*m*f-h*i*g+t*u*g)*I,e[6]=(p*c*s-r*m*s-p*i*l+t*m*l+r*i*g-t*c*g)*I,e[7]=(r*u*s-h*c*s+h*i*l-t*u*l-r*i*f+t*c*f)*I,e[8]=_*I,e[9]=(p*d*s-h*v*s-p*n*f+t*v*f+h*n*g-t*d*g)*I,e[10]=(r*v*s-p*a*s+p*n*l-t*v*l-r*n*g+t*a*g)*I,e[11]=(h*a*s-r*d*s-h*n*l+t*d*l+r*n*f-t*a*f)*I,e[12]=R*I,e[13]=(h*v*i-p*d*i+p*n*u-t*v*u-h*n*m+t*d*m)*I,e[14]=(p*a*i-r*v*i-p*n*c+t*v*c+r*n*m-t*a*m)*I,e[15]=(r*d*i-h*a*i+h*n*c-t*d*c-r*n*u+t*a*u)*I,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,c=e.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*r,0,l*c-i*a,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,r=t._y,a=t._z,c=t._w,l=s+s,h=r+r,d=a+a,u=s*l,f=s*h,p=s*d,v=r*h,m=r*d,g=a*d,y=c*l,x=c*h,_=c*d,R=n.x,C=n.y,I=n.z;return i[0]=(1-(v+g))*R,i[1]=(f+_)*R,i[2]=(p-x)*R,i[3]=0,i[4]=(f-_)*C,i[5]=(1-(u+g))*C,i[6]=(m+y)*C,i[7]=0,i[8]=(p+x)*I,i[9]=(m-y)*I,i[10]=(1-(u+v))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Ui.set(i[0],i[1],i[2]).length();const r=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],mn.copy(this);const l=1/s,h=1/r,d=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=qn){const c=this.elements,l=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,p;if(a===qn)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===tr)f=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=qn){const c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(r-s),u=(t+e)*l,f=(n+i)*h;let p,v;if(a===qn)p=(r+s)*d,v=-2*d;else if(a===tr)p=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ui=new S,mn=new qe,Xu=new S(0,0,0),qu=new S(1,1,1),ii=new S,ho=new S,nn=new S,Vc=new qe,Gc=new bn;class Cn{constructor(e=0,t=0,n=0,i=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yu=0;const Wc=new S,ki=new bn,Fn=new qe,uo=new S,Ss=new S,$u=new S,Ku=new bn,Xc=new S(1,0,0),qc=new S(0,1,0),Yc=new S(0,0,1),$c={type:"added"},ju={type:"removed"},Fi={type:"childadded",child:null},Pr={type:"childremoved",child:null};class yt extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new S,t=new Cn,n=new bn,i=new S(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Qe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Xc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return Wc.copy(e).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uo.copy(e):uo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ss,uo,this.up):Fn.lookAt(uo,Ss,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Fn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,$u),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){const a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}yt.DEFAULT_UP=new S(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new S,On=new S,Lr=new S,Bn=new S,Oi=new S,Bi=new S,Kc=new S,Ir=new S,Dr=new S,Nr=new S,Ur=new dt,kr=new dt,Fr=new dt;class _n{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),gn.subVectors(e,t),i.cross(gn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){gn.subVectors(i,t),On.subVectors(n,t),Lr.subVectors(e,t);const r=gn.dot(gn),a=gn.dot(On),c=gn.dot(Lr),l=On.dot(On),h=On.dot(Lr),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,p=(r*h-a*c)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,i,s,r,a,c){return this.getBarycoord(e,t,n,i,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Bn.x),c.addScaledVector(r,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(e,t,n,i,s,r){return Ur.setScalar(0),kr.setScalar(0),Fr.setScalar(0),Ur.fromBufferAttribute(e,t),kr.fromBufferAttribute(e,n),Fr.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ur,s.x),r.addScaledVector(kr,s.y),r.addScaledVector(Fr,s.z),r}static isFrontFacing(e,t,n,i){return gn.subVectors(n,t),On.subVectors(e,t),gn.cross(On).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),gn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let r,a;Oi.subVectors(i,n),Bi.subVectors(s,n),Ir.subVectors(e,n);const c=Oi.dot(Ir),l=Bi.dot(Ir);if(c<=0&&l<=0)return t.copy(n);Dr.subVectors(e,i);const h=Oi.dot(Dr),d=Bi.dot(Dr);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Oi,r);Nr.subVectors(e,s);const f=Oi.dot(Nr),p=Bi.dot(Nr);if(p>=0&&f<=p)return t.copy(s);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Bi,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Kc.subVectors(s,i),a=(d-h)/(d-h+(f-p)),t.copy(i).addScaledVector(Kc,a);const g=1/(m+v+u);return r=v*g,a=u*g,t.copy(n).addScaledVector(Oi,r).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Or(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=dc(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Or(r,s,e+1/3),this.g=Or(r,s,e),this.b=Or(r,s,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){const n=Vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return rt.fromWorkingColorSpace(Bt.copy(this),e),Math.round(tt(Bt.r*255,0,255))*65536+Math.round(tt(Bt.g*255,0,255))*256+Math.round(tt(Bt.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Bt.copy(this),t);const n=Bt.r,i=Bt.g,s=Bt.b,r=Math.max(n,i,s),a=Math.min(n,i,s);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=_t){rt.fromWorkingColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,i=Bt.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(fo);const n=Fs(si.h,fo.h,t),i=Fs(si.s,fo.s,t),s=Fs(si.l,fo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Le;Le.NAMES=Vh;let Zu=0;class Rn extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=un(),this.name="",this.type="Material",this.blending=Ji,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=da,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(t){const s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class an extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new S,po=new ye;let Ju=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ju++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$a,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)po.fromBufferAttribute(this,t),po.applyMatrix3(e),this.setXY(t,po.x,po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$a&&(e.usage=this.usage),e}}class Gh extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wh extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qu=0;const ln=new qe,Br=new yt,zi=new S,sn=new Zn,Ts=new Zn,It=new S;class Et extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?Wh:Gh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Br.lookAt(e),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(sn.min,Ts.min),sn.expandByPoint(It),It.addVectors(sn.max,Ts.max),sn.expandByPoint(It)):(sn.expandByPoint(Ts.min),sn.expandByPoint(Ts.max))}sn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)It.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(It));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)It.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(e,l),It.add(zi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new S,c[D]=new S;const l=new S,h=new S,d=new S,u=new ye,f=new ye,p=new ye,v=new S,m=new S;function g(D,T,M){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,M),u.fromBufferAttribute(s,D),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,M),h.sub(l),d.sub(l),f.sub(u),p.sub(u);const U=1/(f.x*p.y-p.x*f.y);isFinite(U)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(U),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(U),a[D].add(v),a[T].add(v),a[M].add(v),c[D].add(m),c[T].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,T=y.length;D<T;++D){const M=y[D],U=M.start,G=M.count;for(let W=U,j=U+G;W<j;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const x=new S,_=new S,R=new S,C=new S;function I(D){R.fromBufferAttribute(i,D),C.copy(R);const T=a[D];x.copy(T),x.sub(R.multiplyScalar(R.dot(T))).normalize(),_.crossVectors(C,T);const U=_.dot(c[D])<0?-1:1;r.setXYZW(D,x.x,x.y,x.z,U)}for(let D=0,T=y.length;D<T;++D){const M=y[D],U=M.start,G=M.count;for(let W=U,j=U+G;W<j;W+=3)I(e.getX(W+0)),I(e.getX(W+1)),I(e.getX(W+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new S,s=new S,r=new S,a=new S,c=new S,l=new S,h=new S,d=new S;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new At(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jc=new qe,gi=new ar,mo=new Ln,Zc=new S,go=new S,vo=new S,_o=new S,zr=new S,xo=new S,Jc=new S,yo=new S;class $ extends yt{constructor(e=new Et,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){xo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],d=s[c];h!==0&&(zr.fromBufferAttribute(d,e),r?xo.addScaledVector(zr,h):xo.addScaledVector(zr.sub(t),h))}t.add(xo)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(mo.containsPoint(gi.origin)===!1&&(gi.intersectSphere(mo,Zc)===null||gi.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(jc.copy(s).invert(),gi.copy(e.ray).applyMatrix4(jc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let i;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const C=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);i=Mo(this,g,e,n,l,h,d,C,I,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Mo(this,r,e,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=r[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,R=x;_<R;_+=3){const C=_,I=_+1,D=_+2;i=Mo(this,g,e,n,l,h,d,C,I,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const y=m,x=m+1,_=m+2;i=Mo(this,r,e,n,l,h,d,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function ef(o,e,t,n,i,s,r,a){let c;if(e.side===Gt?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,e.side===$n,a),c===null)return null;yo.copy(a),yo.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:o}}function Mo(o,e,t,n,i,s,r,a,c,l){o.getVertexPosition(a,go),o.getVertexPosition(c,vo),o.getVertexPosition(l,_o);const h=ef(o,e,t,n,go,vo,_o,Jc);if(h){const d=new S;_n.getBarycoord(Jc,go,vo,_o,d),i&&(h.uv=_n.getInterpolatedAttribute(i,a,c,l,d,new ye)),s&&(h.uv1=_n.getInterpolatedAttribute(s,a,c,l,d,new ye)),r&&(h.normal=_n.getInterpolatedAttribute(r,a,c,l,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new S,materialIndex:0};_n.getNormal(go,vo,_o,u.normal),h.face=u,h.barycoord=d}return h}class Ye extends Et{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function p(v,m,g,y,x,_,R,C,I,D,T){const M=_/I,U=R/D,G=_/2,W=R/2,j=C/2,B=I+1,F=D+1;let Y=0,V=0;const Z=new S;for(let he=0;he<F;he++){const me=he*U-W;for(let De=0;De<B;De++){const We=De*M-G;Z[v]=We*y,Z[m]=me*x,Z[g]=j,l.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[g]=C>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(De/I),d.push(1-he/D),Y+=1}}for(let he=0;he<D;he++)for(let me=0;me<I;me++){const De=u+me+B*he,We=u+me+B*(he+1),oe=u+(me+1)+B*(he+1),ue=u+(me+1)+B*he;c.push(De,We,ue),c.push(We,oe,ue),V+=6}a.addGroup(f,V,T),f+=V,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ye(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function rs(o){const e={};for(const t in o){e[t]={};for(const n in o[t]){const i=o[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function $t(o){const e={};for(let t=0;t<o.length;t++){const n=rs(o[t]);for(const i in n)e[i]=n[i]}return e}function tf(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Xh(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const nf={clone:rs,merge:$t};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class qh extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new S,Qc=new ye,el=new ye;class Kt extends qh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oi.x,oi.y).multiplyScalar(-e/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-e/oi.z)}getViewSize(e,t){return this.getViewBounds(e,Qc,el),t.subVectors(el,Qc)}setViewOffset(e,t,n,i,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,t-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hi=-90,Vi=1;class rf extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Kt(Hi,Vi,e,t);i.layers=this.layers,this.add(i);const s=new Kt(Hi,Vi,e,t);s.layers=this.layers,this.add(s);const r=new Kt(Hi,Vi,e,t);r.layers=this.layers,this.add(r);const a=new Kt(Hi,Vi,e,t);a.layers=this.layers,this.add(a);const c=new Kt(Hi,Vi,e,t);c.layers=this.layers,this.add(c);const l=new Kt(Hi,Vi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,c]=t;for(const l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Yh extends Rt{constructor(e=[],t=is,n,i,s,r,a,c,l,h){super(e,t,n,i,s,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class af extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Yh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ye(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:di});s.uniforms.tEquirect.value=t;const r=new $(i,s),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=rn),new rf(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class He extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cf={type:"move"};class Hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class cr{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new cr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lf extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class hf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$a,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yt=new S;class fc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const tl=new S,nl=new dt,il=new dt,df=new S,sl=new qe,wo=new S,Vr=new Ln,ol=new qe,Gr=new ar;class uf extends ${constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),e.ray.intersectsSphere(Vr)!==!1&&(ol.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(ol),!(this.boundingBox!==null&&Gr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===iu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;nl.fromBufferAttribute(i.attributes.skinIndex,e),il.fromBufferAttribute(i.attributes.skinWeight,e),tl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const r=il.getComponent(s);if(r!==0){const a=nl.getComponent(s);sl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(df.copy(tl).applyMatrix4(sl),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class $h extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Kh extends Rt{constructor(e=null,t=1,n=1,i,s,r,a,c,l=jt,h=jt,d,u){super(null,r,a,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rl=new qe,ff=new qe;class pc{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:ff;rl.multiplyMatrices(a,t[s]),rl.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new pc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Kh(t,e,e,dn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let r=t[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new $h),this.bones.push(r),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ka extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gi=new qe,al=new qe,bo=[],cl=new Zn,pf=new qe,Es=new $,As=new Ln;class jh extends ${constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ka(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),cl.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(cl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),As.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Gi),al.multiplyMatrices(n,Gi),Es.matrixWorld=al,Es.raycast(e,bo);for(let r=0,a=bo.length;r<a;r++){const c=bo[r];c.instanceId=s,c.object=this,t.push(c)}bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ka(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kh(new Float32Array(i*this.count),i,this.count,ac,Mn));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wr=new S,mf=new S,gf=new Qe;class wi{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Wr.subVectors(n,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Wr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gf.getNormalMatrix(e),i=this.coplanarPoint(Wr).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Ln,So=new S;class mc{constructor(e=new wi,t=new wi,n=new wi,i=new wi,s=new wi,r=new wi){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn){const n=this.planes,i=e.elements,s=i[0],r=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],p=i[9],v=i[10],m=i[11],g=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-s,u-l,m-f,_-g).normalize(),n[1].setComponents(c+s,u+l,m+f,_+g).normalize(),n[2].setComponents(c+r,u+h,m+p,_+y).normalize(),n[3].setComponents(c-r,u-h,m-p,_-y).normalize(),n[4].setComponents(c-a,u-d,m-v,_-x).normalize(),t===qn)n[5].setComponents(c+a,u+d,m+v,_+x).normalize();else if(t===tr)n[5].setComponents(a,d,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(So.x=i.normal.x>0?e.max.x:e.min.x,So.y=i.normal.y>0?e.max.y:e.min.y,So.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zh extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const nr=new S,ir=new S,ll=new qe,Rs=new ar,To=new Ln,Xr=new S,hl=new S;class gc extends yt{constructor(e=new Et,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)nr.fromBufferAttribute(t,i-1),ir.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nr.distanceTo(ir);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=s,e.ray.intersectsSphere(To)===!1)return;ll.copy(i).invert(),Rs.copy(e.ray).applyMatrix4(ll);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=l){const g=h.getX(v),y=h.getX(v+1),x=Eo(this,e,Rs,c,g,y,v);x&&t.push(x)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(f),g=Eo(this,e,Rs,c,v,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,m=p-1;v<m;v+=l){const g=Eo(this,e,Rs,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Eo(this,e,Rs,c,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Eo(o,e,t,n,i,s,r){const a=o.geometry.attributes.position;if(nr.fromBufferAttribute(a,i),ir.fromBufferAttribute(a,s),t.distanceSqToSegment(nr,ir,Xr,hl)>n)return;Xr.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(Xr);if(!(l<e.near||l>e.far))return{distance:l,point:hl.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const dl=new S,ul=new S;class vf extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)dl.fromBufferAttribute(t,i),ul.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dl.distanceTo(ul);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _f extends gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jh extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fl=new qe,ja=new ar,Ao=new Ln,Ro=new S;class xf extends yt{constructor(e=new Et,t=new Jh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(i),Ao.radius+=s,e.ray.intersectsSphere(Ao)===!1)return;fl.copy(i).invert(),ja.copy(e.ray).applyMatrix4(fl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const m=l.getX(p);Ro.fromBufferAttribute(d,m),pl(Ro,m,c,i,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,v=f;p<v;p++)Ro.fromBufferAttribute(d,p),pl(Ro,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pl(o,e,t,n,i,s,r){const a=ja.distanceSqToPoint(o);if(a<t){const c=new S;ja.closestPointToPoint(o,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Jn extends Rt{constructor(e,t,n,i,s,r,a,c,l){super(e,t,n,i,s,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qh extends Rt{constructor(e,t,n=Ei,i,s,r,a=jt,c=jt,l,h=Xs){if(h!==Xs&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,s,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let r;t?r=t:r=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const r=this.getPoint(i),a=this.getPoint(s),c=t||(r.isVector2?new ye:new S);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new S,i=[],s=[],r=[],a=new S,c=new qe;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new S)}s[0]=new S,r[0]=new S;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(tt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(tt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vc extends In{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yf extends vc{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function _c(){let o=0,e=0,t=0,n=0;function i(s,r,a,c){o=s,e=a,t=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,h,d){let u=(r-s)/l-(a-s)/(l+h)+(a-r)/h,f=(a-r)/h-(c-r)/(h+d)+(c-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(s){const r=s*s,a=r*s;return o+e*s+t*r+n*a}}}const Co=new S,qr=new _c,Yr=new _c,$r=new _c;class as extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){const n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%s]:(Co.subVectors(i[0],i[1]).add(i[0]),l=Co);const d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Co.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),qr.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,v,m),Yr.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,v,m),$r.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(qr.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Yr.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),$r.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(qr.calc(c),Yr.calc(c),$r.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ml(o,e,t,n,i){const s=(n-e)*.5,r=(i-t)*.5,a=o*o,c=o*a;return(2*t-2*n+s+r)*c+(-3*t+3*n-2*s-r)*a+s*o+t}function Mf(o,e){const t=1-o;return t*t*e}function wf(o,e){return 2*(1-o)*o*e}function bf(o,e){return o*o*e}function Os(o,e,t,n){return Mf(o,e)+wf(o,t)+bf(o,n)}function Sf(o,e){const t=1-o;return t*t*t*e}function Tf(o,e){const t=1-o;return 3*t*t*o*e}function Ef(o,e){return 3*(1-o)*o*o*e}function Af(o,e){return o*o*o*e}function Bs(o,e,t,n,i){return Sf(o,e)+Tf(o,t)+Ef(o,n)+Af(o,i)}class ed extends In{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Bs(e,i.x,s.x,r.x,a.x),Bs(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rf extends In{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){const n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Bs(e,i.x,s.x,r.x,a.x),Bs(e,i.y,s.y,r.y,a.y),Bs(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class td extends In{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cf extends In{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nd extends In{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Os(e,i.x,s.x,r.x),Os(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class id extends In{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){const n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Os(e,i.x,s.x,r.x),Os(e,i.y,s.y,r.y),Os(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){const n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(ml(a,c.x,l.x,h.x,d.x),ml(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ye().fromArray(i))}return this}}var sr=Object.freeze({__proto__:null,ArcCurve:yf,CatmullRomCurve3:as,CubicBezierCurve:ed,CubicBezierCurve3:Rf,EllipseCurve:vc,LineCurve:td,LineCurve3:Cf,QuadraticBezierCurve:nd,QuadraticBezierCurve3:id,SplineCurve:sd});class Pf extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new sr[i.type]().fromJSON(i))}return this}}class gl extends Pf{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new td(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new nd(this.currentPoint.clone(),new ye(e,t),new ye(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){const a=new ed(this.currentPoint.clone(),new ye(e,t),new ye(n,i),new ye(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,r,a,c),this}absellipse(e,t,n,i,s,r,a,c){const l=new vc(e,t,n,i,s,r,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Oe extends Et{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=n/2;let g=0;y(),r===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function y(){const _=new S,R=new S;let C=0;const I=(t-e)/n;for(let D=0;D<=s;D++){const T=[],M=D/s,U=M*(t-e)+e;for(let G=0;G<=i;G++){const W=G/i,j=W*c+a,B=Math.sin(j),F=Math.cos(j);R.x=U*B,R.y=-M*n+m,R.z=U*F,d.push(R.x,R.y,R.z),_.set(B,I,F).normalize(),u.push(_.x,_.y,_.z),f.push(W,1-M),T.push(p++)}v.push(T)}for(let D=0;D<i;D++)for(let T=0;T<s;T++){const M=v[T][D],U=v[T+1][D],G=v[T+1][D+1],W=v[T][D+1];(e>0||T!==0)&&(h.push(M,U,W),C+=3),(t>0||T!==s-1)&&(h.push(U,G,W),C+=3)}l.addGroup(g,C,0),g+=C}function x(_){const R=p,C=new ye,I=new S;let D=0;const T=_===!0?e:t,M=_===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),p++;const U=p;for(let G=0;G<=i;G++){const j=G/i*c+a,B=Math.cos(j),F=Math.sin(j);I.x=T*F,I.y=m*M,I.z=T*B,d.push(I.x,I.y,I.z),u.push(0,M,0),C.x=B*.5+.5,C.y=F*.5*M+.5,f.push(C.x,C.y),p++}for(let G=0;G<i;G++){const W=R+G,j=U+G;_===!0?h.push(j,j+1,W):h.push(j+1,j,W),D+=3}l.addGroup(g,D,_===!0?1:2),g+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cs extends Oe{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new cs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lr extends Et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],r=[];a(i),l(n),h(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new S,_=new S,R=new S;for(let C=0;C<t.length;C+=3)f(t[C+0],x),f(t[C+1],_),f(t[C+2],R),c(x,_,R,y)}function c(y,x,_,R){const C=R+1,I=[];for(let D=0;D<=C;D++){I[D]=[];const T=y.clone().lerp(_,D/C),M=x.clone().lerp(_,D/C),U=C-D;for(let G=0;G<=U;G++)G===0&&D===C?I[D][G]=T:I[D][G]=T.clone().lerp(M,G/U)}for(let D=0;D<C;D++)for(let T=0;T<2*(C-D)-1;T++){const M=Math.floor(T/2);T%2===0?(u(I[D][M+1]),u(I[D+1][M]),u(I[D][M])):(u(I[D][M+1]),u(I[D+1][M+1]),u(I[D+1][M]))}}function l(y){const x=new S;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(y),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){const y=new S;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const _=m(y)/2/Math.PI+.5,R=g(y)/Math.PI+.5;r.push(_,1-R)}p(),d()}function d(){for(let y=0;y<r.length;y+=6){const x=r[y+0],_=r[y+2],R=r[y+4],C=Math.max(x,_,R),I=Math.min(x,_,R);C>.9&&I<.1&&(x<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),R<.2&&(r[y+4]+=1))}}function u(y){s.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function p(){const y=new S,x=new S,_=new S,R=new S,C=new ye,I=new ye,D=new ye;for(let T=0,M=0;T<s.length;T+=9,M+=6){y.set(s[T+0],s[T+1],s[T+2]),x.set(s[T+3],s[T+4],s[T+5]),_.set(s[T+6],s[T+7],s[T+8]),C.set(r[M+0],r[M+1]),I.set(r[M+2],r[M+3]),D.set(r[M+4],r[M+5]),R.copy(y).add(x).add(_).divideScalar(3);const U=m(R);v(C,M+0,y,U),v(I,M+2,x,U),v(D,M+4,_,U)}}function v(y,x,_,R){R<0&&y.x===1&&(r[x]=y.x-1),_.x===0&&_.z===0&&(r[x]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.vertices,e.indices,e.radius,e.details)}}class xc extends gl{constructor(e){super(e),this.uuid=un(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new gl().fromJSON(i))}return this}}function Lf(o,e,t=2){const n=e&&e.length,i=n?e[0]*t:o.length;let s=od(o,0,i,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(n&&(s=kf(o,e,s,t)),o.length>80*t){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=t;u<i;u+=t){const f=o[u],p=o[u+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return js(s,r,t,a,c,l,0),r}function od(o,e,t,n,i){let s;if(i===Yf(o,e,t,n)>0)for(let r=e;r<t;r+=n)s=vl(r/n|0,o[r],o[r+1],s);else for(let r=t-n;r>=e;r-=n)s=vl(r/n|0,o[r],o[r+1],s);return s&&ls(s,s.next)&&(Js(s),s=s.next),s}function Ri(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(o,e,t,n,i,s,r){if(!o)return;!r&&s&&Hf(o,n,i,s);let a=o;for(;o.prev!==o.next;){const c=o.prev,l=o.next;if(s?Df(o,n,i,s):If(o)){e.push(c.i,o.i,l.i),Js(o),o=l.next,a=l.next;continue}if(o=l,o===a){r?r===1?(o=Nf(Ri(o),e),js(o,e,t,n,i,s,2)):r===2&&Uf(o,e,t,n,i,s):js(Ri(o),e,t,n,i,s,1);break}}}function If(o){const e=o.prev,t=o,n=o.next;if(Mt(e,t,n)>=0)return!1;const i=e.x,s=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,s,r),d=Math.min(a,c,l),u=Math.max(i,s,r),f=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ns(i,a,s,c,r,l,p.x,p.y)&&Mt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Df(o,e,t,n){const i=o.prev,s=o,r=o.next;if(Mt(i,s,r)>=0)return!1;const a=i.x,c=s.x,l=r.x,h=i.y,d=s.y,u=r.y,f=Math.min(a,c,l),p=Math.min(h,d,u),v=Math.max(a,c,l),m=Math.max(h,d,u),g=Za(f,p,e,t,n),y=Za(v,m,e,t,n);let x=o.prevZ,_=o.nextZ;for(;x&&x.z>=g&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==r&&Ns(a,h,c,d,l,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==r&&Ns(a,h,c,d,l,u,_.x,_.y)&&Mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==i&&x!==r&&Ns(a,h,c,d,l,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==i&&_!==r&&Ns(a,h,c,d,l,u,_.x,_.y)&&Mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nf(o,e){let t=o;do{const n=t.prev,i=t.next.next;!ls(n,i)&&ad(n,t,t.next,i)&&Zs(n,i)&&Zs(i,n)&&(e.push(n.i,t.i,i.i),Js(t),Js(t.next),t=o=i),t=t.next}while(t!==o);return Ri(t)}function Uf(o,e,t,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Wf(r,a)){let c=cd(r,a);r=Ri(r,r.next),c=Ri(c,c.next),js(r,e,t,n,i,s,0),js(c,e,t,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function kf(o,e,t,n){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s]*n,c=s<r-1?e[s+1]*n:o.length,l=od(o,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Gf(l))}i.sort(Ff);for(let s=0;s<i.length;s++)t=Of(i[s],t);return t}function Ff(o,e){let t=o.x-e.x;if(t===0&&(t=o.y-e.y,t===0)){const n=(o.next.y-o.y)/(o.next.x-o.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Of(o,e){const t=Bf(o,e);if(!t)return e;const n=cd(t,o);return Ri(n,n.next),Ri(t,t.next)}function Bf(o,e){let t=e;const n=o.x,i=o.y;let s=-1/0,r;if(ls(o,t))return t;do{if(ls(o,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,r=t.x<t.next.x?t:t.next,d===n))return r}t=t.next}while(t!==e);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;t=r;do{if(n>=t.x&&t.x>=c&&n!==t.x&&rd(i<l?n:s,i,c,l,i<l?s:n,i,t.x,t.y)){const d=Math.abs(i-t.y)/(n-t.x);Zs(t,o)&&(d<h||d===h&&(t.x>r.x||t.x===r.x&&zf(r,t)))&&(r=t,h=d)}t=t.next}while(t!==a);return r}function zf(o,e){return Mt(o.prev,o,e.prev)<0&&Mt(e.next,o,o.next)<0}function Hf(o,e,t,n){let i=o;do i.z===0&&(i.z=Za(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,Vf(i)}function Vf(o){let e,t=1;do{let n=o,i;o=null;let s=null;for(e=0;n;){e++;let r=n,a=0;for(let l=0;l<t&&(a++,r=r.nextZ,!!r);l++);let c=t;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,t*=2}while(e>1);return o}function Za(o,e,t,n,i){return o=(o-t)*i|0,e=(e-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function Gf(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function rd(o,e,t,n,i,s,r,a){return(i-r)*(e-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(i-r)*(n-a)}function Ns(o,e,t,n,i,s,r,a){return!(o===r&&e===a)&&rd(o,e,t,n,i,s,r,a)}function Wf(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!Xf(o,e)&&(Zs(o,e)&&Zs(e,o)&&qf(o,e)&&(Mt(o.prev,o,e.prev)||Mt(o,e.prev,e))||ls(o,e)&&Mt(o.prev,o,o.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function ls(o,e){return o.x===e.x&&o.y===e.y}function ad(o,e,t,n){const i=Lo(Mt(o,e,t)),s=Lo(Mt(o,e,n)),r=Lo(Mt(t,n,o)),a=Lo(Mt(t,n,e));return!!(i!==s&&r!==a||i===0&&Po(o,t,e)||s===0&&Po(o,n,e)||r===0&&Po(t,o,n)||a===0&&Po(t,e,n))}function Po(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function Lo(o){return o>0?1:o<0?-1:0}function Xf(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&ad(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function Zs(o,e){return Mt(o.prev,o,o.next)<0?Mt(o,e,o.next)>=0&&Mt(o,o.prev,e)>=0:Mt(o,e,o.prev)<0||Mt(o,o.next,e)<0}function qf(o,e){let t=o,n=!1;const i=(o.x+e.x)/2,s=(o.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function cd(o,e){const t=Ja(o.i,o.x,o.y),n=Ja(e.i,e.x,e.y),i=o.next,s=e.prev;return o.next=e,e.prev=o,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function vl(o,e,t,n){const i=Ja(o,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Js(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function Ja(o,e,t){return{i:o,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yf(o,e,t,n){let i=0;for(let s=e,r=t-n;s<t;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}class $f{static triangulate(e,t,n=2){return Lf(e,t,n)}}class zs{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return zs.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];_l(e),xl(n,e);let r=e.length;t.forEach(_l);for(let c=0;c<t.length;c++)i.push(r),r+=t[c].length,xl(n,t[c]);const a=$f.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function _l(o){const e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function xl(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}class hr extends Et{constructor(e=new xc([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];r(l)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function r(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Kf;let x,_=!1,R,C,I,D;g&&(x=g.getSpacedPoints(h),_=!0,u=!1,R=g.computeFrenetFrames(h,!1),C=new S,I=new S,D=new S),u||(m=0,f=0,p=0,v=0);const T=a.extractPoints(l);let M=T.shape;const U=T.holes;if(!zs.isClockWise(M)){M=M.reverse();for(let Q=0,ie=U.length;Q<ie;Q++){const J=U[Q];zs.isClockWise(J)&&(U[Q]=J.reverse())}}function W(Q){const J=10000000000000001e-36;let ve=Q[0];for(let te=1;te<=Q.length;te++){const L=te%Q.length,w=Q[L],X=w.x-ve.x,ee=w.y-ve.y,re=X*X+ee*ee,se=Math.max(Math.abs(w.x),Math.abs(w.y),Math.abs(ve.x),Math.abs(ve.y)),Ne=J*se*se;if(re<=Ne){Q.splice(L,1),te--;continue}ve=w}}W(M),U.forEach(W);const j=U.length,B=M;for(let Q=0;Q<j;Q++){const ie=U[Q];M=M.concat(ie)}function F(Q,ie,J){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ie,J)}const Y=M.length;function V(Q,ie,J){let ve,te,L;const w=Q.x-ie.x,X=Q.y-ie.y,ee=J.x-Q.x,re=J.y-Q.y,se=w*w+X*X,Ne=w*re-X*ee;if(Math.abs(Ne)>Number.EPSILON){const _e=Math.sqrt(se),Ce=Math.sqrt(ee*ee+re*re),nt=ie.x-X/_e,fe=ie.y+w/_e,Pe=J.x-re/Ce,ze=J.y+ee/Ce,Be=((Pe-nt)*re-(ze-fe)*ee)/(w*re-X*ee);ve=nt+w*Be-Q.x,te=fe+X*Be-Q.y;const Ie=ve*ve+te*te;if(Ie<=2)return new ye(ve,te);L=Math.sqrt(Ie/2)}else{let _e=!1;w>Number.EPSILON?ee>Number.EPSILON&&(_e=!0):w<-Number.EPSILON?ee<-Number.EPSILON&&(_e=!0):Math.sign(X)===Math.sign(re)&&(_e=!0),_e?(ve=-X,te=w,L=Math.sqrt(se)):(ve=w,te=X,L=Math.sqrt(se/2))}return new ye(ve/L,te/L)}const Z=[];for(let Q=0,ie=B.length,J=ie-1,ve=Q+1;Q<ie;Q++,J++,ve++)J===ie&&(J=0),ve===ie&&(ve=0),Z[Q]=V(B[Q],B[J],B[ve]);const he=[];let me,De=Z.concat();for(let Q=0,ie=j;Q<ie;Q++){const J=U[Q];me=[];for(let ve=0,te=J.length,L=te-1,w=ve+1;ve<te;ve++,L++,w++)L===te&&(L=0),w===te&&(w=0),me[ve]=V(J[ve],J[L],J[w]);he.push(me),De=De.concat(me)}const We=[],oe=[];for(let Q=0;Q<m;Q++){const ie=Q/m,J=f*Math.cos(ie*Math.PI/2),ve=p*Math.sin(ie*Math.PI/2)+v;for(let te=0,L=B.length;te<L;te++){const w=F(B[te],Z[te],ve);$e(w.x,w.y,-J),ie==0&&We.push(w)}for(let te=0,L=j;te<L;te++){const w=U[te];me=he[te];const X=[];for(let ee=0,re=w.length;ee<re;ee++){const se=F(w[ee],me[ee],ve);$e(se.x,se.y,-J),ie==0&&X.push(se)}ie==0&&oe.push(X)}}const ue=zs.triangulateShape(We,oe),Te=ue.length,we=p+v;for(let Q=0;Q<Y;Q++){const ie=u?F(M[Q],De[Q],we):M[Q];_?(I.copy(R.normals[0]).multiplyScalar(ie.x),C.copy(R.binormals[0]).multiplyScalar(ie.y),D.copy(x[0]).add(I).add(C),$e(D.x,D.y,D.z)):$e(ie.x,ie.y,0)}for(let Q=1;Q<=h;Q++)for(let ie=0;ie<Y;ie++){const J=u?F(M[ie],De[ie],we):M[ie];_?(I.copy(R.normals[Q]).multiplyScalar(J.x),C.copy(R.binormals[Q]).multiplyScalar(J.y),D.copy(x[Q]).add(I).add(C),$e(D.x,D.y,D.z)):$e(J.x,J.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){const ie=Q/m,J=f*Math.cos(ie*Math.PI/2),ve=p*Math.sin(ie*Math.PI/2)+v;for(let te=0,L=B.length;te<L;te++){const w=F(B[te],Z[te],ve);$e(w.x,w.y,d+J)}for(let te=0,L=U.length;te<L;te++){const w=U[te];me=he[te];for(let X=0,ee=w.length;X<ee;X++){const re=F(w[X],me[X],ve);_?$e(re.x,re.y+x[h-1].y,x[h-1].x+J):$e(re.x,re.y,d+J)}}}Fe(),it();function Fe(){const Q=i.length/3;if(u){let ie=0,J=Y*ie;for(let ve=0;ve<Te;ve++){const te=ue[ve];ge(te[2]+J,te[1]+J,te[0]+J)}ie=h+m*2,J=Y*ie;for(let ve=0;ve<Te;ve++){const te=ue[ve];ge(te[0]+J,te[1]+J,te[2]+J)}}else{for(let ie=0;ie<Te;ie++){const J=ue[ie];ge(J[2],J[1],J[0])}for(let ie=0;ie<Te;ie++){const J=ue[ie];ge(J[0]+Y*h,J[1]+Y*h,J[2]+Y*h)}}n.addGroup(Q,i.length/3-Q,0)}function it(){const Q=i.length/3;let ie=0;ke(B,ie),ie+=B.length;for(let J=0,ve=U.length;J<ve;J++){const te=U[J];ke(te,ie),ie+=te.length}n.addGroup(Q,i.length/3-Q,1)}function ke(Q,ie){let J=Q.length;for(;--J>=0;){const ve=J;let te=J-1;te<0&&(te=Q.length-1);for(let L=0,w=h+m*2;L<w;L++){const X=Y*L,ee=Y*(L+1),re=ie+ve+X,se=ie+te+X,Ne=ie+te+ee,_e=ie+ve+ee;be(re,se,Ne,_e)}}}function $e(Q,ie,J){c.push(Q),c.push(ie),c.push(J)}function ge(Q,ie,J){N(Q),N(ie),N(J);const ve=i.length/3,te=y.generateTopUV(n,i,ve-3,ve-2,ve-1);Ve(te[0]),Ve(te[1]),Ve(te[2])}function be(Q,ie,J,ve){N(Q),N(ie),N(ve),N(ie),N(J),N(ve);const te=i.length/3,L=y.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Ve(L[0]),Ve(L[1]),Ve(L[3]),Ve(L[1]),Ve(L[2]),Ve(L[3])}function N(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function Ve(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jf(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sr[i.type]().fromJSON(i)),new hr(n,e.options)}}const Kf={generateTopUV:function(o,e,t,n,i){const s=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new ye(s,r),new ye(a,c),new ye(l,h)]},generateSideWallUV:function(o,e,t,n,i,s){const r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ye(r,1-c),new ye(l,1-d),new ye(u,1-p),new ye(v,1-g)]:[new ye(a,1-c),new ye(h,1-d),new ye(f,1-p),new ye(m,1-g)]}};function jf(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){const s=o[n];t.shapes.push(s.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class yc extends lr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new yc(e.radius,e.detail)}}class jn extends lr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jn(e.radius,e.detail)}}class wn extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,r=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=e/a,u=t/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const y=g*u-r;for(let x=0;x<l;x++){const _=x*d-s;p.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){const x=y+l*g,_=y+l*(g+1),R=y+1+l*(g+1),C=y+1+l*g;f.push(x,_,C),f.push(_,R,C)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mc extends Et{constructor(e=.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let d=e;const u=(t-e)/i,f=new S,p=new ye;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=s+m/n*r;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const y=g+m,x=y,_=y+n+1,R=y+n+2,C=y+1;a.push(x,_,C),a.push(_,R,C)}}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zt extends Et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new S,u=new S,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],x=g/n;let _=0;g===0&&r===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const C=R/t;d.x=-e*Math.cos(i+C*s)*Math.sin(r+x*a),d.y=e*Math.cos(r+x*a),d.z=e*Math.sin(i+C*s)*Math.sin(r+x*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+_,1-x),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const x=h[g][y+1],_=h[g][y],R=h[g+1][y],C=h[g+1][y+1];(g!==0||r>0)&&f.push(x,_,C),(g!==n-1||c<Math.PI)&&f.push(_,R,C)}this.setIndex(f),this.setAttribute("position",new at(p,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dt extends Et{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],c=[],l=[],h=new S,d=new S,u=new S;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*s,m=f/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,y=(i+1)*f+p;r.push(v,m,y),r.push(m,g,y)}this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class dr extends Et{constructor(e=new id(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};const r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new S,c=new S,l=new ye;let h=new S;const d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),y(),g()}function m(x){h=e.getPointAt(x/t,h);const _=r.normals[x],R=r.binormals[x];for(let C=0;C<=i;C++){const I=C/i*Math.PI*2,D=Math.sin(I),T=-Math.cos(I);c.x=T*_.x+D*R.x,c.y=T*_.y+D*R.y,c.z=T*_.z+D*R.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=t;x++)for(let _=1;_<=i;_++){const R=(i+1)*(x-1)+(_-1),C=(i+1)*x+(_-1),I=(i+1)*x+_,D=(i+1)*(x-1)+_;p.push(R,C,D),p.push(C,I,D)}}function y(){for(let x=0;x<=t;x++)for(let _=0;_<=i;_++)l.x=x/t,l.y=_/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new dr(new sr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ae extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Dn extends ae{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zf extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jf extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Io(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Qf(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function ep(o){function e(i,s){return o[i]-o[s]}const t=o.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yl(o,e,t){const n=o.length,i=new o.constructor(n);for(let s=0,r=0;r!==n;++s){const a=t[s]*e;for(let c=0;c!==e;++c)i[r++]=o[a+c]}return i}function ld(o,e,t,n){let i=1,s=o[0];for(;s!==void 0&&s[n]===void 0;)s=o[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(e.push(s.time),t.push(...r)),s=o[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(e.push(s.time),t.push(r)),s=o[i++];while(s!==void 0)}class eo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class tp extends eo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,r=e+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Dc:s=e,a=2*t-n;break;case Nc:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dc:r=e,c=2*n-t;break;case Nc:r=1,c=n+i[1]-i[0];break;default:r=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,x=(-1-f)*m+(1.5+f)*v+.5*p,_=f*m-f*v;for(let R=0;R!==a;++R)s[R]=g*r[h+R]+y*r[l+R]+x*r[c+R]+_*r[d+R];return s}}class np extends eo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=r[l+u]*d+r[c+u]*h;return s}}class ip extends eo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Sn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case Mr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return Mr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>t;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(i!==void 0&&Qf(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Mr,s=e.length-1;let r=1;for(let a=1;a<s;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[f+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];const d=a*n,u=r*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=$s;class ps extends Sn{constructor(e,t,n){super(e,t,n)}}ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ys;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class hd extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}hd.prototype.ValueTypeName="color";class hs extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}hs.prototype.ValueTypeName="number";class sp extends eo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(s,0,r,l-a,r,l,c);return s}}class ds extends Sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}}ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;class ms extends Sn{constructor(e,t,n){super(e,t,n)}}ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ys;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}us.prototype.ValueTypeName="vector";class op{constructor(e="",t=-1,n=[],i=su){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=un(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(ap(n[r]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,r=n.length;s!==r;++s)t.push(Sn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,r=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=ep(c);c=yl(c,1,h),l=yl(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),r.push(new hs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(s);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,p,v){if(f.length!==0){const m=[],g=[];ld(f,m,g,p),m.length!==0&&v.push(new d(u,m,g))}},i=[],s=e.name||"default",r=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)f[u[p].morphTargets[v]]=-1;for(const v in f){const m=[],g=[];for(let y=0;y!==u[p].morphTargets.length;++y){const x=u[p];m.push(x.time),g.push(x.morphTarget===v?1:0)}i.push(new hs(".morphTargetInfluence["+v+"]",m,g))}c=f.length*r}else{const f=".bones["+t[d].name+"]";n(us,f+".position",u,"pos",i),n(ds,f+".quaternion",u,"rot",i),n(us,f+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function rp(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hs;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return hd;case"quaternion":return ds;case"bool":case"boolean":return ps;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function ap(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rp(o.type);if(o.times===void 0){const t=[],n=[];ld(o.keys,t,n,"value"),o.times=t,o.values=n}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const li={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class cp{constructor(e,t,n){const i=this;let s=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const lp=new cp;class gs{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const zn={};class hp extends Error{constructor(e,t){super(e),this.response=t}}class dd extends gs{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=li.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(zn[e]!==void 0){zn[e].push({onLoad:t,onProgress:n,onError:i});return}zn[e]=[],zn[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=zn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){d.read().then(({done:x,value:_})=>{if(x)g.close();else{v+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let C=0,I=h.length;C<I;C++){const D=h[C];D.onProgress&&D.onProgress(R)}g.enqueue(_),y()}},x=>{g.error(x)})}}});return new Response(m)}else throw new hp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{li.add(e,l);const h=zn[e];delete zn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=zn[e];if(h===void 0)throw this.manager.itemError(e),l;delete zn[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class dp extends gs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=li.get(e);if(r!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r;const a=Ks("img");function c(){h(),li.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(d){h(),i&&i(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class up extends gs{constructor(e){super(e)}load(e,t,n,i){const s=new Rt,r=new dp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class ur extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fp extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kr=new qe,Ml=new S,wl=new S;class wc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mc,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ml),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),Kr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class pp extends wc{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class mp extends ur{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bl=new qe,Cs=new S,jr=new S;class gp extends wc{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cs),jr.copy(n.position),jr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(jr),n.updateMatrixWorld(),i.makeTranslation(-Cs.x,-Cs.y,-Cs.z),bl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl)}}class es extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bc extends qh{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,r=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vp extends wc{constructor(){super(new bc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ud extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new vp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _p extends gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=li.get(e);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return li.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),li.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});li.add(e,c),s.manager.itemStart(e)}}class xp extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class yp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Sl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Sl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Sl(){return performance.now()}const Sc="\\[\\]\\.:\\/",Mp=new RegExp("["+Sc+"]","g"),Tc="[^"+Sc+"]",wp="[^"+Sc.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",Tc),Sp=/(WCOD+)?/.source.replace("WCOD",wp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),Ap=new RegExp("^"+bp+Sp+Tp+Ep+"$"),Rp=["material","materials","bones","map"];class Cp{constructor(e,t,n){const i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){const t=Ap.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);Rp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const r=e[i];if(r===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=Cp;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Tl(o,e,t,n){const i=Pp(n);switch(t){case Ph:return o*e;case Ih:return o*e;case Dh:return o*e*2;case ac:return o*e/i.components*i.byteLength;case cc:return o*e/i.components*i.byteLength;case Nh:return o*e*2/i.components*i.byteLength;case lc:return o*e*2/i.components*i.byteLength;case Lh:return o*e*3/i.components*i.byteLength;case dn:return o*e*4/i.components*i.byteLength;case hc:return o*e*4/i.components*i.byteLength;case qo:case Yo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case $o:case Ko:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case wa:case Sa:return Math.max(o,16)*Math.max(e,8)/4;case Ma:case ba:return Math.max(o,8)*Math.max(e,8)/2;case Ta:case Ea:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Aa:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case ka:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case jo:case Va:case Ga:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Uh:case Wa:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Xa:case qa:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(o){switch(o){case Kn:case Ah:return{byteLength:1,components:1};case Gs:case Rh:case Qs:return{byteLength:2,components:1};case oc:case rc:return{byteLength:2,components:4};case Ei:case sc:case Mn:return{byteLength:4,components:1};case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let o=null,e=!1,t=null,n=null;function i(s,r){t(s,r),n=o.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=o.requestAnimationFrame(i),e=!0)},stop:function(){o.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function Lp(o){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=o.createBuffer();o.bindBuffer(c,u),o.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=o.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=o.SHORT;else if(l instanceof Uint32Array)f=o.UNSIGNED_INT;else if(l instanceof Int32Array)f=o.INT;else if(l instanceof Int8Array)f=o.BYTE;else if(l instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(o.bindBuffer(l,a),d.length===0)o.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(o.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:r}}var Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,og=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ip,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:kp,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:Qp,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:om,emissivemap_fragment:rm,emissivemap_pars_fragment:am,colorspace_fragment:cm,colorspace_pars_fragment:lm,envmap_fragment:hm,envmap_common_pars_fragment:dm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:vm,fog_pars_fragment:_m,gradientmap_pars_fragment:xm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:wm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Im,lights_fragment_end:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Fm,map_fragment:Om,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:Qm,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:o0,packing:r0,premultiplied_alpha_fragment:a0,project_vertex:c0,dithering_fragment:l0,dithering_pars_fragment:h0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:_0,skinning_vertex:x0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:w0,tonemapping_fragment:b0,tonemapping_pars_fragment:S0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:L0,background_frag:I0,backgroundCube_vert:D0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:k0,depth_vert:F0,depth_frag:O0,distanceRGBA_vert:B0,distanceRGBA_frag:z0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:K0,meshmatcap_frag:j0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:og,points_frag:rg,shadow_vert:ag,shadow_frag:cg,sprite_vert:lg,sprite_frag:hg},Ee={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},En={basic:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:$t([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:$t([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:$t([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:$t([Ee.points,Ee.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:$t([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:$t([Ee.common,Ee.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:$t([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:$t([Ee.sprite,Ee.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:$t([Ee.common,Ee.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:$t([Ee.lights,Ee.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};En.physical={uniforms:$t([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Do={r:0,b:0,g:0},_i=new Cn,dg=new qe;function ug(o,e,t,n,i,s,r){const a=new Le(0);let c=s===!0?0:1,l,h,d=null,u=0,f=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function v(x){let _=!1;const R=p(x);R===null?g(a,c):R&&R.isColor&&(g(R,1),_=!0);const C=o.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(x,_){const R=p(_);R&&(R.isCubeTexture||R.mapping===rr)?(h===void 0&&(h=new $(new Ye(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:rs(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(_.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(_i)),h.material.toneMapped=rt.getTransfer(R.colorSpace)!==gt,(d!==R||u!==R.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=o.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new $(new wn(2,2),new Pn({name:"BackgroundMaterial",uniforms:rs(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=rt.getTransfer(R.colorSpace)!==gt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,d=R,u=R.version,f=o.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(Do,Xh(o)),n.buffers.color.setClear(Do.r,Do.g,Do.b,_,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:v,addToRenderList:m,dispose:y}}function fg(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},i=u(null);let s=i,r=!1;function a(M,U,G,W,j){let B=!1;const F=d(W,G,U);s!==F&&(s=F,l(s.object)),B=f(M,W,G,j),B&&p(M,W,G,j),j!==null&&e.update(j,o.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,_(M,U,G,W),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return o.createVertexArray()}function l(M){return o.bindVertexArray(M)}function h(M){return o.deleteVertexArray(M)}function d(M,U,G){const W=G.wireframe===!0;let j=n[M.id];j===void 0&&(j={},n[M.id]=j);let B=j[U.id];B===void 0&&(B={},j[U.id]=B);let F=B[W];return F===void 0&&(F=u(c()),B[W]=F),F}function u(M){const U=[],G=[],W=[];for(let j=0;j<t;j++)U[j]=0,G[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:W,object:M,attributes:{},index:null}}function f(M,U,G,W){const j=s.attributes,B=U.attributes;let F=0;const Y=G.getAttributes();for(const V in Y)if(Y[V].location>=0){const he=j[V];let me=B[V];if(me===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;F++}return s.attributesNum!==F||s.index!==W}function p(M,U,G,W){const j={},B=U.attributes;let F=0;const Y=G.getAttributes();for(const V in Y)if(Y[V].location>=0){let he=B[V];he===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));const me={};me.attribute=he,he&&he.data&&(me.data=he.data),j[V]=me,F++}s.attributes=j,s.attributesNum=F,s.index=W}function v(){const M=s.newAttributes;for(let U=0,G=M.length;U<G;U++)M[U]=0}function m(M){g(M,0)}function g(M,U){const G=s.newAttributes,W=s.enabledAttributes,j=s.attributeDivisors;G[M]=1,W[M]===0&&(o.enableVertexAttribArray(M),W[M]=1),j[M]!==U&&(o.vertexAttribDivisor(M,U),j[M]=U)}function y(){const M=s.newAttributes,U=s.enabledAttributes;for(let G=0,W=U.length;G<W;G++)U[G]!==M[G]&&(o.disableVertexAttribArray(G),U[G]=0)}function x(M,U,G,W,j,B,F){F===!0?o.vertexAttribIPointer(M,U,G,j,B):o.vertexAttribPointer(M,U,G,W,j,B)}function _(M,U,G,W){v();const j=W.attributes,B=G.getAttributes(),F=U.defaultAttributeValues;for(const Y in B){const V=B[Y];if(V.location>=0){let Z=j[Y];if(Z===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const he=Z.normalized,me=Z.itemSize,De=e.get(Z);if(De===void 0)continue;const We=De.buffer,oe=De.type,ue=De.bytesPerElement,Te=oe===o.INT||oe===o.UNSIGNED_INT||Z.gpuType===sc;if(Z.isInterleavedBufferAttribute){const we=Z.data,Fe=we.stride,it=Z.offset;if(we.isInstancedInterleavedBuffer){for(let ke=0;ke<V.locationSize;ke++)g(V.location+ke,we.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ke=0;ke<V.locationSize;ke++)m(V.location+ke);o.bindBuffer(o.ARRAY_BUFFER,We);for(let ke=0;ke<V.locationSize;ke++)x(V.location+ke,me/V.locationSize,oe,he,Fe*ue,(it+me/V.locationSize*ke)*ue,Te)}else{if(Z.isInstancedBufferAttribute){for(let we=0;we<V.locationSize;we++)g(V.location+we,Z.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<V.locationSize;we++)m(V.location+we);o.bindBuffer(o.ARRAY_BUFFER,We);for(let we=0;we<V.locationSize;we++)x(V.location+we,me/V.locationSize,oe,he,me*ue,me/V.locationSize*we*ue,Te)}}else if(F!==void 0){const he=F[Y];if(he!==void 0)switch(he.length){case 2:o.vertexAttrib2fv(V.location,he);break;case 3:o.vertexAttrib3fv(V.location,he);break;case 4:o.vertexAttrib4fv(V.location,he);break;default:o.vertexAttrib1fv(V.location,he)}}}}y()}function R(){D();for(const M in n){const U=n[M];for(const G in U){const W=U[G];for(const j in W)h(W[j].object),delete W[j];delete U[G]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const U=n[M.id];for(const G in U){const W=U[G];for(const j in W)h(W[j].object),delete W[j];delete U[G]}delete n[M.id]}function I(M){for(const U in n){const G=n[U];if(G[M.id]===void 0)continue;const W=G[M.id];for(const j in W)h(W[j].object),delete W[j];delete G[M.id]}}function D(){T(),r=!0,s!==i&&(s=i,l(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function pg(o,e,t){let n;function i(l){n=l}function s(l,h){o.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,d){d!==0&&(o.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)r(l[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v]*u[v];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mg(o,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");i=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(I){return!(I!==dn&&n.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const D=I===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Kn&&n.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Mn&&!D)}function c(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),y=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),x=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,C=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:R,maxSamples:C}}function gg(o){const e=this;let t=null,n=0,i=!1,s=!1;const r=new wi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=o.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,x=y*4;let _=g.clippingState||null;c.value=_,_=h(p,u,x,f);for(let R=0;R!==x;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,_=f;x!==v;++x,_+=4)r.copy(d[x]).applyMatrix4(y,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function vg(o){let e=new WeakMap;function t(r,a){return a===xa?r.mapping=is:a===ya&&(r.mapping=ss),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===xa||a===ya)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new af(c.height);return l.fromEquirectangularTexture(o,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const $i=4,El=[.125,.215,.35,.446,.526,.582],Ti=20,Zr=new bc,Al=new Le;let Jr=null,Qr=0,ea=0,ta=!1;const bi=(1+Math.sqrt(5))/2,Wi=1/bi,Rl=[new S(-bi,Wi,0),new S(bi,Wi,0),new S(-Wi,0,bi),new S(Wi,0,bi),new S(0,bi,-Wi),new S(0,bi,Wi),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],_g=new S;class Cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){const{size:r=256,position:a=_g}=s;Jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jr,Qr,ea),this._renderer.xr.enabled=ta,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Qs,format:dn,colorSpace:Jt,depthBuffer:!1},i=Pl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(s)),this._blurMaterial=yg(s,e,t)}return i}_compileMaterial(e){const t=new $(this._lodPlanes[0],e);this._renderer.compile(t,Zr)}_sceneToCubeUV(e,t,n,i,s){const c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Al),d.toneMapping=ui,d.autoClear=!1;const p=new an({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),v=new $(new Ye,p);let m=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(Al),m=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const _=this._cubeSize;No(i,x*_,y>2?_:0,_,_),d.setRenderTarget(i),m&&d.render(v,c),d.render(e,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new $(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;No(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Zr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rl[(i-s-1)%Rl.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new $(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),v=s/p,m=isFinite(s)?1+Math.floor(h*v):Ti;m>Ti&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const g=[];let y=0;for(let I=0;I<Ti;++I){const D=I/v,T=Math.exp(-D*D/2);g.push(T),I===0?y+=T:I<m&&(y+=2*T)}for(let I=0;I<g.length;I++)g[I]=g[I]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;const _=this._sizeLods[i],R=3*_*(i>x-$i?i-x+$i:0),C=4*(this._cubeSize-_);No(t,R,C,3*_,2*_),c.setRenderTarget(t),c.render(d,Zr)}}function xg(o){const e=[],t=[],n=[];let i=o;const s=o-$i+1+El.length;for(let r=0;r<s;r++){const a=Math.pow(2,i);t.push(a);let c=1/a;r>o-$i?c=El[r-o+$i-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,v=3,m=2,g=1,y=new Float32Array(v*p*f),x=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let C=0;C<f;C++){const I=C%3*2/3-1,D=C>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];y.set(T,v*p*C),x.set(u,m*p*C);const M=[C,C,C,C,C,C];_.set(M,g*p*C)}const R=new Et;R.setAttribute("position",new At(y,v)),R.setAttribute("uv",new At(x,m)),R.setAttribute("faceIndex",new At(_,g)),e.push(R),i>$i&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pl(o,e,t){const n=new Ai(o,e,t);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(o,e,t,n,i){o.viewport.set(e,t,n,i),o.scissor.set(e,t,n,i)}function yg(o,e,t){const n=new Float32Array(Ti),i=new S(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ll(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ec(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Il(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ec(){return`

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
	`}function Mg(o){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xa||c===ya,h=c===is||c===ss;if(l||h){let d=e.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Cl(o)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Cl(o)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function wg(o){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=o.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Zo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bg(o,e,t,n){const i={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",r),delete i[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],o.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,p=d.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const R=y[x+0],C=y[x+1],I=y[x+2];u.push(R,C,C,I,I,R)}}else if(p!==void 0){const y=p.array;v=p.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const R=x+0,C=x+1,I=x+2;u.push(R,C,C,I,I,R)}}else return;const m=new(Bh(u)?Wh:Gh)(u,1);m.version=v;const g=s.get(d);g&&e.remove(g),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Sg(o,e,t){let n;function i(u){n=u}let s,r;function a(u){s=u.type,r=u.bytesPerElement}function c(u,f){o.drawElements(n,f,s,u*r),t.update(f,n,1)}function l(u,f,p){p!==0&&(o.drawElementsInstanced(n,f,s,u*r,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];t.update(m,n,1)}function d(u,f,p,v){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/r,f[g],v[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,v,0,p);let g=0;for(let y=0;y<p;y++)g+=f[y]*v[y];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Tg(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(t.calls++,r){case o.TRIANGLES:t.triangles+=a*(s/3);break;case o.LINES:t.lines+=a*(s/2);break;case o.LINE_STRIP:t.lines+=a*(s-1);break;case o.LINE_LOOP:t.lines+=a*s;break;case o.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Eg(o,e,t){const n=new WeakMap,i=new dt;function s(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let R=a.attributes.position.count*_,C=1;R>e.maxTextureSize&&(C=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const I=new Float32Array(R*C*4*d),D=new zh(I,R,C,d);D.type=Mn,D.needsUpdate=!0;const T=_*4;for(let U=0;U<d;U++){const G=g[U],W=y[U],j=x[U],B=R*C*4*U;for(let F=0;F<G.count;F++){const Y=F*T;p===!0&&(i.fromBufferAttribute(G,F),I[B+Y+0]=i.x,I[B+Y+1]=i.y,I[B+Y+2]=i.z,I[B+Y+3]=0),v===!0&&(i.fromBufferAttribute(W,F),I[B+Y+4]=i.x,I[B+Y+5]=i.y,I[B+Y+6]=i.z,I[B+Y+7]=0),m===!0&&(i.fromBufferAttribute(j,F),I[B+Y+8]=i.x,I[B+Y+9]=i.y,I[B+Y+10]=i.z,I[B+Y+11]=j.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new ye(R,C)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(o,"morphTargetBaseInfluence",v),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function Ag(o,e,t,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,o.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function r(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:r}}const pd=new Rt,Dl=new Qh(1,1),md=new zh,gd=new Gu,vd=new Yh,Nl=[],Ul=[],kl=new Float32Array(16),Fl=new Float32Array(9),Ol=new Float32Array(4);function vs(o,e,t){const n=o[0];if(n<=0||n>0)return o;const i=e*t;let s=Nl[i];if(s===void 0&&(s=new Float32Array(i),Nl[i]=s),e!==0){n.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,o[r].toArray(s,a)}return s}function Ct(o,e){if(o.length!==e.length)return!1;for(let t=0,n=o.length;t<n;t++)if(o[t]!==e[t])return!1;return!0}function Pt(o,e){for(let t=0,n=e.length;t<n;t++)o[t]=e[t]}function fr(o,e){let t=Ul[e];t===void 0&&(t=new Int32Array(e),Ul[e]=t);for(let n=0;n!==e;++n)t[n]=o.allocateTextureUnit();return t}function Rg(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function Cg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;o.uniform2fv(this.addr,e),Pt(t,e)}}function Pg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;o.uniform3fv(this.addr,e),Pt(t,e)}}function Lg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;o.uniform4fv(this.addr,e),Pt(t,e)}}function Ig(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Ol.set(n),o.uniformMatrix2fv(this.addr,!1,Ol),Pt(t,n)}}function Dg(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Fl.set(n),o.uniformMatrix3fv(this.addr,!1,Fl),Pt(t,n)}}function Ng(o,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;kl.set(n),o.uniformMatrix4fv(this.addr,!1,kl),Pt(t,n)}}function Ug(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function kg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;o.uniform2iv(this.addr,e),Pt(t,e)}}function Fg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;o.uniform3iv(this.addr,e),Pt(t,e)}}function Og(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;o.uniform4iv(this.addr,e),Pt(t,e)}}function Bg(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function zg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;o.uniform2uiv(this.addr,e),Pt(t,e)}}function Hg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;o.uniform3uiv(this.addr,e),Pt(t,e)}}function Vg(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;o.uniform4uiv(this.addr,e),Pt(t,e)}}function Gg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i);let s;this.type===o.SAMPLER_2D_SHADOW?(Dl.compareFunction=Oh,s=Dl):s=pd,t.setTexture2D(e||s,i)}function Wg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gd,i)}function Xg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vd,i)}function qg(o,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(o.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||md,i)}function Yg(o){switch(o){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Ig;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return kg;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function $g(o,e){o.uniform1fv(this.addr,e)}function Kg(o,e){const t=vs(e,this.size,2);o.uniform2fv(this.addr,t)}function jg(o,e){const t=vs(e,this.size,3);o.uniform3fv(this.addr,t)}function Zg(o,e){const t=vs(e,this.size,4);o.uniform4fv(this.addr,t)}function Jg(o,e){const t=vs(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Qg(o,e){const t=vs(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function ev(o,e){const t=vs(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function tv(o,e){o.uniform1iv(this.addr,e)}function nv(o,e){o.uniform2iv(this.addr,e)}function iv(o,e){o.uniform3iv(this.addr,e)}function sv(o,e){o.uniform4iv(this.addr,e)}function ov(o,e){o.uniform1uiv(this.addr,e)}function rv(o,e){o.uniform2uiv(this.addr,e)}function av(o,e){o.uniform3uiv(this.addr,e)}function cv(o,e){o.uniform4uiv(this.addr,e)}function lv(o,e,t){const n=this.cache,i=e.length,s=fr(t,i);Ct(n,s)||(o.uniform1iv(this.addr,s),Pt(n,s));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||pd,s[r])}function hv(o,e,t){const n=this.cache,i=e.length,s=fr(t,i);Ct(n,s)||(o.uniform1iv(this.addr,s),Pt(n,s));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||gd,s[r])}function dv(o,e,t){const n=this.cache,i=e.length,s=fr(t,i);Ct(n,s)||(o.uniform1iv(this.addr,s),Pt(n,s));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||vd,s[r])}function uv(o,e,t){const n=this.cache,i=e.length,s=fr(t,i);Ct(n,s)||(o.uniform1iv(this.addr,s),Pt(n,s));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||md,s[r])}function fv(o){switch(o){case 5126:return $g;case 35664:return Kg;case 35665:return jg;case 35666:return Zg;case 35674:return Jg;case 35675:return Qg;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return rv;case 36295:return av;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return uv}}class pv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}}class mv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fv(t.type)}}class gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Bl(o,e){o.seq.push(e),o.map[e.id]=e}function vv(o,e,t){const n=o.name,i=n.length;for(na.lastIndex=0;;){const s=na.exec(n),r=na.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===i){Bl(t,l===void 0?new pv(a,o,e):new mv(a,o,e));break}else{let d=t.map[a];d===void 0&&(d=new gv(a),Bl(t,d)),t=d}}}class Jo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);vv(s,r,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function zl(o,e,t){const n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n}const _v=37297;let xv=0;function yv(o,e){const t=o.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=i;r<s;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Hl=new Qe;function Mv(o){rt._getMatrix(Hl,rt.workingColorSpace,o);const e=`mat3( ${Hl.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(o)){case er:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Vl(o,e,t){const n=o.getShaderParameter(e,o.COMPILE_STATUS),i=o.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+yv(o.getShaderSource(e),r)}else return i}function wv(o,e){const t=Mv(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(o,e){let t;switch(e){case Zd:t="Linear";break;case Jd:t="Reinhard";break;case Qd:t="Cineon";break;case Sh:t="ACESFilmic";break;case tu:t="AgX";break;case nu:t="Neutral";break;case eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Uo=new S;function Sv(){rt.getLuminanceCoefficients(Uo);const o=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Ev(o){const e=[];for(const t in o){const n=o[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(o,e){const t={},n=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=o.getActiveAttrib(e,i),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:o.getAttribLocation(e,r),locationSize:a}}return t}function Us(o){return o!==""}function Gl(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wl(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(o){return o.replace(Rv,Pv)}const Cv=new Map;function Pv(o,e){let t=et[e];if(t===void 0){const n=Cv.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(o){return o.replace(Lv,Iv)}function Iv(o,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ql(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Dv(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Nv(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uv(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function kv(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case bh:e="ENVMAP_BLENDING_MULTIPLY";break;case Kd:e="ENVMAP_BLENDING_MIX";break;case jd:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ov(o,e,t,n){const i=o.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const c=Dv(t),l=Nv(t),h=Uv(t),d=kv(t),u=Fv(t),f=Tv(t),p=Ev(s),v=i.createProgram();let m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Us).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Us).join(`
`),g.length>0&&(g+=`
`)):(m=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),g=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?et.tonemapping_pars_fragment:"",t.toneMapping!==ui?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),r=Qa(r),r=Gl(r,t),r=Wl(r,t),a=Qa(a),a=Gl(a,t),a=Wl(a,t),r=Xl(r),a=Xl(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=y+m+r,_=y+g+a,R=zl(i,i.VERTEX_SHADER,x),C=zl(i,i.FRAGMENT_SHADER,_);i.attachShader(v,R),i.attachShader(v,C),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function I(U){if(o.debug.checkShaderErrors){const G=i.getProgramInfoLog(v).trim(),W=i.getShaderInfoLog(R).trim(),j=i.getShaderInfoLog(C).trim();let B=!0,F=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(i,v,R,C);else{const Y=Vl(i,R,"vertex"),V=Vl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+Y+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||j==="")&&(F=!1);F&&(U.diagnostics={runnable:B,programLog:G,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:g}})}i.deleteShader(R),i.deleteShader(C),D=new Jo(i,v),T=Av(i,v)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,_v)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}let Bv=0;class zv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Hv(e),t.set(e,n)),n}}class Hv{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}}function Vv(o,e,t,n,i,s,r){const a=new Hh,c=new zv,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,M,U,G,W){const j=G.fog,B=W.geometry,F=T.isMeshStandardMaterial?G.environment:null,Y=(T.isMeshStandardMaterial?t:e).get(T.envMap||F),V=Y&&Y.mapping===rr?Y.image.height:null,Z=p[T.type];T.precision!==null&&(f=i.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const he=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=he!==void 0?he.length:0;let De=0;B.morphAttributes.position!==void 0&&(De=1),B.morphAttributes.normal!==void 0&&(De=2),B.morphAttributes.color!==void 0&&(De=3);let We,oe,ue,Te;if(Z){const lt=En[Z];We=lt.vertexShader,oe=lt.fragmentShader}else We=T.vertexShader,oe=T.fragmentShader,c.update(T),ue=c.getVertexShaderID(T),Te=c.getFragmentShaderID(T);const we=o.getRenderTarget(),Fe=o.state.buffers.depth.getReversed(),it=W.isInstancedMesh===!0,ke=W.isBatchedMesh===!0,$e=!!T.map,ge=!!T.matcap,be=!!Y,N=!!T.aoMap,Ve=!!T.lightMap,Q=!!T.bumpMap,ie=!!T.normalMap,J=!!T.displacementMap,ve=!!T.emissiveMap,te=!!T.metalnessMap,L=!!T.roughnessMap,w=T.anisotropy>0,X=T.clearcoat>0,ee=T.dispersion>0,re=T.iridescence>0,se=T.sheen>0,Ne=T.transmission>0,_e=w&&!!T.anisotropyMap,Ce=X&&!!T.clearcoatMap,nt=X&&!!T.clearcoatNormalMap,fe=X&&!!T.clearcoatRoughnessMap,Pe=re&&!!T.iridescenceMap,ze=re&&!!T.iridescenceThicknessMap,Be=se&&!!T.sheenColorMap,Ie=se&&!!T.sheenRoughnessMap,Ke=!!T.specularMap,je=!!T.specularColorMap,ct=!!T.specularIntensityMap,H=Ne&&!!T.transmissionMap,Ae=Ne&&!!T.thicknessMap,ne=!!T.gradientMap,ce=!!T.alphaMap,Re=T.alphaTest>0,Se=!!T.alphaHash,Ze=!!T.extensions;let xt=ui;T.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(xt=o.toneMapping);const Lt={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:We,fragmentShader:oe,defines:T.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ke,batchingColor:ke&&W._colorsTexture!==null,instancing:it,instancingColor:it&&W.instanceColor!==null,instancingMorph:it&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:we===null?o.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Jt,alphaToCoverage:!!T.alphaToCoverage,map:$e,matcap:ge,envMap:be,envMapMode:be&&Y.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Ve,bumpMap:Q,normalMap:ie,displacementMap:u&&J,emissiveMap:ve,normalMapObjectSpace:ie&&T.normalMapType===cu,normalMapTangentSpace:ie&&T.normalMapType===Fh,metalnessMap:te,roughnessMap:L,anisotropy:w,anisotropyMap:_e,clearcoat:X,clearcoatMap:Ce,clearcoatNormalMap:nt,clearcoatRoughnessMap:fe,dispersion:ee,iridescence:re,iridescenceMap:Pe,iridescenceThicknessMap:ze,sheen:se,sheenColorMap:Be,sheenRoughnessMap:Ie,specularMap:Ke,specularColorMap:je,specularIntensityMap:ct,transmission:Ne,transmissionMap:H,thicknessMap:Ae,gradientMap:ne,opaque:T.transparent===!1&&T.blending===Ji&&T.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:Se,combine:T.combine,mapUv:$e&&v(T.map.channel),aoMapUv:N&&v(T.aoMap.channel),lightMapUv:Ve&&v(T.lightMap.channel),bumpMapUv:Q&&v(T.bumpMap.channel),normalMapUv:ie&&v(T.normalMap.channel),displacementMapUv:J&&v(T.displacementMap.channel),emissiveMapUv:ve&&v(T.emissiveMap.channel),metalnessMapUv:te&&v(T.metalnessMap.channel),roughnessMapUv:L&&v(T.roughnessMap.channel),anisotropyMapUv:_e&&v(T.anisotropyMap.channel),clearcoatMapUv:Ce&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:nt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(T.sheenRoughnessMap.channel),specularMapUv:Ke&&v(T.specularMap.channel),specularColorMapUv:je&&v(T.specularColorMap.channel),specularIntensityMapUv:ct&&v(T.specularIntensityMap.channel),transmissionMapUv:H&&v(T.transmissionMap.channel),thicknessMapUv:Ae&&v(T.thicknessMap.channel),alphaMapUv:ce&&v(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ie||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!B.attributes.uv&&($e||ce),fog:!!j,useFog:T.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Fe,skinning:W.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&U.length>0,shadowMapType:o.shadowMap.type,toneMapping:xt,decodeVideoTexture:$e&&T.map.isVideoTexture===!0&&rt.getTransfer(T.map.colorSpace)===gt,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&rt.getTransfer(T.emissiveMap.colorSpace)===gt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ht,flipSided:T.side===Gt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ze&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&T.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function g(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const U in T.defines)M.push(U),M.push(T.defines[U]);return T.isRawShaderMaterial===!1&&(y(M,T),x(M,T),M.push(o.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function y(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function x(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){const M=p[T.type];let U;if(M){const G=En[M];U=nf.clone(G.uniforms)}else U=T.uniforms;return U}function R(T,M){let U;for(let G=0,W=h.length;G<W;G++){const j=h[G];if(j.cacheKey===M){U=j,++U.usedTimes;break}}return U===void 0&&(U=new Ov(o,M,T,s),h.push(U)),U}function C(T){if(--T.usedTimes===0){const M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function I(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:D}}function Gv(){let o=new WeakMap;function e(r){return o.has(r)}function t(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function i(r,a,c){o.get(r)[a]=c}function s(){o=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Wv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Yl(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function $l(){const o=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function r(d,u,f,p,v,m){let g=o[e];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:v,group:m},o[e]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=v,g.group=m),e++,g}function a(d,u,f,p,v,m){const g=r(d,u,f,p,v,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function c(d,u,f,p,v,m){const g=r(d,u,f,p,v,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function l(d,u){t.length>1&&t.sort(d||Wv),n.length>1&&n.sort(u||Yl),i.length>1&&i.sort(u||Yl)}function h(){for(let d=e,u=o.length;d<u;d++){const f=o[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Xv(){let o=new WeakMap;function e(n,i){const s=o.get(n);let r;return s===void 0?(r=new $l,o.set(n,[r])):i>=s.length?(r=new $l,s.push(r)):r=s[i],r}function t(){o=new WeakMap}return{get:e,dispose:t}}function qv(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new Le};break;case"SpotLight":t={position:new S,direction:new S,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new S,halfWidth:new S,halfHeight:new S};break}return o[e.id]=t,t}}}function Yv(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let $v=0;function Kv(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function jv(o){const e=new qv,t=Yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new S);const i=new S,s=new qe,r=new qe;function a(l){let h=0,d=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,y=0,x=0,_=0,R=0,C=0,I=0;l.sort(Kv);for(let T=0,M=l.length;T<M;T++){const U=l[T],G=U.color,W=U.intensity,j=U.distance,B=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=G.r*W,d+=G.g*W,u+=G.b*W;else if(U.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(U.sh.coefficients[F],W);I++}else if(U.isDirectionalLight){const F=e.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Y=U.shadow,V=t.get(U);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=U.shadow.matrix,y++}n.directional[f]=F,f++}else if(U.isSpotLight){const F=e.get(U);F.position.setFromMatrixPosition(U.matrixWorld),F.color.copy(G).multiplyScalar(W),F.distance=j,F.coneCos=Math.cos(U.angle),F.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),F.decay=U.decay,n.spot[v]=F;const Y=U.shadow;if(U.map&&(n.spotLightMap[R]=U.map,R++,Y.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[v]=Y.matrix,U.castShadow){const V=t.get(U);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=B,_++}v++}else if(U.isRectAreaLight){const F=e.get(U);F.color.copy(G).multiplyScalar(W),F.halfWidth.set(U.width*.5,0,0),F.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=F,m++}else if(U.isPointLight){const F=e.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),F.distance=U.distance,F.decay=U.decay,U.castShadow){const Y=U.shadow,V=t.get(U);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=U.shadow.matrix,x++}n.point[p]=F,p++}else if(U.isHemisphereLight){const F=e.get(U);F.skyColor.copy(U.color).multiplyScalar(W),F.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[g]=F,g++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==g||D.numDirectionalShadows!==y||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==R||D.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,D.directionalLength=f,D.pointLength=p,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=g,D.numDirectionalShadows=y,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=R,D.numLightProbes=I,n.version=$v++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0;const m=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){const x=l[g];if(x.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(x.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),p++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Kl(o){const e=new jv(o),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function Zv(o){let e=new WeakMap;function t(i,s=0){const r=e.get(i);let a;return r===void 0?(a=new Kl(o),e.set(i,[a])):s>=r.length?(a=new Kl(o),r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function e_(o,e,t){let n=new mc;const i=new ye,s=new ye,r=new dt,a=new Zf({depthPacking:au}),c=new Jf,l={},h=t.maxTextureSize,d={[$n]:Gt,[Gt]:$n,[Ht]:Ht},u=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Et;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let g=this.type;this.render=function(C,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=o.getRenderTarget(),M=o.getActiveCubeFace(),U=o.getActiveMipmapLevel(),G=o.state;G.setBlending(di),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const W=g!==Hn&&this.type===Hn,j=g===Hn&&this.type!==Hn;for(let B=0,F=C.length;B<F;B++){const Y=C[B],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const Z=V.getFrameExtents();if(i.multiply(Z),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,V.mapSize.y=s.y)),V.map===null||W===!0||j===!0){const me=this.type!==Hn?{minFilter:jt,magFilter:jt}:{};V.map!==null&&V.map.dispose(),V.map=new Ai(i.x,i.y,me),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}o.setRenderTarget(V.map),o.clear();const he=V.getViewportCount();for(let me=0;me<he;me++){const De=V.getViewport(me);r.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),G.viewport(r),V.updateMatrices(Y,me),n=V.getFrustum(),_(I,D,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===Hn&&y(V,D),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,o.setRenderTarget(T,M,U)};function y(C,I){const D=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ai(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,o.setRenderTarget(C.mapPass),o.clear(),o.renderBufferDirect(I,null,D,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,o.setRenderTarget(C.map),o.clear(),o.renderBufferDirect(I,null,D,f,v,null)}function x(C,I,D,T){let M=null;const U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)M=U;else if(M=D.isPointLight===!0?c:a,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const G=M.uuid,W=I.uuid;let j=l[G];j===void 0&&(j={},l[G]=j);let B=j[W];B===void 0&&(B=M.clone(),j[W]=B,I.addEventListener("dispose",R)),M=B}if(M.visible=I.visible,M.wireframe=I.wireframe,T===Hn?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:d[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=o.properties.get(M);G.light=D}return M}function _(C,I,D,T,M){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===Hn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const W=e.update(C),j=C.material;if(Array.isArray(j)){const B=W.groups;for(let F=0,Y=B.length;F<Y;F++){const V=B[F],Z=j[V.materialIndex];if(Z&&Z.visible){const he=x(C,Z,T,M);C.onBeforeShadow(o,C,I,D,W,he,V),o.renderBufferDirect(D,null,W,he,C,V),C.onAfterShadow(o,C,I,D,W,he,V)}}}else if(j.visible){const B=x(C,j,T,M);C.onBeforeShadow(o,C,I,D,W,B,null),o.renderBufferDirect(D,null,W,B,C,null),C.onAfterShadow(o,C,I,D,W,B,null)}}const G=C.children;for(let W=0,j=G.length;W<j;W++)_(G[W],I,D,T,M)}function R(C){C.target.removeEventListener("dispose",R);for(const D in l){const T=l[D],M=C.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const t_={[ua]:fa,[pa]:va,[ma]:_a,[ns]:ga,[fa]:ua,[va]:pa,[_a]:ma,[ga]:ns};function n_(o,e){function t(){let H=!1;const Ae=new dt;let ne=null;const ce=new dt(0,0,0,0);return{setMask:function(Re){ne!==Re&&!H&&(o.colorMask(Re,Re,Re,Re),ne=Re)},setLocked:function(Re){H=Re},setClear:function(Re,Se,Ze,xt,Lt){Lt===!0&&(Re*=xt,Se*=xt,Ze*=xt),Ae.set(Re,Se,Ze,xt),ce.equals(Ae)===!1&&(o.clearColor(Re,Se,Ze,xt),ce.copy(Ae))},reset:function(){H=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let H=!1,Ae=!1,ne=null,ce=null,Re=null;return{setReversed:function(Se){if(Ae!==Se){const Ze=e.get("EXT_clip_control");Se?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ae=Se;const xt=Re;Re=null,this.setClear(xt)}},getReversed:function(){return Ae},setTest:function(Se){Se?we(o.DEPTH_TEST):Fe(o.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!H&&(o.depthMask(Se),ne=Se)},setFunc:function(Se){if(Ae&&(Se=t_[Se]),ce!==Se){switch(Se){case ua:o.depthFunc(o.NEVER);break;case fa:o.depthFunc(o.ALWAYS);break;case pa:o.depthFunc(o.LESS);break;case ns:o.depthFunc(o.LEQUAL);break;case ma:o.depthFunc(o.EQUAL);break;case ga:o.depthFunc(o.GEQUAL);break;case va:o.depthFunc(o.GREATER);break;case _a:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ce=Se}},setLocked:function(Se){H=Se},setClear:function(Se){Re!==Se&&(Ae&&(Se=1-Se),o.clearDepth(Se),Re=Se)},reset:function(){H=!1,ne=null,ce=null,Re=null,Ae=!1}}}function i(){let H=!1,Ae=null,ne=null,ce=null,Re=null,Se=null,Ze=null,xt=null,Lt=null;return{setTest:function(lt){H||(lt?we(o.STENCIL_TEST):Fe(o.STENCIL_TEST))},setMask:function(lt){Ae!==lt&&!H&&(o.stencilMask(lt),Ae=lt)},setFunc:function(lt,en,fn){(ne!==lt||ce!==en||Re!==fn)&&(o.stencilFunc(lt,en,fn),ne=lt,ce=en,Re=fn)},setOp:function(lt,en,fn){(Se!==lt||Ze!==en||xt!==fn)&&(o.stencilOp(lt,en,fn),Se=lt,Ze=en,xt=fn)},setLocked:function(lt){H=lt},setClear:function(lt){Lt!==lt&&(o.clearStencil(lt),Lt=lt)},reset:function(){H=!1,Ae=null,ne=null,ce=null,Re=null,Se=null,Ze=null,xt=null,Lt=null}}}const s=new t,r=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],p=null,v=!1,m=null,g=null,y=null,x=null,_=null,R=null,C=null,I=new Le(0,0,0),D=0,T=!1,M=null,U=null,G=null,W=null,j=null;const B=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Y=0;const V=o.getParameter(o.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=Y>=2);let Z=null,he={};const me=o.getParameter(o.SCISSOR_BOX),De=o.getParameter(o.VIEWPORT),We=new dt().fromArray(me),oe=new dt().fromArray(De);function ue(H,Ae,ne,ce){const Re=new Uint8Array(4),Se=o.createTexture();o.bindTexture(H,Se),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ze=0;Ze<ne;Ze++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Ae,0,o.RGBA,1,1,ce,0,o.RGBA,o.UNSIGNED_BYTE,Re):o.texImage2D(Ae+Ze,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Re);return Se}const Te={};Te[o.TEXTURE_2D]=ue(o.TEXTURE_2D,o.TEXTURE_2D,1),Te[o.TEXTURE_CUBE_MAP]=ue(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[o.TEXTURE_2D_ARRAY]=ue(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Te[o.TEXTURE_3D]=ue(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),we(o.DEPTH_TEST),r.setFunc(ns),Q(!1),ie(Ac),we(o.CULL_FACE),N(di);function we(H){h[H]!==!0&&(o.enable(H),h[H]=!0)}function Fe(H){h[H]!==!1&&(o.disable(H),h[H]=!1)}function it(H,Ae){return d[H]!==Ae?(o.bindFramebuffer(H,Ae),d[H]=Ae,H===o.DRAW_FRAMEBUFFER&&(d[o.FRAMEBUFFER]=Ae),H===o.FRAMEBUFFER&&(d[o.DRAW_FRAMEBUFFER]=Ae),!0):!1}function ke(H,Ae){let ne=f,ce=!1;if(H){ne=u.get(Ae),ne===void 0&&(ne=[],u.set(Ae,ne));const Re=H.textures;if(ne.length!==Re.length||ne[0]!==o.COLOR_ATTACHMENT0){for(let Se=0,Ze=Re.length;Se<Ze;Se++)ne[Se]=o.COLOR_ATTACHMENT0+Se;ne.length=Re.length,ce=!0}}else ne[0]!==o.BACK&&(ne[0]=o.BACK,ce=!0);ce&&o.drawBuffers(ne)}function $e(H){return p!==H?(o.useProgram(H),p=H,!0):!1}const ge={[Si]:o.FUNC_ADD,[Id]:o.FUNC_SUBTRACT,[Dd]:o.FUNC_REVERSE_SUBTRACT};ge[Nd]=o.MIN,ge[Ud]=o.MAX;const be={[kd]:o.ZERO,[Fd]:o.ONE,[Od]:o.SRC_COLOR,[ha]:o.SRC_ALPHA,[Wd]:o.SRC_ALPHA_SATURATE,[Vd]:o.DST_COLOR,[zd]:o.DST_ALPHA,[Bd]:o.ONE_MINUS_SRC_COLOR,[da]:o.ONE_MINUS_SRC_ALPHA,[Gd]:o.ONE_MINUS_DST_COLOR,[Hd]:o.ONE_MINUS_DST_ALPHA,[Xd]:o.CONSTANT_COLOR,[qd]:o.ONE_MINUS_CONSTANT_COLOR,[Yd]:o.CONSTANT_ALPHA,[$d]:o.ONE_MINUS_CONSTANT_ALPHA};function N(H,Ae,ne,ce,Re,Se,Ze,xt,Lt,lt){if(H===di){v===!0&&(Fe(o.BLEND),v=!1);return}if(v===!1&&(we(o.BLEND),v=!0),H!==Ld){if(H!==m||lt!==T){if((g!==Si||_!==Si)&&(o.blendEquation(o.FUNC_ADD),g=Si,_=Si),lt)switch(H){case Ji:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Rc:o.blendFunc(o.ONE,o.ONE);break;case Cc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pc:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ji:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Rc:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Cc:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Pc:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,x=null,R=null,C=null,I.set(0,0,0),D=0,m=H,T=lt}return}Re=Re||Ae,Se=Se||ne,Ze=Ze||ce,(Ae!==g||Re!==_)&&(o.blendEquationSeparate(ge[Ae],ge[Re]),g=Ae,_=Re),(ne!==y||ce!==x||Se!==R||Ze!==C)&&(o.blendFuncSeparate(be[ne],be[ce],be[Se],be[Ze]),y=ne,x=ce,R=Se,C=Ze),(xt.equals(I)===!1||Lt!==D)&&(o.blendColor(xt.r,xt.g,xt.b,Lt),I.copy(xt),D=Lt),m=H,T=!1}function Ve(H,Ae){H.side===Ht?Fe(o.CULL_FACE):we(o.CULL_FACE);let ne=H.side===Gt;Ae&&(ne=!ne),Q(ne),H.blending===Ji&&H.transparent===!1?N(di):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),s.setMask(H.colorWrite);const ce=H.stencilWrite;a.setTest(ce),ce&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?we(o.SAMPLE_ALPHA_TO_COVERAGE):Fe(o.SAMPLE_ALPHA_TO_COVERAGE)}function Q(H){M!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),M=H)}function ie(H){H!==Cd?(we(o.CULL_FACE),H!==U&&(H===Ac?o.cullFace(o.BACK):H===Pd?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Fe(o.CULL_FACE),U=H}function J(H){H!==G&&(F&&o.lineWidth(H),G=H)}function ve(H,Ae,ne){H?(we(o.POLYGON_OFFSET_FILL),(W!==Ae||j!==ne)&&(o.polygonOffset(Ae,ne),W=Ae,j=ne)):Fe(o.POLYGON_OFFSET_FILL)}function te(H){H?we(o.SCISSOR_TEST):Fe(o.SCISSOR_TEST)}function L(H){H===void 0&&(H=o.TEXTURE0+B-1),Z!==H&&(o.activeTexture(H),Z=H)}function w(H,Ae,ne){ne===void 0&&(Z===null?ne=o.TEXTURE0+B-1:ne=Z);let ce=he[ne];ce===void 0&&(ce={type:void 0,texture:void 0},he[ne]=ce),(ce.type!==H||ce.texture!==Ae)&&(Z!==ne&&(o.activeTexture(ne),Z=ne),o.bindTexture(H,Ae||Te[H]),ce.type=H,ce.texture=Ae)}function X(){const H=he[Z];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ee(){try{o.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{o.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{o.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{o.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function _e(){try{o.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{o.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function nt(){try{o.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{o.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{o.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ze(){try{o.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(H){We.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),We.copy(H))}function Ie(H){oe.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Ke(H,Ae){let ne=l.get(Ae);ne===void 0&&(ne=new WeakMap,l.set(Ae,ne));let ce=ne.get(H);ce===void 0&&(ce=o.getUniformBlockIndex(Ae,H.name),ne.set(H,ce))}function je(H,Ae){const ce=l.get(Ae).get(H);c.get(Ae)!==ce&&(o.uniformBlockBinding(Ae,ce,H.__bindingPointIndex),c.set(Ae,ce))}function ct(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},Z=null,he={},d={},u=new WeakMap,f=[],p=null,v=!1,m=null,g=null,y=null,x=null,_=null,R=null,C=null,I=new Le(0,0,0),D=0,T=!1,M=null,U=null,G=null,W=null,j=null,We.set(0,0,o.canvas.width,o.canvas.height),oe.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:we,disable:Fe,bindFramebuffer:it,drawBuffers:ke,useProgram:$e,setBlending:N,setMaterial:Ve,setFlipSided:Q,setCullFace:ie,setLineWidth:J,setPolygonOffset:ve,setScissorTest:te,activeTexture:L,bindTexture:w,unbindTexture:X,compressedTexImage2D:ee,compressedTexImage3D:re,texImage2D:Pe,texImage3D:ze,updateUBOMapping:Ke,uniformBlockBinding:je,texStorage2D:nt,texStorage3D:fe,texSubImage2D:se,texSubImage3D:Ne,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ce,scissor:Be,viewport:Ie,reset:ct}}function i_(o,e,t,n,i,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return f?new OffscreenCanvas(L,w):Ks("canvas")}function v(L,w,X){let ee=1;const re=te(L);if((re.width>X||re.height>X)&&(ee=X/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const se=Math.floor(ee*re.width),Ne=Math.floor(ee*re.height);d===void 0&&(d=p(se,Ne));const _e=w?p(se,Ne):d;return _e.width=se,_e.height=Ne,_e.getContext("2d").drawImage(L,0,0,se,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+se+"x"+Ne+")."),_e}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function m(L){return L.generateMipmaps}function g(L){o.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function x(L,w,X,ee,re=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=w;if(w===o.RED&&(X===o.FLOAT&&(se=o.R32F),X===o.HALF_FLOAT&&(se=o.R16F),X===o.UNSIGNED_BYTE&&(se=o.R8)),w===o.RED_INTEGER&&(X===o.UNSIGNED_BYTE&&(se=o.R8UI),X===o.UNSIGNED_SHORT&&(se=o.R16UI),X===o.UNSIGNED_INT&&(se=o.R32UI),X===o.BYTE&&(se=o.R8I),X===o.SHORT&&(se=o.R16I),X===o.INT&&(se=o.R32I)),w===o.RG&&(X===o.FLOAT&&(se=o.RG32F),X===o.HALF_FLOAT&&(se=o.RG16F),X===o.UNSIGNED_BYTE&&(se=o.RG8)),w===o.RG_INTEGER&&(X===o.UNSIGNED_BYTE&&(se=o.RG8UI),X===o.UNSIGNED_SHORT&&(se=o.RG16UI),X===o.UNSIGNED_INT&&(se=o.RG32UI),X===o.BYTE&&(se=o.RG8I),X===o.SHORT&&(se=o.RG16I),X===o.INT&&(se=o.RG32I)),w===o.RGB_INTEGER&&(X===o.UNSIGNED_BYTE&&(se=o.RGB8UI),X===o.UNSIGNED_SHORT&&(se=o.RGB16UI),X===o.UNSIGNED_INT&&(se=o.RGB32UI),X===o.BYTE&&(se=o.RGB8I),X===o.SHORT&&(se=o.RGB16I),X===o.INT&&(se=o.RGB32I)),w===o.RGBA_INTEGER&&(X===o.UNSIGNED_BYTE&&(se=o.RGBA8UI),X===o.UNSIGNED_SHORT&&(se=o.RGBA16UI),X===o.UNSIGNED_INT&&(se=o.RGBA32UI),X===o.BYTE&&(se=o.RGBA8I),X===o.SHORT&&(se=o.RGBA16I),X===o.INT&&(se=o.RGBA32I)),w===o.RGB&&X===o.UNSIGNED_INT_5_9_9_9_REV&&(se=o.RGB9_E5),w===o.RGBA){const Ne=re?er:rt.getTransfer(ee);X===o.FLOAT&&(se=o.RGBA32F),X===o.HALF_FLOAT&&(se=o.RGBA16F),X===o.UNSIGNED_BYTE&&(se=Ne===gt?o.SRGB8_ALPHA8:o.RGBA8),X===o.UNSIGNED_SHORT_4_4_4_4&&(se=o.RGBA4),X===o.UNSIGNED_SHORT_5_5_5_1&&(se=o.RGB5_A1)}return(se===o.R16F||se===o.R32F||se===o.RG16F||se===o.RG32F||se===o.RGBA16F||se===o.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(L,w){let X;return L?w===null||w===Ei||w===Ws?X=o.DEPTH24_STENCIL8:w===Mn?X=o.DEPTH32F_STENCIL8:w===Gs&&(X=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===Ws?X=o.DEPTH_COMPONENT24:w===Mn?X=o.DEPTH_COMPONENT32F:w===Gs&&(X=o.DEPTH_COMPONENT16),X}function R(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==jt&&L.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function C(L){const w=L.target;w.removeEventListener("dispose",C),D(w),w.isVideoTexture&&h.delete(w)}function I(L){const w=L.target;w.removeEventListener("dispose",I),M(w)}function D(L){const w=n.get(L);if(w.__webglInit===void 0)return;const X=L.source,ee=u.get(X);if(ee){const re=ee[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&T(L),Object.keys(ee).length===0&&u.delete(X)}n.remove(L)}function T(L){const w=n.get(L);o.deleteTexture(w.__webglTexture);const X=L.source,ee=u.get(X);delete ee[w.__cacheKey],r.memory.textures--}function M(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let re=0;re<w.__webglFramebuffer[ee].length;re++)o.deleteFramebuffer(w.__webglFramebuffer[ee][re]);else o.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)o.deleteFramebuffer(w.__webglFramebuffer[ee]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=L.textures;for(let ee=0,re=X.length;ee<re;ee++){const se=n.get(X[ee]);se.__webglTexture&&(o.deleteTexture(se.__webglTexture),r.memory.textures--),n.remove(X[ee])}n.remove(L)}let U=0;function G(){U=0}function W(){const L=U;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),U+=1,L}function j(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function B(L,w){const X=n.get(L);if(L.isVideoTexture&&J(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(X,L,w);return}}t.bindTexture(o.TEXTURE_2D,X.__webglTexture,o.TEXTURE0+w)}function F(L,w){const X=n.get(L);if(L.version>0&&X.__version!==L.version){oe(X,L,w);return}t.bindTexture(o.TEXTURE_2D_ARRAY,X.__webglTexture,o.TEXTURE0+w)}function Y(L,w){const X=n.get(L);if(L.version>0&&X.__version!==L.version){oe(X,L,w);return}t.bindTexture(o.TEXTURE_3D,X.__webglTexture,o.TEXTURE0+w)}function V(L,w){const X=n.get(L);if(L.version>0&&X.__version!==L.version){ue(X,L,w);return}t.bindTexture(o.TEXTURE_CUBE_MAP,X.__webglTexture,o.TEXTURE0+w)}const Z={[Wt]:o.REPEAT,[An]:o.CLAMP_TO_EDGE,[Qo]:o.MIRRORED_REPEAT},he={[jt]:o.NEAREST,[Eh]:o.NEAREST_MIPMAP_NEAREST,[Ds]:o.NEAREST_MIPMAP_LINEAR,[rn]:o.LINEAR,[Xo]:o.LINEAR_MIPMAP_NEAREST,[Xn]:o.LINEAR_MIPMAP_LINEAR},me={[lu]:o.NEVER,[mu]:o.ALWAYS,[hu]:o.LESS,[Oh]:o.LEQUAL,[du]:o.EQUAL,[pu]:o.GEQUAL,[uu]:o.GREATER,[fu]:o.NOTEQUAL};function De(L,w){if(w.type===Mn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===Xo||w.magFilter===Ds||w.magFilter===Xn||w.minFilter===rn||w.minFilter===Xo||w.minFilter===Ds||w.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Z[w.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Z[w.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Z[w.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,he[w.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jt||w.minFilter!==Ds&&w.minFilter!==Xn||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function We(L,w){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C));const ee=w.source;let re=u.get(ee);re===void 0&&(re={},u.set(ee,re));const se=j(w);if(se!==L.__cacheKey){re[se]===void 0&&(re[se]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,X=!0),re[se].usedTimes++;const Ne=re[L.__cacheKey];Ne!==void 0&&(re[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&T(w)),L.__cacheKey=se,L.__webglTexture=re[se].texture}return X}function oe(L,w,X){let ee=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=o.TEXTURE_3D);const re=We(L,w),se=w.source;t.bindTexture(ee,L.__webglTexture,o.TEXTURE0+X);const Ne=n.get(se);if(se.version!==Ne.__version||re===!0){t.activeTexture(o.TEXTURE0+X);const _e=rt.getPrimaries(rt.workingColorSpace),Ce=w.colorSpace===ci?null:rt.getPrimaries(w.colorSpace),nt=w.colorSpace===ci||_e===Ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let fe=v(w.image,!1,i.maxTextureSize);fe=ve(w,fe);const Pe=s.convert(w.format,w.colorSpace),ze=s.convert(w.type);let Be=x(w.internalFormat,Pe,ze,w.colorSpace,w.isVideoTexture);De(ee,w);let Ie;const Ke=w.mipmaps,je=w.isVideoTexture!==!0,ct=Ne.__version===void 0||re===!0,H=se.dataReady,Ae=R(w,fe);if(w.isDepthTexture)Be=_(w.format===qs,w.type),ct&&(je?t.texStorage2D(o.TEXTURE_2D,1,Be,fe.width,fe.height):t.texImage2D(o.TEXTURE_2D,0,Be,fe.width,fe.height,0,Pe,ze,null));else if(w.isDataTexture)if(Ke.length>0){je&&ct&&t.texStorage2D(o.TEXTURE_2D,Ae,Be,Ke[0].width,Ke[0].height);for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],je?H&&t.texSubImage2D(o.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Pe,ze,Ie.data):t.texImage2D(o.TEXTURE_2D,ne,Be,Ie.width,Ie.height,0,Pe,ze,Ie.data);w.generateMipmaps=!1}else je?(ct&&t.texStorage2D(o.TEXTURE_2D,Ae,Be,fe.width,fe.height),H&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,fe.width,fe.height,Pe,ze,fe.data)):t.texImage2D(o.TEXTURE_2D,0,Be,fe.width,fe.height,0,Pe,ze,fe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){je&&ct&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ae,Be,Ke[0].width,Ke[0].height,fe.depth);for(let ne=0,ce=Ke.length;ne<ce;ne++)if(Ie=Ke[ne],w.format!==dn)if(Pe!==null)if(je){if(H)if(w.layerUpdates.size>0){const Re=Tl(Ie.width,Ie.height,w.format,w.type);for(const Se of w.layerUpdates){const Ze=Ie.data.subarray(Se*Re/Ie.data.BYTES_PER_ELEMENT,(Se+1)*Re/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ne,0,0,Se,Ie.width,Ie.height,1,Pe,Ze)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ne,0,0,0,Ie.width,Ie.height,fe.depth,Pe,Ie.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ne,Be,Ie.width,Ie.height,fe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?H&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,ne,0,0,0,Ie.width,Ie.height,fe.depth,Pe,ze,Ie.data):t.texImage3D(o.TEXTURE_2D_ARRAY,ne,Be,Ie.width,Ie.height,fe.depth,0,Pe,ze,Ie.data)}else{je&&ct&&t.texStorage2D(o.TEXTURE_2D,Ae,Be,Ke[0].width,Ke[0].height);for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],w.format!==dn?Pe!==null?je?H&&t.compressedTexSubImage2D(o.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(o.TEXTURE_2D,ne,Be,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?H&&t.texSubImage2D(o.TEXTURE_2D,ne,0,0,Ie.width,Ie.height,Pe,ze,Ie.data):t.texImage2D(o.TEXTURE_2D,ne,Be,Ie.width,Ie.height,0,Pe,ze,Ie.data)}else if(w.isDataArrayTexture)if(je){if(ct&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ae,Be,fe.width,fe.height,fe.depth),H)if(w.layerUpdates.size>0){const ne=Tl(fe.width,fe.height,w.format,w.type);for(const ce of w.layerUpdates){const Re=fe.data.subarray(ce*ne/fe.data.BYTES_PER_ELEMENT,(ce+1)*ne/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ce,fe.width,fe.height,1,Pe,ze,Re)}w.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Pe,ze,fe.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,Be,fe.width,fe.height,fe.depth,0,Pe,ze,fe.data);else if(w.isData3DTexture)je?(ct&&t.texStorage3D(o.TEXTURE_3D,Ae,Be,fe.width,fe.height,fe.depth),H&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Pe,ze,fe.data)):t.texImage3D(o.TEXTURE_3D,0,Be,fe.width,fe.height,fe.depth,0,Pe,ze,fe.data);else if(w.isFramebufferTexture){if(ct)if(je)t.texStorage2D(o.TEXTURE_2D,Ae,Be,fe.width,fe.height);else{let ne=fe.width,ce=fe.height;for(let Re=0;Re<Ae;Re++)t.texImage2D(o.TEXTURE_2D,Re,Be,ne,ce,0,Pe,ze,null),ne>>=1,ce>>=1}}else if(Ke.length>0){if(je&&ct){const ne=te(Ke[0]);t.texStorage2D(o.TEXTURE_2D,Ae,Be,ne.width,ne.height)}for(let ne=0,ce=Ke.length;ne<ce;ne++)Ie=Ke[ne],je?H&&t.texSubImage2D(o.TEXTURE_2D,ne,0,0,Pe,ze,Ie):t.texImage2D(o.TEXTURE_2D,ne,Be,Pe,ze,Ie);w.generateMipmaps=!1}else if(je){if(ct){const ne=te(fe);t.texStorage2D(o.TEXTURE_2D,Ae,Be,ne.width,ne.height)}H&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,Pe,ze,fe)}else t.texImage2D(o.TEXTURE_2D,0,Be,Pe,ze,fe);m(w)&&g(ee),Ne.__version=se.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ue(L,w,X){if(w.image.length!==6)return;const ee=We(L,w),re=w.source;t.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+X);const se=n.get(re);if(re.version!==se.__version||ee===!0){t.activeTexture(o.TEXTURE0+X);const Ne=rt.getPrimaries(rt.workingColorSpace),_e=w.colorSpace===ci?null:rt.getPrimaries(w.colorSpace),Ce=w.colorSpace===ci||Ne===_e?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const nt=w.isCompressedTexture||w.image[0].isCompressedTexture,fe=w.image[0]&&w.image[0].isDataTexture,Pe=[];for(let ce=0;ce<6;ce++)!nt&&!fe?Pe[ce]=v(w.image[ce],!0,i.maxCubemapSize):Pe[ce]=fe?w.image[ce].image:w.image[ce],Pe[ce]=ve(w,Pe[ce]);const ze=Pe[0],Be=s.convert(w.format,w.colorSpace),Ie=s.convert(w.type),Ke=x(w.internalFormat,Be,Ie,w.colorSpace),je=w.isVideoTexture!==!0,ct=se.__version===void 0||ee===!0,H=re.dataReady;let Ae=R(w,ze);De(o.TEXTURE_CUBE_MAP,w);let ne;if(nt){je&&ct&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ae,Ke,ze.width,ze.height);for(let ce=0;ce<6;ce++){ne=Pe[ce].mipmaps;for(let Re=0;Re<ne.length;Re++){const Se=ne[Re];w.format!==dn?Be!==null?je?H&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Se.width,Se.height,Be,Se.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Se.width,Se.height,Be,Ie,Se.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,Ke,Se.width,Se.height,0,Be,Ie,Se.data)}}}else{if(ne=w.mipmaps,je&&ct){ne.length>0&&Ae++;const ce=te(Pe[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ae,Ke,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(fe){je?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Pe[ce].width,Pe[ce].height,Be,Ie,Pe[ce].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Pe[ce].width,Pe[ce].height,0,Be,Ie,Pe[ce].data);for(let Re=0;Re<ne.length;Re++){const Ze=ne[Re].image[ce].image;je?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Ze.width,Ze.height,Be,Ie,Ze.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,Ze.width,Ze.height,0,Be,Ie,Ze.data)}}else{je?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Be,Ie,Pe[ce]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ke,Be,Ie,Pe[ce]);for(let Re=0;Re<ne.length;Re++){const Se=ne[Re];je?H&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Be,Ie,Se.image[ce]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,Ke,Be,Ie,Se.image[ce])}}}m(w)&&g(o.TEXTURE_CUBE_MAP),se.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Te(L,w,X,ee,re,se){const Ne=s.convert(X.format,X.colorSpace),_e=s.convert(X.type),Ce=x(X.internalFormat,Ne,_e,X.colorSpace),nt=n.get(w),fe=n.get(X);if(fe.__renderTarget=w,!nt.__hasExternalTextures){const Pe=Math.max(1,w.width>>se),ze=Math.max(1,w.height>>se);re===o.TEXTURE_3D||re===o.TEXTURE_2D_ARRAY?t.texImage3D(re,se,Ce,Pe,ze,w.depth,0,Ne,_e,null):t.texImage2D(re,se,Ce,Pe,ze,0,Ne,_e,null)}t.bindFramebuffer(o.FRAMEBUFFER,L),ie(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ee,re,fe.__webglTexture,0,Q(w)):(re===o.TEXTURE_2D||re>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ee,re,fe.__webglTexture,se),t.bindFramebuffer(o.FRAMEBUFFER,null)}function we(L,w,X){if(o.bindRenderbuffer(o.RENDERBUFFER,L),w.depthBuffer){const ee=w.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,se=_(w.stencilBuffer,re),Ne=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=Q(w);ie(w)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,se,w.width,w.height):X?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,se,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,se,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ne,o.RENDERBUFFER,L)}else{const ee=w.textures;for(let re=0;re<ee.length;re++){const se=ee[re],Ne=s.convert(se.format,se.colorSpace),_e=s.convert(se.type),Ce=x(se.internalFormat,Ne,_e,se.colorSpace),nt=Q(w);X&&ie(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,nt,Ce,w.width,w.height):ie(w)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,nt,Ce,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Ce,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Fe(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const re=ee.__webglTexture,se=Q(w);if(w.depthTexture.format===Xs)ie(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,re,0,se):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,re,0);else if(w.depthTexture.format===qs)ie(w)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,re,0,se):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function it(L){const w=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const ee=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){const re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ee}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Fe(w.__webglFramebuffer,L)}else if(X){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=o.createRenderbuffer(),we(w.__webglDepthbuffer[ee],L,!1);else{const re=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer[ee];o.bindRenderbuffer(o.RENDERBUFFER,se),o.framebufferRenderbuffer(o.FRAMEBUFFER,re,o.RENDERBUFFER,se)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),we(w.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,re),o.framebufferRenderbuffer(o.FRAMEBUFFER,ee,o.RENDERBUFFER,re)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function ke(L,w,X){const ee=n.get(L);w!==void 0&&Te(ee.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),X!==void 0&&it(L)}function $e(L){const w=L.texture,X=n.get(L),ee=n.get(w);L.addEventListener("dispose",I);const re=L.textures,se=L.isWebGLCubeRenderTarget===!0,Ne=re.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture()),ee.__version=w.version,r.memory.textures++),se){X.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[_e]=[];for(let Ce=0;Ce<w.mipmaps.length;Ce++)X.__webglFramebuffer[_e][Ce]=o.createFramebuffer()}else X.__webglFramebuffer[_e]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)X.__webglFramebuffer[_e]=o.createFramebuffer()}else X.__webglFramebuffer=o.createFramebuffer();if(Ne)for(let _e=0,Ce=re.length;_e<Ce;_e++){const nt=n.get(re[_e]);nt.__webglTexture===void 0&&(nt.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&ie(L)===!1){X.__webglMultisampledFramebuffer=o.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let _e=0;_e<re.length;_e++){const Ce=re[_e];X.__webglColorRenderbuffer[_e]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,X.__webglColorRenderbuffer[_e]);const nt=s.convert(Ce.format,Ce.colorSpace),fe=s.convert(Ce.type),Pe=x(Ce.internalFormat,nt,fe,Ce.colorSpace,L.isXRRenderTarget===!0),ze=Q(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ze,Pe,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+_e,o.RENDERBUFFER,X.__webglColorRenderbuffer[_e])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=o.createRenderbuffer(),we(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(se){t.bindTexture(o.TEXTURE_CUBE_MAP,ee.__webglTexture),De(o.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)Te(X.__webglFramebuffer[_e][Ce],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ce);else Te(X.__webglFramebuffer[_e],L,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(w)&&g(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let _e=0,Ce=re.length;_e<Ce;_e++){const nt=re[_e],fe=n.get(nt);t.bindTexture(o.TEXTURE_2D,fe.__webglTexture),De(o.TEXTURE_2D,nt),Te(X.__webglFramebuffer,L,nt,o.COLOR_ATTACHMENT0+_e,o.TEXTURE_2D,0),m(nt)&&g(o.TEXTURE_2D)}t.unbindTexture()}else{let _e=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),De(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Ce=0;Ce<w.mipmaps.length;Ce++)Te(X.__webglFramebuffer[Ce],L,w,o.COLOR_ATTACHMENT0,_e,Ce);else Te(X.__webglFramebuffer,L,w,o.COLOR_ATTACHMENT0,_e,0);m(w)&&g(_e),t.unbindTexture()}L.depthBuffer&&it(L)}function ge(L){const w=L.textures;for(let X=0,ee=w.length;X<ee;X++){const re=w[X];if(m(re)){const se=y(L),Ne=n.get(re).__webglTexture;t.bindTexture(se,Ne),g(se),t.unbindTexture()}}}const be=[],N=[];function Ve(L){if(L.samples>0){if(ie(L)===!1){const w=L.textures,X=L.width,ee=L.height;let re=o.COLOR_BUFFER_BIT;const se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ne=n.get(L),_e=w.length>1;if(_e)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(o.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,Ne.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=o.STENCIL_BUFFER_BIT)),_e){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const nt=n.get(w[Ce]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,nt,0)}o.blitFramebuffer(0,0,X,ee,0,0,X,ee,re,o.NEAREST),c===!0&&(be.length=0,N.length=0,be.push(o.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.resolveDepthBuffer===!1&&(be.push(se),N.push(se),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,N)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),_e)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(o.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ce]);const nt=n.get(w[Ce]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,Ne.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ce,o.TEXTURE_2D,nt,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function Q(L){return Math.min(i.maxSamples,L.samples)}function ie(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function J(L){const w=r.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function ve(L,w){const X=L.colorSpace,ee=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==Jt&&X!==ci&&(rt.getTransfer(X)===gt?(ee!==dn||re!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=V,this.rebindTextures=ke,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ie}function s_(o,e){function t(n,i=ci){let s;const r=rt.getTransfer(i);if(n===Kn)return o.UNSIGNED_BYTE;if(n===oc)return o.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return o.BYTE;if(n===Rh)return o.SHORT;if(n===Gs)return o.UNSIGNED_SHORT;if(n===sc)return o.INT;if(n===Ei)return o.UNSIGNED_INT;if(n===Mn)return o.FLOAT;if(n===Qs)return o.HALF_FLOAT;if(n===Ph)return o.ALPHA;if(n===Lh)return o.RGB;if(n===dn)return o.RGBA;if(n===Ih)return o.LUMINANCE;if(n===Dh)return o.LUMINANCE_ALPHA;if(n===Xs)return o.DEPTH_COMPONENT;if(n===qs)return o.DEPTH_STENCIL;if(n===ac)return o.RED;if(n===cc)return o.RED_INTEGER;if(n===Nh)return o.RG;if(n===lc)return o.RG_INTEGER;if(n===hc)return o.RGBA_INTEGER;if(n===qo||n===Yo||n===$o||n===Ko)if(r===gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===wa||n===ba||n===Sa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Ea||n===Aa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ta||n===Ea)return r===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Aa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Na||n===Ua||n===ka||n===Fa||n===Oa||n===Ba||n===za||n===Ha)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ra)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Va||n===Ga)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===jo)return r===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Wa||n===Xa||n===qa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===jo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:t}}const o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Rt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pn({vertexShader:o_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c_ extends fs{constructor(e,t){super();const n=this;let i=null,s=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const v=new a_,m=t.getContextAttributes();let g=null,y=null;const x=[],_=[],R=new ye;let C=null;const I=new Kt;I.viewport=new dt;const D=new Kt;D.viewport=new dt;const T=[I,D],M=new xp;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ue=x[oe];return ue===void 0&&(ue=new Hr,x[oe]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(oe){let ue=x[oe];return ue===void 0&&(ue=new Hr,x[oe]=ue),ue.getGripSpace()},this.getHand=function(oe){let ue=x[oe];return ue===void 0&&(ue=new Hr,x[oe]=ue),ue.getHandSpace()};function W(oe){const ue=_.indexOf(oe.inputSource);if(ue===-1)return;const Te=x[ue];Te!==void 0&&(Te.update(oe.inputSource,oe.frame,l||r),Te.dispatchEvent({type:oe.type,data:oe.inputSource}))}function j(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",B);for(let oe=0;oe<x.length;oe++){const ue=_[oe];ue!==null&&(_[oe]=null,x[oe].disconnect(ue))}U=null,G=null,v.reset(),e.setRenderTarget(g),f=null,u=null,d=null,i=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",j),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,we=null,Fe=null;m.depth&&(Fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=m.stencil?qs:Xs,we=m.stencil?Ws:Ei);const it={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(it),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Ai(u.textureWidth,u.textureHeight,{format:dn,type:Kn,depthTexture:new Qh(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ai(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(a),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(oe){for(let ue=0;ue<oe.removed.length;ue++){const Te=oe.removed[ue],we=_.indexOf(Te);we>=0&&(_[we]=null,x[we].disconnect(Te))}for(let ue=0;ue<oe.added.length;ue++){const Te=oe.added[ue];let we=_.indexOf(Te);if(we===-1){for(let it=0;it<x.length;it++)if(it>=_.length){_.push(Te),we=it;break}else if(_[it]===null){_[it]=Te,we=it;break}if(we===-1)break}const Fe=x[we];Fe&&Fe.connect(Te)}}const F=new S,Y=new S;function V(oe,ue,Te){F.setFromMatrixPosition(ue.matrixWorld),Y.setFromMatrixPosition(Te.matrixWorld);const we=F.distanceTo(Y),Fe=ue.projectionMatrix.elements,it=Te.projectionMatrix.elements,ke=Fe[14]/(Fe[10]-1),$e=Fe[14]/(Fe[10]+1),ge=(Fe[9]+1)/Fe[5],be=(Fe[9]-1)/Fe[5],N=(Fe[8]-1)/Fe[0],Ve=(it[8]+1)/it[0],Q=ke*N,ie=ke*Ve,J=we/(-N+Ve),ve=J*-N;if(ue.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(ve),oe.translateZ(J),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Fe[10]===-1)oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const te=ke+J,L=$e+J,w=Q-ve,X=ie+(we-ve),ee=ge*$e/L*te,re=be*$e/L*te;oe.projectionMatrix.makePerspective(w,X,ee,re,te,L),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Z(oe,ue){ue===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ue.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let ue=oe.near,Te=oe.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(Te=v.depthFar)),M.near=D.near=I.near=ue,M.far=D.far=I.far=Te,(U!==M.near||G!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,G=M.far),I.layers.mask=oe.layers.mask|2,D.layers.mask=oe.layers.mask|4,M.layers.mask=I.layers.mask|D.layers.mask;const we=oe.parent,Fe=M.cameras;Z(M,we);for(let it=0;it<Fe.length;it++)Z(Fe[it],we);Fe.length===2?V(M,I,D):M.projectionMatrix.copy(I.projectionMatrix),he(oe,M,we)};function he(oe,ue,Te){Te===null?oe.matrix.copy(ue.matrixWorld):(oe.matrix.copy(Te.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ue.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ue.projectionMatrix),oe.projectionMatrixInverse.copy(ue.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=os*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(oe){c=oe,u!==null&&(u.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let me=null;function De(oe,ue){if(h=ue.getViewerPose(l||r),p=ue,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let we=!1;Te.length!==M.cameras.length&&(M.cameras.length=0,we=!0);for(let ke=0;ke<Te.length;ke++){const $e=Te[ke];let ge=null;if(f!==null)ge=f.getViewport($e);else{const N=d.getViewSubImage(u,$e);ge=N.viewport,ke===0&&(e.setRenderTargetTextures(y,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(y))}let be=T[ke];be===void 0&&(be=new Kt,be.layers.enable(ke),be.viewport=new dt,T[ke]=be),be.matrix.fromArray($e.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray($e.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(ge.x,ge.y,ge.width,ge.height),ke===0&&(M.matrix.copy(be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),we===!0&&M.cameras.push(be)}const Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const ke=d.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,i.renderState)}}for(let Te=0;Te<x.length;Te++){const we=_[Te],Fe=x[Te];we!==null&&Fe!==void 0&&Fe.update(we,ue,l||r)}me&&me(oe,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),p=null}const We=new fd;We.setAnimationLoop(De),this.setAnimationLoop=function(oe){me=oe},this.dispose=function(){}}}const xi=new Cn,l_=new qe;function h_(o,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Xh(o)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,x,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,x):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,xi.copy(_),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(xi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=x*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d_(o,e,t,n){let i={},s={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(p(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const R=x.program;n.updateUBOMapping(y,R);const C=e.render.frame;s[y.id]!==C&&(u(y),s[y.id]=C)}function h(y){const x=d();y.__bindingPointIndex=x;const _=o.createBuffer(),R=y.__size,C=y.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,R,C),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,x,_),_}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=i[y.id],_=y.uniforms,R=y.__cache;o.bindBuffer(o.UNIFORM_BUFFER,x);for(let C=0,I=_.length;C<I;C++){const D=Array.isArray(_[C])?_[C]:[_[C]];for(let T=0,M=D.length;T<M;T++){const U=D[T];if(f(U,C,T,R)===!0){const G=U.__offset,W=Array.isArray(U.value)?U.value:[U.value];let j=0;for(let B=0;B<W.length;B++){const F=W[B],Y=v(F);typeof F=="number"||typeof F=="boolean"?(U.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,G+j,U.__data)):F.isMatrix3?(U.__data[0]=F.elements[0],U.__data[1]=F.elements[1],U.__data[2]=F.elements[2],U.__data[3]=0,U.__data[4]=F.elements[3],U.__data[5]=F.elements[4],U.__data[6]=F.elements[5],U.__data[7]=0,U.__data[8]=F.elements[6],U.__data[9]=F.elements[7],U.__data[10]=F.elements[8],U.__data[11]=0):(F.toArray(U.__data,j),j+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,G,U.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(y,x,_,R){const C=y.value,I=x+"_"+_;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{const D=R[I];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return R[I]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function p(y){const x=y.uniforms;let _=0;const R=16;for(let I=0,D=x.length;I<D;I++){const T=Array.isArray(x[I])?x[I]:[x[I]];for(let M=0,U=T.length;M<U;M++){const G=T[M],W=Array.isArray(G.value)?G.value:[G.value];for(let j=0,B=W.length;j<B;j++){const F=W[j],Y=v(F),V=_%R,Z=V%Y.boundary,he=V+Z;_+=Z,he!==0&&R-he<Y.storage&&(_+=R-he),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=Y.storage}}}const C=_%R;return C>0&&(_+=R-C),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=r.indexOf(x.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function g(){for(const y in i)o.deleteBuffer(i[y]);r=[],i={},s={}}return{bind:c,update:l,dispose:g}}class u_{constructor(e={}){const{canvas:t=Nu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),v=new Int32Array(4);let m=null,g=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let R=!1;this._outputColorSpace=_t;let C=0,I=0,D=null,T=-1,M=null;const U=new dt,G=new dt;let W=null;const j=new Le(0);let B=0,F=t.width,Y=t.height,V=1,Z=null,he=null;const me=new dt(0,0,F,Y),De=new dt(0,0,F,Y);let We=!1;const oe=new mc;let ue=!1,Te=!1;const we=new qe,Fe=new qe,it=new S,ke=new dt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function be(){return D===null?V:1}let N=n;function Ve(A,q){return t.getContext(A,q)}try{const A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ic}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){const q="webgl2";if(N=Ve(q,A),N===null)throw Ve(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,ie,J,ve,te,L,w,X,ee,re,se,Ne,_e,Ce,nt,fe,Pe,ze,Be,Ie,Ke,je,ct,H;function Ae(){Q=new wg(N),Q.init(),je=new s_(N,Q),ie=new mg(N,Q,e,je),J=new n_(N,Q),ie.reverseDepthBuffer&&u&&J.buffers.depth.setReversed(!0),ve=new Tg(N),te=new Gv,L=new i_(N,Q,J,te,ie,je,ve),w=new vg(_),X=new Mg(_),ee=new Lp(N),ct=new fg(N,ee),re=new bg(N,ee,ve,ct),se=new Ag(N,re,ee,ve),Be=new Eg(N,ie,L),fe=new gg(te),Ne=new Vv(_,w,X,Q,ie,ct,fe),_e=new h_(_,te),Ce=new Xv,nt=new Zv(Q),ze=new ug(_,w,X,J,se,f,c),Pe=new e_(_,se,ie),H=new d_(N,ve,ie,J),Ie=new pg(N,Q,ve),Ke=new Sg(N,Q,ve),ve.programs=Ne.programs,_.capabilities=ie,_.extensions=Q,_.properties=te,_.renderLists=Ce,_.shadowMap=Pe,_.state=J,_.info=ve}Ae();const ne=new c_(_,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(F,Y,!1))},this.getSize=function(A){return A.set(F,Y)},this.setSize=function(A,q,b=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,Y=q,t.width=Math.floor(A*V),t.height=Math.floor(q*V),b===!0&&(t.style.width=A+"px",t.style.height=q+"px"),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(F*V,Y*V).floor()},this.setDrawingBufferSize=function(A,q,b){F=A,Y=q,V=b,t.width=Math.floor(A*b),t.height=Math.floor(q*b),this.setViewport(0,0,A,q)},this.getCurrentViewport=function(A){return A.copy(U)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,q,b,P){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,q,b,P),J.viewport(U.copy(me).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(De)},this.setScissor=function(A,q,b,P){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,q,b,P),J.scissor(G.copy(De).multiplyScalar(V).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(A){J.setScissorTest(We=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,b=!0){let P=0;if(A){let E=!1;if(D!==null){const k=D.texture.format;E=k===hc||k===lc||k===cc}if(E){const k=D.texture.type,O=k===Kn||k===Ei||k===Gs||k===Ws||k===oc||k===rc,z=ze.getClearColor(),K=ze.getClearAlpha(),de=z.r,le=z.g,pe=z.b;O?(p[0]=de,p[1]=le,p[2]=pe,p[3]=K,N.clearBufferuiv(N.COLOR,0,p)):(v[0]=de,v[1]=le,v[2]=pe,v[3]=K,N.clearBufferiv(N.COLOR,0,v))}else P|=N.COLOR_BUFFER_BIT}q&&(P|=N.DEPTH_BUFFER_BIT),b&&(P|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ze.dispose(),Ce.dispose(),nt.dispose(),te.dispose(),w.dispose(),X.dispose(),se.dispose(),ct.dispose(),H.dispose(),Ne.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",pr),ne.removeEventListener("sessionend",to),Ut.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=ve.autoReset,q=Pe.enabled,b=Pe.autoUpdate,P=Pe.needsUpdate,E=Pe.type;Ae(),ve.autoReset=A,Pe.enabled=q,Pe.autoUpdate=b,Pe.needsUpdate=P,Pe.type=E}function Se(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){const q=A.target;q.removeEventListener("dispose",Ze),xt(q)}function xt(A){Lt(A),te.remove(A)}function Lt(A){const q=te.get(A).programs;q!==void 0&&(q.forEach(function(b){Ne.releaseProgram(b)}),A.isShaderMaterial&&Ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,b,P,E,k){q===null&&(q=$e);const O=E.isMesh&&E.matrixWorld.determinant()<0,z=mr(A,q,b,P,E);J.setMaterial(P,O);let K=b.index,de=1;if(P.wireframe===!0){if(K=re.getWireframeAttribute(b),K===void 0)return;de=2}const le=b.drawRange,pe=b.attributes.position;let xe=le.start*de,Ue=(le.start+le.count)*de;k!==null&&(xe=Math.max(xe,k.start*de),Ue=Math.min(Ue,(k.start+k.count)*de)),K!==null?(xe=Math.max(xe,0),Ue=Math.min(Ue,K.count)):pe!=null&&(xe=Math.max(xe,0),Ue=Math.min(Ue,pe.count));const Ge=Ue-xe;if(Ge<0||Ge===1/0)return;ct.setup(E,P,z,b,K);let Je,Xe=Ie;if(K!==null&&(Je=ee.get(K),Xe=Ke,Xe.setIndex(Je)),E.isMesh)P.wireframe===!0?(J.setLineWidth(P.wireframeLinewidth*be()),Xe.setMode(N.LINES)):Xe.setMode(N.TRIANGLES);else if(E.isLine){let Me=P.linewidth;Me===void 0&&(Me=1),J.setLineWidth(Me*be()),E.isLineSegments?Xe.setMode(N.LINES):E.isLineLoop?Xe.setMode(N.LINE_LOOP):Xe.setMode(N.LINE_STRIP)}else E.isPoints?Xe.setMode(N.POINTS):E.isSprite&&Xe.setMode(N.TRIANGLES);if(E.isBatchedMesh)if(E._multiDrawInstances!==null)Zo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount,E._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Xe.renderMultiDraw(E._multiDrawStarts,E._multiDrawCounts,E._multiDrawCount);else{const Me=E._multiDrawStarts,ut=E._multiDrawCounts,ot=E._multiDrawCount,kt=K?ee.get(K).bytesPerElement:1,tn=te.get(P).currentProgram.getUniforms();for(let wt=0;wt<ot;wt++)tn.setValue(N,"_gl_DrawID",wt),Xe.render(Me[wt]/kt,ut[wt])}else if(E.isInstancedMesh)Xe.renderInstances(xe,Ge,E.count);else if(b.isInstancedBufferGeometry){const Me=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,ut=Math.min(b.instanceCount,Me);Xe.renderInstances(xe,Ge,ut)}else Xe.render(xe,Ge)};function lt(A,q,b){A.transparent===!0&&A.side===Ht&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Ci(A,q,b),A.side=$n,A.needsUpdate=!0,Ci(A,q,b),A.side=Ht):Ci(A,q,b)}this.compile=function(A,q,b=null){b===null&&(b=A),g=nt.get(b),g.init(q),x.push(g),b.traverseVisible(function(E){E.isLight&&E.layers.test(q.layers)&&(g.pushLight(E),E.castShadow&&g.pushShadow(E))}),A!==b&&A.traverseVisible(function(E){E.isLight&&E.layers.test(q.layers)&&(g.pushLight(E),E.castShadow&&g.pushShadow(E))}),g.setupLights();const P=new Set;return A.traverse(function(E){if(!(E.isMesh||E.isPoints||E.isLine||E.isSprite))return;const k=E.material;if(k)if(Array.isArray(k))for(let O=0;O<k.length;O++){const z=k[O];lt(z,b,E),P.add(z)}else lt(k,b,E),P.add(k)}),g=x.pop(),P},this.compileAsync=function(A,q,b=null){const P=this.compile(A,q,b);return new Promise(E=>{function k(){if(P.forEach(function(O){te.get(O).currentProgram.isReady()&&P.delete(O)}),P.size===0){E(A);return}setTimeout(k,10)}Q.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let en=null;function fn(A){en&&en(A)}function pr(){Ut.stop()}function to(){Ut.start()}const Ut=new fd;Ut.setAnimationLoop(fn),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(A){en=A,ne.setAnimationLoop(A),A===null?Ut.stop():Ut.start()},ne.addEventListener("sessionstart",pr),ne.addEventListener("sessionend",to),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(q),q=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,q,D),g=nt.get(A,x.length),g.init(q),x.push(g),Fe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),oe.setFromProjectionMatrix(Fe),Te=this.localClippingEnabled,ue=fe.init(this.clippingPlanes,Te),m=Ce.get(A,y.length),m.init(),y.push(m),ne.enabled===!0&&ne.isPresenting===!0){const k=_.xr.getDepthSensingMesh();k!==null&&cn(k,q,-1/0,_.sortObjects)}cn(A,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Z,he),ge=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ge&&ze.addToRenderList(m,A),this.info.render.frame++,ue===!0&&fe.beginShadows();const b=g.state.shadowsArray;Pe.render(b,A,q),ue===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const P=m.opaque,E=m.transmissive;if(g.setupLights(),q.isArrayCamera){const k=q.cameras;if(E.length>0)for(let O=0,z=k.length;O<z;O++){const K=k[O];ys(P,E,A,K)}ge&&ze.render(A);for(let O=0,z=k.length;O<z;O++){const K=k[O];xs(m,A,K,K.viewport)}}else E.length>0&&ys(P,E,A,q),ge&&ze.render(A),xs(m,A,q);D!==null&&I===0&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(_,A,q),ct.resetDefaultState(),T=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],ue===!0&&fe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function cn(A,q,b,P){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)b=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||oe.intersectsSprite(A)){P&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Fe);const O=se.update(A),z=A.material;z.visible&&m.push(A,O,z,b,ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||oe.intersectsObject(A))){const O=se.update(A),z=A.material;if(P&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(O.boundingSphere===null&&O.computeBoundingSphere(),ke.copy(O.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(Fe)),Array.isArray(z)){const K=O.groups;for(let de=0,le=K.length;de<le;de++){const pe=K[de],xe=z[pe.materialIndex];xe&&xe.visible&&m.push(A,O,xe,b,ke.z,pe)}}else z.visible&&m.push(A,O,z,b,ke.z,null)}}const k=A.children;for(let O=0,z=k.length;O<z;O++)cn(k[O],q,b,P)}function xs(A,q,b,P){const E=A.opaque,k=A.transmissive,O=A.transparent;g.setupLightsView(b),ue===!0&&fe.setGlobalState(_.clippingPlanes,b),P&&J.viewport(U.copy(P)),E.length>0&&Nn(E,q,b),k.length>0&&Nn(k,q,b),O.length>0&&Nn(O,q,b),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function ys(A,q,b,P){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[P.id]===void 0&&(g.state.transmissionRenderTarget[P.id]=new Ai(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Qs:Kn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const k=g.state.transmissionRenderTarget[P.id],O=P.viewport||U;k.setSize(O.z*_.transmissionResolutionScale,O.w*_.transmissionResolutionScale);const z=_.getRenderTarget();_.setRenderTarget(k),_.getClearColor(j),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ge&&ze.render(b);const K=_.toneMapping;_.toneMapping=ui;const de=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),g.setupLightsView(P),ue===!0&&fe.setGlobalState(_.clippingPlanes,P),Nn(A,b,P),L.updateMultisampleRenderTarget(k),L.updateRenderTargetMipmap(k),Q.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let pe=0,xe=q.length;pe<xe;pe++){const Ue=q[pe],Ge=Ue.object,Je=Ue.geometry,Xe=Ue.material,Me=Ue.group;if(Xe.side===Ht&&Ge.layers.test(P.layers)){const ut=Xe.side;Xe.side=Gt,Xe.needsUpdate=!0,no(Ge,b,P,Je,Xe,Me),Xe.side=ut,Xe.needsUpdate=!0,le=!0}}le===!0&&(L.updateMultisampleRenderTarget(k),L.updateRenderTargetMipmap(k))}_.setRenderTarget(z),_.setClearColor(j,B),de!==void 0&&(P.viewport=de),_.toneMapping=K}function Nn(A,q,b){const P=q.isScene===!0?q.overrideMaterial:null;for(let E=0,k=A.length;E<k;E++){const O=A[E],z=O.object,K=O.geometry,de=O.group;let le=O.material;le.allowOverride===!0&&P!==null&&(le=P),z.layers.test(b.layers)&&no(z,q,b,K,le,de)}}function no(A,q,b,P,E,k){A.onBeforeRender(_,q,b,P,E,k),A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),E.onBeforeRender(_,q,b,P,A,k),E.transparent===!0&&E.side===Ht&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,_.renderBufferDirect(b,q,P,E,A,k),E.side=$n,E.needsUpdate=!0,_.renderBufferDirect(b,q,P,E,A,k),E.side=Ht):_.renderBufferDirect(b,q,P,E,A,k),A.onAfterRender(_,q,b,P,E,k)}function Ci(A,q,b){q.isScene!==!0&&(q=$e);const P=te.get(A),E=g.state.lights,k=g.state.shadowsArray,O=E.state.version,z=Ne.getParameters(A,E.state,k,q,b),K=Ne.getProgramCacheKey(z);let de=P.programs;P.environment=A.isMeshStandardMaterial?q.environment:null,P.fog=q.fog,P.envMap=(A.isMeshStandardMaterial?X:w).get(A.envMap||P.environment),P.envMapRotation=P.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,de===void 0&&(A.addEventListener("dispose",Ze),de=new Map,P.programs=de);let le=de.get(K);if(le!==void 0){if(P.currentProgram===le&&P.lightsStateVersion===O)return so(A,z),le}else z.uniforms=Ne.getUniforms(A),A.onBeforeCompile(z,_),le=Ne.acquireProgram(z,K),de.set(K,le),P.uniforms=z.uniforms;const pe=P.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(pe.clippingPlanes=fe.uniform),so(A,z),P.needsLights=gr(A),P.lightsStateVersion=O,P.needsLights&&(pe.ambientLightColor.value=E.state.ambient,pe.lightProbe.value=E.state.probe,pe.directionalLights.value=E.state.directional,pe.directionalLightShadows.value=E.state.directionalShadow,pe.spotLights.value=E.state.spot,pe.spotLightShadows.value=E.state.spotShadow,pe.rectAreaLights.value=E.state.rectArea,pe.ltc_1.value=E.state.rectAreaLTC1,pe.ltc_2.value=E.state.rectAreaLTC2,pe.pointLights.value=E.state.point,pe.pointLightShadows.value=E.state.pointShadow,pe.hemisphereLights.value=E.state.hemi,pe.directionalShadowMap.value=E.state.directionalShadowMap,pe.directionalShadowMatrix.value=E.state.directionalShadowMatrix,pe.spotShadowMap.value=E.state.spotShadowMap,pe.spotLightMatrix.value=E.state.spotLightMatrix,pe.spotLightMap.value=E.state.spotLightMap,pe.pointShadowMap.value=E.state.pointShadowMap,pe.pointShadowMatrix.value=E.state.pointShadowMatrix),P.currentProgram=le,P.uniformsList=null,le}function io(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=Jo.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function so(A,q){const b=te.get(A);b.outputColorSpace=q.outputColorSpace,b.batching=q.batching,b.batchingColor=q.batchingColor,b.instancing=q.instancing,b.instancingColor=q.instancingColor,b.instancingMorph=q.instancingMorph,b.skinning=q.skinning,b.morphTargets=q.morphTargets,b.morphNormals=q.morphNormals,b.morphColors=q.morphColors,b.morphTargetsCount=q.morphTargetsCount,b.numClippingPlanes=q.numClippingPlanes,b.numIntersection=q.numClipIntersection,b.vertexAlphas=q.vertexAlphas,b.vertexTangents=q.vertexTangents,b.toneMapping=q.toneMapping}function mr(A,q,b,P,E){q.isScene!==!0&&(q=$e),L.resetTextureUnits();const k=q.fog,O=P.isMeshStandardMaterial?q.environment:null,z=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Jt,K=(P.isMeshStandardMaterial?X:w).get(P.envMap||O),de=P.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,le=!!b.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),pe=!!b.morphAttributes.position,xe=!!b.morphAttributes.normal,Ue=!!b.morphAttributes.color;let Ge=ui;P.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ge=_.toneMapping);const Je=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,Xe=Je!==void 0?Je.length:0,Me=te.get(P),ut=g.state.lights;if(ue===!0&&(Te===!0||A!==M)){const qt=A===M&&P.id===T;fe.setState(P,A,qt)}let ot=!1;P.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==ut.state.version||Me.outputColorSpace!==z||E.isBatchedMesh&&Me.batching===!1||!E.isBatchedMesh&&Me.batching===!0||E.isBatchedMesh&&Me.batchingColor===!0&&E.colorTexture===null||E.isBatchedMesh&&Me.batchingColor===!1&&E.colorTexture!==null||E.isInstancedMesh&&Me.instancing===!1||!E.isInstancedMesh&&Me.instancing===!0||E.isSkinnedMesh&&Me.skinning===!1||!E.isSkinnedMesh&&Me.skinning===!0||E.isInstancedMesh&&Me.instancingColor===!0&&E.instanceColor===null||E.isInstancedMesh&&Me.instancingColor===!1&&E.instanceColor!==null||E.isInstancedMesh&&Me.instancingMorph===!0&&E.morphTexture===null||E.isInstancedMesh&&Me.instancingMorph===!1&&E.morphTexture!==null||Me.envMap!==K||P.fog===!0&&Me.fog!==k||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==fe.numPlanes||Me.numIntersection!==fe.numIntersection)||Me.vertexAlphas!==de||Me.vertexTangents!==le||Me.morphTargets!==pe||Me.morphNormals!==xe||Me.morphColors!==Ue||Me.toneMapping!==Ge||Me.morphTargetsCount!==Xe)&&(ot=!0):(ot=!0,Me.__version=P.version);let kt=Me.currentProgram;ot===!0&&(kt=Ci(P,q,E));let tn=!1,wt=!1,Qn=!1;const ht=kt.getUniforms(),Ft=Me.uniforms;if(J.useProgram(kt.program)&&(tn=!0,wt=!0,Qn=!0),P.id!==T&&(T=P.id,wt=!0),tn||M!==A){J.buffers.depth.getReversed()?(we.copy(A.projectionMatrix),ku(we),Fu(we),ht.setValue(N,"projectionMatrix",we)):ht.setValue(N,"projectionMatrix",A.projectionMatrix),ht.setValue(N,"viewMatrix",A.matrixWorldInverse);const Qt=ht.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,it.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&ht.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,wt=!0,Qn=!0)}if(E.isSkinnedMesh){ht.setOptional(N,E,"bindMatrix"),ht.setOptional(N,E,"bindMatrixInverse");const qt=E.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),ht.setValue(N,"boneTexture",qt.boneTexture,L))}E.isBatchedMesh&&(ht.setOptional(N,E,"batchingTexture"),ht.setValue(N,"batchingTexture",E._matricesTexture,L),ht.setOptional(N,E,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",E._indirectTexture,L),ht.setOptional(N,E,"batchingColorTexture"),E._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",E._colorsTexture,L));const Xt=b.morphAttributes;if((Xt.position!==void 0||Xt.normal!==void 0||Xt.color!==void 0)&&Be.update(E,b,kt),(wt||Me.receiveShadow!==E.receiveShadow)&&(Me.receiveShadow=E.receiveShadow,ht.setValue(N,"receiveShadow",E.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(Ft.envMap.value=K,Ft.flipEnvMap.value=K.isCubeTexture&&K.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&q.environment!==null&&(Ft.envMapIntensity.value=q.environmentIntensity),wt&&(ht.setValue(N,"toneMappingExposure",_.toneMappingExposure),Me.needsLights&&Ms(Ft,Qn),k&&P.fog===!0&&_e.refreshFogUniforms(Ft,k),_e.refreshMaterialUniforms(Ft,P,V,Y,g.state.transmissionRenderTarget[A.id]),Jo.upload(N,io(Me),Ft,L)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Jo.upload(N,io(Me),Ft,L),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&ht.setValue(N,"center",E.center),ht.setValue(N,"modelViewMatrix",E.modelViewMatrix),ht.setValue(N,"normalMatrix",E.normalMatrix),ht.setValue(N,"modelMatrix",E.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){const qt=P.uniformsGroups;for(let Qt=0,yr=qt.length;Qt<yr;Qt++){const fi=qt[Qt];H.update(fi,kt),H.bind(fi,kt)}}return kt}function Ms(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function gr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,q,b){const P=te.get(A);P.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),te.get(A.texture).__webglTexture=q,te.get(A.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:b,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const b=te.get(A);b.__webglFramebuffer=q,b.__useDefaultFramebuffer=q===void 0};const vr=N.createFramebuffer();this.setRenderTarget=function(A,q=0,b=0){D=A,C=q,I=b;let P=!0,E=null,k=!1,O=!1;if(A){const K=te.get(A);if(K.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(N.FRAMEBUFFER,null),P=!1;else if(K.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(K.__hasExternalTextures)L.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const pe=A.depthTexture;if(K.__boundDepthTexture!==pe){if(pe!==null&&te.has(pe)&&(A.width!==pe.image.width||A.height!==pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const de=A.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(O=!0);const le=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[q])?E=le[q][b]:E=le[q],k=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?E=te.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?E=le[b]:E=le,U.copy(A.viewport),G.copy(A.scissor),W=A.scissorTest}else U.copy(me).multiplyScalar(V).floor(),G.copy(De).multiplyScalar(V).floor(),W=We;if(b!==0&&(E=vr),J.bindFramebuffer(N.FRAMEBUFFER,E)&&P&&J.drawBuffers(A,E),J.viewport(U),J.scissor(G),J.setScissorTest(W),k){const K=te.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,K.__webglTexture,b)}else if(O){const K=te.get(A.texture),de=q;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,K.__webglTexture,b,de)}else if(A!==null&&b!==0){const K=te.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,K.__webglTexture,b)}T=-1},this.readRenderTargetPixels=function(A,q,b,P,E,k,O){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let z=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&O!==void 0&&(z=z[O]),z){J.bindFramebuffer(N.FRAMEBUFFER,z);try{const K=A.texture,de=K.format,le=K.type;if(!ie.textureFormatReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-P&&b>=0&&b<=A.height-E&&N.readPixels(q,b,P,E,je.convert(de),je.convert(le),k)}finally{const K=D!==null?te.get(D).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(A,q,b,P,E,k,O){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let z=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&O!==void 0&&(z=z[O]),z)if(q>=0&&q<=A.width-P&&b>=0&&b<=A.height-E){J.bindFramebuffer(N.FRAMEBUFFER,z);const K=A.texture,de=K.format,le=K.type;if(!ie.textureFormatReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.bufferData(N.PIXEL_PACK_BUFFER,k.byteLength,N.STREAM_READ),N.readPixels(q,b,P,E,je.convert(de),je.convert(le),0);const xe=D!==null?te.get(D).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,xe);const Ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Uu(N,Ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,k),N.deleteBuffer(pe),N.deleteSync(Ue),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,b=0){const P=Math.pow(2,-b),E=Math.floor(A.image.width*P),k=Math.floor(A.image.height*P),O=q!==null?q.x:0,z=q!==null?q.y:0;L.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,b,0,0,O,z,E,k),J.unbindTexture()};const _r=N.createFramebuffer(),xr=N.createFramebuffer();this.copyTextureToTexture=function(A,q,b=null,P=null,E=0,k=null){k===null&&(E!==0?(Zo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),k=E,E=0):k=0);let O,z,K,de,le,pe,xe,Ue,Ge;const Je=A.isCompressedTexture?A.mipmaps[k]:A.image;if(b!==null)O=b.max.x-b.min.x,z=b.max.y-b.min.y,K=b.isBox3?b.max.z-b.min.z:1,de=b.min.x,le=b.min.y,pe=b.isBox3?b.min.z:0;else{const Xt=Math.pow(2,-E);O=Math.floor(Je.width*Xt),z=Math.floor(Je.height*Xt),A.isDataArrayTexture?K=Je.depth:A.isData3DTexture?K=Math.floor(Je.depth*Xt):K=1,de=0,le=0,pe=0}P!==null?(xe=P.x,Ue=P.y,Ge=P.z):(xe=0,Ue=0,Ge=0);const Xe=je.convert(q.format),Me=je.convert(q.type);let ut;q.isData3DTexture?(L.setTexture3D(q,0),ut=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),ut=N.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),ut=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const ot=N.getParameter(N.UNPACK_ROW_LENGTH),kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),tn=N.getParameter(N.UNPACK_SKIP_PIXELS),wt=N.getParameter(N.UNPACK_SKIP_ROWS),Qn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Je.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Je.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pe);const ht=A.isDataArrayTexture||A.isData3DTexture,Ft=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Xt=te.get(A),qt=te.get(q),Qt=te.get(Xt.__renderTarget),yr=te.get(qt.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,Qt.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,yr.__webglFramebuffer);for(let fi=0;fi<K;fi++)ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(A).__webglTexture,E,pe+fi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(q).__webglTexture,k,Ge+fi)),N.blitFramebuffer(de,le,O,z,xe,Ue,O,z,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(E!==0||A.isRenderTargetTexture||te.has(A)){const Xt=te.get(A),qt=te.get(q);J.bindFramebuffer(N.READ_FRAMEBUFFER,_r),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,xr);for(let Qt=0;Qt<K;Qt++)ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,E,pe+Qt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,E),Ft?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,k,Ge+Qt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,k),E!==0?N.blitFramebuffer(de,le,O,z,xe,Ue,O,z,N.COLOR_BUFFER_BIT,N.NEAREST):Ft?N.copyTexSubImage3D(ut,k,xe,Ue,Ge+Qt,de,le,O,z):N.copyTexSubImage2D(ut,k,xe,Ue,de,le,O,z);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ft?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(ut,k,xe,Ue,Ge,O,z,K,Xe,Me,Je.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(ut,k,xe,Ue,Ge,O,z,K,Xe,Je.data):N.texSubImage3D(ut,k,xe,Ue,Ge,O,z,K,Xe,Me,Je):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,k,xe,Ue,O,z,Xe,Me,Je.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,k,xe,Ue,Je.width,Je.height,Xe,Je.data):N.texSubImage2D(N.TEXTURE_2D,k,xe,Ue,O,z,Xe,Me,Je);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tn),N.pixelStorei(N.UNPACK_SKIP_ROWS,wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qn),k===0&&q.generateMipmaps&&N.generateMipmap(ut),J.unbindTexture()},this.copyTextureToTexture3D=function(A,q,b=null,P=null,E=0){return Zo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,q,b,P,E)},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){C=0,I=0,D=null,J.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}function jl(o,e){if(e===ou)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Ya||e===kh){let t=o.getIndex();if(t===null){const r=[],a=o.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)r.push(c);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const n=t.count-2,i=[];if(e===Ya)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=o.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class f_ extends gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new __(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new I_(t)})}load(e,t,n,i){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const l=Hs.extractUrlBase(e);r=Hs.resolveURL(l,this.path)}else r=Hs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new dd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const r={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_d){try{r[st.KHR_BINARY_GLTF]=new D_(e)}catch(d){i&&i(d);return}s=JSON.parse(r[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new q_(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,r[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case st.KHR_MATERIALS_UNLIT:r[d]=new g_;break;case st.KHR_DRACO_MESH_COMPRESSION:r[d]=new N_(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:r[d]=new U_;break;case st.KHR_MESH_QUANTIZATION:r[d]=new k_;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function p_(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class m_{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let l;const h=new Le(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Jt);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ud(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new es(h),l.distance=d;break;case"spot":l=new mp(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Vn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class g_{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){const i=[];e.color=new Le(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Jt),e.opacity=r[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(i)}}class v_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class __{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(s)}}class x_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class y_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(s)}}class M_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,_t)),r.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(s)}}class w_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(s)}}class b_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Jt),Promise.all(s)}}class S_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class T_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Jt),r.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,_t)),Promise.all(s)}}class E_{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(s)}}class A_{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Dn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(s)}}class R_{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class C_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class P_{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=i.images[r.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,r.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class L_{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(a,c,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class I_{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==hn.TRIANGLES&&l.mode!==hn.TRIANGLE_STRIP&&l.mode!==hn.TRIANGLE_FAN&&l.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],c={};for(const l in r)a.push(this.parser.getDependency("accessor",r[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const p of d){const v=new qe,m=new S,g=new bn,y=new S(1,1,1),x=new jh(p.geometry,p.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,v.compose(m,g,y));for(const _ in c)if(_==="_COLOR_0"){const R=c[_];x.instanceColor=new Ka(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,c[_]);yt.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const _d="glTF",Ps=12,Zl={JSON:1313821514,BIN:5130562};class D_{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ps),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ps,s=new DataView(e,Ps);let r=0;for(;r<i;){const a=s.getUint32(r,!0);r+=4;const c=s.getUint32(r,!0);if(r+=4,c===Zl.JSON){const l=new Uint8Array(e,Ps+r,a);this.content=n.decode(l)}else if(c===Zl.BIN){const l=Ps+r;this.body=e.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class N_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},c={},l={};for(const h in r){const d=ec[h]||h.toLowerCase();a[d]=r[h]}for(const h in e.attributes){const d=ec[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],f=ts[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const v=f.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}d(f)},a,l,Jt,u)})})}}class U_{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class k_{constructor(){this.name=st.KHR_MESH_QUANTIZATION}}class xd extends eo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,p=e*l,v=p-l,m=-2*f+3*u,g=f-u,y=1-m,x=g-u+d;for(let _=0;_!==a;_++){const R=r[v+_+a],C=r[v+_+c]*h,I=r[p+_+a],D=r[p+_]*h;s[_]=y*R+x*C+m*I+g*D}return s}}const F_=new bn;class O_ extends xd{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return F_.fromArray(s).normalize().toArray(s),s}}const hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jl={9728:jt,9729:rn,9984:Eh,9985:Xo,9986:Ds,9987:Xn},Ql={33071:An,33648:Qo,10497:Wt},ia={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:$s,STEP:Ys},sa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z_(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new ae({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),o.DefaultMaterial}function yi(o,e,t){for(const n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vn(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function H_(o,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(o);const r=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):o.attributes.position;r.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):o.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):o.attributes.color;c.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(o.morphAttributes.position=h),i&&(o.morphAttributes.normal=d),s&&(o.morphAttributes.color=u),o.morphTargetsRelative=!0,o})}function V_(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(o){let e;const t=o.extensions&&o.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+oa(t.attributes):e=o.indices+":"+oa(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,i=o.targets.length;n<i;n++)e+=":"+oa(o.targets[n]);return e}function oa(o){let e="";const t=Object.keys(o).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+o[t[n]]+";";return e}function tc(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W_(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const X_=new qe;class q_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new p_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&r<98?this.textureLoader=new up(this.options.manager):this.textureLoader=new _p(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new dd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return yi(s,a,i),Vn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const r=t[i].joints;for(let a=0,c=r.length;a<c;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(r,a)=>{const c=this.associations.get(r);c!=null&&this.associations.set(a,c);for(const[l,h]of r.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,r){n.load(Hs.resolveURL(t.uri,i.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=ia[i.type],a=ts[i.componentType],c=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new At(l,r,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],c=ia[i.type],l=ts[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(f&&f!==d){const g=Math.floor(u/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let x=t.cache.get(y);x||(v=new l(a,g*f,i.count*f/h),x=new hf(v,f/h),t.cache.add(y,x)),m=new fc(x,c,u%f/h,p)}else a===null?v=new l(i.count*c):v=new l(a,u,i.count*c),m=new At(v,c,p);if(i.sparse!==void 0){const g=ia.SCALAR,y=ts[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,R=new y(r[1],x,i.sparse.count*g),C=new l(r[2],_,i.sparse.count*c);a!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,D=R.length;I<D;I++){const T=R[I];if(m.setX(T,C[I*c]),c>=2&&m.setY(T,C[I*c+1]),c>=3&&m.setZ(T,C[I*c+2]),c>=4&&m.setW(T,C[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const c=n.manager.getHandler(r.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,r=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[r.sampler]||{};return h.magFilter=Jl[u.magFilter]||rn,h.minFilter=Jl[u.minFilter]||Xn,h.wrapS=Ql[u.wrapS]||Wt,h.wrapT=Ql[u.wrapT]||Wt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==rn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const r=i.images[e],a=self.URL||self.webkitURL;let c=r.uri||"",l=!1;if(r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:r.mimeType});return c=a.createObjectURL(u),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let p=u;t.isImageBitmapLoader===!0&&(p=function(v){const m=new Rt(v);m.needsUpdate=!0,u(m)}),t.load(Hs.resolveURL(d,s.path),p,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Vn(d,r),d.userData.mimeType=r.mimeType||W_(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=s.associations.get(r);r=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,c)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jh,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zh,Rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),r&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ae}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let r;const a={},c=s.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){const d=i[st.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),l.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Jt),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,_t)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ht);const h=s.alphaMode||sa.OPAQUE;if(h===sa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===sa.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==an&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&r!==an&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==an){const d=s.emissiveFactor;a.emissive=new Le().setRGB(d[0],d[1],d[2],Jt)}return s.emissiveTexture!==void 0&&r!==an&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,_t)),Promise.all(l).then(function(){const d=new r(a);return s.name&&(d.name=s.name),Vn(d,s),t.associations.set(d,{materials:e}),s.extensions&&yi(i,d,s),d})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return eh(c,a,t)})}const r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=G_(l),d=i[h];if(d)r.push(d.promise);else{let u;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=eh(new Et,l,t),i[h]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let c=0,l=r.length;c<l;c++){const h=r[c].material===void 0?z_(this.cache):this.getDependency("material",r[c].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,p=h.length;f<p;f++){const v=h[f],m=r[f];let g;const y=l[f];if(m.mode===hn.TRIANGLES||m.mode===hn.TRIANGLE_STRIP||m.mode===hn.TRIANGLE_FAN||m.mode===void 0)g=s.isSkinnedMesh===!0?new uf(v,y):new $(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===hn.TRIANGLE_STRIP?g.geometry=jl(g.geometry,kh):m.mode===hn.TRIANGLE_FAN&&(g.geometry=jl(g.geometry,Ya));else if(m.mode===hn.LINES)g=new vf(v,y);else if(m.mode===hn.LINE_STRIP)g=new gc(v,y);else if(m.mode===hn.LINE_LOOP)g=new _f(v,y);else if(m.mode===hn.POINTS)g=new xf(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&V_(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Vn(g,s),m.extensions&&yi(i,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&yi(i,d[0],s),d[0];const u=new He;s.extensions&&yi(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Du.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),r=i,a=[],c=[];for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d){a.push(d);const u=new qe;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new pc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],p=i.samplers[f.sampler],v=f.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),l.push(p),h.push(v))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],p=d[2],v=d[3],m=d[4],g=[];for(let y=0,x=u.length;y<x;y++){const _=u[y],R=f[y],C=p[y],I=v[y],D=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const T=n._createAnimationTracks(_,R,C,I,D);if(T)for(let M=0;M<T.length;M++)g.push(T[M])}return new op(s,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const r=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)r.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,X_)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new $h:l.length>1?h=new He:l.length===1?h=l[0]:h=new yt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=r),Vn(h,s),s.extensions&&yi(n,h,s),s.matrix!==void 0){const d=new qe;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new He;n.name&&(s.name=i.createUniqueName(n.name)),Vn(s,n),n.extensions&&yi(t,s,n);const r=n.nodes||[],a=[];for(let c=0,l=r.length;c<l;c++)a.push(i.getDependency("node",r[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++)s.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Rn||u instanceof Rt)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){const r=[],a=e.name?e.name:e.uuid,c=[];ri[s.path]===ri.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(ri[s.path]){case ri.weights:l=hs;break;case ri.rotation:l=ds;break;case ri.translation:case ri.scale:l=us;break;default:switch(n.itemSize){case 1:l=hs;break;case 2:case 3:default:l=us;break}break}const h=i.interpolation!==void 0?B_[i.interpolation]:$s,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const p=new l(c[u]+"."+ri[s.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=tc(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ds?O_:xd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Y_(o,e,t){const n=e.attributes,i=new Zn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new S(c[0],c[1],c[2]),new S(l[0],l[1],l[2])),a.normalized){const h=tc(ts[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new S,c=new S;for(let l=0,h=s.length;l<h;l++){const d=s[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){const v=tc(ts[u.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}o.boundingBox=i;const r=new Ln;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,o.boundingSphere=r}function eh(o,e,t){const n=e.attributes,i=[];function s(r,a){return t.getDependency("accessor",r).then(function(c){o.setAttribute(a,c)})}for(const r in n){const a=ec[r]||r.toLowerCase();a in o.attributes||i.push(s(n[r],a))}if(e.indices!==void 0&&!o.index){const r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});i.push(r)}return rt.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Vn(o,e),Y_(o,e,t),Promise.all(i).then(function(){return e.targets!==void 0?H_(o,e.targets,t):o})}const vt=[{id:"sam_altman",name:"Sam Altman",title:"CEO & Scaling Whisperer",org:"OpenAI",kartName:"GPT-5 Roadster",quote:'"Mais compute, mais turbo, zero freios!"',color:"#10b981",accent:"#e2fff8",modelPath:"/models/racers/sam_altman.glb",engineType:"agile",stats:{speed:8,accel:9,handling:8,drift:8}},{id:"tibo",name:"Tibo",title:"Codex Lead · 14º Café do Dia",org:"OpenAI Codex",kartName:"Codex Ship-It",quote:'"Dormir? Só depois de cruzar a linha de chegada!"',color:"#06b6d4",accent:"#6366f1",modelPath:"/models/racers/tibo.glb",engineType:"agile",stats:{speed:9,accel:10,handling:7,drift:9}},{id:"dario_amodei",name:"Dario Amodei",title:"Guardião do Alinhamento",org:"Anthropic",kartName:"Claude Warmth GT",quote:'"Drift responsável, curva constitucional e podium seguro."',color:"#e0724a",accent:"#fcead2",modelPath:"/models/racers/dario_amodei.glb",engineType:"agile",stats:{speed:8,accel:8,handling:10,drift:9}},{id:"jensen_huang",name:"Jensen Huang",title:"Lenda da Jaqueta de Couro",org:"NVIDIA",kartName:"RTX Blackwell Beast",quote:'"Quanto mais você drifta, mais FPS você ganha!"',color:"#76b900",accent:"#1b1f23",modelPath:"/models/racers/jensen_huang.glb",engineType:"gt",stats:{speed:10,accel:7,handling:7,drift:10}},{id:"demis_hassabis",name:"Demis Hassabis",title:"Mestre do AlphaZero",org:"Google DeepMind",kartName:"AlphaZero Arrow",quote:'"Já calculei as próximas 47 curvas com busca em árvore."',color:"#2563eb",accent:"#fbbf24",modelPath:"/models/racers/demis_hassabis.glb",engineType:"gt",stats:{speed:9,accel:8,handling:9,drift:8}},{id:"andrej_karpathy",name:"Andrej Karpathy",title:"Mago do Vibe Coding",org:"Eureka Labs",kartName:"NanoGPT Buggy",quote:'"Construí esse kart do zero em 300 linhas de código."',color:"#f97316",accent:"#fde047",modelPath:"/models/racers/andrej_karpathy.glb",engineType:"agile",stats:{speed:8,accel:9,handling:9,drift:9}},{id:"yann_lecun",name:"Yann LeCun",title:"Campeão dos World Models",org:"Meta / AMI",kartName:"JEPA World GT",quote:'"Autoregressivo não faz essa curva — só JEPA faz!"',color:"#1d4ed8",accent:"#ef4444",modelPath:"/models/racers/yann_lecun.glb",engineType:"gt",stats:{speed:9,accel:7,handling:8,drift:8}},{id:"ilya_sutskever",name:"Ilya Sutskever",title:"Oráculo da Superinteligência",org:"SSI",kartName:"Singularity Halo",quote:'"Se você sentir a curva, a curva se dobra pra você."',color:"#eab308",accent:"#181824",modelPath:"/models/racers/ilya_sutskever.glb",engineType:"agile",stats:{speed:9,accel:9,handling:9,drift:10}},{id:"elon_musk",name:"Elon Musk",title:"Piloto Cyber-Caótico",org:"xAI",kartName:"Grok Cyber-Kart",quote:'"Aço inoxidável, modo Ludicrous e nada de para-choque!"',color:"#94a3b8",accent:"#38bdf8",modelPath:"/models/racers/elon_musk.glb",engineType:"gt",stats:{speed:10,accel:8,handling:6,drift:8}},{id:"fei_fei_li",name:"Fei-Fei Li",title:"Arquiteta da Inteligência Espacial",org:"World Labs",kartName:"Spatial Prism",quote:'"Enxergo cada linha de corrida em 3D perfeito."',color:"#db2777",accent:"#6366f1",modelPath:"/models/racers/fei_fei_li.glb",engineType:"agile",stats:{speed:8,accel:9,handling:10,drift:9}}];class $_{loader=new f_;racerTemplates=new Map;propTemplates=new Map;loaded=!1;async preloadAll(e){if(this.loaded){e?.(100,"Pronto!");return}const t=["item_box","token_coin","rlhf_rocket","glitch_peel","agi_rocket","gpu_tower","palm_tree","autumn_tree","spaceport_mech","pagoda_temple","stadium_grandstand","beach_lighthouse","canyon_arch","glass_tunnel_arch","quantum_ring_gate","server_monolith","wind_turbine","floating_crystal_island","boulder_cluster","agi_core_monument","p_switch_gate","biome_portal_arch","token_shard","highway_sign_gantry"],n=vt.length+t.length;let i=0;const s=c=>{c.traverse(l=>{if(l.isMesh){const h=l;h.castShadow=!0,h.receiveShadow=!0}})},r=c=>`./${c.replace(/^\/+/,"")}`,a=c=>new Promise((l,h)=>{this.loader.load(r(c),d=>{s(d.scene),l(d.scene)},void 0,d=>h(d))});await Promise.all(vt.map(async c=>{const l=await a(c.modelPath);this.racerTemplates.set(c.id,l),i++,e?.(Math.round(i/n*100),`Carregando piloto ${c.name}...`)})),await Promise.all(t.map(async c=>{const l=await a(`/models/props/${c}.glb`);this.propTemplates.set(c,l),i++,e?.(Math.round(i/n*100),"Preparando os circuitos...")})),this.loaded=!0}cloneRacer(e){const t=this.racerTemplates.get(e);if(!t)return new He;const n=t.clone(!0),i=new He;return n.rotation.y=Math.PI,i.add(n),i}cloneProp(e){const t=this.propTemplates.get(e);return t?t.clone(!0):new He}}const th=.75,K_=["menu","world","neon"];class j_{ctx=null;masterGain=null;sfxGain=null;musicGain=null;buffers=new Map;loadingPromise=null;binaural3D=!0;musicEnabled=!0;sfxVolume=.88;musicVolume=.45;currentMusicTrack=null;lastCueLabel="Audio Ready";onCueCallback=null;engineIdle=null;enginePower=null;driftVoice=null;offroadVoice=null;ambienceVoice=null;rivalVoices=[];loopsRunning=!1;musicBuffers=new Map;musicLoadPromises=new Map;activeMusicVoice=null;pendingMusicTrack=null;musicFinalLap=!1;autoUnlockArmed=!1;autoUnlockHandler=null;manifestFiles=new Map;constructor(){this.armAutoUnlock()}setCueListener(e){this.onCueCallback=e}armAutoUnlock(){typeof window>"u"||this.ctx&&this.ctx.state==="running"||this.autoUnlockArmed||(this.autoUnlockArmed=!0,this.autoUnlockHandler=()=>{this.disarmAutoUnlock(),this.unlock().then(()=>{(!this.ctx||this.ctx.state!=="running")&&this.armAutoUnlock()})},window.addEventListener("pointerdown",this.autoUnlockHandler,{capture:!0,passive:!0}),window.addEventListener("keydown",this.autoUnlockHandler,{capture:!0,passive:!0}))}disarmAutoUnlock(){typeof window>"u"||!this.autoUnlockHandler||(window.removeEventListener("pointerdown",this.autoUnlockHandler,{capture:!0}),window.removeEventListener("keydown",this.autoUnlockHandler,{capture:!0}),this.autoUnlockHandler=null,this.autoUnlockArmed=!1)}async unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=4,t.attack.value=.005,t.release.value=.14,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=.95,this.sfxGain=this.ctx.createGain(),this.sfxGain.gain.value=this.sfxVolume,this.musicGain=this.ctx.createGain(),this.musicGain.gain.value=this.musicEnabled?this.musicVolume:0,this.sfxGain.connect(t),this.musicGain.connect(t),t.connect(this.masterGain),this.masterGain.connect(this.ctx.destination)}if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}this.ctx.state==="running"&&(this.disarmAutoUnlock(),this.pendingMusicTrack&&this.startMusicTrackInternal(this.pendingMusicTrack)),this.loadingPromise||(this.loadingPromise=this.preloadAll()),await this.loadingPromise,this.ctx.state==="running"&&this.pendingMusicTrack&&this.startMusicTrackInternal(this.pendingMusicTrack)}async loadMusicBuffer(e){const t=this.musicBuffers.get(e);if(t)return t;if(!this.ctx)return null;const n=this.musicLoadPromises.get(e);if(n)return n;const i=a=>`./${a.replace(/^\/+/,"")}`,s=this.ctx,r=(async()=>{try{const a=await fetch(i(`/audio/music/bgm-${e}.ogg`));if(!a.ok)return null;const c=await a.arrayBuffer(),l=await s.decodeAudioData(c);return this.musicBuffers.set(e,l),l}catch{return null}finally{this.musicLoadPromises.delete(e)}})();return this.musicLoadPromises.set(e,r),r}async preloadAll(){const e=s=>`./${s.replace(/^\/+/,"")}`;try{const s=await fetch(e("/audio/lumina-manifest.json"));if(s.ok){const r=await s.json();for(const a of r.cues||[])this.manifestFiles.set(a.id,a.file)}}catch{}const t=["engine-idle","engine-power","engine-rival","drift-skid","offroad-skid","drift-charge","boost-mini","boost-super","boost-pad","kart-hop","trick-boost","token-coin","item-box","item-roulette","item-ready","rocket-fire","radar-lock","shell-fire","peel-drop","shield-on","emp-thunder","hit-explosion","hit-confirm","kart-bump","countdown-beep","countdown-go","lap-chime","victory-chime","ambience-sunway","ambience-spaceport","ui-focus","ui-select","ui-confirm","ui-cancel","ui-tab"],n=this.pendingMusicTrack??"menu",i=this.loadMusicBuffer(n);for(const s of K_)s!==n&&this.loadMusicBuffer(s);await Promise.all([i,...t.map(async s=>{if(!this.ctx)return;const r=e(this.manifestFiles.get(s)??`/audio/${s}.ogg`);try{const a=await fetch(r);if(!a.ok)return;const c=await a.arrayBuffer(),l=await this.ctx.decodeAudioData(c);this.buffers.set(s,l)}catch{}})])}getLoadedCount(){return this.buffers.size+this.musicBuffers.size}setBinaural(e){this.binaural3D=e;const t=e?"HRTF":"equalpower";for(const n of this.rivalVoices)n.panner&&(n.panner.panningModel=t)}setMusicEnabled(e){this.musicEnabled=e,this.musicGain&&this.ctx&&this.musicGain.gain.setTargetAtTime(e?this.musicVolume:0,this.ctx.currentTime,.08)}setMusicVolume(e){this.musicVolume=Math.max(0,Math.min(1.2,e)),this.musicGain&&this.ctx&&this.musicEnabled&&this.musicGain.gain.setTargetAtTime(this.musicVolume,this.ctx.currentTime,.06)}setSfxVolume(e){this.sfxVolume=Math.max(0,Math.min(1.2,e)),this.sfxGain&&this.ctx&&this.sfxGain.gain.setTargetAtTime(this.sfxVolume,this.ctx.currentTime,.05)}playMusic(e){if(this.pendingMusicTrack=e,e==="menu"&&(this.musicFinalLap=!1),!(this.activeMusicVoice?.track===e&&this.currentMusicTrack===e)){if(!this.ctx||this.ctx.state!=="running"){this.armAutoUnlock();return}this.startMusicTrackInternal(e)}}async startMusicTrackInternal(e){if(!this.ctx||!this.musicGain||this.ctx.state!=="running"||this.activeMusicVoice?.track===e&&this.currentMusicTrack===e)return;const t=await this.loadMusicBuffer(e);if(!t||!this.ctx||!this.musicGain||this.ctx.state!=="running"||this.pendingMusicTrack!==e||this.activeMusicVoice?.track===e&&this.currentMusicTrack===e)return;const n=this.ctx.currentTime,i=this.activeMusicVoice;i&&this.fadeOutAndStopVoice(i,th);const s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0,s.playbackRate.setValueAtTime(this.musicFinalLap&&e!=="menu"?1.07:1,n);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(1,n+th),s.connect(r),r.connect(this.musicGain),s.start(n),this.activeMusicVoice={track:e,source:s,gain:r},this.currentMusicTrack=e}fadeOutAndStopVoice(e,t){if(!this.ctx)return;const n=this.ctx.currentTime;try{e.gain.gain.cancelScheduledValues(n),e.gain.gain.setValueAtTime(Math.max(1e-4,e.gain.gain.value),n),e.gain.gain.linearRampToValueAtTime(1e-4,n+t),e.source.onended=()=>{try{e.source.disconnect(),e.gain.disconnect()}catch{}},e.source.stop(n+t+.05)}catch{try{e.source.disconnect(),e.gain.disconnect()}catch{}}}stopMusic(){this.pendingMusicTrack=null,this.currentMusicTrack=null,this.musicFinalLap=!1,this.activeMusicVoice&&(this.fadeOutAndStopVoice(this.activeMusicVoice,.45),this.activeMusicVoice=null)}setFinalLap(e){if(this.musicFinalLap=e,this.activeMusicVoice&&this.ctx){const t=e&&this.activeMusicVoice.track!=="menu"?1.07:1;this.activeMusicVoice.source.playbackRate.setTargetAtTime(t,this.ctx.currentTime,.18)}}emitCue(e,t){this.lastCueLabel=e,this.onCueCallback&&this.onCueCallback(e,t)}play2D(e,t=.75,n=1,i=.03){if(!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const s=this.buffers.get(e);if(!s)return;const r=this.ctx.createBufferSource();r.buffer=s;const a=i>0?1+(Math.random()*2-1)*i:1;r.playbackRate.value=Math.max(.25,Math.min(4,n*a));const c=this.ctx.createGain();c.gain.value=t,r.connect(c),c.connect(this.sfxGain),r.start(),!e.startsWith("ui-focus")&&!e.startsWith("item-roulette")&&this.emitCue(e,!1)}play3D(e,t,n=.9,i=1,s=10){if(!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const r=this.buffers.get(e);if(!r)return;const a=this.ctx.createBufferSource();a.buffer=r,a.playbackRate.value=Math.max(.25,Math.min(4,i*(.97+Math.random()*.06)));const c=this.ctx.createPanner();c.panningModel=this.binaural3D?"HRTF":"equalpower",c.distanceModel="inverse",c.refDistance=s,c.maxDistance=160,c.rolloffFactor=1.35,c.positionX.value=t.x,c.positionY.value=t.y,c.positionZ.value=t.z;const l=this.ctx.createGain();l.gain.value=n,a.connect(c),c.connect(l),l.connect(this.sfxGain),a.start(),this.emitCue(e,!0)}createLoop(e,t=!1,n=0){if(!this.ctx||!this.sfxGain)return null;const i=this.buffers.get(e);if(!i)return null;const s=this.ctx.createBufferSource();s.buffer=i,s.loop=!0;const r=this.ctx.createGain();r.gain.value=n;let a;return t?(a=this.ctx.createPanner(),a.panningModel=this.binaural3D?"HRTF":"equalpower",a.distanceModel="inverse",a.refDistance=7,a.maxDistance=90,a.rolloffFactor=1.65,s.connect(a),a.connect(r)):s.connect(r),r.connect(this.sfxGain),s.start(0,Math.random()*Math.min(1.2,i.duration*.5)),{source:s,gain:r,panner:a}}startRaceLoops(e){if(this.stopRaceLoops(),this.setFinalLap(!1),this.playMusic(e==="spaceport"?"neon":"world"),!(!this.ctx||this.ctx.state!=="running")){this.engineIdle=this.createLoop("engine-idle",!1,.22),this.enginePower=this.createLoop("engine-power",!1,0),this.driftVoice=this.createLoop("drift-skid",!1,0),this.offroadVoice=this.createLoop("offroad-skid",!1,0),this.ambienceVoice=this.createLoop(e==="spaceport"?"ambience-spaceport":"ambience-sunway",!1,.16),this.rivalVoices=[];for(let t=0;t<3;t++){const n=this.createLoop("engine-rival",!0,0);n&&this.rivalVoices.push(n)}this.loopsRunning=!0}}stopRaceLoops(){this.loopsRunning=!1;const e=t=>{if(t)try{t.source.stop(),t.source.disconnect(),t.gain.disconnect(),t.panner?.disconnect()}catch{}};e(this.engineIdle),e(this.enginePower),e(this.driftVoice),e(this.offroadVoice),e(this.ambienceVoice);for(const t of this.rivalVoices)e(t);this.engineIdle=null,this.enginePower=null,this.driftVoice=null,this.offroadVoice=null,this.ambienceVoice=null,this.rivalVoices=[]}updateRaceAudio(e){if(!this.ctx||!this.loopsRunning||this.ctx.state!=="running")return;const t=this.ctx.currentTime,n=this.ctx.listener;n.positionX&&(n.positionX.setTargetAtTime(e.cameraPos.x,t,.02),n.positionY.setTargetAtTime(e.cameraPos.y,t,.02),n.positionZ.setTargetAtTime(e.cameraPos.z,t,.02),n.forwardX.setTargetAtTime(e.cameraForward.x,t,.02),n.forwardY.setTargetAtTime(e.cameraForward.y,t,.02),n.forwardZ.setTargetAtTime(e.cameraForward.z,t,.02),n.upX.setTargetAtTime(e.cameraUp.x,t,.02),n.upY.setTargetAtTime(e.cameraUp.y,t,.02),n.upZ.setTargetAtTime(e.cameraUp.z,t,.02));const i=Math.max(0,Math.min(1.5,e.playerSpeedRatio)),s=Math.max(i*.85,e.playerThrottle*.55),r=e.isBoosting?.28:0;if(this.engineIdle){const a=Math.max(.05,.24*(1-s*.72));this.engineIdle.gain.gain.setTargetAtTime(a,t,.06),this.engineIdle.source.playbackRate.setTargetAtTime(.88+i*.55,t,.06)}if(this.enginePower){const a=.04+s*.34+(e.isBoosting?.08:0);this.enginePower.gain.gain.setTargetAtTime(a,t,.06),this.enginePower.source.playbackRate.setTargetAtTime(.76+i*.72+r,t,.05)}if(this.driftVoice){const a=e.isDrifting&&!e.isAirborne&&i>.25?.26+Math.min(.14,e.driftCharge*.04):0;this.driftVoice.gain.gain.setTargetAtTime(a,t,.05),this.driftVoice.source.playbackRate.setTargetAtTime(.95+e.driftCharge*.14,t,.06)}if(this.offroadVoice){const a=e.isOffroad&&!e.isAirborne&&i>.18?.34:0;this.offroadVoice.gain.gain.setTargetAtTime(a,t,.06),this.offroadVoice.source.playbackRate.setTargetAtTime(.85+i*.4,t,.06)}for(let a=0;a<this.rivalVoices.length;a++){const c=this.rivalVoices[a],l=e.nearestRivals[a];l&&l.dist<75&&c.panner?(c.panner.positionX.setTargetAtTime(l.pos.x,t,.03),c.panner.positionY.setTargetAtTime(l.pos.y,t,.03),c.panner.positionZ.setTargetAtTime(l.pos.z,t,.03),c.gain.gain.setTargetAtTime(.28,t,.08),c.source.playbackRate.setTargetAtTime(.82+l.speedRatio*.65,t,.08)):c.gain.gain.setTargetAtTime(0,t,.1)}}}const mt={sunway:{id:"sunway",name:"Silicon Sunway GP",subtitle:"5 Biomas Solares · 2.4 km por Volta",themeBadge:"GRAND PRIX SOLAR · 5 ZONAS",description:"Circuito épico de 2.4 km passando pelo Estádio AGI, Praia do Farol, Ponte Open-Gate sobre o mar, Cânion Vermelho com Templo do Nascer do Sol e Túnel de Vidro Data-Center!",zones:["Estádio AGI","Praia do Farol","Ponte Open-Gate","Cânion & Templo","Túnel Silicon"],laps:3,roadWidth:18.5,shoulderWidth:5.5,controlPoints:[[0,1.4,20],[0,1.4,-105],[42,2.2,-210],[148,2,-265],[268,1.6,-248],[355,2.2,-172],[338,6.5,-55],[272,15,20],[325,21.5,118],[395,16.5,218],[362,10,325],[262,11.5,392],[152,14.5,378],[62,10.5,315],[-28,7.5,352],[-125,6,310],[-172,4.2,208],[-132,3.2,108],[-148,2.6,5],[-115,2,-82],[-45,1.6,138]],bankAngles:[],boostPads:[],jumpRamps:[],itemRows:[],coinArcs:[],sky:{top:"#147fe6",mid:"#64c6ff",horizon:"#ffe5b0",fog:"#bae6ff",fogDensity:88e-5,sunColor:"#fff4d2",sunPos:[220,180,-140],hemiSky:"#98deff",hemiGround:"#59a652"},palette:{asphalt:"#3e4859",laneLine:"#ffd84d",curbA:"#ff3b30",curbB:"#ffffff",offroad:"#62b648",water:"#12a9cf",railPost:"#ff7b29",railBar:"#f8fafc"},previewGradient:"linear-gradient(135deg, #0ea5e9 0%, #38bdf8 42%, #f59e0b 100%)"},spaceport:{id:"spaceport",name:"Compute Spaceport",subtitle:"5 Zonas Orbitais · 2.5 km por Volta",themeBadge:"MEGA CIRCUITO NEON · 5 ZONAS",description:"Viaduto orbital de 2.5 km passando pelo Foguete AGI Colossal, o Robô Guardião gigante, Anéis Quânticos Aceleradores, Cânion de Servidores Blackwell e a Reta Estelar!",zones:["Plataforma Foguete","Viaduto do Mech","Anéis Quânticos","Cânion Blackwell","Reta Estelar"],laps:3,roadWidth:18.5,shoulderWidth:5,controlPoints:[],bankAngles:[],boostPads:[],jumpRamps:[],itemRows:[],coinArcs:[],sky:{top:"#09102e",mid:"#3b1d6a",horizon:"#ff6f52",fog:"#261a4c",fogDensity:78e-5,sunColor:"#ffaa6b",sunPos:[-240,105,190],hemiSky:"#8c72ff",hemiGround:"#1a2f4d"},palette:{asphalt:"#243554",laneLine:"#38f8ff",curbA:"#ff6200",curbB:"#fbbf24",offroad:"#1b2640",water:"#0a3354",railPost:"#0ea5e9",railBar:"#ff6b1a"},previewGradient:"linear-gradient(135deg, #1e1b4b 0%, #7c3aed 48%, #f97316 100%)"}};mt.sunway.controlPoints=[[0,1.5,40],[0,1.5,-95],[35,2.2,-210],[140,1.8,-285],[275,1.5,-275],[375,2.5,-185],[380,9.5,-55],[315,18.5,45],[350,23,165],[390,16.5,285],[315,11,385],[195,13.5,415],[75,16,375],[-35,11.5,395],[-155,8,350],[-210,5,240],[-175,3.2,125],[-170,2.8,5],[-115,2,145]];mt.sunway.controlPoints=[[0,1.6,55],[0,1.6,-85],[32,2.2,-210],[135,1.8,-285],[270,1.5,-270],[365,2.4,-175],[385,8.5,-45],[345,18,65],[370,23,185],[345,16.5,305],[245,11,385],[125,13.5,405],[10,15,360],[-95,10.5,380],[-195,7,315],[-220,4.2,195],[-185,3,85],[-135,2.4,210]];mt.sunway.controlPoints=[[0,1.6,75],[0,1.6,-75],[38,2.2,-205],[148,1.8,-285],[285,1.5,-268],[378,2.8,-165],[375,10,-35],[325,19.5,75],[355,23.5,195],[318,15.5,315],[208,11.5,392],[82,14.5,385],[-32,12,338],[-142,8.5,355],[-228,5.2,265],[-210,3.4,145],[-142,2.5,72],[-58,1.8,138]];mt.sunway.controlPoints=[[0,1.6,45],[0,1.6,-95],[45,2.2,-215],[158,1.8,-288],[292,1.5,-262],[382,3,-155],[372,11,-25],[325,20,88],[362,24,208],[315,16,325],[202,11.5,398],[78,14.8,392],[-38,12.2,345],[-150,8.5,362],[-225,5.5,270],[-200,3.4,152],[-118,2.4,128],[-18,1.7,122]];mt.sunway.bankAngles=[0,0,-.14,-.16,-.18,-.2,-.1,.08,-.06,-.15,-.18,-.14,.12,-.18,-.2,-.12,.14,-.08];mt.sunway.boostPads=[{t:.075,offset:0,length:10},{t:.19,offset:-3.2,length:10},{t:.31,offset:2.6,length:10},{t:.44,offset:0,length:11},{t:.58,offset:-3,length:10},{t:.72,offset:3,length:10},{t:.85,offset:0,length:11},{t:.94,offset:0,length:10}];mt.sunway.jumpRamps=[{t:.25,offset:0,width:12.5,power:14},{t:.47,offset:0,width:13.5,power:16},{t:.67,offset:0,width:12,power:14.5},{t:.89,offset:0,width:12.5,power:14}];mt.sunway.itemRows=[{t:.11,count:5},{t:.28,count:5},{t:.41,count:5},{t:.56,count:5},{t:.74,count:5},{t:.91,count:5}];mt.sunway.coinArcs=[{tStart:.03,tEnd:.06,offset:-3.5,count:5},{tStart:.15,tEnd:.18,offset:4,count:5},{tStart:.33,tEnd:.36,offset:-3.8,count:5},{tStart:.49,tEnd:.52,offset:3.5,count:5},{tStart:.62,tEnd:.65,offset:-4,count:5},{tStart:.78,tEnd:.81,offset:3.8,count:5},{tStart:.86,tEnd:.88,offset:0,count:4},{tStart:.95,tEnd:.975,offset:0,count:5}];mt.spaceport.controlPoints=[[0,8,50],[0,8.5,-95],[-52,14.5,-220],[-168,22.5,-285],[-305,29,-245],[-385,33.5,-135],[-365,29,-5],[-395,24.5,125],[-345,21,255],[-235,16.5,355],[-110,14,395],[12,17.5,352],[135,21,365],[225,16,265],[215,11.5,145],[135,10,175],[68,8.8,168],[10,8.2,152]];mt.spaceport.bankAngles=[0,0,.16,.18,.2,.16,.1,-.1,.16,.18,.14,-.12,.18,.2,.16,-.14,.16,.04];mt.spaceport.boostPads=[{t:.065,offset:0,length:11},{t:.18,offset:3,length:10},{t:.3,offset:0,length:11},{t:.42,offset:-2.8,length:11},{t:.56,offset:2.8,length:10},{t:.7,offset:0,length:11},{t:.83,offset:-2.8,length:10},{t:.93,offset:0,length:11}];mt.spaceport.jumpRamps=[{t:.22,offset:0,width:13,power:15.5},{t:.46,offset:0,width:13.5,power:17},{t:.66,offset:0,width:12.5,power:15},{t:.88,offset:0,width:13,power:15.5}];mt.spaceport.itemRows=[{t:.1,count:5},{t:.26,count:5},{t:.4,count:5},{t:.55,count:5},{t:.73,count:5},{t:.9,count:5}];mt.spaceport.coinArcs=[{tStart:.03,tEnd:.055,offset:3.5,count:5},{tStart:.14,tEnd:.17,offset:-3.5,count:5},{tStart:.32,tEnd:.35,offset:3.8,count:5},{tStart:.48,tEnd:.51,offset:-3.6,count:5},{tStart:.61,tEnd:.64,offset:3.6,count:5},{tStart:.76,tEnd:.79,offset:-3.8,count:5},{tStart:.85,tEnd:.87,offset:0,count:4},{tStart:.95,tEnd:.975,offset:0,count:5}];class Z_{spec;curve;samples=[];totalLength;sampleCount=720;constructor(e){this.spec=e;const t=e.controlPoints.map(([s,r,a])=>new S(s,r,a));this.curve=new as(t,!0,"catmullrom",.45),this.totalLength=this.curve.getLength();const n=new S(0,1,0),i=e.bankAngles.length;for(let s=0;s<this.sampleCount;s++){const r=s/this.sampleCount,a=this.curve.getPointAt(r),c=this.curve.getTangentAt(r).normalize(),l=r*i,h=Math.floor(l)%i,d=(h+1)%i,u=l-Math.floor(l),f=u*u*(3-2*u),p=e.bankAngles[h]*(1-f)+e.bankAngles[d]*f,v=new S().crossVectors(c,n).normalize(),m=new S().crossVectors(v,c).normalize(),g=new bn().setFromAxisAngle(c,p),y=v.clone().applyQuaternion(g).normalize(),x=m.clone().applyQuaternion(g).normalize();this.samples.push({t:r,point:a,tangent:c,right:y,up:x,bank:p})}}getFrameAt(e){const t=(e%1+1)%1,n=t*this.sampleCount,i=Math.floor(n)%this.sampleCount,s=(i+1)%this.sampleCount,r=n-Math.floor(n),a=this.samples[i],c=this.samples[s],l=new S().lerpVectors(a.point,c.point,r),h=new S().lerpVectors(a.tangent,c.tangent,r).normalize(),d=new S().lerpVectors(a.right,c.right,r).normalize(),u=new S().lerpVectors(a.up,c.up,r).normalize(),f=a.bank+(c.bank-a.bank)*r;return{t,point:l,tangent:h,right:d,up:u,bank:f}}getWorldPoint(e,t,n=0){const i=this.getFrameAt(e);return i.point.clone().addScaledVector(i.right,t).addScaledVector(i.up,n)}projectPosition(e,t){const n=this.sampleCount;let i=0,s=1/0;if(t!==void 0){const v=Math.floor((t%1+1)%1*n),m=34;for(let g=-m;g<=m;g++){const y=(v+g+n)%n,x=this.samples[y].point,_=e.x-x.x,R=e.z-x.z,C=_*_+R*R;C<s&&(s=C,i=y)}}if(s>1100){s=1/0;for(let v=0;v<n;v++){const m=this.samples[v].point,g=e.x-m.x,y=e.z-m.z,x=g*g+y*y;x<s&&(s=x,i=v)}}const r=this.samples[i],l=new S().subVectors(e,r.point).dot(r.tangent)/this.totalLength,h=((r.t+l)%1+1)%1,d=this.getFrameAt(h),u=new S().subVectors(e,d.point),f=u.dot(d.right),p=u.dot(d.up);return{t:h,lateral:f,heightAbove:p,frame:d,distSq:f*f}}}function Vs(o){return new qe().makeBasis(o.right,o.up,o.tangent.clone().negate())}function J_(o,e,t,n){const i=document.createElement("canvas");i.width=512,i.height=512;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,512,512);for(let l=0;l<4200;l++){const h=Math.random()*512,d=Math.random()*512;s.fillStyle=Math.random()>.5?"rgba(255,255,255,0.055)":"rgba(0,0,0,0.09)",s.fillRect(h,d,2+Math.random()*3,2+Math.random()*6)}s.fillStyle="rgba(0,0,0,0.10)",s.fillRect(108,0,74,512),s.fillRect(330,0,74,512);const r=44,a=64;for(let l=0;l<512;l+=a){const h=l/a%2===0;s.fillStyle=h?t:n,s.fillRect(0,l,r,a),s.fillRect(512-r,l,r,a)}s.fillStyle="rgba(255,255,255,0.9)",s.fillRect(r+4,0,7,512),s.fillRect(512-r-11,0,7,512),s.fillStyle=e;for(let l=14;l<512;l+=64)s.fillRect(249,l,14,34);const c=new Jn(i);return c.wrapS=Wt,c.wrapT=Wt,c.colorSpace=_t,c.anisotropy=8,c}function Q_(){const o=document.createElement("canvas");o.width=256,o.height=512;const e=o.getContext("2d"),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"#ff4500"),t.addColorStop(.5,"#ffbe0b"),t.addColorStop(1,"#ff4500"),e.fillStyle=t,e.fillRect(0,0,256,512),e.strokeStyle="#0f172a",e.lineWidth=18,e.strokeRect(9,9,238,494);for(let i=0;i<4;i++){const s=75+i*115;e.beginPath(),e.moveTo(38,s+48),e.lineTo(128,s-24),e.lineTo(218,s+48),e.lineTo(218,s+82),e.lineTo(128,s+10),e.lineTo(38,s+82),e.closePath(),e.fillStyle=i%2===0?"#ffffff":"#00f5ff",e.fill()}const n=new Jn(o);return n.wrapS=An,n.wrapT=Wt,n.colorSpace=_t,n}function yd(o,e,t,n){const i=document.createElement("canvas");i.width=1024,i.height=256;const s=i.getContext("2d"),r=s.createLinearGradient(0,0,1024,0);r.addColorStop(0,t),r.addColorStop(.5,n),r.addColorStop(1,t),s.fillStyle=r,s.fillRect(0,0,1024,256),s.fillStyle="rgba(255,255,255,0.14)";for(let c=-128;c<1150;c+=64)s.beginPath(),s.moveTo(c,0),s.lineTo(c+28,0),s.lineTo(c-16,256),s.lineTo(c-44,256),s.closePath(),s.fill();s.strokeStyle="#ffffff",s.lineWidth=10,s.strokeRect(10,10,1004,236),s.textAlign="center",s.textBaseline="middle",s.font='900 98px "Fredoka", "Nunito", sans-serif',s.strokeStyle="#0f172a",s.lineWidth=14,s.strokeText(o,512,104),s.fillStyle="#fff9d6",s.fillText(o,512,104),s.font='800 38px "Nunito", sans-serif',s.fillStyle="#ffffff",s.fillText(e,512,192);const a=new Jn(i);return a.colorSpace=_t,a}function ex(){const o=document.createElement("canvas");o.width=512,o.height=128;const e=o.getContext("2d"),t=32;for(let i=0;i<128;i+=t)for(let s=0;s<512;s+=t)e.fillStyle=(s/t+i/t)%2===0?"#ffffff":"#0f172a",e.fillRect(s,i,t,t);const n=new Jn(o);return n.colorSpace=_t,n}function nh(o,e,t,n,i,s=0,r){const a=o.sampleCount,c=[],l=[],h=[],d=[];for(let f=0;f<=a;f++){const p=o.samples[f%a],v=p.point.clone().addScaledVector(p.right,-e).addScaledVector(p.up,n),m=p.point.clone().addScaledVector(p.right,t).addScaledVector(p.up,n);c.push(v.x,v.y,v.z,m.x,m.y,m.z);const g=f/a*i;if(l.push(0,g,1,g),r){const y=r(p.t);h.push(y.r,y.g,y.b,y.r,y.g,y.b)}}for(let f=0;f<a;f++){const p=f*2,v=p+1,m=p+2,g=p+3;d.push(p,v,m,v,g,m)}if(s>0){const f=(a+1)*2;for(let p=0;p<=a;p++){const v=o.samples[p%a],m=v.point.clone().addScaledVector(v.right,-e).addScaledVector(v.up,n-s),g=v.point.clone().addScaledVector(v.right,t).addScaledVector(v.up,n-s);c.push(m.x,m.y,m.z,g.x,g.y,g.z);const y=p/a*i;if(l.push(0,y,1,y),r){const x=r(v.t).clone().multiplyScalar(.65);h.push(x.r,x.g,x.b,x.r,x.g,x.b)}}for(let p=0;p<a;p++){const v=p*2,m=(p+1)*2,g=f+p*2,y=f+(p+1)*2;d.push(v,m,g,m,y,g);const x=p*2+1,_=(p+1)*2+1,R=f+p*2+1,C=f+(p+1)*2+1;d.push(x,R,_,_,R,C)}}const u=new Et;return u.setAttribute("position",new at(c,3)),u.setAttribute("uv",new at(l,2)),r&&u.setAttribute("color",new at(h,3)),u.setIndex(d),u.computeVertexNormals(),u}function tx(o){const e=new Zt(1400,40,28),t=new Pn({side:Gt,depthWrite:!1,uniforms:{topColor:{value:new Le(o.sky.top)},midColor:{value:new Le(o.sky.mid)},horizonColor:{value:new Le(o.sky.horizon)},sunDir:{value:new S(...o.sky.sunPos).normalize()},sunColor:{value:new Le(o.sky.sunColor)},isNight:{value:o.id==="spaceport"?1:0}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      uniform float isNight;
      varying vec3 vWorldPos;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        // Smooth atmospheric horizon blend so ocean-to-sky transition feels lush & painted!
        vec3 col = mix(horizonColor, midColor, smoothstep(0.0, 0.34, h));
        col = mix(col, topColor, smoothstep(0.28, 0.86, h));
        float sunAmt = max(dot(dir, sunDir), 0.0);
        col += sunColor * pow(sunAmt, 18.0) * 0.45;
        col += vec3(1.0, 0.98, 0.88) * pow(sunAmt, 260.0) * 1.1;
        if (isNight > 0.5 && h > 0.25) {
          vec2 uv = dir.xz / max(0.25, dir.y) * 90.0;
          vec2 cell = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = hash(cell);
          float dotStar = smoothstep(0.18, 0.02, length(f)) * step(0.985, rnd) * smoothstep(0.25, 0.58, h);
          col += vec3(0.90, 0.95, 1.0) * dotStar * 1.1;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `});return new $(e,t)}function nx(o){const e=new He,t=new ae({color:o?"#ffd6c4":"#ffffff",emissive:o?"#ff6d50":"#dcf2ff",emissiveIntensity:o?.32:.2,roughness:.9}),n=new Zt(1,14,10);for(let i=0;i<36;i++){const s=new He,r=i/36*Math.PI*2+i%3*.14,a=540+i%5*95,c=155+i%4*32;s.position.set(Math.cos(r)*a+40,c,Math.sin(r)*a+60);const l=5;for(let h=0;h<l;h++){const d=new $(n,t),u=18+(h===2?12:(i*7+h*5)%10);d.scale.set(u*1.5,u*.62,u*1.1),d.position.set((h-2)*19,h===2?7:h%2*3,h%2===0?4:-4),s.add(d)}e.add(s)}return e}class Md{occupied=[];canPlace(e,t,n,i){if(e.projectPosition(t).distSq<n*n)return!1;for(const s of this.occupied){const r=t.x-s.x,a=t.z-s.z,c=i+s.r;if(r*r+a*a<c*c)return!1}return!0}register(e,t){this.occupied.push({x:e.x,z:e.z,r:t})}}function ix(o,e){const t=o.spec,n=new He,i=[],s=[],r=[],a=[],c=[],l=[],h=[];n.add(tx(t));const d=nx(t.id==="spaceport");n.add(d),l.push({obj:d,update:ge=>{d.rotation.y=ge*.0025}});const u=new wn(3200,3200),f=new ae({color:t.palette.water,roughness:.22,metalness:.22,emissive:t.id==="spaceport"?"#092a52":"#0b6885",emissiveIntensity:t.id==="spaceport"?.36:.28}),p=new $(u,f);p.rotation.x=-Math.PI/2,p.position.y=-3.2,p.receiveShadow=!0,n.add(p);const v=t.roadWidth*.5,m=v+t.shoulderWidth,g=J_(t.palette.asphalt,t.palette.laneLine,t.palette.curbA,t.palette.curbB),y=new ae({map:g,roughness:.62,metalness:.08,side:Ht}),x=nh(o,v,v,.06,Math.round(o.totalLength/15),2),_=new $(x,y);_.receiveShadow=!0,n.add(_);const R=(ge,be)=>{for(let N=0;N<be.length-1;N++){const[Ve,Q]=be[N],[ie,J]=be[N+1];if(ge>=Ve&&ge<=ie){const ve=(ge-Ve)/Math.max(1e-4,ie-Ve);return new Le(Q).lerp(new Le(J),ve)}}return new Le(be[0][1])},C=[[0,"#62b648"],[.12,"#62b648"],[.16,"#edd082"],[.33,"#edd082"],[.37,"#94a3b8"],[.52,"#94a3b8"],[.56,"#c86c3a"],[.77,"#c86c3a"],[.81,"#475569"],[.91,"#475569"],[.95,"#62b648"],[1,"#62b648"]],I=[[0,"#223254"],[.2,"#223254"],[.36,"#2b3e6e"],[.54,"#3b2466"],[.78,"#173647"],[.92,"#223254"],[1,"#223254"]],D=new ae({vertexColors:!0,roughness:.82,side:Ht}),T=nh(o,m,m,-.06,80,1.6,ge=>R(ge,t.id==="sunway"?C:I)),M=new $(T,D);M.receiveShadow=!0,n.add(M);const U=new ae({color:t.palette.railPost,roughness:.35,metalness:.3}),G=new ae({color:t.palette.railBar,roughness:.28,metalness:.25,emissive:t.id==="spaceport"?"#ff6200":"#000000",emissiveIntensity:t.id==="spaceport"?.65:0}),W=new ae({color:t.id==="spaceport"?"#1582a3":"#cbd5e1",roughness:.42,metalness:.35}),j=new Ye(.48,1.6,.48),B=new Ye(.36,.46,1),F=new Oe(1.3,1.55,1,10),Y=4;for(let ge=0;ge<o.sampleCount;ge+=Y){const be=o.samples[ge],N=o.samples[(ge+Y)%o.sampleCount];for(const Ve of[-1,1]){const Q=be.point.clone().addScaledVector(be.right,Ve*(m-.25)),ie=N.point.clone().addScaledVector(N.right,Ve*(m-.25)),J=new $(j,U);J.position.copy(Q).addScaledVector(be.up,.74),J.quaternion.setFromUnitVectors(new S(0,1,0),be.up),n.add(J);const ve=new S().addVectors(Q,ie).multiplyScalar(.5).addScaledVector(be.up,.98),te=new $(B,G);te.scale.z=Q.distanceTo(ie)*1.04,te.position.copy(ve),te.lookAt(ie.clone().addScaledVector(N.up,.98)),n.add(te)}if(be.point.y>4.2&&ge%12===0){const Ve=be.point.y+5.5;for(const Q of[-1,1]){const ie=new $(F,W),J=be.point.clone().addScaledVector(be.right,Q*(v*.76));ie.scale.y=Ve,ie.position.set(J.x,J.y-Ve*.5-.8,J.z),n.add(ie)}}}const V=o.getFrameAt(0),Z=new He;Z.position.copy(V.point),Z.quaternion.setFromRotationMatrix(Vs(V));const he=new $(new wn(t.roadWidth-1,4.6),new ae({map:ex(),roughness:.5}));he.rotation.x=-Math.PI/2,he.position.y=.14,Z.add(he);const me=new ae({color:t.id==="sunway"?"#ff462b":"#0284c7",roughness:.28,metalness:.3}),De=new ae({color:"#e2e8f0",roughness:.22,metalness:.75});for(const ge of[-v-2.6,v+2.6]){const be=new $(new Oe(1.25,1.55,14.5,16),me);be.position.set(ge,7.2,0),be.castShadow=!0,Z.add(be);const N=new $(new Oe(1.55,1.45,.75,16),De);N.position.set(ge,14.55,0),Z.add(N);const Ve=new $(new Zt(1.5,16,12),new ae({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:1.5}));Ve.position.set(ge,15.85,0),Z.add(Ve)}const We=yd("AGI RACE",t.name.toUpperCase()+"  •  GRAND PRIX",t.id==="sunway"?"#ff4d2e":"#4f46e5",t.id==="sunway"?"#f59e0b":"#ec4899"),oe=new $(new Ye(t.roadWidth+6.4,4,1.25),new ae({map:We,roughness:.22,emissive:"#ffffff",emissiveMap:We,emissiveIntensity:.4}));oe.position.set(0,12.2,0),oe.castShadow=!0,Z.add(oe);const ue=new $(new Ye(7.6,2.4,1.5),new ae({color:"#1e293b",roughness:.35,metalness:.5}));ue.position.set(0,8.9,.3),Z.add(ue);for(let ge=0;ge<3;ge++){const be=new $(new Dt(.82,.14,10,20),De);be.position.set((ge-1)*2.25,8.9,1.06),Z.add(be);const N=new ae({color:"#334155",emissive:"#1e293b",emissiveIntensity:.4,roughness:.15}),Ve=new $(new Zt(.7,14,10),N);Ve.position.set((ge-1)*2.25,8.9,.98),Z.add(Ve),h.push(N)}n.add(Z);const Te=Q_();c.push(Te);const we=new ae({map:Te,emissive:"#ffaa00",emissiveMap:Te,emissiveIntensity:.95,roughness:.25});for(const ge of t.boostPads){const be=o.getFrameAt(ge.t),N=new $(new wn(5.8,ge.length),we),Ve=be.point.clone().addScaledVector(be.right,ge.offset).addScaledVector(be.up,.16);N.position.copy(Ve),N.quaternion.setFromRotationMatrix(Vs(be)),N.rotateX(-Math.PI/2),n.add(N),r.push({t:ge.t,offset:ge.offset,halfWidth:3.2,halfLength:ge.length*.55,position:Ve})}const Fe=new ae({color:"#ff8800",emissive:"#ff5500",emissiveIntensity:.35,roughness:.32}),it=new ae({color:"#00f5ff",emissive:"#00d9ff",emissiveIntensity:1.5});for(const ge of t.jumpRamps){const be=o.getFrameAt(ge.t),N=new He,Ve=be.point.clone().addScaledVector(be.right,ge.offset).addScaledVector(be.up,.1);N.position.copy(Ve),N.quaternion.setFromRotationMatrix(Vs(be));const Q=new xc;Q.moveTo(-4.5,0),Q.lineTo(4.5,0),Q.lineTo(-4.5,2.3),Q.closePath();const ie=new hr(Q,{depth:ge.width,bevelEnabled:!1});ie.translate(0,0,-ge.width*.5),ie.rotateY(-Math.PI/2);const J=new $(ie,Fe);J.castShadow=!0,N.add(J);const ve=Math.hypot(9,2.3),te=new $(new wn(ge.width*.72,ve*.92),we);te.position.set(0,1.24,0),te.rotation.x=-Math.PI/2+Math.atan2(2.3,9),N.add(te);for(const L of[-ge.width*.48,ge.width*.48]){const w=new $(new Ye(.4,.44,9.2),it);w.position.set(L,1.18,0),w.rotation.x=Math.atan2(2.3,9),N.add(w)}n.add(N),a.push({t:ge.t,offset:ge.offset,halfWidth:ge.width*.55,power:ge.power,position:Ve})}let ke=0;for(const ge of t.itemRows){const be=o.getFrameAt(ge.t);for(let N=0;N<ge.count;N++){const Ve=(N/Math.max(1,ge.count-1)-.5)*(t.roadWidth-6.8),Q=be.point.clone().addScaledVector(be.right,Ve).addScaledVector(be.up,1.55),ie=e.cloneProp("item_box");ie.position.copy(Q),n.add(ie),i.push({id:ke++,mesh:ie,position:Q,active:!0,respawnTimer:0})}}let $e=0;for(const ge of t.coinArcs)for(let be=0;be<ge.count;be++){const N=ge.count>1?be/(ge.count-1):0,Ve=ge.tStart+(ge.tEnd-ge.tStart)*N,Q=o.getFrameAt(Ve),ie=Q.point.clone().addScaledVector(Q.right,ge.offset).addScaledVector(Q.up,1.05),J=e.cloneProp("token_coin");J.position.copy(ie),n.add(J),s.push({id:$e++,mesh:J,position:ie,active:!0,respawnTimer:0})}return t.id==="sunway"?sx(n,o,e,l):ox(n,o,e,l),{group:n,spline:o,itemBoxes:i,coins:s,boostZones:r,rampZones:a,animatedMats:c,animatedProps:l,trafficLights:h}}function Wn(o,e,t,n,i=0,s=0,r=!0,a=0){const c=e.getFrameAt(n),l=c.point.clone().addScaledVector(c.right,i).addScaledVector(c.up,s);return t.position.copy(l),r?(t.quaternion.setFromRotationMatrix(Vs(c)),a!==0&&t.rotateY(a)):t.rotation.y=a,o.add(t),l}function sx(o,e,t,n){const i=new Md,s=new ae({color:"#60b848",roughness:.85}),r=new ae({color:"#f4d689",roughness:.82}),a=new ae({color:"#d8fbff",emissive:"#93e9ff",emissiveIntensity:.25,roughness:.4}),c=new ae({color:"#cc6a39",roughness:.82}),l=[{x:-55,z:55,r:245,y:-1.6,mat:s},{x:245,z:-220,r:198,y:-1.8,mat:r},{x:92,z:452,r:165,y:2.2,mat:c},{x:-118,z:422,r:112,y:.2,mat:c}],h=new $(new Oe(240,268,2.4,42),s);h.position.set(-55,-1.6,55),h.receiveShadow=!0,o.add(h);const d=new $(new Oe(265,282,1.2,42),r);d.position.set(-55,-2.3,55),o.add(d);const u=new $(new Oe(195,218,2.2,38),r);u.position.set(245,-1.8,-220),u.receiveShadow=!0,o.add(u);const f=new $(new Dt(214,2.8,8,48),a);f.rotation.x=Math.PI/2,f.position.set(245,-2.85,-220),o.add(f);const p=new $(new Oe(155,185,11.2,32),c);p.position.set(92,2.2,452),p.receiveShadow=!0,o.add(p);const v=new $(new Oe(102,122,8.6,28),c);v.position.set(-118,.2,422),v.receiveShadow=!0,o.add(v);const m=new $(new Oe(235,260,2.2,32),c);m.position.set(40,-1.7,365),m.receiveShadow=!0,o.add(m);const g=B=>l.some(F=>(B.x-F.x)**2+(B.z-F.z)**2<(F.r-12)**2),y=[[-520,-320,95,68],[640,-420,110,74],[690,240,98,66],[380,720,105,76],[-290,680,96,62],[-560,220,90,58]];for(const[B,F,Y,V]of y){const Z=new $(new Oe(Y*.65,Y,V+16,12),c);Z.position.set(B,V*.5-10,F),o.add(Z);const he=new $(new Oe(Y*.67,Y*.67,4,12),s);he.position.set(B,V-2.5,F),o.add(he)}for(const B of[.005,.048,.96])for(const F of[-1,1]){const Y=e.getFrameAt(B),V=Y.point.clone().addScaledVector(Y.right,F*29.5);if(!i.canPlace(e,V,22,14))continue;const Z=t.cloneProp("stadium_grandstand");Z.scale.setScalar(1.08),Wn(o,e,Z,B,F*29.5,-.5,!0,F>0?Math.PI/2:-Math.PI/2),i.register(V,15)}const x=e.getWorldPoint(.21,-33,-2),_=t.cloneProp("beach_lighthouse");_.scale.setScalar(1.38),_.position.copy(x),_.rotation.y=.4,o.add(_),i.register(x,15);for(const[B,F]of[[.255,38],[.295,-40],[.335,36]]){const Y=e.getWorldPoint(B,F,-1.5);if(!i.canPlace(e,Y,24,10))continue;const V=t.cloneProp("wind_turbine");V.scale.setScalar(1.25),V.position.copy(Y),V.rotation.y=B*10,o.add(V),i.register(Y,11);const Z=V.getObjectByName("Rotor_Hub");Z&&n.push({obj:Z,update:he=>{Z.rotation.y=he*1.45+B*12}})}const R=["#ff3b30","#ffd43b","#00c7be","#ff2d95"];for(let B=0;B<10;B++){const F=.16+B*.017,Y=B%2===0?-1:1,V=e.getWorldPoint(F,Y*21.5,-.6);if(!i.canPlace(e,V,18,4))continue;const Z=new He,he=new $(new Oe(.16,.16,4.2,8),new ae({color:"#f8fafc"}));he.position.y=2.1,Z.add(he);const me=new $(new cs(2.8,1.3,8),new ae({color:R[B%4],roughness:.4}));me.position.y=4.3,Z.add(me),Z.position.copy(V),o.add(Z),i.register(V,4.5)}const C=new ae({color:"#e63b22",roughness:.32,metalness:.25}),I=new ae({color:"#ffe082",roughness:.3,metalness:.55});for(const B of[.41,.5]){const F=new He;for(const Y of[-15.8,15.8]){const V=new $(new Ye(2.6,82,2.6),C);V.position.set(Y,-8,0),V.castShadow=!0,F.add(V)}for(const Y of[18,30]){const V=new $(new Ye(34.2,2.6,2.2),C);V.position.set(0,Y,0),F.add(V)}for(const Y of[-15.8,15.8])for(const V of[-22,-13,13,22]){const Z=new S(Y,29.5,0),he=new S(Y*.94,.4,V),me=new S().subVectors(he,Z),De=new $(new Oe(.22,.22,me.length(),6),I);De.position.copy(Z).addScaledVector(me,.5),De.quaternion.setFromUnitVectors(new S(0,1,0),me.clone().normalize()),F.add(De);const We=new $(new Ye(2,2.2,2.4),C);We.position.copy(he),F.add(We)}Wn(o,e,F,B,0,0,!0,0)}for(const B of[.57,.73]){const F=t.cloneProp("canyon_arch");F.scale.setScalar(1.06);const Y=Wn(o,e,F,B,0,-2.5,!0,0);i.register(Y,14)}for(const[B,F,Y]of[[.62,-31,1.32],[.665,32,1.18],[.705,-32,1.1]]){const V=e.getWorldPoint(B,F,-1);if(!i.canPlace(e,V,23,12))continue;const Z=t.cloneProp("pagoda_temple");Z.scale.setScalar(Y),Z.position.copy(V),Z.rotation.y=B*6,o.add(Z),i.register(V,15)}for(let B=0;B<14;B++){const F=.55+B*.017,Y=B%2===0?-1:1,V=e.getWorldPoint(F,Y*(25+B%3*5),-1.4);if(!i.canPlace(e,V,22,7.5))continue;const Z=t.cloneProp("boulder_cluster");Z.scale.setScalar(.95+B%3*.32),Z.position.copy(V),Z.rotation.y=B*1.1,o.add(Z),i.register(V,8)}const D=new ae({color:"#ffaa1c",emissive:"#ff7700",emissiveIntensity:2,roughness:.25}),T=new ae({color:"#1e293b",roughness:.5}),M=new ae({color:"#c83424",roughness:.45}),U=new ae({color:"#dc2626",roughness:.6});for(const B of[.6,.635,.675,.71]){const F=new He;for(const he of[-14.8,14.8]){const me=new $(new Oe(.3,.36,12.2,8),M);me.position.set(he,6,0),F.add(me);const De=new $(new Ye(.75,.75,.75),new ae({color:"#fbbf24",roughness:.3}));De.position.set(he,12.2,0),F.add(De)}const Y=[];for(let he=0;he<=20;he++){const me=he/20,De=-14.8+me*29.6,We=Math.sin(me*Math.PI)*-2.2;Y.push(new S(De,11.8+We,0))}const V=new as(Y),Z=new $(new dr(V,24,.14,6,!1),U);F.add(Z);for(let he=0;he<9;he++){const me=(he+1)/10,De=V.getPoint(me),We=new $(new Oe(.05,.05,.9,6),T);We.position.set(De.x,De.y-.45,0),F.add(We);const oe=new $(new Zt(.72,12,8),D);oe.scale.set(.85,1.3,.85),oe.position.set(De.x,De.y-1.55,0),F.add(oe);const ue=new $(new Oe(.42,.46,.22,10),T);ue.position.set(De.x,De.y-.82,0),F.add(ue);const Te=new $(new Oe(.42,.36,.22,10),T);Te.position.set(De.x,De.y-2.3,0),F.add(Te)}Wn(o,e,F,B,0,0,!0,0)}for(let B=0;B<7;B++){const F=.812+B*.0072,Y=t.cloneProp("glass_tunnel_arch");Y.scale.setScalar(1),Wn(o,e,Y,F,0,0,!0,0)}for(const[B,F,Y,V]of[[.09,-36,1.35,"gpu_tower"],[.12,36,1.25,"server_monolith"],[.8,-34,1.35,"gpu_tower"],[.84,34,1.25,"server_monolith"],[.885,-35,1.3,"server_monolith"],[.92,35,1.25,"gpu_tower"]]){const Z=e.getWorldPoint(B,F,-1.8);if(!i.canPlace(e,Z,25,12))continue;const he=t.cloneProp(V);he.scale.setScalar(Y),he.position.copy(Z),he.rotation.y=B*8,o.add(he),i.register(Z,13)}for(let B=0;B<e.sampleCount;B+=10){const F=e.samples[B];if(!(F.t>.35&&F.t<.54)&&!(F.t>.8&&F.t<.9))for(const Y of[-1,1]){if((B+(Y>0?1:0))%2!==0)continue;const V=21+B*11%15,Z=F.point.clone().addScaledVector(F.right,Y*V);if(!g(Z)||!i.canPlace(e,Z,18.5,5.2))continue;const he=F.t>=.14&&F.t<=.35,me=t.cloneProp(he?"palm_tree":"autumn_tree");me.position.set(Z.x,Math.max(-1.2,F.point.y-1.5),Z.z),me.scale.setScalar(1+B*7%5*.14),me.rotation.y=B*1.37%(Math.PI*2),o.add(me),i.register(Z,5.5)}}const G=new He,W=new $(new Zt(12,20,14),new ae({color:"#ffffff",roughness:.25}));W.scale.set(1,.85,2.4),G.add(W);const j=new $(new Oe(10.2,10.2,5.2,20),new ae({color:"#10b981",emissive:"#059669",emissiveIntensity:.45}));j.rotation.x=Math.PI/2,G.add(j),o.add(G),n.push({obj:G,update:B=>{const F=B*.065;G.position.set(110+Math.cos(F)*210,82+Math.sin(B*.6)*4,65+Math.sin(F)*195),G.rotation.y=-F}})}function ox(o,e,t,n){const i=new Md,s=new ae({color:"#171f3d",emissive:"#1e1b4b",emissiveIntensity:.55,roughness:.5}),r=new ae({color:"#38bdf8",emissive:"#00e5ff",emissiveIntensity:1.8}),a=new ae({color:"#fb923c",emissive:"#ff6a00",emissiveIntensity:1.7});for(let M=0;M<32;M++){const U=M/32*Math.PI*2,G=620+M%4*55,W=48+M*19%85,j=18+M%3*8,B=-80+Math.cos(U)*G,F=50+Math.sin(U)*G,Y=new $(new Ye(j,W,j),s);Y.position.set(B,W*.5-4,F),o.add(Y);const V=new $(new Ye(j+1,2.5,j+1),M%2===0?r:a);V.position.set(B,W-8,F),o.add(V)}const c=new ae({color:"#1c2b4f",roughness:.45,metalness:.4}),l=new ae({color:"#ff6a00",emissive:"#ff5500",emissiveIntensity:1.6}),h=[[-72,-108,62],[-235,-245,58],[-395,65,52],[-145,365,60],[185,245,55]];for(const[M,U,G]of h){const W=new $(new Oe(G,G*1.12,8,18),c);W.position.set(M,-.5,U),o.add(W);const j=new $(new Dt(G*.98,.85,8,28),l);j.rotation.x=Math.PI/2,j.position.set(M,3.6,U),o.add(j)}const d=new S(-72,2.5,-108),u=t.cloneProp("agi_rocket");u.position.copy(d),u.scale.setScalar(2.75),o.add(u),i.register(d,26);const f=new es("#ff9a3c",2400,190,1.35);f.position.set(-42,60,-90),o.add(f);const p=new $(new Oe(9,14,7,16),new ae({color:"#ff9500",emissive:"#ff6a00",emissiveIntensity:2.8,transparent:!0,opacity:.85}));p.position.set(-72,5.2,-108),o.add(p),n.push({obj:p,update:M=>{p.scale.set(1+Math.sin(M*15)*.1,1+Math.cos(M*19)*.15,1+Math.sin(M*15)*.1)}});const v=t.cloneProp("spaceport_mech");v.scale.setScalar(1.75);const m=Wn(o,e,v,.235,38,-8,!0,Math.PI*.78);i.register(m,24);const g=new es("#38bdf8",2200,160,1.35);g.position.copy(m).add(new S(0,44,0)),o.add(g);const y=m.y;n.push({obj:v,update:M=>{v.position.y=y+Math.sin(M*2.2)*.65}});for(let M=0;M<7;M++){const U=.37+M*.024,G=t.cloneProp("quantum_ring_gate");G.scale.setScalar(1),Wn(o,e,G,U,0,0,!0,0)}const x=new ae({color:"#00f5ff",emissive:"#00e5ff",emissiveIntensity:2.5}),_=new ae({color:"#76b900",emissive:"#76b900",emissiveIntensity:2.2});for(let M=0;M<6;M++){const U=.57+M*.036;for(const F of[-1,1]){const Y=e.getWorldPoint(U,F*34,-12);if(!i.canPlace(e,Y,26,13))continue;const V=(M+(F>0?1:0))%2===0?"server_monolith":"gpu_tower",Z=t.cloneProp(V);Z.scale.setScalar(1.45+M%2*.15),Z.position.copy(Y),Z.rotation.y=U*8,o.add(Z),i.register(Y,14)}const G=new He,W=new ae({color:"#1e293b",roughness:.35,metalness:.6});for(const F of[-15.8,15.8]){const Y=new $(new Ye(1.5,22,1.5),W);Y.position.set(F,7.5,0),G.add(Y)}const j=new $(new Ye(33.2,.75,.8),M%2===0?x:_);j.position.set(0,15.6,0),G.add(j);const B=new $(new Ye(33.2,.5,.5),M%2===0?_:x);B.position.set(0,17.2,0),G.add(B),Wn(o,e,G,U,0,0,!0,0)}for(let M=0;M<8;M++){const U=.16+M*.105,G=M%2===0?-1:1,W=e.getWorldPoint(U,G*52,15+M%3*7);if(!i.canPlace(e,W,36,15))continue;const j=t.cloneProp("floating_crystal_island");j.scale.setScalar(1.45+M%3*.45),j.position.copy(W),o.add(j),i.register(W,16);const B=W.y;n.push({obj:j,update:F=>{j.position.y=B+Math.sin(F*1.1+M*1.4)*2.4,j.rotation.y=F*.18+M}})}const R=new ae({color:"#f43f5e",emissive:"#6e1424",emissiveIntensity:.55,roughness:.3,metalness:.35}),C=new ae({color:"#00f5ff",emissive:"#00e5ff",emissiveIntensity:2.5}),I=new ae({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:2.2});for(const M of[.08,.16,.28,.33,.8,.87,.94]){const U=new He;for(const j of[-15.8,15.8]){const B=new $(new Ye(1.6,15.5,1.6),R);B.position.set(j,7.2,0),U.add(B)}const G=new $(new Ye(33.2,1.6,1.6),R);G.position.set(0,14.5,0),U.add(G);const W=new $(new Ye(29.2,.55,.55),M%.16>.08?C:I);W.position.set(0,13.3,0),U.add(W),Wn(o,e,U,M,0,0,!0,0)}const D=[{t:.11,side:1,title:"100T PARAMS",sub:"COMPUTE SPACEPORT GP",c1:"#1e1b4b",c2:"#06b6d4"},{t:.3,side:-1,title:"AGI GUARDIAN",sub:"TURBO VIADUCT ZONE",c1:"#1d4ed8",c2:"#f97316"},{t:.62,side:1,title:"RTX BOOSTERS",sub:"BLACKWELL CANYON",c1:"#14532d",c2:"#76b900"},{t:.835,side:1,title:"SHIP IT!!",sub:"STARLIGHT HYPER-LANE",c1:"#312e81",c2:"#ec4899"},{t:.885,side:-1,title:"AGI SINGULARITY",sub:"FINAL BOOST STRAIGHT",c1:"#7c2d12",c2:"#f59e0b"}],T=new ae({color:"#334155",roughness:.4,metalness:.6});for(const M of D){const U=e.getFrameAt(M.t),G=U.point.clone().addScaledVector(U.right,M.side*24);if(!i.canPlace(e,G,21,9))continue;const W=new He,j=yd(M.title,M.sub,M.c1,M.c2),B=new $(new Ye(21,6.2,1),new ae({map:j,emissive:"#ffffff",emissiveMap:j,emissiveIntensity:.78,roughness:.2}));B.position.set(0,12,0),W.add(B);for(const F of[-7.5,7.5]){const Y=new $(new Oe(.62,.82,34,8),T);Y.position.set(F,-5,-.95),W.add(Y)}W.position.copy(G),W.quaternion.setFromRotationMatrix(Vs(U)),W.rotateY(M.side>0?-.35:.35),o.add(W),i.register(G,10)}}const or={overclock:{id:"overclock",name:"GPU Overclock",shortDesc:"Explosão de Turbo instantâneo!",emoji:"⚡",color:"#76b900",glow:"#a3e635",charges:1},triple_overclock:{id:"triple_overclock",name:"3x Tensor Turbo",shortDesc:"Três cargas seguidas de super velocidade!",emoji:"🔥",color:"#f97316",glow:"#fde047",charges:3},rlhf_missile:{id:"rlhf_missile",name:"Míssil RLHF",shortDesc:"Persegue automaticamente o piloto à frente!",emoji:"🚀",color:"#ef4444",glow:"#fb7185",charges:1},glitch_peel:{id:"glitch_peel",name:"Alucinação 404",shortDesc:"Solta uma armadilha glitch atrás do kart!",emoji:"🍌",color:"#eab308",glow:"#f472b6",charges:1},token_shell:{id:"token_shell",name:"Token Ricochete",shortDesc:"Disparo veloz que ricocheteia nas barreiras!",emoji:"💠",color:"#06b6d4",glow:"#67e8f9",charges:1},alignment_shield:{id:"alignment_shield",name:"Escudo Constitucional",shortDesc:"Invencível + velocidade extra + empurra rivais!",emoji:"🛡️",color:"#38bdf8",glow:"#fbbf24",charges:1},context_emp:{id:"context_emp",name:"EMP de Contexto",shortDesc:"Raio global que trava todos os rivais à frente!",emoji:"⛈️",color:"#a855f7",glow:"#38bdf8",charges:1}};function rx(o,e){const t=(o-1)/Math.max(1,e-1),n=Math.random();return t<.25?n<.34?"glitch_peel":n<.62?"token_shell":n<.84?"overclock":"alignment_shield":t<.65?n<.28?"rlhf_missile":n<.5?"overclock":n<.68?"token_shell":n<.82?"glitch_peel":n<.94?"alignment_shield":"triple_overclock":n<.34?"triple_overclock":n<.6?"alignment_shield":n<.82?"rlhf_missile":"context_emp"}function Ki(o){const e={wheelFL:null,wheelFR:null,wheelRL:null,wheelRR:null,steerWheel:null,driverBody:null,driverHead:null,armL:null,armR:null,specialProp:null,fans:[]};return o.traverse(t=>{t.name==="Wheel_FL"?e.wheelFL=t:t.name==="Wheel_FR"?e.wheelFR=t:t.name==="Wheel_RL"?e.wheelRL=t:t.name==="Wheel_RR"?e.wheelRR=t:t.name==="Steer_Wheel"?e.steerWheel=t:t.name==="Driver_Body"?e.driverBody=t:t.name==="Driver_Head"?e.driverHead=t:t.name==="Arm_L"?e.armL=t:t.name==="Arm_R"?e.armR=t:t.name==="Special_Prop"?e.specialProp=t:t.name.startsWith("Special_Fan_")&&e.fans.push(t)}),e}class ra{profile;isPlayer;root;visualPivot;model;rig;cc;shieldBubble;driftGlowL;driftGlowR;pos=new S;heading=0;speed=0;velY=0;heightOffset=0;isAirborne=!1;isOffroad=!1;isDrifting=!1;driftDir=0;driftTime=0;driftTier=0;ctrBoostGauge=0;ctrComboCount=0;boostTimer=0;boostStrength=0;trickArmed=!1;trickSpin=0;slipstreamTime=0;celebrateTimer=0;spinOutTimer=0;shrinkTimer=0;shieldTimer=0;invulnTimer=0;tokens=0;heldItem=null;itemCharges=0;rouletteTimer=0;rouletteDisplay="overclock";trackT=0;prevTrackT=0;lap=1;totalProgress=0;rank=1;finished=!1;finishTime=0;lapStartTime=0;bestLapTime=1/0;driftBoostsLanded=0;wrongWay=!1;maxSpeedBase;accelBase;handlingBase;driftChargeMult;visualDriftYaw=0;visualRoll=0;visualPitch=0;wheelSpin=0;steerVisual=0;hopSquash=0;exhaustTimer=0;animTime=0;aiPreferredOffset;aiOffsetChangeTimer=1.6;aiBasePace;aiCurrentPaceMult=1;aiItemDelay=2.2;aiCornerBoostCooldown=0;aiTier;constructor(e,t,n,i,s){this.profile=e,this.isPlayer=n,this.cc=i,this.model=t,this.root=new He,this.visualPivot=new He,this.root.add(this.visualPivot),this.visualPivot.add(this.model),this.rig=Ki(this.model),this.shieldBubble=new $(new Zt(1.75,18,14),new ae({color:"#38bdf8",emissive:"#fbbf24",emissiveIntensity:.9,transparent:!0,opacity:.34})),this.shieldBubble.position.y=.85,this.shieldBubble.visible=!1,this.visualPivot.add(this.shieldBubble);const r=new jn(.28,0),a=new an({color:"#38bdf8",transparent:!0,opacity:.92});this.driftGlowL=new $(r,a),this.driftGlowR=new $(r,a.clone()),this.driftGlowL.position.set(-.78,.25,-1),this.driftGlowR.position.set(.78,.25,-1),this.driftGlowL.visible=!1,this.driftGlowR.visible=!1,this.visualPivot.add(this.driftGlowL,this.driftGlowR);const c=i===50?.86:i===100?1:1.14;this.maxSpeedBase=(44+e.stats.speed*.45)*c,this.accelBase=(25.5+e.stats.accel*.75)*c,this.handlingBase=2.08+e.stats.handling*.08,this.driftChargeMult=.9+e.stats.drift*.028,this.aiPreferredOffset=(s%5-2)*2.5,s<=2?(this.aiTier="ace",this.aiBasePace=i===150?1.065:i===100?1.015:.945):s<=6?(this.aiTier="mid",this.aiBasePace=i===150?1.02:i===100?.975:.905):(this.aiTier="pack",this.aiBasePace=i===150?.98:i===100?.94:.87)}placeOnGrid(e,t){const n=Math.floor(t/2),i=t%2===0?-3.6:3.6,s=-((n*5.8+6.5)/e.totalLength),r=(s%1+1)%1,a=e.getFrameAt(r);this.pos.copy(a.point).addScaledVector(a.right,i),this.heading=Math.atan2(a.tangent.x,a.tangent.z),this.trackT=r,this.prevTrackT=r,this.lap=1,this.totalProgress=s,this.speed=0,this.velY=0,this.heightOffset=0,this.syncTransform(a)}giveRandomItem(e){if(this.heldItem||this.rouletteTimer>0)return;this.rouletteTimer=this.isPlayer?1.25:.6;const t=rx(this.rank,e);this.rouletteDisplay=t,this.heldItem=t,this.itemCharges=or[t].charges}triggerBoost(e,t,n,i){this.boostTimer=Math.max(this.boostTimer,e),this.boostStrength=Math.max(this.boostStrength,t),this.speed=Math.max(this.speed,this.getEffectiveMaxSpeed()+t*.65),(i===1||i===2||i===3)&&this.driftBoostsLanded++,(i==="trick"||i===3)&&(this.celebrateTimer=.85),n.onBoost(this,i)}applyHit(e,t=1.15){return this.shieldTimer>0||this.invulnTimer>0?!1:(e==="emp"?(this.shrinkTimer=4,this.spinOutTimer=.65,this.speed*=.48):(this.spinOutTimer=t,this.speed*=.28,this.tokens=Math.max(0,this.tokens-2)),this.isDrifting=!1,this.driftTier=0,this.driftTime=0,this.ctrBoostGauge=0,this.invulnTimer=1.65,!0)}getEffectiveMaxSpeed(){const e=1+Math.min(10,this.tokens)*.01,t=this.shrinkTimer>0?.76:1,n=this.shieldTimer>0?1.12:1,i=this.isOffroad&&this.boostTimer<=0&&this.shieldTimer<=0?.66:1,s=this.isPlayer?1:this.aiCurrentPaceMult;return this.maxSpeedBase*e*t*n*i*s}getForwardVector(){return new S(Math.sin(this.heading),0,Math.cos(this.heading))}update(e,t,n,i,s,r,a,c){if(this.animTime+=e,this.boostTimer>0&&(this.boostTimer=Math.max(0,this.boostTimer-e),this.boostTimer===0&&(this.boostStrength=0)),this.spinOutTimer>0&&(this.spinOutTimer=Math.max(0,this.spinOutTimer-e)),this.shrinkTimer>0&&(this.shrinkTimer=Math.max(0,this.shrinkTimer-e)),this.shieldTimer>0&&(this.shieldTimer=Math.max(0,this.shieldTimer-e)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.hopSquash>0&&(this.hopSquash=Math.max(0,this.hopSquash-e*5.5)),this.celebrateTimer>0&&(this.celebrateTimer=Math.max(0,this.celebrateTimer-e)),this.aiCornerBoostCooldown>0&&(this.aiCornerBoostCooldown-=e),this.rouletteTimer>0){this.rouletteTimer=Math.max(0,this.rouletteTimer-e);const _=Object.keys(or);this.rouletteTimer>0?this.rouletteDisplay=_[Math.floor(t*16)%_.length]:this.heldItem&&(this.rouletteDisplay=this.heldItem)}const l=s.projectPosition(this.pos,this.trackT);if(!n){const _=this.isPlayer&&i?.accel;this.syncTransform(l.frame),this.updateVisuals(e,0,a,!!_);return}const h=this.isPlayer&&!this.finished&&i?i:this.computeAIControls(e,s,l,r,c);h.resetJustPressed&&this.isPlayer&&(this.pos.copy(l.frame.point),this.heading=Math.atan2(l.frame.tangent.x,l.frame.tangent.z),this.speed=14,this.heightOffset=.5,this.velY=0,this.isDrifting=!1);const d=(h.left?1:0)-(h.right?1:0);if(h.useItemJustPressed&&this.heldItem&&this.rouletteTimer<=0&&this.spinOutTimer<=0){const _=this.heldItem;this.itemCharges--,this.itemCharges<=0&&(this.heldItem=null),c.onFireItem(this,_)}if(h.driftJustPressed&&this.spinOutTimer<=0&&(this.isAirborne&&this.trickArmed?(this.trickArmed=!1,this.trickSpin=Math.PI*2,this.triggerBoost(1.1,13.5,c,"trick")):this.isAirborne||(this.velY=6.2,this.isAirborne=!0,this.hopSquash=1,c.onHop(this),this.speed>18&&Math.abs(d)>.1&&(this.isDrifting=!0,this.driftDir=d>0?1:-1,this.driftTime=0,this.driftTier=0,this.ctrBoostGauge=0,this.ctrComboCount=0))),this.isDrifting){if(!h.drift||this.speed<13||this.spinOutTimer>0)this.driftTier===3?this.triggerBoost(1.55,14.5,c,3):this.driftTier===2?this.triggerBoost(1.05,11,c,2):this.driftTier===1&&this.triggerBoost(.65,8,c,1),this.isDrifting=!1,this.driftTier=0,this.driftTime=0,this.ctrBoostGauge=0;else if(!this.isAirborne){const _=d*this.driftDir>0?1.32:.72;this.driftTime+=e*this.driftChargeMult*_,this.ctrBoostGauge=Math.min(1,this.ctrBoostGauge+e*.78*_);const R=this.driftTier;let C=0;if(this.driftTime>=2.2?C=3:this.driftTime>=1.25?C=2:this.driftTime>=.5&&(C=1),this.driftTier=C,C>R&&C!==0&&c.onDriftTierUp(this,C),h.ctrBoostJustPressed&&this.ctrBoostGauge>=.68&&this.ctrComboCount<3){this.ctrComboCount++;const I=Math.min(3,this.ctrComboCount);this.triggerBoost(.85+I*.28,9.5+I*2.2,c,I),this.ctrBoostGauge=.08}}}else h.drift&&!this.isAirborne&&this.speed>18&&Math.abs(d)>.1&&this.spinOutTimer<=0&&(this.isDrifting=!0,this.driftDir=d>0?1:-1,this.driftTime=0,this.driftTier=0,this.ctrBoostGauge=0);if(this.speed>26&&this.spinOutTimer<=0){let _=!1;const R=this.getForwardVector();for(const C of r){if(C===this)continue;const I=new S().subVectors(C.pos,this.pos),D=I.length();if(D>4&&D<17&&I.normalize().dot(R)>.92){_=!0;break}}_?(this.slipstreamTime+=e,this.slipstreamTime>=1.25&&(this.slipstreamTime=0,this.triggerBoost(.95,11,c,2))):this.slipstreamTime=Math.max(0,this.slipstreamTime-e*1.5)}const u=this.getEffectiveMaxSpeed()+(this.boostTimer>0?this.boostStrength:0);if(this.spinOutTimer>0)this.speed=Math.max(0,this.speed-28*e);else if(h.accel){const _=this.boostTimer>0?2.05:1,R=!this.isPlayer&&this.aiCurrentPaceMult>1.05?1.3:1;this.speed<u?this.speed=Math.min(u,this.speed+this.accelBase*_*R*e):this.speed=Math.max(u,this.speed-14.5*e)}else h.brake?this.speed=Math.max(-12,this.speed-36*e):this.speed>0?this.speed=Math.max(0,this.speed-13.5*e):this.speed=Math.min(0,this.speed+18*e);if(this.spinOutTimer<=0&&Math.abs(this.speed)>.5){const _=Math.min(1,Math.abs(this.speed)/14),R=this.speed>=0?1:-1;if(this.isDrifting){const C=this.driftDir*1.24+d*1.18;this.heading+=C*this.handlingBase*.58*e}else this.heading+=d*this.handlingBase*_*R*e}const f=new S(Math.sin(this.heading),0,Math.cos(this.heading));if(this.isDrifting){const _=new S(Math.cos(this.heading),0,-Math.sin(this.heading));f.addScaledVector(_,-this.driftDir*.16).normalize()}this.pos.x+=f.x*this.speed*e,this.pos.z+=f.z*this.speed*e,(this.isAirborne||this.heightOffset>.001)&&(this.velY-=26.5*e,this.heightOffset+=this.velY*e,this.heightOffset<=0&&(this.heightOffset=0,this.velY=0,this.isAirborne=!1,this.trickArmed=!1,this.hopSquash=.78));const p=s.projectPosition(this.pos,this.trackT),v=s.spec.roadWidth*.5,m=v+s.spec.shoulderWidth-1.75;if(this.isOffroad=Math.abs(p.lateral)>v+.45,Math.abs(p.lateral)>m){const _=Math.sign(p.lateral),R=p.frame.point.clone().addScaledVector(p.frame.right,_*m);this.pos.x=R.x,this.pos.z=R.z,this.speed*=this.isPlayer?.85:.94;const C=Math.atan2(p.frame.tangent.x,p.frame.tangent.z),I=Math.atan2(Math.sin(C-this.heading),Math.cos(C-this.heading));this.heading+=I*.4,c.onWallBonk(this)}const g=p.frame.point.y+p.frame.right.y*Math.max(-m,Math.min(m,p.lateral));this.pos.y=g+this.heightOffset,this.wrongWay=this.getForwardVector().dot(p.frame.tangent)<-.35&&this.speed>6;let y=p.t-this.trackT;y<-.5&&(y+=1),y>.5&&(y-=1),this.totalProgress+=y,this.prevTrackT=this.trackT,this.trackT=p.t;const x=Math.floor(this.totalProgress)+1;if(x>this.lap&&!this.finished){const _=t-this.lapStartTime;this.lap>=1&&_>12&&(this.bestLapTime=Math.min(this.bestLapTime,_)),this.lapStartTime=t,this.lap=x,this.lap>s.spec.laps?(this.finished=!0,this.finishTime=t,this.lap=s.spec.laps,this.celebrateTimer=99,c.onFinish(this)):c.onLapComplete(this,this.lap)}this.syncTransform(p.frame),this.updateVisuals(e,d,a,!1)}computeAIControls(e,t,n,i,s){const r=i.find(I=>I.isPlayer);let a=this.aiBasePace;if(r&&!r.finished&&!this.finished){const I=this.totalProgress-r.totalProgress,D=this.cc===150?.08:this.cc===100?.03:-.05;if(I<-.015){const T=Math.min(.18,-I),M=this.aiTier==="ace"?1.55:this.aiTier==="mid"?1.25:.95;a=this.aiBasePace+T*1.45*M+Math.max(0,D),a=Math.min(this.cc===150?1.28:this.cc===100?1.2:1.07,a)}else I>.085&&(a=Math.max(.86,this.aiBasePace-(I-.085)*.65))}if(this.aiCurrentPaceMult+=(a-this.aiCurrentPaceMult)*Math.min(1,e*3),this.aiOffsetChangeTimer-=e,this.aiOffsetChangeTimer<=0){this.aiOffsetChangeTimer=1.6+Math.random()*2.2;const I=t.spec.roadWidth*.5-2.8;this.aiPreferredOffset=(Math.random()*2-1)*I}let c=this.aiPreferredOffset;for(const I of t.spec.boostPads){let D=I.t-n.t;if(D<-.5&&(D+=1),D>.005&&D<.045){c=I.offset;break}}const l=(n.t+.022)%1,h=(n.t+.052)%1,d=t.getWorldPoint(l,c,0),u=t.getWorldPoint(h,c,0),f=new S().subVectors(d,this.pos),p=Math.atan2(f.x,f.z),v=Math.atan2(Math.sin(p-this.heading),Math.cos(p-this.heading)),m=new S().subVectors(u,d),g=Math.atan2(m.x,m.z),y=Math.abs(Math.atan2(Math.sin(g-p),Math.cos(g-p))),x=v>.07,_=v<-.07,R=y>.28&&this.speed>26&&Math.abs(v)>.16;!R&&this.isDrifting&&this.driftTier>=1&&this.aiCornerBoostCooldown<=0&&(this.aiCornerBoostCooldown=2.5,this.aiTier==="ace"&&this.triggerBoost(.75,8.5,s,1));let C=!1;return this.heldItem&&this.rouletteTimer<=0&&(this.aiItemDelay-=e,this.aiItemDelay<=0&&(C=!0,this.aiItemDelay=1.8+Math.random()*2.2)),{accel:!0,brake:!1,left:x,right:_,drift:R,driftJustPressed:R&&!this.isDrifting,ctrBoostJustPressed:!1,useItemJustPressed:C,resetJustPressed:!1}}syncTransform(e){this.root.position.copy(this.pos);const t=new S(Math.sin(this.heading),0,Math.cos(this.heading)),n=this.isAirborne?new S(0,1,0):e.up,i=new S().crossVectors(n,t).normalize(),s=new S().crossVectors(i,n).normalize(),r=new qe().makeBasis(i,n,s),a=new bn().setFromRotationMatrix(r);this.root.quaternion.slerp(a,.26)}updateVisuals(e,t,n,i){const s=this.animTime,r=this.isDrifting?this.driftDir*.4:0;this.visualDriftYaw+=(r-this.visualDriftYaw)*Math.min(1,e*11);const a=(this.isDrifting?-this.driftDir*.16:-t*.09)*Math.min(1,this.speed/28);this.visualRoll+=(a-this.visualRoll)*Math.min(1,e*10);const c=this.boostTimer>0?-.1:this.isAirborne?-this.velY*.018:i?-.04:0;this.visualPitch+=(c-this.visualPitch)*Math.min(1,e*9),this.trickSpin>0&&(this.trickSpin=Math.max(0,this.trickSpin-e*10.5));const l=this.spinOutTimer>0?this.spinOutTimer*Math.PI*6:0;this.visualPivot.rotation.set(this.visualPitch,this.visualDriftYaw+l+this.trickSpin,this.visualRoll);const h=Math.sin(s*(i?36:16))*(i?.025:.008),d=this.shrinkTimer>0?.56:1,u=Math.sin(this.hopSquash*Math.PI)*.16;if(this.visualPivot.scale.set(d*(1+u*.6),d*(1-u+h),d*(1+u*.4)),this.wheelSpin+=(i?14:this.speed)*e*2.4,this.steerVisual+=(t*.44-this.steerVisual)*Math.min(1,e*14),this.rig.wheelFL&&(this.rig.wheelFL.rotation.x=this.wheelSpin,this.rig.wheelFL.rotation.y=this.steerVisual),this.rig.wheelFR&&(this.rig.wheelFR.rotation.x=this.wheelSpin,this.rig.wheelFR.rotation.y=this.steerVisual),this.rig.wheelRL&&(this.rig.wheelRL.rotation.x=this.wheelSpin),this.rig.wheelRR&&(this.rig.wheelRR.rotation.x=this.wheelSpin),this.rig.steerWheel&&(this.rig.steerWheel.rotation.z=this.steerVisual*1.4),this.rig.driverBody){const v=(this.isDrifting?-this.driftDir*.24:-t*.14)*Math.min(1,this.speed/25);this.rig.driverBody.rotation.y=v,this.rig.driverBody.rotation.x=this.boostTimer>0?.16:Math.sin(s*7)*.03}if(this.rig.driverHead&&(this.spinOutTimer>0?this.rig.driverHead.rotation.y=Math.sin(s*28)*.45:this.celebrateTimer>0?(this.rig.driverHead.rotation.x=Math.sin(s*14)*.22,this.rig.driverHead.rotation.y=Math.sin(s*7)*.28):(this.rig.driverHead.rotation.y=this.steerVisual*.72,this.rig.driverHead.rotation.x=this.boostTimer>0?-.15:Math.sin(s*9)*.04)),this.rig.armL&&this.rig.armR)if(this.celebrateTimer>0){const v=Math.sin(s*16)*.35;this.rig.armL.rotation.x=-1.65+v,this.rig.armR.rotation.x=-1.65-v}else this.rig.armL.rotation.x=-this.steerVisual*.22,this.rig.armR.rotation.x=this.steerVisual*.22;for(const v of this.rig.fans)v.rotation.y+=e*(8+this.speed*.55+(this.boostTimer>0?22:0));this.rig.specialProp&&(this.profile.id==="tibo"?(this.rig.specialProp.position.y=1.1+Math.sin(s*4.5)*.07,this.rig.specialProp.rotation.y=s*1.6):this.rig.specialProp.rotation.y+=e*(this.boostTimer>0?6.5:1.9)),this.shieldBubble.visible=this.shieldTimer>0,this.shieldBubble.visible&&(this.shieldBubble.rotation.y+=e*3.5,this.shieldBubble.scale.setScalar(1+Math.sin(s*15)*.05));const f=this.driftTier===3?"#ff2df7":this.driftTier===2?"#ff8800":this.driftTier===1?"#00e5ff":"#ffffff",p=this.isDrifting&&!this.isAirborne&&this.speed>16;if(this.driftGlowL.visible=p,this.driftGlowR.visible=p,p){const v=.72+this.driftTier*.45+Math.random()*.35;this.driftGlowL.scale.setScalar(v),this.driftGlowR.scale.setScalar(v),this.driftGlowL.material.color.set(f),this.driftGlowR.material.color.set(f)}if(this.exhaustTimer+=e,this.exhaustTimer>.026){if(this.exhaustTimer=0,p&&this.driftTier>0)for(const v of[-.75,.75]){const m=new S(v,.25,-.95).applyMatrix4(this.visualPivot.matrixWorld);n.spawn({pos:m,vel:new S((Math.random()-.5)*4-this.driftDir*2.5,2.5+Math.random()*3.5,(Math.random()-.5)*4),color:this.driftTier===3&&Math.random()>.5?"#fde047":f,sizeStart:.48+this.driftTier*.22,sizeEnd:.04,life:.28,gravity:-9})}if(this.boostTimer>0||i){const v=this.boostStrength>13?"#00f5ff":"#ff7b00";for(const m of[-.36,.36]){const g=new S(m,.62,-1.35).applyMatrix4(this.visualPivot.matrixWorld),y=this.getForwardVector().multiplyScalar(i?-4:-9);n.spawn({pos:g,vel:y.add(new S((Math.random()-.5)*2,1.4+Math.random()*2,(Math.random()-.5)*2)),color:Math.random()>.4?v:"#fff066",sizeStart:i?.55:1.05,sizeEnd:.08,life:.22,gravity:2})}}else if(this.isOffroad&&!this.isAirborne&&this.speed>10){const v=new S((Math.random()-.5)*1.2,.2,-.9).applyMatrix4(this.visualPivot.matrixWorld);n.spawn({pos:v,vel:new S((Math.random()-.5)*3,2.8,(Math.random()-.5)*3),color:"#b5d66b",sizeStart:.65,sizeEnd:.1,life:.32,gravity:-10})}}}}class wd{maxParticles=650;particles=[];instanced;dummy=new yt;cursor=0;constructor(e){const t=new jn(.24,0),n=new an({color:"#ffffff",transparent:!0,opacity:.92});this.instanced=new jh(t,n,this.maxParticles),this.instanced.instanceMatrix.setUsage(gu),this.instanced.frustumCulled=!1;const i=new Le("#ffffff");for(let s=0;s<this.maxParticles;s++)this.particles.push({active:!1,pos:new S,vel:new S,age:0,life:.5,sizeStart:1,sizeEnd:0,color:new Le("#ffffff"),gravity:0}),this.dummy.scale.setScalar(0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(s,this.dummy.matrix),this.instanced.setColorAt(s,i);e.add(this.instanced)}spawn(e){const t=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,t.active=!0,t.pos.copy(e.pos),t.vel.copy(e.vel),t.age=0,t.life=e.life??.35,t.sizeStart=e.sizeStart??1,t.sizeEnd=e.sizeEnd??.05,t.color.set(e.color),t.gravity=e.gravity??-6}burst(e,t,n,i=9,s=1.2,r=.45){for(let a=0;a<t;a++){const c=Math.random()*Math.PI*2,l=.25+Math.random()*.9,h=i*(.45+Math.random()*.8);this.spawn({pos:e.clone().add(new S((Math.random()-.5)*.5,Math.random()*.4,(Math.random()-.5)*.5)),vel:new S(Math.cos(c)*h,l*h,Math.sin(c)*h),color:n[a%n.length],sizeStart:s*(.7+Math.random()*.6),sizeEnd:.05,life:r*(.7+Math.random()*.5),gravity:-12})}}update(e){let t=!1;for(let n=0;n<this.maxParticles;n++){const i=this.particles[n];if(!i.active)continue;if(t=!0,i.age+=e,i.age>=i.life){i.active=!1,this.dummy.scale.setScalar(0),this.dummy.updateMatrix(),this.instanced.setMatrixAt(n,this.dummy.matrix);continue}i.vel.y+=i.gravity*e,i.pos.addScaledVector(i.vel,e);const s=i.age/i.life,r=i.sizeStart+(i.sizeEnd-i.sizeStart)*s;this.dummy.position.copy(i.pos),this.dummy.rotation.set(i.age*9,i.age*11,0),this.dummy.scale.setScalar(Math.max(.001,r)),this.dummy.updateMatrix(),this.instanced.setMatrixAt(n,this.dummy.matrix),this.instanced.setColorAt(n,i.color)}t&&(this.instanced.instanceMatrix.needsUpdate=!0,this.instanced.instanceColor&&(this.instanced.instanceColor.needsUpdate=!0))}dispose(e){e.remove(this.instanced),this.instanced.geometry.dispose(),this.instanced.material.dispose()}}const bd=1560,ih=95,ax=2.2,xn={sunway:-Math.PI*.75,alignment:-Math.PI*.25,spaceport:Math.atan2(120,460),tokens:Math.atan2(440,170),blackwell:Math.atan2(260,-360)};function Yi(o){return[Number((Math.cos(o)*ih).toFixed(2)),ax,Number((Math.sin(o)*ih).toFixed(2))]}const Tn={sunway:[-365,2.4,-365],alignment:[355,11.4,-355],spaceport:[485,12.6,126],tokens:[182,4.8,465],blackwell:[-380,3.2,274]};function cx(){return[xn.sunway,-1.96,-1.5708,-1.18,xn.alignment,-.3,xn.spaceport,.72,xn.tokens,1.62,2.06,xn.blackwell,2.94,-2.94,-2.65].map(e=>Yi(e))}const nc=[{id:"roundabout_hub",name:"Anel da Singularidade",closed:!0,width:22,points:cx()},{id:"outer_ring",name:"Rodovia Orbital AGI",closed:!0,width:20,isBridge:!0,isTunnel:!0,points:[Tn.sunway,[-245,2.8,-485],[-118,9.8,-552],[0,13.8,-565],[122,10.6,-545],[245,9.6,-468],Tn.alignment,[475,14.2,-252],[555,13.2,-118],[555,13.4,18],Tn.spaceport,[492,11.4,255],[412,7,382],[302,5.2,462],Tn.tokens,[36,6.2,522],[-125,5.4,510],[-272,4,422],Tn.blackwell,[-488,3.2,152],[-512,3.2,12],[-500,3,-128],[-455,2.6,-258]]},{id:"radial_sunway",name:"Via do Silício Solar",closed:!1,width:18,points:[Yi(xn.sunway),[-145,2.3,-148],[-225,2.5,-218],[-298,2.5,-298],Tn.sunway]},{id:"radial_alignment",name:"Estrada do Alinhamento",closed:!1,width:18,points:[Yi(xn.alignment),[142,3.5,-138],[215,6.4,-220],[288,9.4,-288],Tn.alignment]},{id:"radial_spaceport",name:"Viaduto Orbital Express",closed:!1,width:18,isBridge:!0,points:[Yi(xn.spaceport),[182,4,46],[282,7.8,76],[388,11.2,102],Tn.spaceport]},{id:"radial_tokens",name:"Avenida dos Tokens",closed:!1,width:18,points:[Yi(xn.tokens),[68,2.9,178],[106,4.3,275],[144,5,372],Tn.tokens]},{id:"radial_blackwell",name:"Corredor Blackwell",closed:!1,width:18,points:[Yi(xn.blackwell),[-154,2.6,112],[-232,3,165],[-310,3.2,222],Tn.blackwell]}];function yn(o,e,t){const n=Math.max(0,Math.min(1,(t-o)/Math.max(1e-5,e-o)));return n*n*(3-2*n)}const Sd=new Map;for(const o of nc){const e=o.points.map(([n,i,s])=>new S(n,i,s)),t=new as(e,o.closed,"catmullrom",.45);Sd.set(o.id,{spec:o,curve:t,length:t.getLength()})}function Vt(o,e){const t=Sd.get(o),n=t.spec.closed?(e%1+1)%1:Math.max(0,Math.min(1,e)),i=t.curve.getPointAt(n),s=t.curve.getTangentAt(n).normalize(),r=new S(0,1,0),a=new S().crossVectors(s,r).normalize(),c=new S().crossVectors(a,s).normalize(),l=Math.atan2(s.x,s.z);return{point:i,tangent:s,right:a,up:c,heading:l}}function Td(o,e){const t=Math.hypot(o,e),n=Math.atan2(e,o),i=690+Math.sin(n*3+.5)*18+Math.cos(n*5-.8)*12+Math.sin(n*7+1.4)*7,s=(o-4)/145,r=(e+565)/128,a=Math.hypot(s,r),c=1-yn(.68,1.18,a),l=1-yn(i-95,i+38,t),h=-4.2,d=Math.hypot(o,e),u=Math.hypot(o+340,e+340),f=Math.hypot(o-340,e+340),p=Math.hypot(o-460,e-120),v=Math.hypot(o-170,e-440),m=Math.hypot(o+360,e-260),g=Math.exp(-(d*d)/(310*155)),y=Math.exp(-(u*u)/(430*215)),x=Math.exp(-(f*f)/(450*225)),_=Math.exp(-(p*p)/(430*215)),R=Math.exp(-(v*v)/(450*225)),C=Math.exp(-(m*m)/(430*215)),I=g+y+x+_+R+C+1e-4,D=Math.sin(o*.009+e*.007)*1.15+Math.cos(o*.014-e*.011)*.75+Math.sin((o-e)*.021)*.35,T=2.02,M=2.25+D*.85+Math.max(0,Math.sin(o*.012)*Math.cos(e*.012))*2.4,G=11.4+Math.sin(o*.015+.4)*Math.cos(e*.015-.6)*4.2+D*1.1,W=3.8+D*.35,B=5+(Math.sin(o*.017+e*.009)*2.6+Math.cos(e*.019-o*.008)*1.9),F=3+D*.28;let Y=(g*T+y*M+x*G+_*W+R*B+C*F)/I;const V=1-yn(108,165,d);Y=Y*(1-V)+2.02*V;const Z=[[295,-495,78,12.5],[545,-365,82,14],[295,315,76,11.5],[25,335,72,9.8],[-265,495,74,8.2],[-555,-275,72,7.6]];for(const[me,De,We,oe]of Z){const ue=Math.hypot(o-me,e-De);if(ue<We){const Te=1-yn(We*.25,We,ue);Y+=Te*oe}}let he=h+(Y-h)*l;return c>.001&&(he=he*(1-c)+-3.8*c),he}const ko=Vt("roundabout_hub",.68),Fo=Vt("outer_ring",.002),Oo=Vt("outer_ring",.268),Bo=Vt("outer_ring",.434),zo=Vt("outer_ring",.614),Ho=Vt("outer_ring",.785),Tt={singularity:{id:"singularity",name:"Praça da Singularidade",subtitle:"Rotatória Monumental · Núcleo Central AGI",color:"#38bdf8",center:[0,0],radius:185,fastTravelPos:[Number(ko.point.x.toFixed(2)),Number(ko.point.y.toFixed(2)),Number(ko.point.z.toFixed(2))],fastTravelHeading:Number(ko.heading.toFixed(4)),music:"world",sky:{top:"#127ce8",mid:"#5ec8ff",horizon:"#fff0c4",fog:"#bfe8ff",fogDensity:55e-5,sunColor:"#fff5d6",hemiSky:"#9de2ff",hemiGround:"#5cb255"}},sunway:{id:"sunway",name:"Baía do Silício Solar",subtitle:"Praias Douradas · Ponte Costeira · Farol",color:"#06b6d4",center:[-340,-340],radius:260,fastTravelPos:[Number(Fo.point.x.toFixed(2)),Number(Fo.point.y.toFixed(2)),Number(Fo.point.z.toFixed(2))],fastTravelHeading:Number(Fo.heading.toFixed(4)),music:"world",sky:{top:"#0c88f2",mid:"#62d7ff",horizon:"#ffe9b8",fog:"#c4efff",fogDensity:52e-5,sunColor:"#fff6d1",hemiSky:"#a8ecff",hemiGround:"#e2c474"}},alignment:{id:"alignment",name:"Templo do Alinhamento",subtitle:"Santuário de Outono · Cânion Vermelho · Pagodes",color:"#f97316",center:[340,-340],radius:260,fastTravelPos:[Number(Oo.point.x.toFixed(2)),Number(Oo.point.y.toFixed(2)),Number(Oo.point.z.toFixed(2))],fastTravelHeading:Number(Oo.heading.toFixed(4)),music:"world",sky:{top:"#1f6ed4",mid:"#f5a55b",horizon:"#ffd89e",fog:"#ffd9b3",fogDensity:58e-5,sunColor:"#ffdfb0",hemiSky:"#ffcf9e",hemiGround:"#b85b30"}},spaceport:{id:"spaceport",name:"Porto Orbital de Computação",subtitle:"Foguete Colossal · Mech Guardião · Anéis Quânticos",color:"#a855f7",center:[460,120],radius:260,fastTravelPos:[Number(Bo.point.x.toFixed(2)),Number(Bo.point.y.toFixed(2)),Number(Bo.point.z.toFixed(2))],fastTravelHeading:Number(Bo.heading.toFixed(4)),music:"neon",sky:{top:"#111642",mid:"#44247a",horizon:"#ff7d5c",fog:"#35225c",fogDensity:56e-5,sunColor:"#ffad73",hemiSky:"#9b82ff",hemiGround:"#243a5e"}},tokens:{id:"tokens",name:"Deserto dos Tokens",subtitle:"Dunas Douradas · Ilhas Flutuantes · Turbinas Gigantes",color:"#eab308",center:[170,440],radius:260,fastTravelPos:[Number(zo.point.x.toFixed(2)),Number(zo.point.y.toFixed(2)),Number(zo.point.z.toFixed(2))],fastTravelHeading:Number(zo.heading.toFixed(4)),music:"world",sky:{top:"#167be0",mid:"#76c5ff",horizon:"#ffe19c",fog:"#fae1ad",fogDensity:54e-5,sunColor:"#ffefba",hemiSky:"#ffe3a8",hemiGround:"#c9883a"}},blackwell:{id:"blackwell",name:"Metrópole Blackwell",subtitle:"Arranha-Céus GPU · Túnel de Vidro · Viadutos Neon",color:"#10b981",center:[-360,260],radius:260,fastTravelPos:[Number(Ho.point.x.toFixed(2)),Number(Ho.point.y.toFixed(2)),Number(Ho.point.z.toFixed(2))],fastTravelHeading:Number(Ho.heading.toFixed(4)),music:"neon",sky:{top:"#0c1b3b",mid:"#15466b",horizon:"#28c7b8",fog:"#173854",fogDensity:58e-5,sunColor:"#8ef5ff",hemiSky:"#5ce1e6",hemiGround:"#1a2e40"}}},sh=[Tt.singularity,Tt.sunway,Tt.alignment,Tt.spaceport,Tt.tokens,Tt.blackwell],oh=[Tt.sunway,Tt.alignment,Tt.spaceport,Tt.tokens,Tt.blackwell];function Vo(o,e){if(o*o+e*e<=Tt.singularity.radius*Tt.singularity.radius)return Tt.singularity;let t=oh[0],n=1/0;for(const i of oh){const s=o-i.center[0],r=e-i.center[1],a=s*s+r*r;a<n&&(n=a,t=i)}return t}const lx=(()=>{const o=[],e=["sunway","alignment","spaceport","tokens","blackwell"],t={sunway:0,alignment:.265,spaceport:.432,tokens:.612,blackwell:.782};for(const n of e){const i=`radial_${n}`,s=Vt(i,0),r=Vt(i,1),a=xn[n],c=-Math.sin(a),l=Math.cos(a);o.push({id:`j_inner_${n}`,pos:[s.point.x,s.point.y,s.point.z],ringHeading:Math.atan2(c,l),radialHeading:s.heading,ringWidth:22,radialWidth:18});const h=Vt("outer_ring",t[n]);o.push({id:`j_outer_${n}`,pos:[r.point.x,r.point.y,r.point.z],ringHeading:h.heading,radialHeading:r.heading,ringWidth:20,radialWidth:18})}return o})();function Xi(o,e,t,n,i,s){const r=[];for(let a=0;a<n;a++){const c=Vt(o,e+a*t),l=s?s(a):0,h=c.point.clone().addScaledVector(c.right,l).add(new S(0,i,0));r.push([Number(h.x.toFixed(2)),Number(h.y.toFixed(2)),Number(h.z.toFixed(2))])}return r}function _s(o,e){const t=Vt(o,e);return{pos:[Number(t.point.x.toFixed(2)),Number(t.point.y.toFixed(2)),Number(t.point.z.toFixed(2))],heading:Number(t.heading.toFixed(4))}}const rh=_s("roundabout_hub",.755),ah=_s("outer_ring",.042),ch=_s("outer_ring",.252),lh=_s("outer_ring",.415),hh=_s("outer_ring",.595),dh=_s("outer_ring",.818),ji=[{id:"pswitch_singularity",biomeId:"singularity",title:"Volta da Singularidade",description:"Colete todas as moedas azuis ao redor da Praça da Singularidade!",gatePos:rh.pos,gateHeading:rh.heading,timeLimit:28,kind:"coins",targets:Xi("roundabout_hub",.8,.088,10,1.35,o=>Math.sin(o*1.1)*4.5)},{id:"pswitch_sunway",biomeId:"sunway",title:"Voando sobre a Baía Solar",description:"Atravesse os anéis luminosos pela Praia Dourada e Ponte Costeira!",gatePos:ah.pos,gateHeading:ah.heading,timeLimit:32,kind:"rings",targets:Xi("outer_ring",.056,.0175,8,2.35,o=>o%2===0?-2.2:2.2)},{id:"pswitch_alignment",biomeId:"alignment",title:"Trilha do Templo Dourado",description:"Passe pelos portais do Cânion Vermelho e Santuário de Outono!",gatePos:ch.pos,gateHeading:ch.heading,timeLimit:34,kind:"checkpoints",targets:Xi("outer_ring",.27,.0195,7,1.75)},{id:"pswitch_spaceport",biomeId:"spaceport",title:"Aceleração Orbital Quântica",description:"Dispare pelos anéis quânticos no viaduto do Porto Orbital!",gatePos:lh.pos,gateHeading:lh.heading,timeLimit:30,kind:"rings",targets:Xi("outer_ring",.432,.017,8,2.45,o=>Math.cos(o*.9)*2.5)},{id:"pswitch_tokens",biomeId:"tokens",title:"Corrida das Dunas Douradas",description:"Capture todos os tokens azuis pelas curvas do Deserto dos Tokens!",gatePos:hh.pos,gateHeading:hh.heading,timeLimit:34,kind:"coins",targets:Xi("outer_ring",.612,.0145,10,1.35,o=>Math.sin(o*.85)*4.2)},{id:"pswitch_blackwell",biomeId:"blackwell",title:"Expresso do Túnel Blackwell",description:"Acelere em velocidade máxima pelo Túnel de Vidro Data-Center!",gatePos:dh.pos,gateHeading:dh.heading,timeLimit:30,kind:"checkpoints",targets:Xi("outer_ring",.836,.0205,7,1.75)}];function Nt(o,e,t,n,i,s,r){const a=Vt(t,n),c=a.point.clone().addScaledVector(a.right,i).add(new S(0,s,0));return{id:o,biomeId:e,pos:[Number(c.x.toFixed(2)),Number(c.y.toFixed(2)),Number(c.z.toFixed(2))],hint:r}}function on(o,e,t,n,i,s){const r=Td(t,n)+i;return{id:o,biomeId:e,pos:[t,Number(r.toFixed(2)),n],hint:s}}const Zi=[Nt("shard_sing_1","singularity","roundabout_hub",.08,0,1.6,"No topo norte da Rotatória da Singularidade"),Nt("shard_sing_2","singularity","roundabout_hub",.45,-3.5,1.6,"Na curva sudeste do Anel da Singularidade"),on("shard_sing_3","singularity",46,-46,1.6,"Ao lado das fontes luminosas do Monumento Central"),on("shard_sing_4","singularity",-46,46,1.6,"Nos jardins da Praça da Singularidade"),on("shard_sing_5","singularity",0,-142,1.6,"Em frente às arquibancadas do Estádio Central"),Nt("shard_sun_1","sunway","radial_sunway",.52,0,1.6,"Na Via do Silício Solar rumo à baía"),Nt("shard_sun_2","sunway","outer_ring",.06,3.2,1.6,"Na avenida das palmeiras à beira-mar"),Nt("shard_sun_3","sunway","outer_ring",.132,0,2.2,"No ponto mais alto da Ponte Costeira sobre a baía"),on("shard_sun_4","sunway",-425,-455,1.6,"Nas areias douradas perto do Farol da Baía"),on("shard_sun_5","sunway",-255,-375,1.6,"No mirante verdejante da Baía Solar"),Nt("shard_ali_1","alignment","radial_alignment",.56,0,1.6,"Subindo a Estrada do Alinhamento"),Nt("shard_ali_2","alignment","outer_ring",.295,-3,1.6,"Sob o Arco do Cânion Vermelho"),Nt("shard_ali_3","alignment","outer_ring",.342,0,1.8,"Sob as lanternas brilhantes da serra de outono"),on("shard_ali_4","alignment",295,-435,1.6,"No pátio panorâmico do Pagode Dourado"),on("shard_ali_5","alignment",385,-242,1.6,"Entre as árvores douradas do Santuário"),Nt("shard_spa_1","spaceport","radial_spaceport",.58,0,1.6,"No Viaduto Orbital Express rumo ao foguete"),Nt("shard_spa_2","spaceport","outer_ring",.398,0,2,"Dentro dos Anéis Quânticos Aceleradores"),Nt("shard_spa_3","spaceport","outer_ring",.478,3.2,1.8,"Na curva elevada ao lado do Mech Guardião"),on("shard_spa_4","spaceport",392,182,1.6,"Na plataforma inferior perto da base do Foguete AGI"),on("shard_spa_5","spaceport",535,185,1.6,"No mirante leste do Porto Orbital"),Nt("shard_tok_1","tokens","radial_tokens",.55,0,1.6,"Na Avenida dos Tokens rumo às dunas"),Nt("shard_tok_2","tokens","outer_ring",.565,0,1.8,"Na descida do cânion das turbinas eólicas"),Nt("shard_tok_3","tokens","outer_ring",.665,-2.5,2.2,"Sobre o salto das Dunas do Sul"),on("shard_tok_4","tokens",258,365,1.6,"No planalto dourado sob as ilhas flutuantes"),on("shard_tok_5","tokens",62,395,1.6,"Perto do oásis no coração do Deserto dos Tokens"),Nt("shard_blk_1","blackwell","radial_blackwell",.54,0,1.6,"No Corredor Blackwell cercado por servidores"),Nt("shard_blk_2","blackwell","outer_ring",.855,0,1.8,"No interior iluminado do Túnel de Vidro Data-Center"),Nt("shard_blk_3","blackwell","outer_ring",.922,3,1.6,"Na saída turbo neon rumo à costa oeste"),on("shard_blk_4","blackwell",-265,315,1.6,"Na praça neon entre as torres GPU Blackwell"),on("shard_blk_5","blackwell",-418,132,1.6,"No pátio cibernético ao lado do Túnel de Vidro")],Ed=bd*.5+20,ai=-Ed,hx=Ed,Ad=hx-ai,Gn=64,dx=Ad/Gn,zt=260,Mi=Ad/zt;function aa(o){return new qe().makeBasis(o.right,o.up,o.tangent.clone().negate())}function uh(o){const e=new S(Math.sin(o),0,Math.cos(o)).normalize(),t=new S(0,1,0),n=new S().crossVectors(e,t).normalize();return new qe().makeBasis(n,t,e.negate())}function Ls(o,e,t){const n=o.cloneProp(e);return n&&n.children.length>0?n:t()}function bt(o,e){const t=Math.sin(o*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function ca(o,e,t,n,i=!0){const s=document.createElement("canvas");s.width=512,s.height=512;const r=s.getContext("2d");r.fillStyle=o,r.fillRect(0,0,512,512);for(let c=0;c<3600;c++){const l=bt(c,1.3)*512,h=bt(c,7.9)*512;r.fillStyle=c%2===0?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.08)",r.fillRect(l,h,2+bt(c,3.1)*3,2+bt(c,5.7)*5)}if(r.fillStyle="rgba(0,0,0,0.09)",r.fillRect(108,0,74,512),r.fillRect(330,0,74,512),i){for(let h=0;h<512;h+=64){const d=h/64%2===0;r.fillStyle=d?t:n,r.fillRect(0,h,40,64),r.fillRect(472,h,40,64)}r.fillStyle="rgba(255,255,255,0.92)",r.fillRect(45,0,7,512),r.fillRect(460,0,7,512),r.fillStyle=e;for(let h=14;h<512;h+=64)r.fillRect(249,h,14,34)}else r.strokeStyle="rgba(255,255,255,0.12)",r.lineWidth=4,r.strokeRect(20,20,472,472);const a=new Jn(s);return a.wrapS=Wt,a.wrapT=Wt,a.colorSpace=_t,a.anisotropy=8,a}function ux(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e8e8e8",e.fillRect(0,0,256,256);for(let n=0;n<2400;n++){const i=bt(n,11.4)*256,s=bt(n,23.8)*256,r=1.5+bt(n,4.2)*3.5;e.fillStyle=n%2===0?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.065)",e.fillRect(i,s,r,r)}const t=new Jn(o);return t.wrapS=Wt,t.wrapT=Wt,t.repeat.set(90,90),t.colorSpace=_t,t}function fx(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d");e.fillStyle="#0ea7cf",e.fillRect(0,0,512,512);for(let n=0;n<420;n++){const i=bt(n,2.1)*512,s=bt(n,8.3)*512,r=22+bt(n,5.5)*48,a=4+bt(n,9.1)*6;e.fillStyle=n%3===0?"rgba(186,248,255,0.22)":"rgba(6,112,155,0.22)",e.beginPath(),e.ellipse(i,s,r*.5,a*.5,.15,0,Math.PI*2),e.fill()}const t=new Jn(o);return t.wrapS=Wt,t.wrapT=Wt,t.repeat.set(56,56),t.colorSpace=_t,t}function px(){const o=document.createElement("canvas");o.width=256,o.height=512;const e=o.getContext("2d"),t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"#ff4500"),t.addColorStop(.5,"#ffbe0b"),t.addColorStop(1,"#ff4500"),e.fillStyle=t,e.fillRect(0,0,256,512),e.strokeStyle="#0f172a",e.lineWidth=18,e.strokeRect(9,9,238,494);for(let i=0;i<4;i++){const s=75+i*115;e.beginPath(),e.moveTo(38,s+48),e.lineTo(128,s-24),e.lineTo(218,s+48),e.lineTo(218,s+82),e.lineTo(128,s+10),e.lineTo(38,s+82),e.closePath(),e.fillStyle=i%2===0?"#ffffff":"#00f5ff",e.fill()}const n=new Jn(o);return n.wrapS=An,n.wrapT=Wt,n.colorSpace=_t,n}function mx(){const o=document.createElement("canvas");o.width=1024,o.height=1024;const e=o.getContext("2d"),t=512,n=512;e.fillStyle="#e7eff8",e.fillRect(0,0,1024,1024);const i=(r,a,c)=>{e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.strokeStyle=c,e.lineWidth=a,e.stroke()};i(475,22,"#cbd5e1"),i(438,10,"#38bdf8"),i(340,14,"#f59e0b"),i(240,8,"#0284c7"),i(148,16,"#1e3a5f"),i(130,8,"#38bdf8"),e.strokeStyle="rgba(30, 58, 95, 0.20)",e.lineWidth=4;for(let r=0;r<16;r++){const a=r/16*Math.PI*2;e.beginPath(),e.moveTo(t+Math.cos(a)*140,n+Math.sin(a)*140),e.lineTo(t+Math.cos(a)*475,n+Math.sin(a)*475),e.stroke()}const s=new Jn(o);return s.colorSpace=_t,s.anisotropy=8,s}function gx(){const o=new He,e=new ae({color:"#eef5ff",roughness:.25,metalness:.15}),t=new ae({color:"#1b3159",roughness:.3,metalness:.45}),n=new ae({color:"#38f8ff",emissive:"#00e5ff",emissiveIntensity:2,roughness:.15}),i=new ae({color:"#ffd644",emissive:"#f59e0b",emissiveIntensity:1.8,roughness:.18,metalness:.5}),s=new $(new Oe(8.2,9.2,2.8,12),e);s.position.y=.4,o.add(s);const r=new $(new Oe(6,7.2,2.2,12),t);r.position.y=2.8,o.add(r);const a=new $(new Dt(6.6,.28,10,32),n);a.rotation.x=Math.PI/2,a.position.y=3.9,o.add(a);for(let h=0;h<4;h++){const d=h/4*Math.PI*2+Math.PI/4,u=new $(new Ye(1.4,15.5,1.4),t);u.position.set(Math.cos(d)*5.8,10.2,Math.sin(d)*5.8),o.add(u);const f=new $(new Ye(.45,13,.45),n);f.position.set(Math.cos(d)*5.1,10.6,Math.sin(d)*5.1),o.add(f)}[[6.6,.34,.45,.2,n],[5.1,.28,-.65,.5,i],[3.6,.24,.85,-.4,n]].forEach(([h,d,u,f,p],v)=>{const m=new $(new Dt(h,d,12,36),p);m.name=`Core_Ring_${v}`,m.position.y=17.5,m.rotation.set(u,0,f),o.add(m)});const l=new $(new jn(2.8,0),i);return l.name="Core_Crystal",l.position.y=17.5,l.scale.set(.95,1.45,.95),o.add(l),o}function vx(){const o=new He,e=new ae({color:"#1d6bff",emissive:"#1e40af",emissiveIntensity:.45,roughness:.25,metalness:.35}),t=new ae({color:"#ffd43b",emissive:"#f59e0b",emissiveIntensity:.85,roughness:.22,metalness:.45}),n=new ae({color:"#38f8ff",emissive:"#00e5ff",emissiveIntensity:2.2});for(const l of[-7.8,7.8]){const h=new $(new Oe(.85,1.1,8.6,12),e);h.position.set(l,4.1,0),o.add(h);const d=new $(new Zt(1.05,12,10),t);d.position.set(l,8.7,0),o.add(d);const u=new $(new Oe(.98,.98,.5,12),n);u.position.set(l,5.2,0),o.add(u)}const i=new $(new Ye(16.2,.85,.85),e);i.position.set(0,8.1,0),o.add(i);const s=new $(new Oe(2.1,2.1,.55,20),e);s.rotation.x=Math.PI/2,s.position.set(0,8.2,0),o.add(s);const r=new $(new Dt(2.15,.25,10,24),t);r.position.set(0,8.2,0),o.add(r);const a=new $(new Ye(.45,2.1,.72),n);a.position.set(-.42,8.2,0),o.add(a);const c=new $(new Dt(.55,.2,8,16),n);return c.position.set(.18,8.65,0),o.add(c),o}function _x(){const o=new He,e=new ae({color:"#e6eef8",roughness:.22,metalness:.55}),t=new ae({color:"#38f8ff",emissive:"#00e5ff",emissiveIntensity:2}),n=new ae({color:"#fbbf24",emissive:"#f59e0b",emissiveIntensity:1.4});for(const a of[-13.4,13.4]){const c=new $(new Ye(1.8,13,2.4),e);c.position.set(a,5.5,0),o.add(c);const l=new $(new Ye(.45,10.5,2.55),t);l.position.set(a-Math.sign(a)*.85,6.2,0),o.add(l)}const i=new $(new Ye(28.6,1.8,2.6),e);i.position.set(0,12.2,0),o.add(i);const s=new $(new Ye(25.2,.45,2.75),t);s.position.set(0,11.4,0),o.add(s);const r=new $(new jn(1.5,0),n);return r.position.set(0,14.1,0),o.add(r),o}function xx(){const o=new He,e=new ae({color:"#ffe047",emissive:"#f59e0b",emissiveIntensity:1.5,roughness:.16,metalness:.45}),t=new ae({color:"#38f8ff",emissive:"#00e5ff",emissiveIntensity:2,roughness:.12}),n=new $(new jn(.95,0),e);n.scale.set(.85,1.35,.85),o.add(n);const i=new $(new Dt(1.25,.14,10,24),t);return i.rotation.x=Math.PI*.35,o.add(i),o}function yx(){const o=new He,e=new ae({color:"#cbd5e1",roughness:.32,metalness:.55}),t=new ae({color:"#047857",emissive:"#065f46",emissiveIntensity:.55,roughness:.25}),n=new ae({color:"#38f8ff",emissive:"#00e5ff",emissiveIntensity:2});for(const c of[-13.5,13.5]){const l=new $(new Oe(.65,.8,12.2,10),e);l.position.set(c,5.1,0),o.add(l)}const i=new $(new Ye(27.8,.9,.9),e);i.position.set(0,10.6,0),o.add(i);const s=new $(new Ye(8.4,2.8,.5),t);s.position.set(-5.2,10.7,.35),o.add(s);const r=new $(new Ye(8.4,2.8,.5),t);r.position.set(5.2,10.7,.35),o.add(r);const a=new $(new Ye(18,.35,.65),n);return a.position.set(0,9.1,.35),o.add(a),o}function Mx(){const o=Tt.singularity.sky,e={topColor:{value:new Le(o.top)},midColor:{value:new Le(o.mid)},bottomColor:{value:new Le(o.horizon)}},t=new Zt(1100,44,28),n=new Pn({side:Gt,depthWrite:!1,depthTest:!0,uniforms:{topColor:e.topColor,midColor:e.midColor,bottomColor:e.bottomColor,sunDir:{value:new S(.42,.34,-.84).normalize()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        // Strip camera translation so sky dome stays centered on camera across entire 1560m world!
        mat4 rotView = mat4(mat3(viewMatrix));
        vec4 clipPos = projectionMatrix * (rotView * vec4(position, 1.0));
        gl_Position = vec4(clipPos.xy, clipPos.w * 0.9999, clipPos.w);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      uniform vec3 sunDir;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(bottomColor, midColor, smoothstep(0.0, 0.34, h));
        col = mix(col, topColor, smoothstep(0.28, 0.86, h));

        // Warm golden sun glow
        float sunAmt = max(dot(dir, sunDir), 0.0);
        col += vec3(1.0, 0.94, 0.78) * pow(sunAmt, 16.0) * 0.38;
        col += vec3(1.0, 0.99, 0.92) * pow(sunAmt, 240.0) * 1.15;

        // Auto-fade twinkling stars in twilight/cyber biomes (Spaceport / Blackwell)
        float lum = dot(topColor, vec3(0.299, 0.587, 0.114));
        float nightFactor = 1.0 - smoothstep(0.08, 0.24, lum);
        if (nightFactor > 0.02 && h > 0.20) {
          vec2 uv = dir.xz / max(0.22, dir.y) * 95.0;
          vec2 cell = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = hash(cell);
          float star = smoothstep(0.18, 0.02, length(f)) * step(0.982, rnd) * smoothstep(0.20, 0.55, h);
          col += vec3(0.92, 0.96, 1.0) * star * nightFactor * 1.2;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),i=new $(t,n);return i.frustumCulled=!1,i.renderOrder=-1e3,{mesh:i,uniforms:e}}function wx(){const o=new He,e=new ae({color:"#ffffff",emissive:"#dff4ff",emissiveIntensity:.24,roughness:.92}),t=new Zt(1,12,9);for(let n=0;n<42;n++){const i=new He,s=n/42*Math.PI*2+n%3*.11,r=560+n%5*90,a=185+n%4*26;i.position.set(Math.cos(s)*r,a,Math.sin(s)*r);for(let c=0;c<5;c++){const l=new $(t,e),h=20+(c===2?14:(n*7+c*5)%10);l.scale.set(h*1.55,h*.58,h*1.12),l.position.set((c-2)*21,c===2?8:c%2*3,c%2===0?5:-5),i.add(l)}o.add(i)}return o}function hi(o){const e=Math.floor((o-ai)/dx);return Math.max(0,Math.min(Gn-1,e))}function fh(o,e,t,n){const i=Math.min(t.ax,t.bx)-n,s=Math.max(t.ax,t.bx)+n,r=Math.min(t.az,t.bz)-n,a=Math.max(t.az,t.bz)+n,c=hi(i),l=hi(s),h=hi(r),d=hi(a);for(let u=h;u<=d;u++){const f=u*Gn;for(let p=c;p<=l;p++)o[f+p].push(e)}}function bx(o,e,t,n,i,s){const r=o.frames,a=o.spec.closed,c=o.totalLength,l=[];if(a){const m=r.length;for(let g=0;g<=m;g++){const y=r[g%m],x=s(y.point.x,y.point.z),_=y.point.y-x>1.4;l.push({f:y,distAlong:g/m*c,skirtDepth:_?1.75:.65})}}else{const m=r.length;for(let g=0;g<m;g++){const y=g/(m-1)*c;if(y<n||y>c-i)continue;const x=r[g],_=s(x.point.x,x.point.z),R=x.point.y-_>1.4;l.push({f:x,distAlong:y,skirtDepth:R?1.75:.65})}}const h=l.length,d=[],u=[],f=[];for(let m=0;m<h;m++){const{f:g,distAlong:y}=l[m],x=g.point.clone().addScaledVector(g.right,-e).addScaledVector(g.up,t),_=g.point.clone().addScaledVector(g.right,e).addScaledVector(g.up,t);d.push(x.x,x.y,x.z,_.x,_.y,_.z);const R=y/16;u.push(0,R,1,R)}for(let m=0;m<h-1;m++){const g=m*2,y=g+1,x=g+2,_=g+3;f.push(g,y,x,y,_,x)}const p=h*2;for(let m=0;m<h;m++){const{f:g,distAlong:y,skirtDepth:x}=l[m],_=g.point.clone().addScaledVector(g.right,-e).addScaledVector(g.up,t-x),R=g.point.clone().addScaledVector(g.right,e).addScaledVector(g.up,t-x);d.push(_.x,_.y,_.z,R.x,R.y,R.z);const C=y/16;u.push(.02,C,.98,C)}for(let m=0;m<h-1;m++){const g=m*2,y=(m+1)*2,x=p+m*2,_=p+(m+1)*2;f.push(g,y,x,y,_,x);const R=m*2+1,C=(m+1)*2+1,I=p+m*2+1,D=p+(m+1)*2+1;f.push(R,I,C,C,I,D),f.push(x,_,I,_,D,I)}const v=new Et;return v.setAttribute("position",new at(d,3)),v.setAttribute("uv",new at(u,2)),v.setIndex(f),v.computeVertexNormals(),v}function Sx(o,e,t,n){const i=Math.hypot(o,e),s=Math.hypot(o+340,e+340),r=Math.hypot(o-340,e+340),a=Math.hypot(o-460,e-120),c=Math.hypot(o-170,e-440),l=Math.hypot(o+360,e-260),h=Math.exp(-(i*i)/(330*165))*1.4,d=Math.exp(-(s*s)/(450*225)),u=Math.exp(-(r*r)/(450*225)),f=Math.exp(-(a*a)/(430*215)),p=Math.exp(-(c*c)/(460*230)),v=Math.exp(-(l*l)/(430*215)),m=h+d+u+f+p+v+1e-4,g=new Le("#64c450"),y=new Le("#5ec74c"),x=new Le("#cf6c38"),_=new Le("#304368"),R=new Le("#e8b85c"),C=new Le("#2d3e54"),I=new Le(0,0,0);I.r=(h*g.r+d*y.r+u*x.r+f*_.r+p*R.r+v*C.r)/m,I.g=(h*g.g+d*y.g+u*x.g+f*_.g+p*R.g+v*C.g)/m,I.b=(h*g.b+d*y.b+u*x.b+f*_.b+p*R.b+v*C.b)/m;const D=Math.hypot(o,e),T=new Le("#f4d88c"),M=(1-yn(1.3,3.6,t))*yn(-1.6,.2,t),U=yn(465,575,D)*(d/m)*1.8;if(I.lerp(T,Math.min(1,Math.max(M*.92,U))),t<-.2){const G=yn(-.2,-2.5,t);I.lerp(new Le("#2794b0"),G*.85)}if(n>.28&&t>2.5){const G=yn(.28,.65,n),W=p>u?new Le("#c97a3a"):new Le("#a85532");I.lerp(W,G*.55)}return I}function Tx(o){const e=new He,t=[],n=[],i=new Map,s=new Map,r=[],a=[],c=[],l=[],h=Array.from({length:Gn*Gn},()=>[]),d=Array.from({length:Gn*Gn},()=>[]),u=new S(0,1,0);nc.forEach((b,P)=>{const E=b.points.map(([xe,Ue,Ge])=>new S(xe,Ue,Ge)),k=new as(E,b.closed,"catmullrom",.45),O=k.getLength(),z=Math.max(56,Math.round(O/5.5)),K=[],de=[];for(let xe=0;xe<z;xe++){const Ue=b.closed?xe/z:xe/(z-1),Ge=k.getPointAt(Ue),Je=k.getTangentAt(Ue).normalize(),Xe=new S().crossVectors(Je,u).normalize(),Me=new S().crossVectors(Xe,Je).normalize();K.push({t:Ue,point:Ge,tangent:Je,right:Xe,up:Me}),(xe%2===0||xe===z-1)&&de.push({x:Number(Ge.x.toFixed(2)),y:Number(Ge.y.toFixed(2)),z:Number(Ge.z.toFixed(2))})}a.push({spec:b,roadIdx:P,totalLength:O,frames:K}),c.push({id:b.id,closed:b.closed,points:de});const le=b.width*.5,pe=b.closed?z:z-1;for(let xe=0;xe<pe;xe++){const Ue=K[xe],Ge=K[(xe+1)%z],Je=Ue.point.x,Xe=Ue.point.y,Me=Ue.point.z,ut=Ge.point.x,ot=Ge.point.y,kt=Ge.point.z,tn=ut-Je,wt=kt-Me,Qn=tn*tn+wt*wt+1e-6,ht=new S().addVectors(Ue.up,Ge.up).normalize(),Ft={roadId:b.id,roadIdx:P,ax:Je,ay:Xe,az:Me,bx:ut,by:ot,bz:kt,dx:tn,dz:wt,lenSq:Qn,halfWidth:le,ux:ht.x,uy:ht.y,uz:ht.z},Xt=l.length;l.push(Ft),fh(h,Xt,Ft,le+2.5),fh(d,Xt,Ft,le+34)}});const f=(b,P)=>{const E=hi(b),k=hi(P),O=d[k*Gn+E];let z=1/0,K=0,de=10,le=1/0;for(let pe=0;pe<O.length;pe++){const xe=l[O[pe]],Ue=Math.max(0,Math.min(1,((b-xe.ax)*xe.dx+(P-xe.az)*xe.dz)/xe.lenSq)),Ge=xe.ax+xe.dx*Ue,Je=xe.az+xe.dz*Ue,Xe=Math.hypot(b-Ge,P-Je),Me=Xe-xe.halfWidth;Me<le&&(le=Me,z=Xe,K=xe.ay+(xe.by-xe.ay)*Ue,de=xe.halfWidth)}return{dist:z,roadY:K,halfWidth:de,clearanceMargin:le}},p=zt+1,v=new Float32Array(p*p);for(let b=0;b<=zt;b++){const P=ai+b*Mi;for(let E=0;E<=zt;E++){const k=ai+E*Mi,O=Td(k,P),z=f(k,P);let K=O;if(z.dist<z.halfWidth+28){const de=z.roadY-O,le=yn(1.65,4.3,de),xe=(1-yn(z.halfWidth*1.18,z.halfWidth+26,z.dist))*(1-le);K=O*(1-xe)+(z.roadY-.22)*xe,z.dist<=z.halfWidth*1.15&&(K=Math.min(K,z.roadY-.18))}v[b*p+E]=K}}const m=(b,P)=>{const E=(b-ai)/Mi,k=(P-ai)/Mi,O=Math.max(0,Math.min(zt-1,Math.floor(E))),z=Math.max(0,Math.min(zt-1,Math.floor(k))),K=Math.max(0,Math.min(1,E-O)),de=Math.max(0,Math.min(1,k-z)),le=z*p+O,pe=v[le],xe=v[le+1],Ue=v[le+p],Ge=v[le+p+1];return K+de<=1?pe+K*(xe-pe)+de*(Ue-pe):Ge+(1-K)*(Ue-Ge)+(1-de)*(xe-Ge)},g=(b,P)=>{const k=m(b-2.5,P),O=m(b+2.5,P),z=m(b,P-2.5),K=m(b,P+2.5);return new S(k-O,2*2.5,z-K).normalize()},y=new Float32Array(p*p*3),x=new Float32Array(p*p*2),_=new Float32Array(p*p*3),R=new Uint32Array(zt*zt*6);for(let b=0;b<=zt;b++){const P=ai+b*Mi;for(let E=0;E<=zt;E++){const k=ai+E*Mi,O=b*p+E,z=v[O];y[O*3]=k,y[O*3+1]=z,y[O*3+2]=P,x[O*2]=E/zt,x[O*2+1]=b/zt;const K=v[b*p+Math.min(zt,E+1)],de=v[Math.min(zt,b+1)*p+E],le=Math.hypot(K-z,de-z)/Mi,pe=Sx(k,P,z,le);_[O*3]=pe.r,_[O*3+1]=pe.g,_[O*3+2]=pe.b}}let C=0;for(let b=0;b<zt;b++)for(let P=0;P<zt;P++){const E=b*p+P,k=E+1,O=E+p,z=O+1;R[C++]=E,R[C++]=O,R[C++]=k,R[C++]=k,R[C++]=O,R[C++]=z}const I=new Et;I.setAttribute("position",new At(y,3)),I.setAttribute("uv",new At(x,2)),I.setAttribute("color",new At(_,3)),I.setIndex(new At(R,1)),I.computeVertexNormals();const D=new ae({vertexColors:!0,map:ux(),roughness:.88,metalness:.02}),T=new $(I,D);T.receiveShadow=!0,e.add(T);const M=(b,P,E)=>{const k=Vo(b,P).id,O=m(b,P),z=hi(b),K=hi(P),de=h[K*Gn+z];let le=1/0,pe=0,xe=null,Ue=0,Ge=1,Je=0;for(let Xe=0;Xe<de.length;Xe++){const Me=l[de[Xe]],ut=Math.max(0,Math.min(1,((b-Me.ax)*Me.dx+(P-Me.az)*Me.dz)/Me.lenSq)),ot=Me.ax+Me.dx*ut,kt=Me.az+Me.dz*ut,tn=Math.hypot(b-ot,P-kt);if(tn>Me.halfWidth+.45)continue;const wt=Me.ay+(Me.by-Me.ay)*ut;if(wt>O+2.2&&E!==void 0&&E<wt-2.8)continue;const ht=tn/Me.halfWidth;ht<le&&(le=ht,pe=wt,xe=Me.roadId,Ue=Me.ux,Ge=Me.uy,Je=Me.uz)}return xe!==null?{height:pe,normal:new S(Ue,Ge,Je),onRoad:!0,inWater:!1,biomeId:k,roadId:xe}:{height:O,normal:g(b,P),onRoad:!1,inWater:O<-.55,biomeId:k,roadId:null}},{mesh:U,uniforms:G}=Mx();e.add(U);const W=wx();e.add(W),r.push({obj:W,kind:"spin",speed:.0025,baseY:0});const j=new ae({map:fx(),color:"#19b5dc",emissive:"#0c6887",emissiveIntensity:.28,roughness:.22,metalness:.16}),B=new $(new wn(4600,4600),j);B.rotation.x=-Math.PI/2,B.position.y=-1.2,B.receiveShadow=!0,e.add(B);const F=new ae({map:ca("#384356","#38f8ff","#fbbf24","#ffffff",!0),roughness:.58,metalness:.08,side:Ht}),Y=new ae({map:ca("#3b4557","#ffd84d","#ff3b30","#ffffff",!0),roughness:.6,metalness:.07,side:Ht}),V=new ae({map:ca("#3a4456","#ffd84d","#3a4456","#3a4456",!1),roughness:.6,metalness:.07,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});for(const b of a){const P=b.spec.id==="roundabout_hub",E=!b.spec.closed,k=bx(b,b.spec.width*.5,.02,E?9.6:0,E?8.6:0,m),O=new $(k,P?F:Y);O.receiveShadow=!0,e.add(O)}const Z=new ae({color:"#ffffff",emissive:"#e2e8f0",emissiveIntensity:.25,roughness:.45});for(const b of lx){const P=new He;P.position.set(b.pos[0],b.pos[1]+.045,b.pos[2]);const E=Math.max(b.ringWidth,b.radialWidth)*.66,k=new $(new Oe(E,E+.6,.08,24),V);k.receiveShadow=!0,P.add(k);const O=Math.sin(b.radialHeading),K=Math.cos(b.radialHeading),de=-O;for(let le=-1;le<=1;le++){const pe=new $(new Ye(.55,.04,3.2),Z);pe.position.set(K*le*3.8,.055,de*le*3.8),pe.rotation.y=b.radialHeading,P.add(pe)}e.add(P)}const he=new ae({color:"#cbd5e1",roughness:.42,metalness:.32}),me=new ae({color:"#1989ad",emissive:"#083a52",emissiveIntensity:.35,roughness:.34,metalness:.45}),De=new ae({color:"#f97316",roughness:.32,metalness:.3}),We=new ae({color:"#f8fafc",roughness:.25,metalness:.25}),oe=new ae({color:"#38f8ff",emissive:"#00d9ff",emissiveIntensity:1.1,roughness:.22}),ue=new Oe(1.15,1.45,1,10),Te=new Ye(.42,1.45,.42),we=new Ye(.32,.38,1);for(const b of a){if(b.spec.id==="roundabout_hub")continue;const P=b.frames,E=b.spec.width*.5,k=3;for(let O=0;O<P.length;O+=k){const z=P[O],K=b.spec.closed?P[(O+k)%P.length]:P[Math.min(P.length-1,O+k)],de=m(z.point.x,z.point.z),le=z.point.y-de;if(le<=1.5)continue;const pe=Vo(z.point.x,z.point.z).id==="spaceport";if(z!==K){const xe=m(K.point.x,K.point.z);if(K.point.y-xe>1.2)for(const Ue of[-1,1]){const Ge=z.point.clone().addScaledVector(z.right,Ue*(E+.35)),Je=K.point.clone().addScaledVector(K.right,Ue*(E+.35)),Xe=new $(Te,De);Xe.position.copy(Ge).add(new S(0,.65,0)),e.add(Xe);const Me=new S().addVectors(Ge,Je).multiplyScalar(.5).add(new S(0,.92,0)),ut=new $(we,pe?oe:We);ut.scale.z=Ge.distanceTo(Je)*1.04,ut.position.copy(Me),ut.lookAt(Je.clone().add(new S(0,.92,0))),e.add(ut)}}if(O%9===0&&le>2.2){const xe=le+5.2;for(const Ue of[-1,1]){const Ge=z.point.clone().addScaledVector(z.right,Ue*(E*.72)),Je=new $(ue,pe?me:he);Je.scale.y=xe,Je.position.set(Ge.x,Ge.y-xe*.5-1.2,Ge.z),Je.castShadow=!0,e.add(Je)}}}}const Fe=[],it=(b,P,E,k=4.5)=>{const O=f(b,P),z=O.halfWidth*1.44+k+E;return O.dist>z},ke=(b,P,E,k=4.5)=>{if(Math.hypot(b,P)>650||!it(b,P,E,k))return!1;for(let O=0;O<Fe.length;O++){const z=Fe[O],K=b-z.x,de=P-z.z,le=E+z.r;if(K*K+de*de<le*le)return!1}return!0},$e=(b,P,E)=>{Fe.push({x:b,z:P,r:E})},ge=(b,P,E)=>{const k=m(b,P);if(E<=1.5)return k;const O=E*.65;return Math.min(k,m(b+O,P),m(b-O,P),m(b,P+O),m(b,P-O))};for(const b of Zi)$e(b.pos[0],b.pos[2],5.5);for(const b of ji)$e(b.gatePos[0],b.gatePos[2],12);const be=px(),N=new ae({map:be,emissive:"#ffaa00",emissiveMap:be,emissiveIntensity:.95,roughness:.25,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ve=[["roundabout_hub",.14,0,10],["roundabout_hub",.39,0,10],["roundabout_hub",.61,0,10],["roundabout_hub",.87,0,10],["outer_ring",.025,0,11],["outer_ring",.132,0,12],["outer_ring",.235,0,11],["outer_ring",.33,0,11],["outer_ring",.405,0,12],["outer_ring",.472,0,11],["outer_ring",.578,0,11],["outer_ring",.695,0,11],["outer_ring",.848,0,12],["outer_ring",.935,0,11],["radial_sunway",.32,0,10],["radial_sunway",.72,0,10],["radial_alignment",.32,0,10],["radial_alignment",.74,0,10],["radial_spaceport",.32,0,11],["radial_spaceport",.72,0,11],["radial_tokens",.32,0,10],["radial_tokens",.72,0,10],["radial_blackwell",.32,0,10],["radial_blackwell",.72,0,10]];for(const[b,P,E,k]of Ve){const O=Vt(b,P),z=O.point.clone().addScaledVector(O.right,E).addScaledVector(O.up,.11),K=6.2,de=new $(new wn(K,k),N);de.position.copy(z),de.quaternion.setFromRotationMatrix(aa(O)),de.rotateX(-Math.PI/2),e.add(de),t.push({x:Number(z.x.toFixed(2)),y:Number(O.point.y.toFixed(2)),z:Number(z.z.toFixed(2)),heading:O.heading,length:k,width:K})}const Q=new ae({color:"#ff8800",emissive:"#ff5500",emissiveIntensity:.38,roughness:.32}),ie=new ae({color:"#00f5ff",emissive:"#00d9ff",emissiveIntensity:1.55}),J=(b,P,E=2.35)=>{const k=new He,O=P*.5,z=new xc;z.moveTo(-O,0),z.lineTo(O,0),z.lineTo(-O,E),z.closePath();const K=new hr(z,{depth:b,bevelEnabled:!1});K.translate(0,0,-b*.5),K.rotateY(-Math.PI/2);const de=new $(K,Q);de.castShadow=!0,de.receiveShadow=!0,k.add(de);const le=Math.hypot(P,E),pe=new $(new wn(b*.74,le*.92),N);pe.position.set(0,E*.54,0),pe.rotation.x=-Math.PI/2+Math.atan2(E,P),k.add(pe);for(const xe of[-b*.48,b*.48]){const Ue=new $(new Ye(.42,.42,le),ie);Ue.position.set(xe,E*.52,0),Ue.rotation.x=Math.atan2(E,P),k.add(Ue)}return k},ve=[["outer_ring",.088,0,11.5,14.5],["outer_ring",.145,0,12,15.5],["outer_ring",.305,0,11,14.5],["outer_ring",.365,0,11,14],["outer_ring",.455,0,12,16],["outer_ring",.545,0,11.5,14.5],["outer_ring",.652,0,12.5,16],["outer_ring",.745,0,11.5,14.5],["outer_ring",.905,0,12,15],["radial_alignment",.52,0,10.5,13.8],["radial_tokens",.52,0,10.5,14.2]];for(const[b,P,E,k,O]of ve){const z=Vt(b,P),K=z.point.clone().addScaledVector(z.right,E).addScaledVector(z.up,.06),de=9.2,le=J(k,de);le.position.copy(K),le.quaternion.setFromRotationMatrix(aa(z)),e.add(le),$e(K.x,K.z,9),n.push({x:Number(K.x.toFixed(2)),y:Number(z.point.y.toFixed(2)),z:Number(K.z.toFixed(2)),heading:z.heading,width:k,length:de,power:O})}const te=[[-408,-420,.6,11,15.5],[228,345,-.9,12,16.5],[-255,365,1.2,11,15]];for(const[b,P,E,k,O]of te){if(!ke(b,P,7.5,6))continue;const z=m(b,P),K=9.5,de=J(k,K,2.6);de.position.set(b,z-.15,P),de.quaternion.setFromRotationMatrix(uh(E)),e.add(de),$e(b,P,10.5),n.push({x:b,y:Number(z.toFixed(2)),z:P,heading:E,width:k,length:K,power:O})}for(const b of ji){const P=Ls(o,"p_switch_gate",vx);P.scale.setScalar(1.08),P.position.set(b.gatePos[0],b.gatePos[1]-.1,b.gatePos[2]),P.quaternion.setFromRotationMatrix(uh(b.gateHeading)),e.add(P),s.set(b.id,P)}for(const b of Zi){const P=M(b.pos[0],b.pos[2]).height,E=Math.max(b.pos[1],P+1.55);b.pos[1]=Number(E.toFixed(2));const k=Ls(o,"token_shard",xx);k.position.set(b.pos[0],E,b.pos[2]),e.add(k),i.set(b.id,k),r.push({obj:k,kind:"spin",speed:1.8,baseY:E})}const L=(b,P,E,k=0,O=1)=>{const z=Vt(b,P);E.position.copy(z.point).addScaledVector(z.up,k),E.quaternion.setFromRotationMatrix(aa(z)),E.scale.setScalar(O),e.add(E)};for(const b of["radial_sunway","radial_alignment","radial_spaceport","radial_tokens","radial_blackwell"]){const P=Ls(o,"biome_portal_arch",_x);L(b,.16,P,-.25,1)}for(const b of[.02,.23,.495,.64,.955]){const P=Ls(o,"highway_sign_gantry",yx);L("outer_ring",b,P,-.25,1)}const w=new ae({color:"#e63b22",roughness:.3,metalness:.25}),X=new ae({color:"#ffe082",roughness:.28,metalness:.55});for(const b of[.104,.158]){const P=new He;for(const E of[-14.2,14.2]){const k=new $(new Ye(2.5,68,2.5),w);k.position.set(E,-2,0),k.castShadow=!0,P.add(k)}for(const E of[17,29]){const k=new $(new Ye(31,2.5,2.2),w);k.position.set(0,E,0),P.add(k)}for(const E of[-14.2,14.2])for(const k of[-24,-14,14,24]){const O=new S(E,28.5,0),z=new S(E*.9,.4,k),K=new S().subVectors(z,O),de=new $(new Oe(.22,.22,K.length(),6),X);de.position.copy(O).addScaledVector(K,.5),de.quaternion.setFromUnitVectors(new S(0,1,0),K.clone().normalize()),P.add(de);const le=new $(new Ye(2,2,2.4),w);le.position.copy(z),P.add(le)}L("outer_ring",b,P,0,1)}for(const b of[.286,.348,.568]){const P=o.cloneProp("canyon_arch");L("outer_ring",b,P,-2.6,1.12)}const ee=new ae({color:"#ffaa1c",emissive:"#ff7700",emissiveIntensity:2,roughness:.25}),re=new ae({color:"#1e293b",roughness:.5}),se=new ae({color:"#c83424",roughness:.45}),Ne=new ae({color:"#dc2626",roughness:.6});for(const b of[.298,.314,.328,.339]){const P=new He;for(const O of[-14.2,14.2]){const z=new $(new Oe(.3,.38,13.5,8),se);z.position.set(O,5.8,0),P.add(z);const K=new $(new Ye(.75,.75,.75),new ae({color:"#fbbf24",roughness:.3}));K.position.set(O,12.6,0),P.add(K)}const E=[];for(let O=0;O<=18;O++){const z=O/18;E.push(new S(-14.2+z*28.4,12.2-Math.sin(z*Math.PI)*2.1,0))}const k=new as(E);P.add(new $(new dr(k,20,.14,6,!1),Ne));for(let O=0;O<9;O++){const z=k.getPoint((O+1)/10),K=new $(new Oe(.05,.05,.9,6),re);K.position.set(z.x,z.y-.45,0),P.add(K);const de=new $(new Zt(.72,10,8),ee);de.scale.set(.85,1.3,.85),de.position.set(z.x,z.y-1.55,0),P.add(de)}L("outer_ring",b,P,0,1)}for(let b=0;b<6;b++){const P=.382+b*.0145,E=o.cloneProp("quantum_ring_gate");L("outer_ring",P,E,-.2,1.06)}for(let b=0;b<9;b++){const P=.838+b*.0052,E=o.cloneProp("glass_tunnel_arch");L("outer_ring",P,E,-.25,1.12)}const _e=new ae({color:"#00f5ff",emissive:"#00e5ff",emissiveIntensity:2.3}),Ce=new ae({color:"#76b900",emissive:"#76b900",emissiveIntensity:2.1}),nt=new ae({color:"#1e293b",roughness:.35,metalness:.6});for(let b=0;b<4;b++){const P=.772+b*.015,E=new He;for(const z of[-14.6,14.6]){const K=new $(new Ye(1.4,20,1.4),nt);K.position.set(z,7.2,0),E.add(K)}const k=new $(new Ye(30.6,.7,.75),b%2===0?_e:Ce);k.position.set(0,14.2,0),E.add(k);const O=new $(new Ye(30.6,.45,.45),b%2===0?Ce:_e);O.position.set(0,15.8,0),E.add(O),L("outer_ring",P,E,0,1)}const fe=new ae({color:"#cbd5e1",roughness:.48,metalness:.22}),Pe=new ae({color:"#1d2d52",roughness:.42,metalness:.45}),ze=new ae({color:"#ff6a00",emissive:"#ff5500",emissiveIntensity:1.5}),Be=new ae({color:"#cf7438",roughness:.82}),Ie=new ae({color:"#ebb963",roughness:.8}),Ke=(b,P,E,k,O,z,K)=>{if(!ke(P,E,z,4.5))return null;const de=ge(P,E,z),le=m(P,E);if(le<.1)return null;const pe=o.cloneProp(b);if(pe.scale.setScalar(k),K){const xe=le+.5,Ue=new $(new Oe(K.r,K.r*1.12,K.h,16),K.mat);Ue.position.set(P,xe-K.h*.5,E),Ue.receiveShadow=!0,e.add(Ue),pe.position.set(P,xe-.15,E)}else pe.position.set(P,de-.35,E);return pe.rotation.y=O,e.add(pe),$e(P,E,z),pe},je=new $(new Oe(75,78,1.4,48),new ae({map:mx(),roughness:.42,metalness:.12}));je.position.set(0,1.48,0),je.receiveShadow=!0,e.add(je);const ct=Ls(o,"agi_core_monument",gx);ct.position.set(0,2.15,0),ct.scale.setScalar(1.32),e.add(ct),$e(0,0,18);const H=new es("#38f8ff",1400,150,1.35);H.position.set(0,26,0),e.add(H);let Ae=0;ct.traverse(b=>{if(b.name.startsWith("Core_Ring_")){const P=Ae++;r.push({obj:b,kind:"core",speed:(P%2===0?1:-1)*(.65+P*.25),baseY:b.position.y})}else b.name==="Core_Crystal"&&r.push({obj:b,kind:"spin",speed:1.2,baseY:b.position.y})}),Ae===0&&r.push({obj:ct,kind:"core",speed:.28,baseY:2.15});const ne=new ae({color:"#e2e8f0",roughness:.3,metalness:.2}),ce=new ae({color:"#38f8ff",emissive:"#0ea5e9",emissiveIntensity:.95,roughness:.15,transparent:!0,opacity:.88});for(const[b,P]of[[36,36],[-36,36],[36,-36],[-36,-36]]){const E=new He,k=new $(new Dt(6.2,.85,10,24),ne);k.rotation.x=Math.PI/2,k.position.y=.7,E.add(k);const O=new $(new Oe(5.8,5.8,.85,24),ce);O.position.y=.5,E.add(O);const z=new $(new cs(1.6,5.8,12),ce);z.position.y=3.5,E.add(z);const K=new $(new Zt(1.15,12,10),ce);K.position.y=6.2,E.add(K),E.position.set(b,2.12,P),e.add(E),$e(b,P,8.5)}const Re=[-Math.PI*.5,-.22,.72,1.88,-2.85];for(const b of Re){const P=Math.cos(b)*144,E=Math.sin(b)*144;Ke("stadium_grandstand",P,E,1.15,Math.atan2(-P,-E),16,{r:17,h:3,mat:fe})}const Se=new He,Ze=new $(new Zt(13,20,14),new ae({color:"#ffffff",roughness:.25}));Ze.scale.set(1,.85,2.5),Se.add(Ze);const xt=new $(new Oe(11.1,11.1,5.8,20),new ae({color:"#0ea5e9",emissive:"#0284c7",emissiveIntensity:.5}));xt.rotation.x=Math.PI/2,Se.add(xt),Se.position.set(150,96,-120),e.add(Se),r.push({obj:Se,kind:"bob",speed:.55,baseY:96}),Ke("beach_lighthouse",-495,-430,1.55,.55,14,{r:14,h:4.5,mat:fe});const Lt=[[-260,-295,1.35],[-395,-245,1.25],[-215,-395,1.22],[-465,-345,1.3]];for(const[b,P,E]of Lt)Ke("gpu_tower",b,P,E,b*.02,13,{r:12,h:3.5,mat:fe});const lt=[[-305,-520],[-195,-565],[-535,-315],[-520,-205]];for(const[b,P]of lt){const E=Ke("wind_turbine",b,P,1.28,.8,9);if(E){const k=E.getObjectByName("Rotor_Hub");k&&r.push({obj:k,kind:"turbine",speed:1.55,baseY:k.position.y})}}const en=["#ff3b30","#ffd43b","#00c7be","#ff2d95"],fn=new ae({color:"#f8fafc",roughness:.35});[[-315,-490],[-285,-518],[-255,-536],[-345,-475],[-380,-455],[-415,-478],[-445,-452],[-468,-412],[-508,-365],[-525,-335],[-230,-435],[-198,-458],[-172,-495],[-268,-412]].forEach(([b,P],E)=>{if(!ke(b,P,4.2,4))return;const k=m(b,P);if(k<.25)return;const O=new He,z=new $(new Oe(.16,.16,4.4,8),fn);z.position.y=2.1,O.add(z);const K=new $(new cs(2.9,1.35,8),new ae({color:en[E%4],roughness:.4}));K.position.y=4.35,O.add(K),O.position.set(b,k-.2,P),e.add(O),$e(b,P,4.5)});const to=[[295,-468,1.55,.4],[435,-372,1.45,-.7],[265,-295,1.32,.9],[495,-185,1.35,-1.2]];for(const[b,P,E,k]of to)Ke("pagoda_temple",b,P,E,k,15,{r:15,h:6.5,mat:Be});const Ut=392,cn=152;if(ke(Ut,cn,24,5)){const b=m(Ut,cn),P=new $(new Oe(28,32,5.5,12),Pe);P.position.set(Ut,b-.8,cn),P.receiveShadow=!0,e.add(P);const E=new $(new Dt(27.6,.85,8,28),ze);E.rotation.x=Math.PI/2,E.position.set(Ut,b+2,cn),e.add(E);const k=o.cloneProp("agi_rocket");k.position.set(Ut,b+1.8,cn),k.scale.setScalar(2.85),e.add(k),$e(Ut,cn,26);const O=new $(new Oe(8.5,13,6.5,16),new ae({color:"#ff9500",emissive:"#ff6a00",emissiveIntensity:2.6,transparent:!0,opacity:.85}));O.position.set(Ut,b+4.5,cn),e.add(O),r.push({obj:O,kind:"bob",speed:4.5,baseY:b+4.5});const z=new es("#ff9a3c",1800,175,1.35);z.position.set(Ut,b+56,cn),e.add(z)}const xs=562,ys=165,Nn=Ke("spaceport_mech",xs,ys,1.85,-Math.PI*.65,22,{r:22,h:5.5,mat:Pe});if(Nn){r.push({obj:Nn,kind:"bob",speed:1.5,baseY:Nn.position.y});const b=new es("#38bdf8",1500,150,1.35);b.position.set(xs,Nn.position.y+42,ys),e.add(b)}const no=[[435,12,"server_monolith",1.45],[412,-55,"gpu_tower",1.38],[555,255,"server_monolith",1.42],[395,245,"gpu_tower",1.35],[592,62,"server_monolith",1.5]];for(const[b,P,E,k]of no)Ke(E,b,P,k,b*.015,14,{r:14,h:4,mat:Pe});const Ci=[[295,315,36,26],[25,335,32,22],[352,520,34,24],[102,575,30,21]];for(const[b,P,E,k]of Ci){if(!ke(b,P,E*.85,6))continue;const O=ge(b,P,E*.7),z=new He,K=new $(new Oe(E*.72,E,k*.65,9),Be);K.position.y=k*.32-2,K.castShadow=!0,K.receiveShadow=!0,z.add(K);const de=new $(new Oe(E*.62,E*.72,k*.42,9),Ie);de.position.y=k*.78-2,de.castShadow=!0,z.add(de),z.position.set(b,O,P),e.add(z),$e(b,P,E*.9)}const io=[[250,385,36,1.65],[130,390,42,1.85],[325,420,34,1.55],[15,445,40,1.75],[215,535,38,1.6],[410,315,35,1.5]];for(const[b,P,E,k]of io){const O=m(b,P),z=o.cloneProp("floating_crystal_island");z.scale.setScalar(k),z.position.set(b,O+E,P),e.add(z),r.push({obj:z,kind:"bob",speed:.95+b%5*.1,baseY:O+E})}const so=[[325,375],[248,412],[142,342],[68,455],[-45,445],[262,515],[395,442]];for(const[b,P]of so){const E=Ke("wind_turbine",b,P,1.38,-.6,10);if(E){const k=E.getObjectByName("Rotor_Hub");k&&r.push({obj:k,kind:"turbine",speed:1.65,baseY:k.position.y})}}const mr=[[-292,338,"server_monolith",1.65],[-345,372,"gpu_tower",1.55],[-432,325,"server_monolith",1.75],[-465,245,"gpu_tower",1.6],[-298,185,"gpu_tower",1.5],[-385,165,"server_monolith",1.65],[-435,78,"server_monolith",1.55],[-565,112,"gpu_tower",1.75],[-575,18,"server_monolith",1.85],[-562,-72,"gpu_tower",1.65],[-442,-55,"server_monolith",1.5],[-325,85,"gpu_tower",1.45],[-212,335,"server_monolith",1.55],[-195,455,"gpu_tower",1.48],[-428,178,"gpu_tower",1.45],[-525,225,"server_monolith",1.6]];for(const[b,P,E,k]of mr)Ke(E,b,P,k,b*.02+P*.01,14,{r:14,h:4,mat:Pe});const Ms=new ae({color:"#39a845",roughness:.72}),gr=b=>{const P=new He,E=new $(new Oe(.55,.65,4.6,8),Ms);E.position.y=2.3,P.add(E);const k=new $(new Oe(.38,.42,2,7),Ms);k.position.set(-.95,2.8,0),P.add(k);const O=new $(new Oe(.38,.42,1.7,7),Ms);return O.position.set(.95,2.2,0),P.add(O),P.scale.setScalar(b),P};for(let b=0;b<420;b++){const P=bt(b,31.7)*Math.PI*2,E=115+Math.sqrt(bt(b,67.3))*525,k=Math.cos(P)*E,O=Math.sin(P)*E,z=Vo(k,O).id;if(z==="spaceport"&&b%4!==0||z==="blackwell"&&b%3!==0)continue;const K=z==="tokens"&&b%3===0?7:5.2;if(!ke(k,O,K,5.2)||m(k,O)<.45)continue;let le;z==="sunway"?(le=o.cloneProp(b%6===0?"boulder_cluster":"palm_tree"),le.scale.setScalar(1+bt(b,9.2)*.45)):z==="alignment"?(le=o.cloneProp(b%4===0?"boulder_cluster":"autumn_tree"),le.scale.setScalar(1+bt(b,12.5)*.5)):z==="tokens"?b%3===0?(le=o.cloneProp("boulder_cluster"),le.scale.setScalar(.95+bt(b,15.1)*.55)):b%3===1?le=gr(.95+bt(b,19.3)*.55):(le=o.cloneProp("palm_tree"),le.scale.setScalar(.9+bt(b,21.4)*.35)):z==="singularity"?(le=o.cloneProp(b%2===0?"palm_tree":"autumn_tree"),le.scale.setScalar(.95+bt(b,5.1)*.35)):(le=o.cloneProp(b%2===0?"boulder_cluster":"palm_tree"),le.scale.setScalar(.9+bt(b,17.8)*.35));const pe=ge(k,O,K*.6)-.32;le.position.set(k,pe,O),le.rotation.y=bt(b,44.1)*Math.PI*2,e.add(le),$e(k,O,K)}const vr=[[-920,-680,120,88],[880,-760,130,96],[980,320,115,82],[620,920,125,90],[-480,940,110,76],[-960,260,118,84]],_r=new ae({color:"#4da852",roughness:.88});for(const[b,P,E,k]of vr){const O=new $(new Oe(E*.58,E,k+20,10),Be);O.position.set(b,k*.5-12,P),e.add(O);const z=new $(new Oe(E*.6,E*.6,5,10),_r);z.position.set(b,k-3,P),e.add(z)}const xr=[["outer_ring",.05],["outer_ring",.19],["outer_ring",.33],["outer_ring",.47],["outer_ring",.63],["outer_ring",.8],["outer_ring",.93],["roundabout_hub",.16],["radial_sunway",.5],["radial_alignment",.5],["radial_spaceport",.5],["radial_tokens",.5],["radial_blackwell",.5],["outer_ring",.12],["outer_ring",.4],["outer_ring",.72],["roundabout_hub",.42],["roundabout_hub",.9]],A=new Map;return nc.forEach((b,P)=>A.set(b.id,P)),{group:e,skyDome:U,skyUniforms:G,roadPolylines:c,boostPads:t,jumpRamps:n,shardMeshes:i,gateMeshes:s,dynamicProps:r,sampleGround:M,getBiomeAt:Vo,getRoadSpawnPoints:()=>xr.map(([b,P])=>{const E=Vt(b,P);return{pos:E.point.clone(),heading:E.heading,roadIdx:A.get(b)??1,t:P}})}}const ph="agi_world_shards_v1",mh="agi_world_challenges_v1",la=730,Go=12,Ex=[[36,36,7.8],[-36,36,7.8],[36,-36,7.8],[-36,-36,7.8]];function Wo(o){return Math.atan2(Math.sin(o),Math.cos(o))}function gh(o){try{const e=localStorage.getItem(o);if(!e)return new Set;const t=JSON.parse(e);if(Array.isArray(t))return new Set(t.filter(n=>typeof n=="string"))}catch{}return new Set}function vh(o,e){try{localStorage.setItem(o,JSON.stringify([...e]))}catch{}}class Ax{scene;camera;dirLight;hemiLight;assets;audio;cc;world;particles;roadPaths;dynamicPropSet;shardObjSet;shardBaseY=new Map;player;rivals=[];collectedShards;completedChallenges;activeChallenge=null;challengeCooldown=0;guideArrow;currentBiomeId="singularity";biomeToast="";biomeToastTimer=0;bannerText="";bannerTimer=0;activeMusicTrack=null;worldFog;boostPadCooldown=0;jumpRampCooldown=0;bumpSfxCooldown=0;cameraPosSmooth=new S;cameraLookSmooth=new S;cameraShake=0;tmpColorA=new Le;tmpVecA=new S;tmpVecB=new S;tmpVecC=new S;tmpMat=new qe;tmpQuat=new bn;hudRoadPolylines;hudBiomes;constructor(e,t,n,i,s,r,a,c){this.scene=e,this.camera=t,this.dirLight=n,this.hemiLight=i,this.assets=s,this.audio=r,this.cc=c,this.world=Tx(s),this.scene.add(this.world.group),this.particles=new wd(this.scene),this.dynamicPropSet=new Set(this.world.dynamicProps.map(d=>d.obj)),this.shardObjSet=new Set(this.world.shardMeshes.values());for(const[d,u]of this.world.shardMeshes.entries())this.shardBaseY.set(d,u.position.y);this.collectedShards=gh(ph),this.completedChallenges=gh(mh);for(const d of this.collectedShards){const u=this.world.shardMeshes.get(d);u&&(u.visible=!1)}this.roadPaths=this.buildRoadPaths(),this.hudRoadPolylines=this.world.roadPolylines.map(d=>({id:d.id,closed:d.closed,points:d.points.map(u=>({x:u.x,z:u.z}))})),this.hudBiomes=sh.map(d=>({id:d.id,name:d.name,subtitle:d.subtitle,color:d.color,x:d.center[0],z:d.center[1]})),this.guideArrow=this.createGuideArrow(),this.guideArrow.visible=!1,this.scene.add(this.guideArrow);const l=vt.find(d=>d.id===a)??vt[0];this.player=this.createPlayerKart(l),this.scene.add(this.player.root),this.placePlayerAtBiomeHub("singularity",!1);const h=this.world.getBiomeAt(this.player.pos.x,this.player.pos.z);this.currentBiomeId=h.id,this.activeMusicTrack=h.music,this.worldFog=new cr(h.sky.fog,h.sky.fogDensity),this.scene.fog=this.worldFog,this.applyBiomeAtmosphereImmediate(h),this.biomeToast=h.name,this.biomeToastTimer=3.2,this.showBanner("🌍 MUNDO ABERTO AGI — EXPLORE LIVREMENTE!",2.6),this.spawnRoamingRivals(l.id),this.snapCameraBehindPlayer(),this.registerInspectHook()}createGuideArrow(){const e=new He,t=new ae({color:"#ffd43b",emissive:"#00e5ff",emissiveIntensity:1.4,roughness:.25,metalness:.3}),n=new $(new cs(.42,1.05,8),t);n.rotation.x=Math.PI/2,n.position.z=.55,e.add(n);const i=new $(new Oe(.16,.16,.65,8),t);return i.rotation.x=Math.PI/2,i.position.z=-.15,e.add(i),e}buildRoadPaths(){const e=this.world.roadPolylines.filter(n=>n.points.length>=2).map(n=>{const i=n.points.map(c=>new S(c.x,c.y,c.z)),s=[0];let r=0;const a=n.closed?i.length:i.length-1;for(let c=0;c<a;c++){const l=i[c],h=i[(c+1)%i.length];r+=Math.hypot(h.x-l.x,h.z-l.z),s.push(r)}return{id:n.id,closed:n.closed,pts:i,cumLen:s,totalLen:Math.max(1,r),startJunction:null,endJunction:null,midJunctions:[]}}),t=(n,i,s)=>{let r=null;const a=s*s;for(let c=0;c<e.length;c++){if(c===n)continue;const l=e[c];for(let h=0;h<l.pts.length;h++){const d=l.pts[h],u=d.x-i.x,f=d.z-i.z,p=u*u+f*f;p<a&&(!r||p<r.distSq)&&(r={targetRoadIdx:c,targetDist:l.cumLen[h],distSq:p})}}return r};for(let n=0;n<e.length;n++){const i=e[n];if(!i.closed){const s=t(n,i.pts[0],55);s&&(i.startJunction={targetRoadIdx:s.targetRoadIdx,targetDist:s.targetDist},e[s.targetRoadIdx].midJunctions.push({atDist:s.targetDist,targetRoadIdx:n,targetDist:4}));const r=t(n,i.pts[i.pts.length-1],55);r&&(i.endJunction={targetRoadIdx:r.targetRoadIdx,targetDist:r.targetDist},e[r.targetRoadIdx].midJunctions.push({atDist:r.targetDist,targetRoadIdx:n,targetDist:Math.max(0,i.totalLen-4)}))}}return e}sampleRoadPath(e,t){const n=e.pts.length,i=e.closed?n:n-1,s=e.closed?(t%e.totalLen+e.totalLen)%e.totalLen:Math.max(0,Math.min(e.totalLen,t));let r=0,a=i-1;for(;r<a;){const g=r+a>>1;e.cumLen[g+1]<s?r=g+1:a=g}const c=e.cumLen[r],l=e.cumLen[r+1],h=Math.max(1e-4,l-c),d=Math.max(0,Math.min(1,(s-c)/h)),u=e.pts[r],f=e.pts[(r+1)%n],p=new S().lerpVectors(u,f,d),v=new S(f.x-u.x,0,f.z-u.z);v.lengthSq()<1e-4?v.set(0,0,1):v.normalize();const m=new S(v.z,0,-v.x).normalize();return{pos:p,tangent:v,right:m}}computeStats(e){const t=this.cc===50?.86:this.cc===100?1:1.14;return{maxSpeedBase:(45+e.stats.speed*.45)*t,accelBase:(26.5+e.stats.accel*.75)*t,handlingBase:2.15+e.stats.handling*.08,driftChargeMult:.92+e.stats.drift*.028}}createPlayerKart(e){const t=new He,n=new He;t.add(n);const i=this.assets.cloneRacer(e.id);n.add(i);const s=Ki(i),r=new jn(.28,0),a=new an({color:"#38bdf8",transparent:!0,opacity:.92}),c=new $(r,a),l=new $(r,a.clone());c.position.set(-.78,.25,-1),l.position.set(.78,.25,-1),c.visible=!1,l.visible=!1,n.add(c,l);const h=new $(new Dt(1.35,.12,10,28),new an({color:"#00f5ff",transparent:!0,opacity:.9}));h.rotation.x=Math.PI/2,h.position.y=2.4,h.visible=!1,t.add(h);const d=this.computeStats(e);return{profile:e,root:t,visualPivot:n,model:i,rig:s,driftGlowL:c,driftGlowR:l,rescueHalo:h,pos:new S,heading:-Math.PI*.75,speed:0,velY:0,isAirborne:!1,onRoad:!0,smoothUp:new S(0,1,0),isDrifting:!1,driftDir:0,driftTime:0,driftTier:0,ctrBoostGauge:0,ctrComboCount:0,boostTimer:0,boostStrength:0,trickArmed:!1,trickSpin:0,celebrateTimer:0,invulnTimer:0,rescueTimer:0,rescueDuration:.95,rescueStart:new S,rescueEnd:new S,rescueStartHeading:0,rescueEndHeading:0,lastSafePos:new S(-67,2.2,-67),lastSafeHeading:-Math.PI*.75,...d,visualDriftYaw:0,visualRoll:0,visualPitch:0,wheelSpin:0,steerVisual:0,hopSquash:0,exhaustTimer:0,animTime:0}}placePlayerAtBiomeHub(e,t){const n=Tt[e];let i=n.fastTravelPos[0],s=n.fastTravelPos[1],r=n.fastTravelPos[2],a=n.fastTravelHeading;if(e==="singularity"&&Math.hypot(i,r)<26){const h=this.roadPaths.find(d=>d.id==="roundabout_hub");if(h&&h.pts.length>0){let d=h.pts[0],u=-1/0;for(const f of h.pts){const p=-f.x-f.z;p>u&&(u=p,d=f)}i=d.x,s=d.y,r=d.z,a=Math.atan2(-1,-1)}else i=-67,s=2.3,r=-67,a=-Math.PI*.75}const c=this.world.sampleGround(i,r,s+2.5),l=this.player;l.pos.set(i,c.height,r),l.heading=a,l.speed=0,l.velY=0,l.isAirborne=!1,l.onRoad=c.onRoad,l.smoothUp.copy(c.normal),l.isDrifting=!1,l.driftDir=0,l.driftTime=0,l.driftTier=0,l.ctrBoostGauge=0,l.ctrComboCount=0,l.boostTimer=0,l.boostStrength=0,l.trickArmed=!1,l.trickSpin=0,l.rescueTimer=0,l.rescueHalo.visible=!1,l.visualPivot.visible=!0,l.lastSafePos.copy(l.pos),l.lastSafeHeading=a,this.syncKartTransform(l.root,l.pos,l.heading,l.smoothUp,1),t&&(l.celebrateTimer=1.25,l.hopSquash=.85,this.particles.burst(l.pos.clone().add(new S(0,1.4,0)),32,[n.color,"#ffd43b","#00f5ff","#ffffff"],11,1.1,.75))}spawnRoamingRivals(e){const t=vt.filter(s=>s.id!==e),n=this.world.getRoadSpawnPoints(),i=this.cc===50?.88:this.cc===100?1:1.12;t.forEach((s,r)=>{const a=new He,c=new He;a.add(c);const l=this.assets.cloneRacer(s.id);c.add(l);const h=Ki(l);let d=0,u=0,f=r%2===0?1:-1,p=new S,v=0;if(n.length>0&&r<n.length&&this.roadPaths.length>0){const _=n[r];d=Math.max(0,Math.min(this.roadPaths.length-1,_.roadIdx));const R=this.roadPaths[d];u=Math.max(0,Math.min(R.totalLen,_.t*R.totalLen)),p.copy(_.pos),v=_.heading;const C=this.sampleRoadPath(R,u);f=new S(Math.sin(v),0,Math.cos(v)).dot(C.tangent)>=0?1:-1}else if(this.roadPaths.length>0){d=r%this.roadPaths.length;const _=this.roadPaths[d];u=((r*.23+.12)%.86+.07)*_.totalLen;const C=this.sampleRoadPath(_,u);p.copy(C.pos),v=Math.atan2(C.tangent.x*f,C.tangent.z*f)}if(p.distanceTo(this.player.pos)<26&&this.roadPaths.length>0){const _=this.roadPaths[d];u=(u+65)%_.totalLen;const R=this.sampleRoadPath(_,u);p.copy(R.pos),v=Math.atan2(R.tangent.x*f,R.tangent.z*f)}const m=r%2===0?3.2:-3.2,g=this.world.sampleGround(p.x,p.z,p.y+2);p.y=g.height;const y=(29+s.stats.speed*.85+r%3*2.2)*i,x={profile:s,root:a,visualPivot:c,model:l,rig:h,pos:p,heading:v,speed:y*.85,cruiseSpeed:y,smoothUp:g.normal.clone(),roadIdx:d,distAlong:u,dir:f,laneOffset:m,targetLaneOffset:m,laneTimer:2.5+Math.random()*4,junctionCooldown:3+Math.random()*4,wheelSpin:Math.random()*10,steerVisual:0,visualRoll:0,animTime:Math.random()*20};this.syncKartTransform(x.root,x.pos,x.heading,x.smoothUp,1),this.scene.add(x.root),this.rivals.push(x)})}registerInspectHook(){window.__agiOpenWorldInspect={getState:()=>this.getHUDState("openworld"),fastTravel:e=>(this.fastTravel(e),this.getHUDState("openworld")),teleport:(e,t,n)=>(this.teleportPlayer(e,t,n),this.getHUDState("openworld")),triggerChallenge:e=>({started:this.triggerChallengeById(e,!0),state:this.getHUDState("openworld")})}}teleportPlayer(e,t,n){this.cancelActiveChallenge(!1);const i=this.world.sampleGround(e,t,25),s=this.player;s.pos.set(e,i.height,t),typeof n=="number"&&isFinite(n)&&(s.heading=n),s.speed=0,s.velY=0,s.isAirborne=!1,s.onRoad=i.onRoad,s.isDrifting=!1,s.driftTier=0,s.driftTime=0,s.ctrBoostGauge=0,s.boostTimer=0,s.rescueTimer=0,s.rescueHalo.visible=!1,s.smoothUp.copy(i.normal),i.onRoad&&!i.inWater&&(s.lastSafePos.copy(s.pos),s.lastSafeHeading=s.heading),this.syncKartTransform(s.root,s.pos,s.heading,s.smoothUp,1);const r=this.world.getBiomeAt(e,t);this.currentBiomeId=r.id,this.applyBiomeAtmosphereImmediate(r),this.switchMusicIfNeeded(r.music),this.snapCameraBehindPlayer()}fastTravel(e){if(!Tt[e])return;this.cancelActiveChallenge(!1),this.placePlayerAtBiomeHub(e,!0);const t=Tt[e];this.currentBiomeId=t.id,this.applyBiomeAtmosphereImmediate(t),this.biomeToast=t.name,this.biomeToastTimer=3.2,this.showBanner(`⚡ ${t.name.toUpperCase()}`,2),this.audio.play2D("item-ready",.85,1.05,0),this.audio.play2D("boost-mini",.6,1.15,0),this.switchMusicIfNeeded(t.music),this.snapCameraBehindPlayer()}switchRacer(e){const t=vt.find(a=>a.id===e);if(!t||t.id===this.player.profile.id)return;const n=this.player.profile;this.player.visualPivot.remove(this.player.model);const i=this.assets.cloneRacer(t.id);this.player.visualPivot.add(i),this.player.model=i,this.player.rig=Ki(i),this.player.profile=t;const s=this.computeStats(t);this.player.maxSpeedBase=s.maxSpeedBase,this.player.accelBase=s.accelBase,this.player.handlingBase=s.handlingBase,this.player.driftChargeMult=s.driftChargeMult,this.player.hopSquash=.9,this.player.celebrateTimer=1.2;const r=this.rivals.find(a=>a.profile.id===t.id);if(r){r.visualPivot.remove(r.model);const a=this.assets.cloneRacer(n.id);r.visualPivot.add(a),r.model=a,r.rig=Ki(a),r.profile=n}this.audio.play2D("ui-confirm",.85,1.05,0),this.particles.burst(this.player.pos.clone().add(new S(0,1.3,0)),26,[t.color,"#ffd43b","#ffffff"],10,.95,.65),this.showBanner(`🏎️ PILOTO: ${t.name.toUpperCase()}!`,1.8)}triggerChallengeById(e,t=!1){const n=ji.find(i=>i.id===e);return n?(this.activeChallenge&&this.cancelActiveChallenge(!1),t&&Math.hypot(this.player.pos.x-n.gatePos[0],this.player.pos.z-n.gatePos[2])>45&&this.teleportPlayer(n.gatePos[0],n.gatePos[2],n.gateHeading),this.startChallenge(n),!0):!1}update(e,t,n){const i=performance.now()*.001;this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e),this.bannerTimer===0&&(this.bannerText="")),this.biomeToastTimer>0&&(this.biomeToastTimer=Math.max(0,this.biomeToastTimer-e),this.biomeToastTimer===0&&(this.biomeToast="")),this.boostPadCooldown>0&&(this.boostPadCooldown=Math.max(0,this.boostPadCooldown-e)),this.jumpRampCooldown>0&&(this.jumpRampCooldown=Math.max(0,this.jumpRampCooldown-e)),this.bumpSfxCooldown>0&&(this.bumpSfxCooldown=Math.max(0,this.bumpSfxCooldown-e)),this.challengeCooldown>0&&(this.challengeCooldown=Math.max(0,this.challengeCooldown-e)),this.animateWorldProps(e,i),this.updatePlayer(e,t),this.updateRoamingRivals(e),this.resolveKartCollisions(),this.checkShardPickups(),this.updateChallenges(e,i),this.updateBiomeAtmosphere(e),this.particles.update(e),this.updateCameraAndAudio(e,t,n)}animateWorldProps(e,t){for(const n of this.world.dynamicProps)if(n.obj.visible)if(n.kind==="spin")n.obj.rotation.y+=e*n.speed,this.shardObjSet.has(n.obj)&&(n.obj.position.y=n.baseY+Math.sin(t*2.8+n.obj.position.x*.05)*.28);else if(n.kind==="turbine")n.obj.rotation.y+=e*n.speed;else if(n.kind==="bob"){const i=n.obj.position.x*.03+n.obj.position.z*.03,s=n.baseY>25?1.1:.22;n.obj.position.y=n.baseY+Math.sin(t*n.speed+i)*s}else n.kind==="core"&&(n.obj.rotation.y+=e*n.speed,n.obj.name.startsWith("Core_Ring_")&&(n.obj.rotation.x=Math.sin(t*.85+n.speed*2)*.28));for(const[n,i]of this.world.shardMeshes.entries()){if(!i.visible||this.dynamicPropSet.has(i))continue;const s=this.shardBaseY.get(n)??i.position.y;i.rotation.y+=e*2.2,i.position.y=s+Math.sin(t*2.9+i.position.x*.07)*.3}}updatePlayer(e,t){const n=this.player;if(n.animTime+=e,n.boostTimer>0&&(n.boostTimer=Math.max(0,n.boostTimer-e),n.boostTimer===0&&(n.boostStrength=0)),n.hopSquash>0&&(n.hopSquash=Math.max(0,n.hopSquash-e*5.5)),n.celebrateTimer>0&&(n.celebrateTimer=Math.max(0,n.celebrateTimer-e)),n.invulnTimer>0?(n.invulnTimer=Math.max(0,n.invulnTimer-e),n.visualPivot.visible=n.invulnTimer<=0||Math.floor(n.invulnTimer*16)%2===0):n.visualPivot.visible=!0,n.rescueTimer>0){n.rescueTimer=Math.max(0,n.rescueTimer-e);const u=1-n.rescueTimer/n.rescueDuration,f=u*u*(3-2*u);n.pos.lerpVectors(n.rescueStart,n.rescueEnd,f),n.pos.y+=Math.sin(u*Math.PI)*9.5;const p=Wo(n.rescueEndHeading-n.rescueStartHeading);if(n.heading=n.rescueStartHeading+p*f,n.rescueHalo.visible=!0,n.rescueHalo.rotation.z+=e*6,n.smoothUp.lerp(this.tmpVecA.set(0,1,0),Math.min(1,e*8)).normalize(),this.syncKartTransform(n.root,n.pos,n.heading,n.smoothUp,.35),this.updatePlayerVisuals(e,0),n.rescueTimer===0){n.rescueHalo.visible=!1;const v=this.world.sampleGround(n.pos.x,n.pos.z,n.pos.y+1.5);n.pos.y=v.height,n.onRoad=v.onRoad,n.isAirborne=!1,n.velY=0,n.invulnTimer=1.8,n.hopSquash=.72,this.audio.play2D("item-ready",.65,1.15,0),this.particles.burst(n.pos.clone().add(new S(0,.8,0)),18,["#00f5ff","#ffffff","#ffd43b"],8,.85,.45)}return}if(t.resetJustPressed){this.startDroneRescue();return}const i=(t.left?1:0)-(t.right?1:0);if(t.driftJustPressed&&(n.isAirborne&&n.trickArmed?(n.trickArmed=!1,n.trickSpin=Math.PI*2,n.celebrateTimer=1.05,this.triggerPlayerBoost(1.25,14.5,"trick")):n.isAirborne||(n.velY=6.4,n.isAirborne=!0,n.hopSquash=1,this.audio.play2D("kart-hop",.68,1),n.speed>17&&Math.abs(i)>.1&&(n.isDrifting=!0,n.driftDir=i>0?1:-1,n.driftTime=0,n.driftTier=0,n.ctrBoostGauge=0,n.ctrComboCount=0))),n.isDrifting){if(!t.drift||n.speed<12)n.driftTier===3?this.triggerPlayerBoost(1.6,15,3):n.driftTier===2?this.triggerPlayerBoost(1.1,11.5,2):n.driftTier===1&&this.triggerPlayerBoost(.7,8.5,1),n.isDrifting=!1,n.driftTier=0,n.driftTime=0,n.ctrBoostGauge=0,n.ctrComboCount=0;else if(!n.isAirborne){const u=i*n.driftDir>0?1.32:.74;n.driftTime+=e*n.driftChargeMult*u,n.ctrBoostGauge=Math.min(1,n.ctrBoostGauge+e*.78*u);const f=n.driftTier;let p=0;if(n.driftTime>=2.2?p=3:n.driftTime>=1.25?p=2:n.driftTime>=.5&&(p=1),n.driftTier=p,p>f&&p!==0&&this.audio.play2D("drift-charge",.65,.9+p*.16,0),t.ctrBoostJustPressed&&n.ctrBoostGauge>=.68&&n.ctrComboCount<3){n.ctrComboCount++;const v=Math.min(3,n.ctrComboCount);this.triggerPlayerBoost(.9+v*.28,10+v*2.2,v),n.ctrBoostGauge=.08}}}else t.drift&&!n.isAirborne&&n.speed>17&&Math.abs(i)>.1&&(n.isDrifting=!0,n.driftDir=i>0?1:-1,n.driftTime=0,n.driftTier=0,n.ctrBoostGauge=0,n.ctrComboCount=0);const s=!n.onRoad&&n.boostTimer<=0?.78:1,r=n.maxSpeedBase*s+(n.boostTimer>0?n.boostStrength:0);if(t.accel){const u=n.boostTimer>0?2.1:1;n.speed<0?n.speed=Math.min(r,n.speed+42*e):n.speed<r?n.speed=Math.min(r,n.speed+n.accelBase*u*e):n.speed=Math.max(r,n.speed-14*e)}else t.brake?n.speed=Math.max(-15,n.speed-38*e):n.speed>0?n.speed=Math.max(0,n.speed-13*e):n.speed=Math.min(0,n.speed+18*e);if(Math.abs(n.speed)>.4){const u=Math.min(1,Math.abs(n.speed)/13.5),f=n.speed>=0?1:-1,p=n.onRoad||n.boostTimer>0?1:.92;if(n.isDrifting){const v=n.driftDir*1.24+i*1.18;n.heading+=v*n.handlingBase*.58*p*e}else n.heading+=i*n.handlingBase*u*f*p*e;n.heading=Wo(n.heading)}const a=this.tmpVecA.set(Math.sin(n.heading),0,Math.cos(n.heading));if(n.isDrifting){const u=Math.cos(n.heading),f=-Math.sin(n.heading);a.x-=u*n.driftDir*.16,a.z-=f*n.driftDir*.16,a.normalize()}n.pos.x+=a.x*n.speed*e,n.pos.z+=a.z*n.speed*e;const c=n.pos.x*n.pos.x+n.pos.z*n.pos.z;if(c<Go*Go){const u=Math.max(.001,Math.sqrt(c)),f=n.pos.x/u,p=n.pos.z/u;n.pos.x=f*Go,n.pos.z=p*Go,n.speed*=.72,this.bumpSfxCooldown<=0&&(this.bumpSfxCooldown=.35,this.audio.play2D("kart-bump",.58,.96),this.cameraShake=Math.max(this.cameraShake,.18))}else if(c<3600)for(const[u,f,p]of Ex){const v=n.pos.x-u,m=n.pos.z-f,g=v*v+m*m;if(g<p*p&&g>1e-4){const y=Math.sqrt(g);n.pos.x=u+v/y*p,n.pos.z=f+m/y*p,n.speed*=.78,this.bumpSfxCooldown<=0&&(this.bumpSfxCooldown=.35,this.audio.play2D("kart-bump",.52,1.05),this.cameraShake=Math.max(this.cameraShake,.14));break}}const l=this.world.sampleGround(n.pos.x,n.pos.z,n.pos.y);n.onRoad=l.onRoad;const h=Math.hypot(n.pos.x,n.pos.z);if(l.inWater||Math.abs(n.pos.x)>la||Math.abs(n.pos.z)>la||h>la+15){this.startDroneRescue();return}if(n.isAirborne)n.velY-=26.5*e,n.pos.y+=n.velY*e,n.pos.y<=l.height&&(n.pos.y=l.height,n.velY=0,n.isAirborne=!1,n.trickArmed=!1,n.hopSquash=.78,this.particles.burst(n.pos.clone(),8,["#ffffff","#e2e8f0"],5.5,.55,.28));else{const u=n.pos.y-l.height;u>1.35?(n.isAirborne=!0,n.velY=Math.min(0,-1.5),n.trickArmed=u>2.2):(n.pos.y+=(l.height-n.pos.y)*Math.min(1,e*26),Math.abs(n.pos.y-l.height)<.04&&(n.pos.y=l.height))}n.onRoad&&!l.inWater&&!n.isAirborne&&(n.lastSafePos.copy(n.pos),n.lastSafeHeading=n.heading),this.checkBoostPadsAndRamps();const d=n.isAirborne?this.tmpVecB.set(0,1,0):l.normal;n.smoothUp.lerp(d,Math.min(1,e*10)).normalize(),this.syncKartTransform(n.root,n.pos,n.heading,n.smoothUp,Math.min(1,e*14)),this.updatePlayerVisuals(e,i)}checkBoostPadsAndRamps(){const e=this.player;if(!e.isAirborne){if(this.boostPadCooldown<=0)for(const t of this.world.boostPads){const n=e.pos.x-t.x,i=e.pos.z-t.z;if(Math.abs(e.pos.y-t.y)>3.2)continue;const r=Math.max(t.length,t.width)*.65;if(n*n+i*i<r*r){this.boostPadCooldown=.55,this.triggerPlayerBoost(1.2,14.5,"pad");break}}if(this.jumpRampCooldown<=0&&e.speed>14)for(const t of this.world.jumpRamps){const n=e.pos.x-t.x,i=e.pos.z-t.z;if(Math.abs(e.pos.y-t.y)>3.6)continue;const r=Math.cos(-t.heading),a=Math.sin(-t.heading),c=n*r-i*a,l=n*a+i*r;if(Math.abs(c)<t.width*.58&&Math.abs(l)<t.length*.58){this.jumpRampCooldown=.85,e.velY=Math.max(12.5,t.power),e.isAirborne=!0,e.trickArmed=!0,e.hopSquash=.9,e.speed=Math.max(e.speed,e.maxSpeedBase*.92),this.audio.play2D("boost-pad",.72,1.24),this.particles.burst(e.pos.clone(),16,["#00f5ff","#ffd43b","#ffffff"],10,.9,.42);break}}}}triggerPlayerBoost(e,t,n){const i=this.player;i.boostTimer=Math.max(i.boostTimer,e),i.boostStrength=Math.max(i.boostStrength,t);const s=i.maxSpeedBase+t*.72;i.speed=Math.max(i.speed,s),n==="pad"?(this.audio.play2D("boost-pad",.86,1.05),this.cameraShake=Math.max(this.cameraShake,.24)):n==="trick"?(this.audio.play2D("trick-boost",.92,1.05),this.audio.play2D("boost-super",.74,1.1),this.cameraShake=Math.max(this.cameraShake,.26),this.showBanner("✨ TRICK BOOST!!",1.3)):n===3?(i.celebrateTimer=.95,this.audio.play2D("boost-super",.92,1.15),this.cameraShake=Math.max(this.cameraShake,.34),this.showBanner("🔥 AGI ULTRA TURBO!!",1.3)):n===2?(this.audio.play2D("boost-super",.8,1),this.cameraShake=Math.max(this.cameraShake,.2),this.showBanner("⚡ SUPER TURBO!",1.05)):this.audio.play2D("boost-mini",.82,1)}startDroneRescue(){const e=this.player,t=this.findNearestPavedRoadPoint(e.pos.x,e.pos.z);e.rescueStart.copy(e.pos),e.rescueEnd.copy(t.pos),e.rescueStartHeading=e.heading,e.rescueEndHeading=t.heading,e.rescueDuration=.92,e.rescueTimer=e.rescueDuration,e.speed=0,e.velY=0,e.isAirborne=!1,e.isDrifting=!1,e.driftTier=0,e.driftTime=0,e.ctrBoostGauge=0,e.ctrComboCount=0,e.trickArmed=!1,this.audio.play2D("ui-cancel",.72,1.15,0),this.audio.play2D("boost-mini",.55,1.25,0),this.particles.burst(e.pos.clone().add(new S(0,1,0)),18,["#00f5ff","#38bdf8","#ffffff"],9,.9,.5),this.showBanner("🛸 RESGATE DE DRONE!",1.5)}findNearestPavedRoadPoint(e,t){let n=null,i=this.player.lastSafeHeading,s=1/0;for(const r of this.roadPaths){const a=r.pts.length;for(let c=0;c<a;c++){const l=r.pts[c],h=l.x-e,d=l.z-t,u=h*h+d*d;if(u<s){if(l.x*l.x+l.z*l.z<400)continue;s=u,n=l;const f=r.pts[(c+1)%a],p=f.x-l.x,v=f.z-l.z;p*p+v*v>.001&&(i=Math.atan2(p,v))}}}if(n){const r=this.world.sampleGround(n.x,n.z,n.y+2);return{pos:new S(n.x,r.height,n.z),heading:i}}return{pos:this.player.lastSafePos.clone(),heading:this.player.lastSafeHeading}}updatePlayerVisuals(e,t){const n=this.player,i=n.animTime,s=n.isDrifting?n.driftDir*.4:0;n.visualDriftYaw+=(s-n.visualDriftYaw)*Math.min(1,e*11);const r=(n.isDrifting?-n.driftDir*.16:-t*.09)*Math.min(1,Math.abs(n.speed)/28);n.visualRoll+=(r-n.visualRoll)*Math.min(1,e*10);const a=n.boostTimer>0?-.1:n.isAirborne?-n.velY*.018:0;n.visualPitch+=(a-n.visualPitch)*Math.min(1,e*9),n.trickSpin>0&&(n.trickSpin=Math.max(0,n.trickSpin-e*10.5)),n.visualPivot.rotation.set(n.visualPitch,n.visualDriftYaw+n.trickSpin,n.visualRoll);const c=Math.sin(i*16)*.008,l=Math.sin(n.hopSquash*Math.PI)*.16;n.visualPivot.scale.set(1+l*.6,1-l+c,1+l*.4),n.wheelSpin+=n.speed*e*2.4,n.steerVisual+=(t*.44-n.steerVisual)*Math.min(1,e*14),this.animateKartRig(n.rig,n.profile.id,n.wheelSpin,n.steerVisual,n.isDrifting?n.driftDir:0,n.speed,n.boostTimer>0,n.celebrateTimer>0,i,e);const h=n.driftTier===3?"#ff2df7":n.driftTier===2?"#ff8800":n.driftTier===1?"#00e5ff":"#ffffff",d=n.isDrifting&&!n.isAirborne&&n.speed>15;if(n.driftGlowL.visible=d,n.driftGlowR.visible=d,d){const u=.72+n.driftTier*.45+Math.random()*.35;n.driftGlowL.scale.setScalar(u),n.driftGlowR.scale.setScalar(u),n.driftGlowL.material.color.set(h),n.driftGlowR.material.color.set(h)}if(n.exhaustTimer+=e,n.exhaustTimer>.028){if(n.exhaustTimer=0,d&&n.driftTier>0)for(const u of[-.75,.75]){const f=new S(u,.25,-.95).applyMatrix4(n.visualPivot.matrixWorld);this.particles.spawn({pos:f,vel:new S((Math.random()-.5)*4-n.driftDir*2.5,2.5+Math.random()*3.5,(Math.random()-.5)*4),color:n.driftTier===3&&Math.random()>.5?"#fde047":h,sizeStart:.48+n.driftTier*.22,sizeEnd:.04,life:.28,gravity:-9})}if(n.boostTimer>0){const u=n.boostStrength>13?"#00f5ff":"#ff7b00",f=this.getPlayerForward();for(const p of[-.36,.36]){const v=new S(p,.62,-1.35).applyMatrix4(n.visualPivot.matrixWorld);this.particles.spawn({pos:v,vel:f.clone().multiplyScalar(-9).add(new S((Math.random()-.5)*2,1.4+Math.random()*2,(Math.random()-.5)*2)),color:Math.random()>.4?u:"#fff066",sizeStart:1.05,sizeEnd:.08,life:.22,gravity:0})}}if(!n.onRoad&&!n.isAirborne&&n.rescueTimer<=0&&Math.abs(n.speed)>9){const u=this.getOffroadDustColor(this.currentBiomeId);for(const f of[-.78,.78]){const p=new S(f,.18,-1.05).applyMatrix4(n.visualPivot.matrixWorld);this.particles.spawn({pos:p,vel:new S((Math.random()-.5)*3.2,1.8+Math.random()*2.2,(Math.random()-.5)*3.2),color:u,sizeStart:.62,sizeEnd:1.15,life:.38,gravity:-3.5})}}}}getOffroadDustColor(e){switch(e){case"sunway":return Math.random()>.5?"#fde68a":"#f5d08a";case"tokens":return Math.random()>.5?"#f59e0b":"#fcd34d";case"alignment":return Math.random()>.5?"#d97745":"#ea580c";case"blackwell":case"spaceport":return Math.random()>.5?"#94a3b8":"#38bdf8";default:return Math.random()>.5?"#86efac":"#bef264"}}animateKartRig(e,t,n,i,s,r,a,c,l,h){if(e.wheelFL&&(e.wheelFL.rotation.x=n,e.wheelFL.rotation.y=i),e.wheelFR&&(e.wheelFR.rotation.x=n,e.wheelFR.rotation.y=i),e.wheelRL&&(e.wheelRL.rotation.x=n),e.wheelRR&&(e.wheelRR.rotation.x=n),e.steerWheel&&(e.steerWheel.rotation.z=i*1.4),e.driverBody){const d=(s!==0?-s*.24:-i*.32)*Math.min(1,Math.abs(r)/25);e.driverBody.rotation.y=d,e.driverBody.rotation.x=a?.16:Math.sin(l*7)*.03}if(e.driverHead&&(c?(e.driverHead.rotation.x=Math.sin(l*14)*.22,e.driverHead.rotation.y=Math.sin(l*7)*.28):(e.driverHead.rotation.y=i*.72,e.driverHead.rotation.x=a?-.15:Math.sin(l*9)*.04)),e.armL&&e.armR)if(c){const d=Math.sin(l*16)*.35;e.armL.rotation.x=-1.65+d,e.armR.rotation.x=-1.65-d}else e.armL.rotation.x=-i*.22,e.armR.rotation.x=i*.22;for(const d of e.fans)d.rotation.y+=h*(8+Math.abs(r)*.55+(a?22:0));e.specialProp&&(t==="tibo"?(e.specialProp.position.y=1.1+Math.sin(l*4.5)*.07,e.specialProp.rotation.y=l*1.6):e.specialProp.rotation.y+=h*(a?6.5:1.9))}updateRoamingRivals(e){if(this.roadPaths.length!==0)for(const t of this.rivals){t.animTime+=e,t.junctionCooldown>0&&(t.junctionCooldown=Math.max(0,t.junctionCooldown-e)),t.laneTimer-=e,t.laneTimer<=0&&(t.laneTimer=2.8+Math.random()*4,t.targetLaneOffset=(Math.random()*2-1)*4.4);const n=this.player.pos.x-t.pos.x,i=this.player.pos.z-t.pos.z,s=n*n+i*i;let r=t.targetLaneOffset;if(s<324){const _=Math.sin(t.heading),R=Math.cos(t.heading),C=Math.cos(t.heading),I=-Math.sin(t.heading),D=n*_+i*R;D>-2&&D<16&&(r=n*C+i*I>=0?-4.8:4.8)}t.laneOffset+=(r-t.laneOffset)*Math.min(1,e*3.2);let a=this.roadPaths[t.roadIdx];if(t.speed+=(t.cruiseSpeed-t.speed)*Math.min(1,e*2.5),t.distAlong+=t.dir*t.speed*e,a.closed){if(t.distAlong=(t.distAlong%a.totalLen+a.totalLen)%a.totalLen,t.junctionCooldown<=0&&a.midJunctions.length>0){for(const _ of a.midJunctions)if(Math.abs(t.distAlong-_.atDist)<10){if(t.junctionCooldown=7,Math.random()<.28){t.roadIdx=_.targetRoadIdx,t.distAlong=_.targetDist;const C=this.roadPaths[t.roadIdx];t.dir=_.targetDist<C.totalLen*.5?1:-1,a=C}break}}}else if(t.dir===1&&t.distAlong>=a.totalLen-8)if(a.endJunction){t.roadIdx=a.endJunction.targetRoadIdx,t.distAlong=a.endJunction.targetDist,a=this.roadPaths[t.roadIdx];const _=this.sampleRoadPath(a,t.distAlong),R=Math.sin(t.heading),C=Math.cos(t.heading);t.dir=R*_.tangent.x+C*_.tangent.z>=0?1:-1,t.junctionCooldown=6}else t.dir=-1,t.distAlong=a.totalLen-8;else if(t.dir===-1&&t.distAlong<=8)if(a.startJunction){t.roadIdx=a.startJunction.targetRoadIdx,t.distAlong=a.startJunction.targetDist,a=this.roadPaths[t.roadIdx];const _=this.sampleRoadPath(a,t.distAlong),R=Math.sin(t.heading),C=Math.cos(t.heading);t.dir=R*_.tangent.x+C*_.tangent.z>=0?1:-1,t.junctionCooldown=6}else t.dir=1,t.distAlong=8;const c=t.distAlong+t.dir*16,l=this.sampleRoadPath(a,c),h=l.pos.x+l.right.x*t.laneOffset*t.dir,d=l.pos.z+l.right.z*t.laneOffset*t.dir,u=h-t.pos.x,f=d-t.pos.z,p=Math.atan2(u,f),v=Wo(p-t.heading);t.heading=Wo(t.heading+v*Math.min(1,e*5.6)),t.pos.x+=Math.sin(t.heading)*t.speed*e,t.pos.z+=Math.cos(t.heading)*t.speed*e;const m=this.sampleRoadPath(a,t.distAlong);Math.hypot(t.pos.x-m.pos.x,t.pos.z-m.pos.z)>26&&(t.pos.x+=(m.pos.x-t.pos.x)*Math.min(1,e*3.5),t.pos.z+=(m.pos.z-t.pos.z)*Math.min(1,e*3.5));const y=this.world.sampleGround(t.pos.x,t.pos.z,t.pos.y+1.5);t.pos.y+=(y.height-t.pos.y)*Math.min(1,e*20),t.smoothUp.lerp(y.normal,Math.min(1,e*8)).normalize(),this.syncKartTransform(t.root,t.pos,t.heading,t.smoothUp,Math.min(1,e*10));const x=Math.max(-1,Math.min(1,v*2.2));t.wheelSpin+=t.speed*e*2.4,t.steerVisual+=(x*.44-t.steerVisual)*Math.min(1,e*10),t.visualRoll+=(-x*.09-t.visualRoll)*Math.min(1,e*8),t.visualPivot.rotation.set(0,0,t.visualRoll),this.animateKartRig(t.rig,t.profile.id,t.wheelSpin,t.steerVisual,0,t.speed,!1,!1,t.animTime,e)}}resolveKartCollisions(){const n=this.player;if(n.rescueTimer<=0)for(const i of this.rivals){const s=i.pos.x-n.pos.x,r=i.pos.z-n.pos.z,a=Math.abs(i.pos.y-n.pos.y),c=s*s+r*r;if(c<5.76&&c>1e-4&&a<2){const l=Math.sqrt(c),h=s/l,d=r/l,u=(2.4-l)*.55;n.pos.x-=h*u,n.pos.z-=d*u,i.pos.x+=h*u,i.pos.z+=d*u,this.bumpSfxCooldown<=0&&(this.bumpSfxCooldown=.28,this.audio.play2D("kart-bump",.58,1),this.cameraShake=Math.max(this.cameraShake,.16))}}for(let i=0;i<this.rivals.length;i++)for(let s=i+1;s<this.rivals.length;s++){const r=this.rivals[i],a=this.rivals[s],c=a.pos.x-r.pos.x,l=a.pos.z-r.pos.z,h=c*c+l*l;if(h<5.76&&h>1e-4&&Math.abs(a.pos.y-r.pos.y)<2){const d=Math.sqrt(h),u=c/d,f=l/d,p=(2.4-d)*.5;r.pos.x-=u*p,r.pos.z-=f*p,a.pos.x+=u*p,a.pos.z+=f*p}}}checkShardPickups(){const e=this.player;if(!(e.rescueTimer>0))for(const t of Zi){if(this.collectedShards.has(t.id))continue;const n=e.pos.x-t.pos[0],i=e.pos.z-t.pos[2],s=e.pos.y-t.pos[1];if(n*n+i*i<16&&Math.abs(s)<4.2){this.collectedShards.add(t.id),vh(ph,this.collectedShards);const r=this.world.shardMeshes.get(t.id);r&&(r.visible=!1),e.celebrateTimer=1.2,this.particles.burst(new S(t.pos[0],t.pos[1]+1.2,t.pos[2]),30,["#ffd43b","#00f5ff","#ffffff","#ff9f1c"],12,1.15,.78);const a=Zi.length,c=this.collectedShards.size;c===a?(this.audio.play2D("victory-chime",.95,1,0),this.showBanner(`🌟 TODOS OS ${a} FRAGMENTOS AGI COLETADOS!!`,4)):c%5===0?(this.audio.play2D("victory-chime",.78,1.08,0),this.showBanner(`★ FRAGMENTO AGI ${c}/${a}!`,2.2)):(this.audio.play2D("token-coin",.88,1+c%6*.04,0),this.showBanner(`★ FRAGMENTO AGI (${c}/${a})`,1.8))}}}updateChallenges(e,t){const n=this.player;if(!this.activeChallenge){if(this.guideArrow.visible=!1,this.challengeCooldown<=0&&n.rescueTimer<=0)for(const a of ji){const c=n.pos.x-a.gatePos[0],l=n.pos.z-a.gatePos[2],h=Math.abs(n.pos.y-a.gatePos[1]);if(c*c+l*l<49&&h<5.5){this.startChallenge(a);break}}return}const i=this.activeChallenge;i.timeLeft=Math.max(0,i.timeLeft-e);let s=1/0,r=null;for(const a of i.targetMeshes){if(i.collected.has(a.index))continue;if(i.spec.kind==="coins")a.obj.rotation.y+=e*3.4,a.obj.position.y=a.baseY+Math.sin(t*3.8+a.index)*.35;else if(i.spec.kind==="rings"){a.obj.position.y=a.baseY+Math.sin(t*2.5+a.index)*.25;const p=1+Math.sin(t*6+a.index)*.06;a.obj.scale.setScalar(p)}else a.obj.rotation.y+=e*2.1;const c=n.pos.x-a.pos.x,l=n.pos.y+.8-a.pos.y,h=n.pos.z-a.pos.z,d=c*c+h*h,u=d+l*l;let f=!1;i.spec.kind==="coins"?f=d<4.5*4.5&&Math.abs(l)<4.5:i.spec.kind==="rings"?f=u<5.6*5.6:f=d<6.5*6.5&&Math.abs(l)<9,f?(i.collected.add(a.index),a.obj.visible=!1,this.particles.burst(a.pos.clone().add(new S(0,1,0)),22,["#38bdf8","#ffd43b","#ff2d95","#ffffff"],11,1,.55),this.audio.play2D("token-coin",.86,.98+i.collected.size*.055,0)):d<s&&(s=d,r=a.pos)}if(r){this.guideArrow.visible=!0,this.guideArrow.position.set(n.pos.x,n.pos.y+2.85+Math.sin(t*5)*.16,n.pos.z);const a=Math.atan2(r.x-n.pos.x,r.z-n.pos.z);this.guideArrow.rotation.set(0,a,0)}else this.guideArrow.visible=!1;if(i.collected.size>=i.spec.targets.length){this.completedChallenges.add(i.spec.id),vh(mh,this.completedChallenges),n.celebrateTimer=2,this.particles.burst(n.pos.clone().add(new S(0,2,0)),48,["#ffd43b","#00f5ff","#ff2d95","#76b900","#ffffff"],14,1.25,1.1),this.audio.play2D("victory-chime",.96,1,0),this.showBanner("🏆 Desafio Concluído!",3.5),this.cancelActiveChallenge(!0),this.challengeCooldown=4;return}i.timeLeft<=0&&(this.audio.play2D("ui-cancel",.85,.92,0),this.showBanner("⏱️ Tempo esgotado! Tente de novo",3),this.cancelActiveChallenge(!0),this.challengeCooldown=3)}startChallenge(e){const t=new He,n=[];e.targets.forEach((i,s)=>{const r=this.world.sampleGround(i[0],i[2],i[1]+2),a=e.kind==="rings"?Math.max(i[1],r.height+2.35):e.kind==="coins"?Math.max(i[1],r.height+1.35):r.height,c=e.targets[Math.min(s+1,e.targets.length-1)],l=e.targets[Math.max(0,s-1)],h=c[0]-l[0],d=c[2]-l[2],u=h*h+d*d>.01?Math.atan2(h,d):0,f=this.buildChallengeTargetMesh(e.kind,u);f.position.set(i[0],a,i[2]),t.add(f),n.push({index:s,pos:new S(i[0],a,i[2]),obj:f,baseY:a})}),this.scene.add(t),this.activeChallenge={spec:e,timeLeft:e.timeLimit,collected:new Set,targetGroup:t,targetMeshes:n},this.audio.play2D("lap-chime",.9,1.08,0),this.particles.burst(new S(e.gatePos[0],e.gatePos[1]+2.4,e.gatePos[2]),26,["#38bdf8","#2563eb","#ffd43b","#ffffff"],11,1.05,.65),this.showBanner(`⚡ ${e.title.toUpperCase()}!`,2.5),this.switchMusicIfNeeded("neon")}buildChallengeTargetMesh(e,t){const n=new He;if(e==="coins"){const a=new $(new Oe(1.15,1.15,.28,22),new ae({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:1.5,roughness:.2,metalness:.45}));a.rotation.x=Math.PI/2,n.add(a);const c=new $(new Dt(1.38,.14,10,26),new ae({color:"#ffd43b",emissive:"#f59e0b",emissiveIntensity:1.6}));return n.add(c),n}if(e==="rings"){const a=new $(new Dt(3.4,.3,12,32),new ae({color:"#00f5ff",emissive:"#00d4ff",emissiveIntensity:2,roughness:.18}));n.add(a);const c=new $(new Mc(2.3,3.1,28),new an({color:"#ff2d95",transparent:!0,opacity:.36,side:Ht}));return n.add(c),n.rotation.y=t,n}const i=new $(new Oe(1.1,2.3,17,16,1,!0),new an({color:"#00f5ff",transparent:!0,opacity:.34,side:Ht,depthWrite:!1}));i.position.y=8.5,n.add(i);const s=new $(new Dt(3.6,.24,10,32),new ae({color:"#ffd43b",emissive:"#f59e0b",emissiveIntensity:2}));s.rotation.x=Math.PI/2,s.position.y=.45,n.add(s);const r=new $(new jn(1.15,0),new ae({color:"#ffd43b",emissive:"#00f5ff",emissiveIntensity:1.8}));return r.position.y=4.2,n.add(r),n}cancelActiveChallenge(e){if(this.activeChallenge&&(this.scene.remove(this.activeChallenge.targetGroup),this.disposeObject3D(this.activeChallenge.targetGroup),this.activeChallenge=null),this.guideArrow.visible=!1,e){const t=Tt[this.currentBiomeId];t&&this.switchMusicIfNeeded(t.music)}}updateBiomeAtmosphere(e){const t=this.world.getBiomeAt(this.player.pos.x,this.player.pos.z),n=Math.min(1,e*1.85);this.world.skyUniforms.topColor.value.lerp(this.tmpColorA.set(t.sky.top),n),this.world.skyUniforms.midColor.value.lerp(this.tmpColorA.set(t.sky.mid),n),this.world.skyUniforms.bottomColor.value.lerp(this.tmpColorA.set(t.sky.horizon),n),this.worldFog.color.lerp(this.tmpColorA.set(t.sky.fog),n),this.worldFog.density+=(t.sky.fogDensity-this.worldFog.density)*n,this.dirLight.color.lerp(this.tmpColorA.set(t.sky.sunColor),n),this.hemiLight.color.lerp(this.tmpColorA.set(t.sky.hemiSky),n),this.hemiLight.groundColor.lerp(this.tmpColorA.set(t.sky.hemiGround),n),this.world.skyDome.position.set(this.player.pos.x,0,this.player.pos.z),t.id!==this.currentBiomeId&&(this.currentBiomeId=t.id,this.biomeToast=t.name,this.biomeToastTimer=3.2,this.activeChallenge||this.switchMusicIfNeeded(t.music))}applyBiomeAtmosphereImmediate(e){this.world.skyUniforms.topColor.value.set(e.sky.top),this.world.skyUniforms.midColor.value.set(e.sky.mid),this.world.skyUniforms.bottomColor.value.set(e.sky.horizon),this.worldFog.color.set(e.sky.fog),this.worldFog.density=e.sky.fogDensity,this.dirLight.color.set(e.sky.sunColor),this.dirLight.intensity=e.music==="neon"?2.35:2.25,this.hemiLight.color.set(e.sky.hemiSky),this.hemiLight.groundColor.set(e.sky.hemiGround),this.hemiLight.intensity=e.music==="neon"?1.55:1.25,this.world.skyDome.position.set(this.player.pos.x,0,this.player.pos.z)}switchMusicIfNeeded(e){this.activeMusicTrack!==e&&(this.activeMusicTrack=e,this.audio.playMusic(e))}getPlayerForward(){return new S(Math.sin(this.player.heading),0,Math.cos(this.player.heading))}snapCameraBehindPlayer(){const e=this.player,t=this.getPlayerForward();this.cameraPosSmooth.copy(e.pos).addScaledVector(t,-8.8).add(new S(0,4.3,0)),this.cameraLookSmooth.copy(e.pos).addScaledVector(t,11).add(new S(0,1.6,0)),this.camera.position.copy(this.cameraPosSmooth),this.camera.lookAt(this.cameraLookSmooth),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.dirLight.position.set(e.pos.x+85,e.pos.y+115,e.pos.z-75),this.dirLight.target.position.copy(e.pos),this.dirLight.target.updateMatrixWorld()}updateCameraAndAudio(e,t,n){const i=this.player,s=this.getPlayerForward(),r=new S(Math.cos(i.heading),0,-Math.sin(i.heading)),a=n?-9.5:8.8+(i.boostTimer>0?1.8:0),c=i.isDrifting?-i.driftDir*1.45:0,l=i.pos.clone().addScaledVector(s,-a).addScaledVector(r,c).add(new S(0,4.3+(i.isAirborne||i.rescueTimer>0?.8:0),0)),h=this.world.sampleGround(l.x,l.z,l.y);l.y<h.height+1.5&&(l.y=h.height+1.5);const d=i.pos.clone().addScaledVector(s,n?-12:11.5).add(new S(0,1.65,0));this.cameraPosSmooth.lerp(l,Math.min(1,e*9.5)),this.cameraLookSmooth.lerp(d,Math.min(1,e*12));const u=i.boostTimer>0?74:62+Math.min(7,Math.abs(i.speed)/55*6);this.camera.fov+=(u-this.camera.fov)*Math.min(1,e*7),this.camera.updateProjectionMatrix();const f=this.tmpVecC.set(0,0,0);this.cameraShake>0&&(this.cameraShake=Math.max(0,this.cameraShake-e*1.8),f.set((Math.random()-.5)*this.cameraShake*.9,(Math.random()-.5)*this.cameraShake*.9,0)),this.camera.position.copy(this.cameraPosSmooth).add(f),this.camera.lookAt(this.cameraLookSmooth),this.dirLight.position.set(i.pos.x+85,i.pos.y+115,i.pos.z-75),this.dirLight.target.position.copy(i.pos),this.dirLight.target.updateMatrixWorld();const p=new S(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),v=new S(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),m=this.rivals.map(g=>({pos:g.pos,speedRatio:g.speed/48,dist:g.pos.distanceTo(i.pos)})).sort((g,y)=>g.dist-y.dist).slice(0,3);this.audio.updateRaceAudio({cameraPos:this.camera.position,cameraForward:p,cameraUp:v,playerSpeedRatio:Math.abs(i.speed)/48,playerThrottle:t.accel?1:0,isBoosting:i.boostTimer>0,isDrifting:i.isDrifting,driftCharge:i.driftTier,isOffroad:!i.onRoad,isAirborne:i.isAirborne||i.rescueTimer>0,nearestRivals:m})}syncKartTransform(e,t,n,i,s){e.position.copy(t);const r=this.tmpVecA.set(Math.sin(n),0,Math.cos(n)),a=this.tmpVecB.crossVectors(i,r);a.lengthSq()<1e-4?a.set(1,0,0):a.normalize();const c=this.tmpVecC.crossVectors(a,i).normalize();this.tmpMat.makeBasis(a,i,c),this.tmpQuat.setFromRotationMatrix(this.tmpMat),s>=.999?e.quaternion.copy(this.tmpQuat):e.quaternion.slerp(this.tmpQuat,s)}showBanner(e,t=2){this.bannerText=e,this.bannerTimer=t}getHUDState(e){const t=this.player,n=Tt[this.currentBiomeId]??sh[0];return{mode:e,biomeId:n.id,biomeName:n.name,biomeSubtitle:n.subtitle,biomeColor:n.color,biomeToast:this.biomeToast,speedKmh:Math.round(Math.abs(t.speed)*3.85),onRoad:t.onRoad,isDrifting:t.isDrifting,driftTier:t.driftTier,ctrBoostGauge:t.ctrBoostGauge,ctrCombo:t.ctrComboCount,isBoosting:t.boostTimer>0,trickArmed:t.trickArmed,playerX:t.pos.x,playerZ:t.pos.z,playerHeading:t.heading,worldHalfSize:bd*.5,shardsCollected:this.collectedShards.size,shardsTotal:Zi.length,collectedShardIds:[...this.collectedShards],challengesCompleted:this.completedChallenges.size,challengesTotal:ji.length,completedChallengeIds:[...this.completedChallenges],activeChallenge:this.activeChallenge?{id:this.activeChallenge.spec.id,title:this.activeChallenge.spec.title,timeLeft:this.activeChallenge.timeLeft,timeLimit:this.activeChallenge.spec.timeLimit,progress:this.activeChallenge.collected.size,total:this.activeChallenge.spec.targets.length}:null,bannerText:this.bannerText,roadPolylines:this.hudRoadPolylines,rivals:this.rivals.map(i=>({x:i.pos.x,z:i.pos.z,color:i.profile.color,name:i.profile.name})),shards:Zi.map(i=>({id:i.id,x:i.pos[0],z:i.pos[2],collected:this.collectedShards.has(i.id)})),challenges:ji.map(i=>({id:i.id,biomeId:i.biomeId,title:i.title,x:i.gatePos[0],z:i.gatePos[2],completed:this.completedChallenges.has(i.id)})),biomes:this.hudBiomes}}disposeObject3D(e){e.traverse(t=>{const n=t;n.isMesh&&(n.geometry?.dispose(),Array.isArray(n.material)?n.material.forEach(i=>i.dispose()):n.material?.dispose())})}dispose(){this.cancelActiveChallenge(!1),this.scene.remove(this.guideArrow),this.disposeObject3D(this.guideArrow),this.scene.remove(this.player.root);for(const e of this.rivals)this.scene.remove(e.root);this.rivals=[],this.scene.remove(this.world.group),this.particles.dispose(this.scene),delete window.__agiOpenWorldInspect}}class Rx{canvas;renderer;scene;camera;assets;audio;dirLight;hemiLight;mode="attract";pausedFromMode="racing";playMode="quick";trackId="sunway";cc=100;playerRacerId="tibo";builtTrack=null;openWorldSession=null;particles=null;karts=[];playerKart=null;projectiles=[];hazards=[];showcaseGroup=new He;showcaseKart=null;showcaseRig=null;showcaseActive=!0;showcaseBiasRight=!1;showcaseSelectPop=0;showcaseCameraZoom=0;flyoverT=.04;attractCameraAngle=0;inspectOverride=null;clock=new yp;raceTime=0;introTimer=0;countdownTimer=3.2;lastCountdownInt=4;accelHoldDuringCountdown=0;bannerText="";bannerTimer=0;lastZoneIdx=-1;currentZoneName="";cameraPosSmooth=new S(0,6,-12);cameraLookSmooth=new S(0,2,0);cameraShake=0;lookBack=!1;empFlashTimer=0;minimapTrackPts=[];minimapBounds={minX:-300,maxX:300,minZ:-300,maxZ:300};keys=new Set;justPressed=new Set;onHUDUpdate=null;onOpenWorldHUDUpdate=null;constructor(e,t,n){this.canvas=e,this.assets=t,this.audio=n,this.renderer=new u_({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wh,this.renderer.toneMapping=Sh,this.renderer.toneMappingExposure=1.18,this.scene=new lf,this.camera=new Kt(62,window.innerWidth/window.innerHeight,.3,1800),this.hemiLight=new fp("#9ae2ff","#529947",1.2),this.scene.add(this.hemiLight),this.dirLight=new ud("#fff5da",2.25),this.dirLight.position.set(120,150,-100),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(2048,2048),this.dirLight.shadow.camera.near=10,this.dirLight.shadow.camera.far=520;const i=160;this.dirLight.shadow.camera.left=-i,this.dirLight.shadow.camera.right=i,this.dirLight.shadow.camera.top=i,this.dirLight.shadow.camera.bottom=-i,this.dirLight.shadow.bias=-5e-4,this.scene.add(this.dirLight),this.scene.add(this.dirLight.target),this.scene.add(this.showcaseGroup),this.bindEvents(),this.exposeInspectionAPI()}exposeInspectionAPI(){window.__agiInspect={viewTrackPoint:(e,t,n="road")=>{this.cleanupOpenWorld(),(!this.builtTrack||this.trackId!==e)&&this.loadTrack(e);const i=this.builtTrack.spline,s=i.getFrameAt(t);return n==="aerial"?this.inspectOverride={pos:s.point.clone().addScaledVector(s.tangent,-85).addScaledVector(s.right,25).add(new S(0,58,0)),lookAt:s.point.clone().addScaledVector(s.tangent,45)}:this.inspectOverride={pos:s.point.clone().addScaledVector(s.tangent,-18).addScaledVector(s.up,7.5),lookAt:s.point.clone().addScaledVector(s.tangent,42).addScaledVector(s.up,3)},this.dirLight.target.position.copy(s.point),this.dirLight.target.updateMatrixWorld(),{trackId:e,t,totalLengthMeters:Math.round(i.totalLength),zone:this.getZoneName(t)}},clearInspect:()=>{this.inspectOverride=null},getRaceStats:()=>this.playerKart?{mode:this.mode,raceTime:Number(this.raceTime.toFixed(2)),trackLengthM:Math.round(this.builtTrack?.spline.totalLength??0),playerRank:this.playerKart.rank,playerSpeedKmh:Math.round(this.playerKart.speed*3.85),playerProgress:Number(this.playerKart.totalProgress.toFixed(4)),top5:[...this.karts].sort((e,t)=>e.rank-t.rank).slice(0,5).map(e=>({rank:e.rank,name:e.profile.name,isPlayer:e.isPlayer,speedKmh:Math.round(e.speed*3.85),progress:Number(e.totalProgress.toFixed(4))}))}:null}}setHUDListener(e){this.onHUDUpdate=e}setOpenWorldHUDListener(e){this.onOpenWorldHUDUpdate=e}isInOpenWorld(){return this.mode==="openworld"||this.mode==="paused"&&this.pausedFromMode==="openworld"}bindEvents(){window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),window.addEventListener("keydown",e=>{const t=e.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(t)&&e.preventDefault(),this.keys.has(t)||this.justPressed.add(t),this.keys.add(t),t==="KeyC"&&(this.lookBack=!0),t==="Escape"&&(this.mode==="racing"||this.mode==="openworld"||this.mode==="paused")&&this.togglePause()}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),e.code==="KeyC"&&(this.lookBack=!1)})}startLoop(){this.clock.start();const e=()=>{requestAnimationFrame(e);const t=Math.min(.05,this.clock.getDelta());this.step(t),this.renderer.render(this.scene,this.camera)};e()}startAttractMode(e="sunway"){for(this.inspectOverride=null,this.cleanupOpenWorld(),this.mode="attract",this.showcaseActive=!1,this.showcaseKart=null,this.showcaseRig=null;this.showcaseGroup.children.length>0;)this.showcaseGroup.remove(this.showcaseGroup.children[0]);this.audio.stopRaceLoops(),this.audio.playMusic("menu"),(!this.builtTrack||this.trackId!==e)&&this.loadTrack(e),this.clearRaceEntities();const t=this.builtTrack.spline;vt.forEach((n,i)=>{const s=this.assets.cloneRacer(n.id),r=new ra(n,s,!1,100,i),a=(.02+i*.0085)%1,c=t.getFrameAt(a),l=(i%3-1)*3.4;r.pos.copy(c.point).addScaledVector(c.right,l),r.heading=Math.atan2(c.tangent.x,c.tangent.z),r.trackT=a,r.prevTrackT=a,r.speed=38+i%3*2.5,this.scene.add(r.root),this.karts.push(r)}),this.attractCameraAngle=0}startTrackFlyover(e){for(this.inspectOverride=null,this.cleanupOpenWorld(),this.mode="flyover",this.showcaseActive=!1,this.showcaseKart=null,this.showcaseRig=null;this.showcaseGroup.children.length>0;)this.showcaseGroup.remove(this.showcaseGroup.children[0]);this.audio.stopRaceLoops(),this.audio.playMusic("menu"),(!this.builtTrack||this.trackId!==e)&&this.loadTrack(e),this.clearRaceEntities(),this.flyoverT=e==="sunway"?.36:.16}showMenuShowcase(e,t,n=!1){this.inspectOverride=null,this.cleanupOpenWorld(),this.playerRacerId=e,this.mode="menu",this.showcaseActive=!0,this.showcaseBiasRight=n,this.audio.stopRaceLoops(),this.audio.playMusic("menu"),(!this.builtTrack||this.trackId!==t)&&this.loadTrack(t),this.clearRaceEntities(),this.updateShowcaseRacer(e)}updateShowcaseRacer(e){for(this.playerRacerId=e;this.showcaseGroup.children.length>0;)this.showcaseGroup.remove(this.showcaseGroup.children[0]);const t=this.builtTrack?.spline.getFrameAt(0),n=t?t.point.clone().add(new S(0,.42,-10)):new S(0,1,0);this.showcaseGroup.position.copy(n);const i=vt.find(c=>c.id===e)??vt[0],s=new $(new Oe(2.45,2.75,.26,32),new ae({color:"#1e293b",roughness:.22,metalness:.35}));s.position.y=-.14,this.showcaseGroup.add(s);const r=new $(new Dt(2.55,.1,10,36),new ae({color:i.color,emissive:i.color,emissiveIntensity:2}));r.rotation.x=Math.PI/2,r.position.y=-.02,this.showcaseGroup.add(r);const a=this.assets.cloneRacer(e);a.scale.setScalar(1.24),this.showcaseKart=a,this.showcaseRig=Ki(a),this.showcaseGroup.add(a),this.showcaseSelectPop=1,this.showcaseCameraZoom=1,this.particles?.burst(n.clone().add(new S(0,1.2,0)),22,[i.color,"#ffd43b","#ffffff"],8,.8,.55)}loadTrack(e){this.trackId=e,this.builtTrack&&this.scene.remove(this.builtTrack.group),this.particles&&this.particles.dispose(this.scene);const t=mt[e],n=new Z_(t);this.builtTrack=ix(n,this.assets),this.scene.add(this.builtTrack.group),this.particles=new wd(this.scene),this.scene.fog=new cr(t.sky.fog,t.sky.fogDensity),this.dirLight.color.set(t.sky.sunColor),this.dirLight.position.set(...t.sky.sunPos),this.dirLight.intensity=e==="spaceport"?2.45:2.25,this.hemiLight.color.set(t.sky.hemiSky),this.hemiLight.groundColor.set(t.sky.hemiGround),this.hemiLight.intensity=e==="spaceport"?1.75:1.25;let i=1/0,s=-1/0,r=1/0,a=-1/0;for(const l of n.samples)l.point.x<i&&(i=l.point.x),l.point.x>s&&(s=l.point.x),l.point.z<r&&(r=l.point.z),l.point.z>a&&(a=l.point.z);const c=34;this.minimapBounds={minX:i-c,maxX:s+c,minZ:r-c,maxZ:a+c},this.minimapTrackPts=[];for(let l=0;l<n.samples.length;l+=6){const h=n.samples[l].point;this.minimapTrackPts.push(this.worldToMinimap(h.x,h.z))}}worldToMinimap(e,t){const{minX:n,maxX:i,minZ:s,maxZ:r}=this.minimapBounds,a=Math.max(i-n,r-s,1),c=(a-(i-n))*.5,l=(a-(r-s))*.5;return{x:(e-n+c)/a,z:(t-s+l)/a}}clearRaceEntities(){for(const e of this.karts)this.scene.remove(e.root);this.karts=[],this.playerKart=null;for(const e of this.projectiles)this.scene.remove(e.mesh);this.projectiles=[];for(const e of this.hazards)this.scene.remove(e.mesh);this.hazards=[]}cleanupOpenWorld(){this.openWorldSession&&(this.openWorldSession.dispose(),this.openWorldSession=null,this.camera.fov=62,this.camera.updateProjectionMatrix())}startOpenWorld(e,t){for(this.inspectOverride=null,this.playerRacerId=e,this.cc=t,this.showcaseActive=!1,this.showcaseKart=null,this.showcaseRig=null;this.showcaseGroup.children.length>0;)this.showcaseGroup.remove(this.showcaseGroup.children[0]);this.clearRaceEntities(),this.builtTrack&&(this.scene.remove(this.builtTrack.group),this.builtTrack=null),this.particles&&(this.particles.dispose(this.scene),this.particles=null),this.cleanupOpenWorld(),this.openWorldSession=new Ax(this.scene,this.camera,this.dirLight,this.hemiLight,this.assets,this.audio,e,t),this.mode="openworld",this.pausedFromMode="openworld",this.audio.startRaceLoops("openworld"),this.emitOpenWorldHUD()}fastTravelOpenWorld(e){this.openWorldSession&&(this.mode==="paused"&&this.pausedFromMode==="openworld"&&(this.mode="openworld"),this.openWorldSession.fastTravel(e),this.emitOpenWorldHUD())}switchOpenWorldRacer(e){this.playerRacerId=e,this.openWorldSession&&(this.openWorldSession.switchRacer(e),this.emitOpenWorldHUD())}emitOpenWorldHUD(){if(!this.onOpenWorldHUDUpdate||!this.openWorldSession)return;const e=this.mode==="paused"?"paused":"openworld";this.onOpenWorldHUDUpdate(this.openWorldSession.getHUDState(e))}startRace(e,t,n,i="quick"){for(this.inspectOverride=null,this.cleanupOpenWorld(),this.playerRacerId=e,this.cc=n,this.playMode=i,this.pausedFromMode="racing",this.showcaseActive=!1,this.showcaseKart=null,this.showcaseRig=null;this.showcaseGroup.children.length>0;)this.showcaseGroup.remove(this.showcaseGroup.children[0]);(!this.builtTrack||this.trackId!==t)&&this.loadTrack(t),this.clearRaceEntities();for(const r of this.builtTrack.itemBoxes)r.active=i!=="time_trial",r.respawnTimer=0,r.mesh.visible=i!=="time_trial";for(const r of this.builtTrack.coins)r.active=!0,r.respawnTimer=0,r.mesh.visible=!0;this.setTrafficLightState(0);const s=vt.find(r=>r.id===e)??vt[0];if(i==="time_trial"){const r=this.assets.cloneRacer(s.id),a=new ra(s,r,!0,n,0);a.placeOnGrid(this.builtTrack.spline,0),a.heldItem="triple_overclock",a.itemCharges=3,this.scene.add(a.root),this.karts.push(a),this.playerKart=a}else{const r=vt.filter(c=>c.id!==e);[...r.slice(0,6),s,...r.slice(6)].forEach((c,l)=>{const h=c.id===s.id,d=this.assets.cloneRacer(c.id),u=new ra(c,d,h,n,l);u.placeOnGrid(this.builtTrack.spline,l),this.scene.add(u.root),this.karts.push(u),h&&(this.playerKart=u)})}this.mode="intro",this.introTimer=2.1,this.raceTime=0,this.countdownTimer=3.2,this.lastCountdownInt=4,this.accelHoldDuringCountdown=0,this.lastZoneIdx=0,this.currentZoneName=mt[t].zones[0],this.showBanner(`🏁 ${mt[t].name.toUpperCase()}`,2),this.audio.startRaceLoops(t)}setTrafficLightState(e){(this.builtTrack?.trafficLights??[]).forEach((n,i)=>{e===4?(n.color.set("#22c55e"),n.emissive.set("#22c55e"),n.emissiveIntensity=3.2):i<e?(n.color.set("#ef4444"),n.emissive.set("#ef4444"),n.emissiveIntensity=3):(n.color.set("#334155"),n.emissive.set("#1e293b"),n.emissiveIntensity=.4)})}getZoneIndex(e){const t=(e%1+1)%1;return this.trackId==="sunway"?t>=.94||t<.14?0:t<.35?1:t<.54?2:t<.79?3:4:t>=.94||t<.17?0:t<.35?1:t<.55?2:t<.79?3:4}getZoneName(e){const t=mt[this.trackId].zones;return t[this.getZoneIndex(e)]??t[0]}togglePause(){this.mode==="racing"||this.mode==="openworld"?(this.pausedFromMode=this.mode,this.mode="paused",this.audio.play2D("ui-cancel",.65),this.pausedFromMode==="openworld"?this.emitOpenWorldHUD():this.emitHUD()):this.mode==="paused"&&(this.mode=this.pausedFromMode,this.audio.play2D("ui-confirm",.65),this.mode==="openworld"?this.emitOpenWorldHUD():this.emitHUD())}showBanner(e,t=1.9){this.bannerText=e,this.bannerTimer=t}step(e){if(this.mode==="openworld"&&this.openWorldSession){const r=this.readPlayerInput();this.openWorldSession.update(e,r,this.lookBack),this.emitOpenWorldHUD(),this.justPressed.clear();return}if(this.mode==="paused"&&this.pausedFromMode==="openworld"){this.justPressed.clear();return}const t=performance.now()*.001;if(this.builtTrack){for(const r of this.builtTrack.animatedMats)r.offset.y-=e*2.5;for(const r of this.builtTrack.animatedProps)r.update(t);for(const r of this.builtTrack.itemBoxes)r.active?(r.mesh.rotation.y+=e*1.9,r.mesh.rotation.x=Math.sin(t*2.3+r.id)*.25,r.mesh.position.y=r.position.y+Math.sin(t*3.1+r.id)*.22):(r.respawnTimer-=e,r.respawnTimer<=0&&(r.active=!0,r.mesh.visible=!0));for(const r of this.builtTrack.coins)r.active?(r.mesh.rotation.y+=e*3.2,r.mesh.position.y=r.position.y+Math.sin(t*3.8+r.id)*.14):(r.respawnTimer-=e,r.respawnTimer<=0&&(r.active=!0,r.mesh.visible=!0))}if(this.particles?.update(e),this.inspectOverride){this.camera.position.copy(this.inspectOverride.pos),this.camera.lookAt(this.inspectOverride.lookAt),this.justPressed.clear();return}if(this.mode==="attract"&&this.builtTrack&&this.karts.length>0){const r={onBoost:()=>{},onDriftTierUp:()=>{},onHop:()=>{},onFireItem:()=>{},onWallBonk:()=>{},onLapComplete:()=>{},onFinish:()=>{}};for(const f of this.karts)f.update(e,t,!0,null,this.builtTrack.spline,this.karts,this.particles,r);this.resolveKartCollisions();const a=this.karts[3]??this.karts[0],c=a.getForwardVector(),l=new S(Math.cos(a.heading),0,-Math.sin(a.heading));this.attractCameraAngle+=e*.28;const h=Math.sin(this.attractCameraAngle)*7.5,d=a.pos.clone().addScaledVector(c,11.5).addScaledVector(l,h).add(new S(0,4.8+Math.cos(this.attractCameraAngle*.7)*1.4,0));this.cameraPosSmooth.lerp(d,Math.min(1,e*4)),this.cameraLookSmooth.lerp(a.pos.clone().addScaledVector(c,-3).add(new S(0,1.3,0)),Math.min(1,e*5)),this.camera.position.copy(this.cameraPosSmooth),this.camera.lookAt(this.cameraLookSmooth);const u=mt[this.trackId];this.dirLight.position.set(a.pos.x+u.sky.sunPos[0]*.45,a.pos.y+95,a.pos.z+u.sky.sunPos[2]*.45),this.dirLight.target.position.copy(a.pos),this.dirLight.target.updateMatrixWorld(),this.justPressed.clear();return}if(this.mode==="flyover"&&this.builtTrack){this.flyoverT=(this.flyoverT+e*.022)%1;const r=this.builtTrack.spline.getFrameAt(this.flyoverT),a=this.builtTrack.spline.getFrameAt((this.flyoverT+.045)%1),c=r.point.clone().addScaledVector(r.right,Math.sin(t*.45)*14).add(new S(0,18.5,0));this.cameraPosSmooth.lerp(c,Math.min(1,e*3.5)),this.cameraLookSmooth.lerp(a.point.clone().add(new S(0,4.5,0)),Math.min(1,e*4.5)),this.camera.position.copy(this.cameraPosSmooth),this.camera.lookAt(this.cameraLookSmooth),this.dirLight.target.position.copy(r.point),this.dirLight.target.updateMatrixWorld(),this.justPressed.clear();return}if(this.mode==="menu"){if(this.showcaseActive&&this.showcaseKart){this.showcaseSelectPop=Math.max(0,this.showcaseSelectPop-e*1.15),this.showcaseCameraZoom=Math.max(0,this.showcaseCameraZoom-e*2.4);const r=Math.sin(this.showcaseSelectPop*Math.PI)*.72,a=Math.sin(t*8.5)*.03;this.showcaseKart.position.y=r+a,this.showcaseKart.rotation.y+=e*(.58+this.showcaseSelectPop*2.2);const c=Math.sin(this.showcaseSelectPop*Math.PI)*.12;if(this.showcaseKart.scale.set(1.24*(1-c*.4),1.24*(1+c),1.24*(1-c*.4)),this.showcaseRig){const u=this.showcaseRig;if(u.driverBody&&(u.driverBody.rotation.x=Math.sin(t*3.2)*.05,u.driverBody.rotation.y=Math.sin(t*1.8)*.08),u.driverHead&&(u.driverHead.rotation.y=Math.sin(t*2.4)*.25,u.driverHead.rotation.x=Math.sin(t*4.8)*.08-this.showcaseSelectPop*.15),u.armR&&u.armL)if(this.showcaseSelectPop>.05)u.armR.rotation.x=-1.75+Math.sin(t*18)*.35,u.armL.rotation.x=-.35;else{const f=Math.sin(t*.9)>.45?1:0;u.armR.rotation.x+=((f?-1.55+Math.sin(t*11)*.28:0)-u.armR.rotation.x)*Math.min(1,e*8),u.armL.rotation.x+=(Math.sin(t*3)*.08-u.armL.rotation.x)*Math.min(1,e*8)}u.wheelFL&&(u.wheelFL.rotation.x+=e*3.2),u.wheelFR&&(u.wheelFR.rotation.x+=e*3.2),u.wheelRL&&(u.wheelRL.rotation.x+=e*3.2),u.wheelRR&&(u.wheelRR.rotation.x+=e*3.2);for(const f of u.fans)f.rotation.y+=e*16;u.specialProp&&(this.playerRacerId==="tibo"&&(u.specialProp.position.y=1.1+Math.sin(t*4.5)*.08),u.specialProp.rotation.y+=e*2.2)}const l=this.showcaseGroup.position,h=this.showcaseCameraZoom*1.15,d=this.showcaseBiasRight?-2.25:-1.95;this.camera.position.set(l.x+d+Math.sin(t*.35)*.75,l.y+2.45-h*.16,l.z+8.3-h),this.camera.lookAt(l.x+d,l.y+.12,l.z)}this.justPressed.clear();return}if(this.mode==="paused"){this.justPressed.clear();return}if(this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e),this.bannerTimer===0&&(this.bannerText="")),this.empFlashTimer>0&&(this.empFlashTimer=Math.max(0,this.empFlashTimer-e),this.renderer.toneMappingExposure=1.18+this.empFlashTimer*2),this.mode==="intro"){if(this.introTimer-=e,this.playerKart&&this.builtTrack){const c=this.builtTrack.spline.getFrameAt(0),l=1-Math.max(0,this.introTimer/2.1),h=l*l*(3-2*l),d=c.point.clone().addScaledVector(c.tangent,12).addScaledVector(c.right,10).add(new S(0,7.5,0)),u=this.playerKart.getForwardVector(),f=this.playerKart.pos.clone().addScaledVector(u,-9.2).add(new S(0,4.3,0));this.camera.position.lerpVectors(d,f,h);const p=c.point.clone().addScaledVector(c.tangent,-18).add(new S(0,1.5,0)),v=this.playerKart.pos.clone().addScaledVector(u,11).add(new S(0,1.6,0));this.camera.lookAt(p.lerp(v,h)),this.cameraPosSmooth.copy(this.camera.position),this.cameraLookSmooth.copy(v)}this.introTimer<=0&&(this.mode="countdown");const r=this.readPlayerInput(),a=this.makeKartCallbacks();for(const c of this.karts)c.update(e,0,!1,c.isPlayer?r:null,this.builtTrack.spline,this.karts,this.particles,a);this.emitHUD(),this.justPressed.clear();return}if(this.mode==="countdown"){this.countdownTimer-=e,this.keys.has("KeyW")||this.keys.has("ArrowUp")?this.accelHoldDuringCountdown+=e:this.accelHoldDuringCountdown=Math.max(0,this.accelHoldDuringCountdown-e*2.5);const r=Math.ceil(this.countdownTimer);if(r<this.lastCountdownInt&&r>=1&&r<=3&&(this.lastCountdownInt=r,this.setTrafficLightState(4-r),this.audio.play2D("countdown-beep",.85,.92+(3-r)*.08,0)),this.countdownTimer<=0){this.mode="racing",this.setTrafficLightState(4),this.audio.play2D("countdown-go",.95,1,0);const a=this.makeKartCallbacks();this.playerKart&&(this.accelHoldDuringCountdown>=.55&&this.accelHoldDuringCountdown<=1.95?(this.playerKart.triggerBoost(.65,7.5,a,1),this.showBanner("🔥 LARGADA PERFEITA!",1.4)):this.accelHoldDuringCountdown>2.25?(this.playerKart.spinOutTimer=.48,this.audio.play2D("kart-bump",.7,.8),this.showBanner("💨 QUEIMOU A LARGADA!",1.3)):this.showBanner("GO!! ACELERA!",1.2));for(const c of this.karts)!c.isPlayer&&Math.random()<.45&&c.triggerBoost(.55,6.2,a,1)}}else this.mode==="racing"&&(this.raceTime+=e);const n=this.readPlayerInput(),i=this.mode==="racing"||this.mode==="finished",s=this.makeKartCallbacks();for(const r of this.karts)r.update(e,this.raceTime,i,r.isPlayer?n:null,this.builtTrack.spline,this.karts,this.particles,s);if(i&&(this.resolveKartCollisions(),this.resolveWorldPickupsAndPads(s),this.updateProjectilesAndHazards(e),this.computeRankings(),this.playerKart&&this.mode==="racing")){const r=mt[this.trackId].zones,a=this.getZoneIndex(this.playerKart.trackT);this.currentZoneName=r[a],a!==this.lastZoneIdx&&this.playerKart.lap===1&&this.raceTime>3&&(this.lastZoneIdx=a,this.bannerText||this.showBanner(`📍 ${r[a].toUpperCase()}`,1.7))}this.updateCameraAndAudio(e),this.emitHUD(),this.justPressed.clear()}readPlayerInput(){return{accel:this.keys.has("KeyW")||this.keys.has("ArrowUp"),brake:this.keys.has("KeyS")||this.keys.has("ArrowDown"),left:this.keys.has("KeyA")||this.keys.has("ArrowLeft"),right:this.keys.has("KeyD")||this.keys.has("ArrowRight"),drift:this.keys.has("Space")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),driftJustPressed:this.justPressed.has("Space")||this.justPressed.has("ShiftLeft")||this.justPressed.has("ShiftRight"),ctrBoostJustPressed:this.justPressed.has("KeyF")||this.justPressed.has("ControlLeft")||this.justPressed.has("ControlRight"),useItemJustPressed:this.justPressed.has("KeyE")||this.justPressed.has("KeyX")||this.justPressed.has("Enter"),resetJustPressed:this.justPressed.has("KeyR")}}makeKartCallbacks(){return{onBoost:(e,t)=>{e.isPlayer?t==="pad"?(this.audio.play2D("boost-pad",.85,1.05),this.cameraShake=.24):t==="trick"?(this.audio.play2D("trick-boost",.9,1.05),this.audio.play2D("boost-super",.72,1.1),this.showBanner("✨ TRICK BOOST!!",1.2)):t==="item"||t===3?(this.audio.play2D("boost-super",.9,t===3?1.15:1),this.cameraShake=.34,t===3&&this.showBanner("🔥 AGI ULTRA TURBO!!",1.25)):t===2?(this.audio.play2D("boost-super",.78,1),this.cameraShake=.2,this.showBanner("⚡ SUPER TURBO!",1)):this.audio.play2D("boost-mini",.8,1):this.playerKart&&e.pos.distanceTo(this.playerKart.pos)<46&&this.audio.play3D("boost-mini",e.pos,.55)},onDriftTierUp:(e,t)=>{e.isPlayer&&this.audio.play2D("drift-charge",.65,.9+t*.16,0)},onHop:e=>{e.isPlayer&&this.audio.play2D("kart-hop",.68,1)},onFireItem:(e,t)=>this.fireItem(e,t),onWallBonk:e=>{e.isPlayer&&(this.audio.play2D("kart-bump",.6,.95),this.cameraShake=Math.max(this.cameraShake,.2))},onLapComplete:(e,t)=>{if(e.isPlayer){const n=t===this.builtTrack.spline.spec.laps;this.audio.play2D("lap-chime",.95,n?1.18:1,0),this.audio.setFinalLap(n),this.showBanner(n?"⚡ VOLTA FINAL!!":`VOLTA ${t}/${this.builtTrack.spline.spec.laps}!`,2.2)}},onFinish:e=>{e.isPlayer&&(this.mode="finished",this.audio.play2D("victory-chime",.95,1,0),this.audio.setFinalLap(!1),this.showBanner(e.rank===1?"🏆 CAMPEÃO DA AGI RACE!!":`🏁 CHEGADA EM ${e.rank}º LUGAR!`,5),this.particles?.burst(e.pos.clone().add(new S(0,2,0)),48,["#fde047","#00f5ff","#ff2d95","#76b900"],14,1.3,1.2))}}}fireItem(e,t){const n=this.makeKartCallbacks();if(t==="overclock"||t==="triple_overclock"){e.triggerBoost(1.45,14.5,n,"item"),this.particles?.burst(e.pos,18,["#76b900","#fde047","#00f5ff"],10,1,.5),e.isPlayer&&this.showBanner("⚡ GPU OVERCLOCK!!",1.2);return}if(t==="alignment_shield"){e.shieldTimer=6.2,e.isPlayer?(this.audio.play2D("shield-on",.88),this.showBanner("🛡️ ESCUDO CONSTITUCIONAL!",1.6)):this.audio.play3D("shield-on",e.pos,.65);return}if(t==="context_emp"){this.audio.play2D("emp-thunder",.95),this.empFlashTimer=.42,this.cameraShake=.5,e.isPlayer&&this.showBanner("⛈️ EMP DE CONTEXTO GLOBAL!!",2);for(const i of this.karts)i!==e&&i.rank<e.rank&&i.applyHit("emp")&&this.particles?.burst(i.pos,24,["#a855f7","#38bdf8","#ffffff"],11,1.1,.65);return}if(t==="glitch_peel"){const i=this.assets.cloneProp("glitch_peel"),s=e.pos.clone().addScaledVector(e.getForwardVector(),-2.5);i.position.copy(s),this.scene.add(i),this.hazards.push({kind:"glitch_peel",owner:e,mesh:i,pos:s,life:36,armDelay:.45}),e.isPlayer?this.audio.play2D("peel-drop",.8):this.audio.play3D("peel-drop",s,.65);return}if(t==="rlhf_missile"||t==="token_shell"){const i=t==="rlhf_missile",s=i?this.assets.cloneProp("rlhf_rocket"):this.makeTokenShellMesh(),r=e.pos.clone().addScaledVector(e.getForwardVector(),2.8);r.y+=.4,s.position.copy(r),this.scene.add(s);let a=null;if(i){const l=e.rank>1?e.rank-1:2;a=this.karts.find(h=>h.rank===l&&h!==e)??null,a?.isPlayer&&(this.audio.play2D("radar-lock",.85),this.showBanner("⚠️ MÍSSIL RLHF A CAMINHO!",1.5))}this.projectiles.push({kind:t,owner:e,target:a,mesh:s,pos:r,heading:e.heading,speed:i?76:70,life:6.5,bounces:4,trackT:e.trackT});const c=i?"rocket-fire":"shell-fire";e.isPlayer?this.audio.play2D(c,.9):this.audio.play3D(c,r,.78)}}makeTokenShellMesh(){const e=new He,t=new $(new yc(.68,1),new ae({color:"#06b6d4",emissive:"#00f5ff",emissiveIntensity:1.8,roughness:.2}));t.position.y=.55,e.add(t);const n=new $(new Dt(.85,.14,8,18),new ae({color:"#fde047",emissive:"#f59e0b",emissiveIntensity:1.4}));return n.rotation.x=Math.PI/2,n.position.y=.55,e.add(n),e}resolveKartCollisions(){for(let t=0;t<this.karts.length;t++)for(let n=t+1;n<this.karts.length;n++){const i=this.karts[t],s=this.karts[n],r=s.pos.x-i.pos.x,a=s.pos.z-i.pos.z,c=Math.abs(s.pos.y-i.pos.y),l=r*r+a*a;if(l<2.35*2.35&&l>1e-4&&c<1.8){const h=Math.sqrt(l),d=r/h,u=a/h,f=(2.35-h)*.52;i.pos.x-=d*f,i.pos.z-=u*f,s.pos.x+=d*f,s.pos.z+=u*f,i.shieldTimer>0&&s.shieldTimer<=0?s.applyHit("spin",1.1)&&i.isPlayer&&this.audio.play2D("hit-confirm",.85):s.shieldTimer>0&&i.shieldTimer<=0?i.applyHit("spin",1.1)&&s.isPlayer&&this.audio.play2D("hit-confirm",.85):(i.isPlayer||s.isPlayer)&&(this.audio.play2D("kart-bump",.55,1),this.cameraShake=Math.max(this.cameraShake,.16))}}}resolveWorldPickupsAndPads(e){const t=this.builtTrack;for(const n of this.karts){for(const i of t.itemBoxes)if(i.active&&n.pos.distanceToSquared(i.position)<2.65*2.65&&(i.active=!1,i.respawnTimer=4.5,i.mesh.visible=!1,n.giveRandomItem(this.karts.length),this.particles?.burst(i.position,16,["#38bdf8","#ff2d95","#fde047"],9,.9,.45),n.isPlayer)){this.audio.play2D("item-box",.85);let s=0;const r=window.setInterval(()=>{s++,s<7?this.audio.play2D("item-roulette",.42,.95+s*.05,0):(window.clearInterval(r),this.audio.play2D("item-ready",.82))},175)}for(const i of t.coins)i.active&&n.pos.distanceToSquared(i.position)<2.2*2.2&&(i.active=!1,i.respawnTimer=8,i.mesh.visible=!1,n.tokens=Math.min(10,n.tokens+1),this.particles?.burst(i.position,10,["#fde047","#ffffff"],7,.65,.32),n.isPlayer&&this.audio.play2D("token-coin",.72,.96+n.tokens*.025,0));if(!n.isAirborne){for(const i of t.boostZones)n.pos.distanceToSquared(i.position)<4.5*4.5&&n.boostTimer<.65&&n.triggerBoost(1.1,13.5,e,"pad");for(const i of t.rampZones)n.pos.distanceToSquared(i.position)<(i.halfWidth*.85)**2&&n.speed>18&&(n.velY=i.power,n.isAirborne=!0,n.trickArmed=!0,n.isPlayer&&this.audio.play2D("boost-pad",.65,1.2))}}}updateProjectilesAndHazards(e){const t=this.builtTrack.spline,n=t.spec.roadWidth*.5+t.spec.shoulderWidth-1.2;for(let i=this.projectiles.length-1;i>=0;i--){const s=this.projectiles[i];if(s.life-=e,s.life<=0){this.scene.remove(s.mesh),this.projectiles.splice(i,1);continue}if(s.kind==="rlhf_missile"&&s.target&&!s.target.finished){const c=new S().subVectors(s.target.pos,s.pos);if(c.length()<68){const l=Math.atan2(c.x,c.z),h=Math.atan2(Math.sin(l-s.heading),Math.cos(l-s.heading));s.heading+=h*Math.min(1,e*8.5)}else{const l=t.getWorldPoint((s.trackT+.02)%1,0,0),h=new S().subVectors(l,s.pos),d=Math.atan2(h.x,h.z),u=Math.atan2(Math.sin(d-s.heading),Math.cos(d-s.heading));s.heading+=u*Math.min(1,e*6.5)}}s.pos.x+=Math.sin(s.heading)*s.speed*e,s.pos.z+=Math.cos(s.heading)*s.speed*e;const r=t.projectPosition(s.pos,s.trackT);if(s.trackT=r.t,s.pos.y=r.frame.point.y+.35,Math.abs(r.lateral)>n){if(s.bounces<=0){this.particles?.burst(s.pos,14,["#00f5ff","#fde047"],10,.9,.4),this.scene.remove(s.mesh),this.projectiles.splice(i,1);continue}s.bounces--;const c=Math.atan2(r.frame.tangent.x,r.frame.tangent.z);s.heading=c*2-s.heading;const l=r.frame.point.clone().addScaledVector(r.frame.right,Math.sign(r.lateral)*(n-.5));s.pos.x=l.x,s.pos.z=l.z,this.audio.play3D("kart-bump",s.pos,.6,1.35)}s.mesh.position.copy(s.pos),s.kind==="rlhf_missile"?(s.mesh.rotation.y=s.heading+Math.PI,this.particles?.spawn({pos:s.pos.clone(),vel:new S((Math.random()-.5)*2,1.5,(Math.random()-.5)*2),color:Math.random()>.4?"#ff6a00":"#fde047",sizeStart:.75,sizeEnd:.1,life:.25,gravity:1})):s.mesh.rotation.y+=e*14;let a=!1;for(const c of this.karts)if(!(c===s.owner&&s.life>6.1)&&c.pos.distanceToSquared(s.pos)<2.4*2.4){a=!0;const l=c.applyHit("spin",1.3);this.particles?.burst(s.pos,26,["#ff4500","#fde047","#ffffff"],13,1.2,.55),this.audio.play3D("hit-explosion",s.pos,.95),l&&s.owner.isPlayer?(this.audio.play2D("hit-confirm",.9),this.showBanner(`🎯 ACERTOU ${c.profile.name.toUpperCase()}!!`,1.4)):l&&c.isPlayer&&(this.cameraShake=.65,this.showBanner("💥 ATINGIDO!",1.2));break}a&&(this.scene.remove(s.mesh),this.projectiles.splice(i,1))}for(let i=this.hazards.length-1;i>=0;i--){const s=this.hazards[i];if(s.life-=e,s.armDelay=Math.max(0,s.armDelay-e),s.mesh.rotation.y+=e*2.5,s.life<=0){this.scene.remove(s.mesh),this.hazards.splice(i,1);continue}for(const r of this.karts)if(!(r===s.owner&&s.armDelay>0)&&r.pos.distanceToSquared(s.pos)<2.1*2.1&&!r.isAirborne){const a=r.applyHit("spin",1.1);this.particles?.burst(s.pos,20,["#facc15","#ec4899","#00f5ff"],11,1,.5),this.audio.play3D("hit-explosion",s.pos,.72,1.25),a&&s.owner.isPlayer?(this.audio.play2D("hit-confirm",.85),this.showBanner(`🍌 ${r.profile.name.toUpperCase()} ALUCINOU!`,1.5)):a&&r.isPlayer&&(this.cameraShake=.5,this.showBanner("🍌 ERRO 404 — ALUCINAÇÃO!",1.3)),this.scene.remove(s.mesh),this.hazards.splice(i,1);break}}}computeRankings(){[...this.karts].sort((t,n)=>t.finished&&n.finished?t.finishTime-n.finishTime:t.finished?-1:n.finished?1:n.totalProgress-t.totalProgress).forEach((t,n)=>{t.rank=n+1})}updateCameraAndAudio(e){const t=this.playerKart;if(!t)return;const n=t.getForwardVector(),i=new S(Math.cos(t.heading),0,-Math.sin(t.heading));if(this.mode==="finished"){const h=performance.now()*8e-4,d=t.pos.clone().add(new S(Math.sin(h)*7.5,3.5,Math.cos(h)*7.5));this.cameraPosSmooth.lerp(d,Math.min(1,e*3)),this.cameraLookSmooth.lerp(t.pos.clone().add(new S(0,1.3,0)),Math.min(1,e*5))}else{const h=this.lookBack?-9.5:8.6+(t.boostTimer>0?1.8:0),d=t.isDrifting?-t.driftDir*1.45:0,u=t.pos.clone().addScaledVector(n,-h).addScaledVector(i,d).add(new S(0,4.2+(t.isAirborne?.6:0),0)),f=t.pos.clone().addScaledVector(n,this.lookBack?-12:11).add(new S(0,1.6,0));this.cameraPosSmooth.lerp(u,Math.min(1,e*9.5)),this.cameraLookSmooth.lerp(f,Math.min(1,e*12));const p=t.boostTimer>0?74:62+Math.min(7,t.speed/55*6);this.camera.fov+=(p-this.camera.fov)*Math.min(1,e*7),this.camera.updateProjectionMatrix()}const s=new S;this.cameraShake>0&&(this.cameraShake=Math.max(0,this.cameraShake-e*1.8),s.set((Math.random()-.5)*this.cameraShake*.9,(Math.random()-.5)*this.cameraShake*.9,0)),this.camera.position.copy(this.cameraPosSmooth).add(s),this.camera.lookAt(this.cameraLookSmooth);const r=mt[this.trackId];this.dirLight.position.set(t.pos.x+r.sky.sunPos[0]*.45,t.pos.y+95,t.pos.z+r.sky.sunPos[2]*.45),this.dirLight.target.position.copy(t.pos),this.dirLight.target.updateMatrixWorld();const a=new S(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),c=new S(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),l=this.karts.filter(h=>!h.isPlayer).map(h=>({pos:h.pos,speedRatio:h.speed/48,dist:h.pos.distanceTo(t.pos)})).sort((h,d)=>h.dist-d.dist).slice(0,3);this.audio.updateRaceAudio({cameraPos:this.camera.position,cameraForward:a,cameraUp:c,playerSpeedRatio:t.speed/48,playerThrottle:this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0,isBoosting:t.boostTimer>0,isDrifting:t.isDrifting,driftCharge:t.driftTier,isOffroad:t.isOffroad,isAirborne:t.isAirborne,nearestRivals:l})}emitHUD(){if(!this.onHUDUpdate||!this.playerKart||!this.builtTrack)return;const e=this.playerKart,t=[...this.karts].sort((i,s)=>i.rank-s.rank).map(i=>({id:i.profile.id,name:i.profile.name,org:i.profile.org,kartName:i.profile.kartName,color:i.profile.color,rank:i.rank,finished:i.finished,finishTime:i.finishTime,isPlayer:i.isPlayer,bestLap:i.bestLapTime,driftBoosts:i.driftBoostsLanded,progress:i.totalProgress}));let n="";this.mode==="countdown"&&(this.countdownTimer>2?n='⏱️ AGUARDE O "2" PARA ACELERAR...':n="🔥 SEGURE [W / ↑] AGORA PARA LARGADA PERFEITA!"),this.onHUDUpdate({mode:this.mode,countdownValue:Math.max(0,Math.ceil(this.countdownTimer)),rocketStartHint:n,raceTime:this.raceTime,lap:e.lap,totalLaps:this.builtTrack.spline.spec.laps,currentZone:this.currentZoneName,rank:e.rank,totalRacers:this.karts.length,speedKmh:Math.round(Math.abs(e.speed)*3.85),tokens:e.tokens,isDrifting:e.isDrifting,driftTier:e.driftTier,ctrBoostGauge:e.ctrBoostGauge,ctrCombo:e.ctrComboCount,isBoosting:e.boostTimer>0,trickArmed:e.trickArmed,wrongWay:e.wrongWay,heldItem:e.heldItem,itemCharges:e.itemCharges,rouletteActive:e.rouletteTimer>0,rouletteDisplay:e.rouletteDisplay,bannerText:this.bannerText,minimapPoints:this.minimapTrackPts,minimapRacers:this.karts.map(i=>({...this.worldToMinimap(i.pos.x,i.pos.z),color:i.profile.color,isPlayer:i.isPlayer,name:i.profile.name})),standings:t})}}function Is(o){if(!isFinite(o)||o<=0)return"0:00.00";const e=Math.floor(o/60),t=Math.floor(o%60),n=Math.floor(o%1*100);return`${e}:${String(t).padStart(2,"0")}.${String(n).padStart(2,"0")}`}const Cx=[15,12,10,8,6,5,4,3,2,1],qi=["sunway","spaceport"];function Rd(o){try{const e=localStorage.getItem(`agi_race_best_${o}`);return e?parseFloat(e):null}catch{return null}}function Px(o,e){try{const t=Rd(o);if(t===null||e<t)return localStorage.setItem(`agi_race_best_${o}`,String(e)),!0}catch{}return!1}function _h(){return`
    <svg class="game-logo-svg" viewBox="0 0 640 190" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AGI Race">
      <defs>
        <linearGradient id="logoGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFDF0"/>
          <stop offset="48%" stop-color="#FFD43B"/>
          <stop offset="100%" stop-color="#FF5738"/>
        </linearGradient>
        <linearGradient id="logoRibbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0284C7"/>
          <stop offset="50%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#FF2D95"/>
        </linearGradient>
      </defs>
      <!-- Dynamic speed swooshes behind emblem -->
      <path d="M52 136 L588 136 L562 162 L28 162 Z" fill="url(#logoRibbon)" stroke="#0C1426" stroke-width="6"/>
      <!-- Checkered racing accent on ribbon -->
      <g opacity="0.92">
        <rect x="66" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="80" y="149" width="14" height="9" fill="#FFFFFF"/>
        <rect x="94" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="526" y="140" width="14" height="9" fill="#FFFFFF"/>
        <rect x="540" y="149" width="14" height="9" fill="#FFFFFF"/>
      </g>
      <text x="320" y="154" text-anchor="middle" fill="#FFFFFF" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="18" letter-spacing="5">GRAND PRIX</text>
      <!-- Monumental Cartoon Title Wordmark -->
      <g transform="skewX(-8) translate(22, 0)">
        <text x="310" y="114" text-anchor="middle" stroke="#0C1426" stroke-width="22" stroke-linejoin="round" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
        <text x="310" y="114" text-anchor="middle" stroke="#FFFFFF" stroke-width="8" stroke-linejoin="round" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
        <text x="310" y="114" text-anchor="middle" fill="url(#logoGold)" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="112" letter-spacing="2">AGI RACE</text>
      </g>
    </svg>
  `}function xh(o,e,t,n,i){o.beginPath();for(let s=0;s<8;s++){const r=s%2===0?n:i,a=s*Math.PI/4-Math.PI/2,c=e+Math.cos(a)*r,l=t+Math.sin(a)*r;s===0?o.moveTo(c,l):o.lineTo(c,l)}o.closePath()}function yh(o,e,t,n,i){const s=.5+.5*Math.sin(performance.now()*.008);o.save(),o.translate(e,t),o.beginPath(),o.arc(0,0,(11+s*5)*i,0,Math.PI*2),o.fillStyle=`rgba(255, 212, 59, ${.22+s*.16})`,o.fill(),o.rotate(Math.PI-n),o.beginPath(),o.moveTo(0,-11.5*i),o.lineTo(8.5*i,8.5*i),o.lineTo(0,4.2*i),o.lineTo(-8.5*i,8.5*i),o.closePath(),o.fillStyle="#ffd43b",o.fill(),o.lineWidth=2.4*i,o.strokeStyle="#ffffff",o.stroke(),o.restore()}class Lx{container;engine;screen="title";playMode="grand_prix";isOpenWorldMode=!1;selectedRacerId="tibo";selectedTrackId="sunway";selectedCC=100;cupRaceIndex=0;cupPoints=new Map;hudRoot=null;minimapCanvas=null;lastMode="";lastRaceBannerHtml="";owHudRoot=null;owRadarCanvas=null;owMapOpen=!1;owMapCanvas=null;owMapHoverBiome=null;owLastHUD=null;owLastMode="";owLastBannerHtml="";owLastToastText="";owKeyHandler=null;titleKeyHandler=null;constructor(e,t){this.container=e,this.engine=t,this.engine.setHUDListener(n=>this.updateRaceHUD(n)),this.engine.setOpenWorldHUDListener(n=>this.updateOpenWorldHUD(n))}playWipeTransition(e,t){let n=document.getElementById("wipe-curtain");n&&n.remove(),n=document.createElement("div"),n.id="wipe-curtain",n.className="wipe-curtain",n.innerHTML=`<div class="wipe-curtain-badge">${e}</div>`,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("cover")),window.setTimeout(()=>{t(),n.classList.remove("cover"),n.classList.add("exit"),window.setTimeout(()=>n?.remove(),400)},320)}cleanupTitleListener(){this.titleKeyHandler&&(window.removeEventListener("keydown",this.titleKeyHandler),this.titleKeyHandler=null)}cleanupOpenWorldListeners(){this.owKeyHandler&&(window.removeEventListener("keydown",this.owKeyHandler,!0),this.owKeyHandler=null),this.owMapOpen=!1,this.owMapCanvas=null,this.owMapHoverBiome=null,this.owHudRoot=null,this.owRadarCanvas=null}showLoading(e,t){let n=document.getElementById("loading-overlay");n||(n=document.createElement("div"),n.id="loading-overlay",n.className="loading-overlay pointer-auto",n.innerHTML=`
        ${_h()}
        <div class="loading-bar-wrap"><div class="loading-bar-fill" id="load-bar"></div></div>
        <div id="load-label" style="font-family:var(--font-display);font-weight:600;font-size:1.05rem;text-shadow:0 2px 6px rgba(12,20,38,0.6)">Preparando a pista...</div>
      `,this.container.appendChild(n));const i=document.getElementById("load-bar"),s=document.getElementById("load-label");i&&(i.style.width=`${e}%`),s&&(s.textContent=`${t} (${e}%)`)}hideLoading(){const e=document.getElementById("loading-overlay");e&&(e.classList.add("hidden"),window.setTimeout(()=>e.remove(),480))}renderMainMenu(){this.renderTitleScreen()}renderTitleScreen(){this.cleanupTitleListener(),this.cleanupOpenWorldListeners(),this.screen="title",this.lastMode="attract",this.hudRoot=null,this.minimapCanvas=null,this.engine.startAttractMode("sunway"),this.engine.audio.playMusic("menu"),this.container.innerHTML=`
      <div class="title-screen pointer-auto" id="title-screen">
        <div class="title-logo-lockup">
          ${_h()}
          <div class="title-tagline">A corrida das mentes mais rápidas do planeta</div>
        </div>

        <div class="title-prompt-area">
          <button class="press-start-btn" id="btn-title-start">JOGAR</button>
          <div class="title-hint-sub">Pressione qualquer tecla ou clique para entrar</div>
        </div>
      </div>
    `;const e=async()=>{this.screen==="title"&&(this.cleanupTitleListener(),await this.engine.audio.unlock(),this.engine.audio.playMusic("menu"),this.engine.audio.play2D("ui-confirm",.85),this.playWipeTransition("AGI RACE",()=>this.renderHubScreen()))};document.getElementById("title-screen")?.addEventListener("click",e),this.titleKeyHandler=t=>{["Shift","Control","Alt","Meta"].includes(t.key)||e()},window.addEventListener("keydown",this.titleKeyHandler)}renderHubScreen(){this.cleanupTitleListener(),this.cleanupOpenWorldListeners(),this.screen="hub",this.lastMode="menu",this.hudRoot=null,this.minimapCanvas=null,this.engine.showMenuShowcase(this.selectedRacerId,this.selectedTrackId,!0),this.engine.audio.playMusic("menu");const e=vt.find(t=>t.id===this.selectedRacerId)??vt[0];this.container.innerHTML=`
      <div class="hub-screen">
        <div class="hub-topbar pointer-auto">
          <div class="hub-wordmark">AGI RACE</div>
          <button class="hub-nav-back" id="hub-back-title">← Tela Inicial</button>
        </div>

        <div class="hub-menu-stack pointer-auto">
          <button class="mode-tile world-flagship" data-mode="open_world">
            <div class="mode-icon">🌍</div>
            <div class="mode-tile-text">
              <div class="mode-tile-head">
                <h2>Mundo Aberto</h2>
                <span class="mode-flagship-tag">DESTAQUE</span>
              </div>
              <p>Explore 6 biomas interconectados, estradas, desafios e fragmentos AGI</p>
            </div>
          </button>

          <button class="mode-tile primary" data-mode="grand_prix">
            <div class="mode-icon">🏆</div>
            <div class="mode-tile-text">
              <h2>Grand Prix</h2>
              <p>Dispute a Copa AGI nas duas arenas e conquiste o troféu</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="quick">
            <div class="mode-icon">🏁</div>
            <div class="mode-tile-text">
              <h2>Corrida Rápida</h2>
              <p>Escolha piloto, pista e cilindrada e caia direto na disputa</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="time_trial">
            <div class="mode-icon">⏱️</div>
            <div class="mode-tile-text">
              <h2>Contra o Relógio</h2>
              <p>Pista livre com 3 turbos para cravar seu melhor recorde</p>
            </div>
          </button>

          <button class="mode-tile" data-mode="options">
            <div class="mode-icon">⚙️</div>
            <div class="mode-tile-text">
              <h2>Opções e Controles</h2>
              <p>Ajuste música, som e confira todos os comandos do kart</p>
            </div>
          </button>
        </div>

        <div class="hub-stage-right">
          <div class="paddock-caption">
            <div class="paddock-caption-name">${e.name}</div>
            <div class="paddock-caption-sub">${e.kartName} · ${e.org}</div>
          </div>
        </div>

        <div class="hub-footer-hints">
          <span>Use <span class="kbd-inline">WASD</span> ou <span class="kbd-inline">Setas</span> para dirigir · <span class="kbd-inline">Espaço</span> Drift &amp; Pulo · <span class="kbd-inline">M</span> Mapa</span>
          <span>Mundo Aberto · 6 Biomas · 10 Pilotos</span>
        </div>
      </div>
      <div id="options-modal-slot"></div>
    `,document.getElementById("hub-back-title")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.7),this.playWipeTransition("AGI RACE",()=>this.renderTitleScreen())}),this.container.querySelectorAll("[data-mode]").forEach(t=>{t.addEventListener("mouseenter",()=>this.engine.audio.play2D("ui-focus",.35)),t.addEventListener("click",async()=>{await this.engine.audio.unlock(),this.engine.audio.playMusic("menu");const n=t.dataset.mode;if(n==="options"){this.engine.audio.play2D("ui-select",.7),this.openOptionsModal("options-modal-slot");return}if(n==="open_world"){this.isOpenWorldMode=!0,this.engine.audio.play2D("ui-confirm",.85),this.renderPilotSelectScreen();return}this.isOpenWorldMode=!1,this.playMode=n,this.engine.audio.play2D("ui-confirm",.8),this.renderPilotSelectScreen()})})}renderPilotSelectScreen(){this.screen="pilots",this.engine.showMenuShowcase(this.selectedRacerId,this.selectedTrackId,!0),this.engine.audio.playMusic("menu");const e=vt.find(s=>s.id===this.selectedRacerId)??vt[0],t=this.isOpenWorldMode?"Mundo Aberto":this.playMode==="grand_prix"?"Grand Prix · Copa AGI":this.playMode==="time_trial"?"Contra o Relógio":"Corrida Rápida",n=this.isOpenWorldMode?`
          <span class="step-item active">Mundo Aberto</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item active">Escolher Piloto</span>
        `:`
          <span class="step-item active">${t}</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item active">1. Piloto</span>
          <span style="opacity:0.45;">›</span>
          <span class="step-item">2. Circuito</span>
        `,i=this.isOpenWorldMode?`
          <div class="pilot-footer-actions">
            <div class="segmented-cc compact" id="ow-cc-segmented">
              ${[50,100,150].map(s=>`
                <label class="${s===this.selectedCC?"active":""}" data-cc="${s}">
                  <input type="radio" name="ow-cc" value="${s}" ${s===this.selectedCC?"checked":""} />
                  ${s}cc
                </label>
              `).join("")}
            </div>
            <button class="primary-cta-btn world-cta" id="btn-launch-openworld">🌍 Entrar no Mundo Aberto →</button>
          </div>
        `:'<button class="primary-cta-btn" id="btn-to-tracks">Escolher Circuito →</button>';this.container.innerHTML=`
      <div class="select-screen">
        <div class="hub-topbar pointer-auto">
          <div class="step-nav">
            <button class="hub-nav-back" id="pilots-back">← Voltar</button>
            <h1 class="screen-heading">Escolha seu Piloto</h1>
          </div>
          <div class="step-progress">${n}</div>
        </div>

        <div class="pilot-panel pointer-auto">
          <div class="racer-grid" id="racer-grid">
            ${vt.map(s=>`
              <button class="racer-btn ${s.id===this.selectedRacerId?"selected":""}" data-racer="${s.id}">
                <div class="racer-swatch" style="background:${s.color};">${s.name.slice(0,2).toUpperCase()}</div>
                <div class="racer-btn-info">
                  <div class="racer-btn-name">${s.name}</div>
                  <div class="racer-btn-org">${s.org}</div>
                </div>
              </button>
            `).join("")}
          </div>
        </div>

        <div class="pilot-stage">
          <div class="spotlight-card" id="spotlight-card">
            ${this.renderSpotlightInner(e)}
          </div>
        </div>

        <div class="select-footer pointer-auto">
          <div style="font-weight:800;color:rgba(255,255,255,0.88);text-shadow:0 2px 6px rgba(12,20,38,0.8);">
            Clique em um piloto para ver o kart e os atributos
          </div>
          ${i}
        </div>
      </div>
    `,document.getElementById("pilots-back")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.7),this.renderHubScreen()}),this.container.querySelectorAll("[data-racer]").forEach(s=>{s.addEventListener("mouseenter",()=>this.engine.audio.play2D("ui-focus",.35)),s.addEventListener("click",async()=>{await this.engine.audio.unlock();const r=s.dataset.racer;this.selectedRacerId=r,this.engine.audio.play2D("ui-select",.75),this.engine.updateShowcaseRacer(r),this.container.querySelectorAll("[data-racer]").forEach(l=>l.classList.remove("selected")),s.classList.add("selected");const a=vt.find(l=>l.id===r)??vt[0],c=document.getElementById("spotlight-card");c&&(c.classList.remove("spotlight-pop"),c.offsetWidth,c.innerHTML=this.renderSpotlightInner(a),c.classList.add("spotlight-pop"))})}),this.isOpenWorldMode?(this.container.querySelectorAll("#ow-cc-segmented [data-cc]").forEach(s=>{s.addEventListener("click",()=>{this.selectedCC=Number(s.dataset.cc),this.engine.audio.play2D("ui-select",.65),this.container.querySelectorAll("#ow-cc-segmented [data-cc]").forEach(r=>r.classList.remove("active")),s.classList.add("active")})}),document.getElementById("btn-launch-openworld")?.addEventListener("click",async()=>{await this.engine.audio.unlock(),this.engine.audio.play2D("ui-confirm",.9),this.launchOpenWorld()})):document.getElementById("btn-to-tracks")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-confirm",.8),this.playMode==="grand_prix"&&(this.selectedTrackId="sunway"),this.renderTrackSelectScreen()})}renderSpotlightInner(e){const t=(n,i)=>`
      <div class="stat-row">
        <div class="stat-label"><span>${n}</span><span>${i}/10</span></div>
        <div class="stat-bar"><div class="stat-fill" style="width:${i*10}%;"></div></div>
      </div>
    `;return`
      <div class="spotlight-top">
        <div class="spotlight-name">${e.name}</div>
        <div class="spotlight-kart">${e.kartName}</div>
      </div>
      <div class="spotlight-role">${e.org} · ${e.title}</div>
      <div class="spotlight-quote">${e.quote}</div>
      <div class="stats-grid">
        ${t("Velocidade",e.stats.speed)}
        ${t("Aceleração",e.stats.accel)}
        ${t("Curva",e.stats.handling)}
        ${t("Turbo",e.stats.drift)}
      </div>
    `}renderTrackSelectScreen(){this.screen="tracks",this.engine.startTrackFlyover(this.selectedTrackId),this.engine.audio.playMusic("menu");const e=vt.find(n=>n.id===this.selectedRacerId)??vt[0],t=this.playMode==="grand_prix";this.container.innerHTML=`
      <div class="tracks-screen">
        <div class="hub-topbar pointer-auto">
          <div class="step-nav">
            <button class="hub-nav-back" id="tracks-back">← Pilotos</button>
            <h1 class="screen-heading">${t?"Copa AGI · 2 Circuitos":"Escolha o Circuito"}</h1>
          </div>
          <div class="step-progress">
            <span class="step-item">${e.name} (${e.kartName})</span>
            <span style="opacity:0.45;">›</span>
            <span class="step-item active">2. Circuito</span>
          </div>
        </div>

        <div class="tracks-bottom-dock pointer-auto">
          <div class="tracks-cards-row">
            ${["sunway","spaceport"].map((n,i)=>{const s=mt[n],r=Rd(n);return`
                <button class="circuit-card ${n===this.selectedTrackId?"selected":""}" data-track="${n}" style="background:${s.previewGradient};">
                  <div class="circuit-card-head">
                    <h3>${t?`Etapa ${i+1}: `:""}${s.name}</h3>
                    <span class="circuit-record">${r?`Recorde ${Is(r)}`:"3 Voltas"}</span>
                  </div>
                  <p>${s.description}</p>
                  <div class="circuit-zones-line">${s.zones.join(" · ")}</div>
                </button>
              `}).join("")}
          </div>

          <div class="launch-controls-box">
            <div style="font-family:var(--font-display);font-weight:700;font-size:1rem;color:#ffd43b;">Cilindrada</div>
            <div class="segmented-cc" id="cc-segmented">
              ${[50,100,150].map(n=>`
                <label class="${n===this.selectedCC?"active":""}" data-cc="${n}">
                  <input type="radio" name="cc" value="${n}" ${n===this.selectedCC?"checked":""} />
                  ${n}cc
                </label>
              `).join("")}
            </div>

            <button class="primary-cta-btn" id="btn-launch-race">
              ${t?"🏆 Iniciar Copa AGI":this.playMode==="time_trial"?"⏱️ Iniciar Tomada":"🏁 Largar Agora!"}
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("tracks-back")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.7),this.renderPilotSelectScreen()}),this.container.querySelectorAll("[data-track]").forEach(n=>{n.addEventListener("click",()=>{const i=n.dataset.track;i!==this.selectedTrackId&&(this.selectedTrackId=i,this.engine.audio.play2D("ui-tab",.78),this.engine.startTrackFlyover(i),this.container.querySelectorAll("[data-track]").forEach(s=>s.classList.remove("selected")),n.classList.add("selected"))})}),this.container.querySelectorAll("[data-cc]").forEach(n=>{n.addEventListener("click",()=>{this.selectedCC=Number(n.dataset.cc),this.engine.audio.play2D("ui-select",.65),this.container.querySelectorAll("[data-cc]").forEach(i=>i.classList.remove("active")),n.classList.add("active")})}),document.getElementById("btn-launch-race")?.addEventListener("click",async()=>{await this.engine.audio.unlock(),this.engine.audio.play2D("ui-confirm",.9),this.playMode==="grand_prix"&&(this.cupRaceIndex=0,this.cupPoints.clear(),vt.forEach(n=>this.cupPoints.set(n.id,0)),this.selectedTrackId=qi[0]),this.launchCurrentRace()})}launchCurrentRace(){this.cleanupOpenWorldListeners(),this.screen="racing",this.lastMode="",this.lastRaceBannerHtml="";const e=mt[this.selectedTrackId].name.toUpperCase();this.playWipeTransition(`🏁 ${e}`,()=>{this.mountRaceHUD(),this.engine.startRace(this.selectedRacerId,this.selectedTrackId,this.selectedCC,this.playMode)})}launchOpenWorld(){this.cleanupTitleListener(),this.cleanupOpenWorldListeners(),this.screen="openworld",this.owLastMode="",this.owLastBannerHtml="",this.owLastToastText="",this.owLastHUD=null,this.playWipeTransition("AGI WORLD",()=>{this.renderOpenWorldHUD(),this.engine.startOpenWorld(this.selectedRacerId,this.selectedCC)})}openOptionsModal(e,t){const n=document.getElementById(e);if(!n)return;const i=Math.round(this.engine.audio.musicVolume*100),s=Math.round(this.engine.audio.sfxVolume*100);n.innerHTML=`
      <div class="modal-backdrop" id="options-backdrop">
        <div class="modal-card">
          <h2>Opções e Controles</h2>
          <div class="options-grid">
            <div class="option-row">
              <div>
                <div class="option-label">Música</div>
                <div class="option-sub">Trilha sonora nos menus, pistas e mundo aberto</div>
              </div>
              <button class="toggle-switch ${this.engine.audio.musicEnabled?"on":""}" id="opt-music">
                ${this.engine.audio.musicEnabled?"Ligada":"Desligada"}
              </button>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Volume da Música</div>
                <div class="option-sub">Ajuste a intensidade da trilha musical</div>
              </div>
              <div class="slider-control">
                <input type="range" min="0" max="100" value="${i}" class="range-slider" id="opt-music-vol" />
                <span class="slider-val-label" id="opt-music-vol-val">${i}%</span>
              </div>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Volume dos Efeitos</div>
                <div class="option-sub">Motores, drift, turbos, fragmentos e impactos</div>
              </div>
              <div class="slider-control">
                <input type="range" min="0" max="100" value="${s}" class="range-slider" id="opt-sfx-vol" />
                <span class="slider-val-label" id="opt-sfx-vol-val">${s}%</span>
              </div>
            </div>

            <div class="option-row">
              <div>
                <div class="option-label">Áudio Espacial (Fones)</div>
                <div class="option-sub">Direção 3D envolvente para motores rivais e itens</div>
              </div>
              <button class="toggle-switch ${this.engine.audio.binaural3D?"on":""}" id="opt-spatial">
                ${this.engine.audio.binaural3D?"Ativado":"Estéreo"}
              </button>
            </div>
          </div>

          <div class="controls-legend">
            <div><span class="kbd-inline">WASD</span> / <span class="kbd-inline">Setas</span> Dirigir</div>
            <div><span class="kbd-inline">Espaço</span> Pular, Drift e Salto</div>
            <div><span class="kbd-inline">F</span> / <span class="kbd-inline">Ctrl</span> Combo Turbo no Drift</div>
            <div><span class="kbd-inline">E</span> / <span class="kbd-inline">Enter</span> Usar Item</div>
            <div><span class="kbd-inline">M</span> Mapa e Teleporte</div>
            <div><span class="kbd-inline">C</span> Olhar para Trás</div>
            <div><span class="kbd-inline">R</span> Resgate na Estrada</div>
            <div><span class="kbd-inline">Esc</span> Pausa</div>
          </div>

          <div class="modal-actions">
            <button class="action-btn" id="opt-close">Fechar</button>
          </div>
        </div>
      </div>
    `,document.getElementById("opt-music")?.addEventListener("click",a=>{const c=!this.engine.audio.musicEnabled;this.engine.audio.setMusicEnabled(c),this.engine.audio.play2D("ui-select",.65);const l=a.currentTarget;l.classList.toggle("on",c),l.textContent=c?"Ligada":"Desligada"}),document.getElementById("opt-music-vol")?.addEventListener("input",a=>{const c=Number(a.currentTarget.value);this.engine.audio.setMusicVolume(c/100);const l=document.getElementById("opt-music-vol-val");l&&(l.textContent=`${c}%`)}),document.getElementById("opt-sfx-vol")?.addEventListener("input",a=>{const c=Number(a.currentTarget.value);this.engine.audio.setSfxVolume(c/100);const l=document.getElementById("opt-sfx-vol-val");l&&(l.textContent=`${c}%`)}),document.getElementById("opt-spatial")?.addEventListener("click",a=>{const c=!this.engine.audio.binaural3D;this.engine.audio.setBinaural(c),this.engine.audio.play2D("ui-select",.65);const l=a.currentTarget;l.classList.toggle("on",c),l.textContent=c?"Ativado":"Estéreo"});const r=()=>{this.engine.audio.play2D("ui-cancel",.65),n.innerHTML="",t?.()};document.getElementById("opt-close")?.addEventListener("click",r),document.getElementById("options-backdrop")?.addEventListener("click",a=>{a.target===a.currentTarget&&r()})}renderOpenWorldHUD(){this.hudRoot=null,this.minimapCanvas=null,this.container.innerHTML=`
      <div class="ow-hud" id="ow-hud">
        <div class="ow-top-left">
          <div class="ow-progress-row">
            <div class="ow-stat-pill shard-pill">
              <span class="ow-stat-icon">★</span>
              <span id="ow-shards">0/30</span>
              <small>Fragmentos</small>
            </div>
            <div class="ow-stat-pill challenge-pill">
              <span class="ow-stat-icon">⚡</span>
              <span id="ow-challenges">0/6</span>
              <small>Desafios</small>
            </div>
          </div>

          <div class="ow-challenge-card" id="ow-challenge-card">
            <div class="ow-challenge-head">
              <div class="ow-challenge-title-wrap">
                <div class="ow-p-badge">P</div>
                <div class="ow-challenge-title" id="ow-ch-title">Desafio Ativo</div>
              </div>
              <div class="ow-challenge-timer" id="ow-ch-timer">30.0s</div>
            </div>
            <div class="ow-challenge-foot">
              <span class="ow-challenge-progress-text" id="ow-ch-progress">0/0</span>
              <div class="ow-challenge-bar-bg">
                <div class="ow-challenge-bar-fill" id="ow-ch-bar"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="ow-top-center">
          <div class="ow-biome-pill" id="ow-biome-pill">
            <span class="ow-biome-dot" id="ow-biome-dot"></span>
            <span class="ow-biome-name" id="ow-biome-name">Praça da Singularidade</span>
          </div>
          <div class="ow-biome-toast" id="ow-biome-toast">
            <div class="ow-biome-toast-kicker">REGIÃO</div>
            <div class="ow-biome-toast-title" id="ow-biome-toast-title"></div>
            <div class="ow-biome-toast-sub" id="ow-biome-toast-sub"></div>
          </div>
        </div>

        <div class="ow-top-right">
          <div class="ow-action-row">
            <button class="pause-icon-btn ow-map-btn" id="ow-btn-map">🗺️ Mapa (M)</button>
            <button class="pause-icon-btn" id="ow-btn-pause">⏸ Pausa</button>
          </div>
          <div class="ow-radar-box">
            <div class="ow-radar-compass">N</div>
            <canvas id="ow-radar-canvas" width="160" height="160"></canvas>
          </div>
        </div>

        <div class="center-banner" id="ow-center-banner"></div>

        <div class="ow-bottom-left">
          <div class="ow-surface-pill" id="ow-surface-pill">🛣️ Estrada</div>
          <div class="ow-shortcut-bar">
            <span class="kbd-inline">M</span> Mapa · <span class="kbd-inline">Espaço</span> Drift · <span class="kbd-inline">R</span> Resgate
          </div>
        </div>

        <div class="bottom-right-hud">
          <div class="ctr-gauge-wrap" id="ow-ctr-wrap" style="opacity:0.42;">
            <div class="ctr-gauge-header">
              <span id="ow-drift-label">Drift Turbo</span>
              <span id="ow-drift-tier" style="color:#ffd43b;">Espaço + F</span>
            </div>
            <div class="ctr-bar-bg">
              <div class="ctr-sweet-zone"></div>
              <div class="ctr-bar-fill" id="ow-ctr-fill"></div>
            </div>
          </div>
          <div class="speed-badge" id="ow-speed-badge">
            <span class="speed-val" id="ow-speed-val">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
        </div>
      </div>
      <div id="ow-map-slot"></div>
      <div id="ow-modal-slot"></div>
    `,this.owHudRoot=document.getElementById("ow-hud"),this.owRadarCanvas=document.getElementById("ow-radar-canvas"),document.getElementById("ow-btn-map")?.addEventListener("click",()=>{this.toggleWorldMap()}),document.getElementById("ow-btn-pause")?.addEventListener("click",()=>{this.owMapOpen&&this.closeWorldMap(!1),this.engine.togglePause()}),this.owKeyHandler=e=>{this.screen==="openworld"&&(e.code==="KeyM"?(e.preventDefault(),e.stopImmediatePropagation(),this.toggleWorldMap()):e.code==="Escape"&&this.owMapOpen&&(e.preventDefault(),e.stopImmediatePropagation(),this.closeWorldMap(!0)))},window.addEventListener("keydown",this.owKeyHandler,!0)}updateOpenWorldHUD(e){if(this.screen!=="openworld"||!this.owHudRoot)return;this.owLastHUD=e;const t=document.getElementById("ow-shards"),n=document.getElementById("ow-challenges");t&&(t.textContent=`${e.shardsCollected}/${e.shardsTotal}`),n&&(n.textContent=`${e.challengesCompleted}/${e.challengesTotal}`);const i=document.getElementById("ow-challenge-card");if(i)if(e.activeChallenge){const R=e.activeChallenge;i.classList.add("active");const C=document.getElementById("ow-ch-title"),I=document.getElementById("ow-ch-timer"),D=document.getElementById("ow-ch-progress"),T=document.getElementById("ow-ch-bar");if(C&&(C.textContent=R.title),I&&(I.textContent=`${Math.max(0,R.timeLeft).toFixed(1)}s`,I.classList.toggle("urgent",R.timeLeft<6)),D&&(D.textContent=`${R.progress}/${R.total}`),T){const M=R.total>0?Math.min(100,Math.round(R.progress/R.total*100)):0;T.style.width=`${M}%`}}else i.classList.remove("active");const s=document.getElementById("ow-biome-dot"),r=document.getElementById("ow-biome-name");s&&(s.style.background=e.biomeColor,s.style.boxShadow=`0 0 12px ${e.biomeColor}`),r&&(r.textContent=e.biomeName);const a=e.bannerText.trim().toLowerCase(),c=e.biomeToast.trim().toLowerCase(),l=!!c&&!!a&&a.includes(c),h=!!e.bannerText&&!l,d=!!e.biomeToast&&!h,u=document.getElementById("ow-biome-toast");if(u)if(d){if(e.biomeToast!==this.owLastToastText){this.owLastToastText=e.biomeToast,u.style.borderTopColor=e.biomeColor;const R=document.getElementById("ow-biome-toast-title"),C=document.getElementById("ow-biome-toast-sub");R&&(R.textContent=e.biomeToast),C&&(C.textContent=e.biomeSubtitle)}u.classList.add("visible")}else u.classList.remove("visible"),e.biomeToast||(this.owLastToastText="");const f=document.getElementById("ow-center-banner");if(f){let R="";h&&(R+=`<div class="event-banner">${e.bannerText}</div>`),e.trickArmed&&(R+='<div><span class="trick-pill">Aperte Espaço para Salto Turbo!</span></div>'),R!==this.owLastBannerHtml&&(this.owLastBannerHtml=R,f.innerHTML=R)}const p=document.getElementById("ow-surface-pill");p&&(p.classList.toggle("off-road",!e.onRoad),p.textContent=e.onRoad?"🛣️ Estrada":"🏜️ Fora de Estrada");const v=document.getElementById("ow-speed-val"),m=document.getElementById("ow-speed-badge");v&&(v.textContent=String(e.speedKmh)),m&&m.classList.toggle("boosting",e.isBoosting);const g=document.getElementById("ow-ctr-wrap"),y=document.getElementById("ow-ctr-fill"),x=document.getElementById("ow-drift-label"),_=document.getElementById("ow-drift-tier");if(g&&y&&x&&_)if(g.style.opacity=e.isDrifting||e.isBoosting?"1":"0.42",y.style.width=`${Math.round(e.ctrBoostGauge*100)}%`,e.isDrifting){const R=["Carregando...","Mini-Turbo","Super-Turbo","Ultra Turbo!"];x.textContent=R[e.driftTier],_.textContent=e.ctrBoostGauge>=.68?"Aperte F!":`Combo ×${e.ctrCombo}`}else e.isBoosting?(x.textContent="Turbo Ativo!",_.textContent="Velocidade Máxima",y.style.width="100%"):(x.textContent="Drift Turbo",_.textContent="Espaço + F");if(this.drawOpenWorldRadar(e),this.owMapOpen&&(this.updateFullWorldMapCounters(e),this.drawFullWorldMap(e)),e.mode!==this.owLastMode){this.owLastMode=e.mode;const R=document.getElementById("ow-modal-slot");if(!R)return;e.mode==="paused"?(this.owMapOpen&&this.closeWorldMap(!1),this.renderOpenWorldPauseModal(R,e)):R.innerHTML=""}}renderOpenWorldPauseModal(e,t){const n=vt.find(i=>i.id===this.selectedRacerId)??vt[0];e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card" style="width:min(470px,92vw);text-align:center;">
          <h2>Mundo Aberto Pausado</h2>
          <div style="color:#cbd5e1;font-weight:800;">
            ${t.biomeName} · ${n.name} (${this.selectedCC}cc)
          </div>
          <div class="modal-actions" style="flex-direction:column;align-items:stretch;">
            <button class="action-btn" id="ow-pause-resume">▶ Continuar</button>
            <button class="action-btn secondary" id="ow-pause-map">🗺️ Mapa e Teleporte</button>
            <button class="action-btn secondary" id="ow-pause-pilot">🏎️ Trocar Piloto</button>
            <button class="action-btn secondary" id="ow-pause-options">⚙️ Opções</button>
            <button class="action-btn secondary" id="ow-pause-menu">🏠 Menu Principal</button>
          </div>
        </div>
      </div>
    `,document.getElementById("ow-pause-resume")?.addEventListener("click",()=>{this.engine.togglePause()}),document.getElementById("ow-pause-map")?.addEventListener("click",()=>{this.engine.togglePause(),this.openWorldMap()}),document.getElementById("ow-pause-pilot")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-select",.7),this.openInlinePilotSwitcher(e,t)}),document.getElementById("ow-pause-options")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-select",.7),this.openOptionsModal("ow-modal-slot",()=>{this.owLastMode="",this.owLastHUD&&this.updateOpenWorldHUD(this.owLastHUD)})}),document.getElementById("ow-pause-menu")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.7),this.playWipeTransition("AGI RACE",()=>this.renderHubScreen())})}openInlinePilotSwitcher(e,t){e.innerHTML=`
      <div class="modal-backdrop" id="ow-pilot-backdrop">
        <div class="modal-card" style="width:min(560px,94vw);">
          <h2>Trocar Piloto</h2>
          <div style="color:#cbd5e1;font-weight:700;font-size:0.9rem;margin-top:-6px;">
            Escolha qualquer piloto para continuar explorando em ${t.biomeName}
          </div>
          <div class="racer-grid" style="max-height:46vh;">
            ${vt.map(i=>`
              <button class="racer-btn ${i.id===this.selectedRacerId?"selected":""}" data-ow-racer="${i.id}">
                <div class="racer-swatch" style="background:${i.color};">${i.name.slice(0,2).toUpperCase()}</div>
                <div class="racer-btn-info">
                  <div class="racer-btn-name">${i.name}</div>
                  <div class="racer-btn-org">${i.kartName} · ${i.org}</div>
                </div>
              </button>
            `).join("")}
          </div>
          <div class="modal-actions">
            <button class="action-btn secondary" id="ow-pilot-back">← Voltar</button>
          </div>
        </div>
      </div>
    `,e.querySelectorAll("[data-ow-racer]").forEach(i=>{i.addEventListener("mouseenter",()=>this.engine.audio.play2D("ui-focus",.35)),i.addEventListener("click",()=>{const s=i.dataset.owRacer;this.selectedRacerId=s,this.engine.audio.play2D("ui-confirm",.85),this.engine.switchOpenWorldRacer(s),this.engine.togglePause()})});const n=()=>{this.engine.audio.play2D("ui-cancel",.65),this.renderOpenWorldPauseModal(e,t)};document.getElementById("ow-pilot-back")?.addEventListener("click",n),document.getElementById("ow-pilot-backdrop")?.addEventListener("click",i=>{i.target===i.currentTarget&&n()})}drawOpenWorldRadar(e){const t=this.owRadarCanvas;if(!t)return;const n=t.getContext("2d");if(!n)return;const i=t.width,s=t.height,r=i*.5,a=s*.5,c=i*.5,h=c/250,d=(f,p)=>({x:r+(f-e.playerX)*h,y:a+(p-e.playerZ)*h});n.clearRect(0,0,i,s),n.save(),n.beginPath(),n.arc(r,a,c-1,0,Math.PI*2),n.clip(),n.fillStyle="#072b47",n.fillRect(0,0,i,s);const u=d(0,0);n.beginPath(),n.arc(u.x,u.y,685*h,0,Math.PI*2),n.fillStyle="#153447",n.fill(),n.lineWidth=2,n.strokeStyle="rgba(253, 224, 71, 0.35)",n.stroke();for(const f of e.biomes){const p=d(f.x,f.z),v=(f.id==="singularity"?185:255)*h,m=n.createRadialGradient(p.x,p.y,4,p.x,p.y,v);m.addColorStop(0,`${f.color}44`),m.addColorStop(1,`${f.color}00`),n.fillStyle=m,n.beginPath(),n.arc(p.x,p.y,v,0,Math.PI*2),n.fill()}n.beginPath(),n.arc(r,a,c*.55,0,Math.PI*2),n.strokeStyle="rgba(255, 255, 255, 0.10)",n.lineWidth=1,n.stroke(),n.lineCap="round",n.lineJoin="round";for(const f of e.roadPolylines)f.points.length<2||(n.beginPath(),f.points.forEach((p,v)=>{const m=d(p.x,p.z);v===0?n.moveTo(m.x,m.y):n.lineTo(m.x,m.y)}),f.closed&&n.closePath(),n.lineWidth=8.5,n.strokeStyle="rgba(12, 20, 38, 0.82)",n.stroke(),n.lineWidth=5,n.strokeStyle="#64748b",n.stroke(),n.lineWidth=1.1,n.strokeStyle="rgba(255, 212, 59, 0.65)",n.stroke());for(const f of e.shards){if(f.collected)continue;const p=d(f.x,f.z);p.x<-10||p.x>i+10||p.y<-10||p.y>s+10||(xh(n,p.x,p.y,4.6,2),n.fillStyle="#ffd43b",n.fill(),n.lineWidth=1,n.strokeStyle="#0c1426",n.stroke())}for(const f of e.challenges){const p=d(f.x,f.z);p.x<-12||p.x>i+12||p.y<-12||p.y>s+12||(n.beginPath(),n.arc(p.x,p.y,6.2,0,Math.PI*2),n.fillStyle=f.completed?"#10b981":"#2563eb",n.fill(),n.lineWidth=1.6,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="700 8px Fredoka, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(f.completed?"✓":"P",p.x,p.y+.5))}for(const f of e.rivals){const p=d(f.x,f.z);p.x<-8||p.x>i+8||p.y<-8||p.y>s+8||(n.beginPath(),n.arc(p.x,p.y,3.8,0,Math.PI*2),n.fillStyle=f.color,n.fill(),n.lineWidth=1.4,n.strokeStyle="#ffffff",n.stroke())}yh(n,r,a,e.playerHeading,.82),n.restore()}toggleWorldMap(){this.owMapOpen?this.closeWorldMap(!0):(this.owLastHUD?.mode==="paused"&&this.engine.togglePause(),this.openWorldMap())}openWorldMap(){const e=document.getElementById("ow-map-slot"),t=this.owLastHUD;if(!(!e||!t)){if(this.owMapOpen=!0,this.owMapHoverBiome=null,this.engine.audio.play2D("ui-select",.72),e.innerHTML=`
      <div class="ow-map-backdrop" id="ow-map-backdrop">
        <div class="ow-map-shell">
          <div class="ow-map-header">
            <div class="ow-map-title-group">
              <h2>🗺️ Mapa do Mundo AGI</h2>
              <div class="ow-map-meta-chips">
                <span class="ow-map-chip" id="ow-map-shards">★ ${t.shardsCollected}/${t.shardsTotal} Fragmentos</span>
                <span class="ow-map-chip" id="ow-map-challenges">⚡ ${t.challengesCompleted}/${t.challengesTotal} Desafios</span>
              </div>
            </div>

            <div class="ow-map-legend">
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#94a3b8;"></span>Estradas</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#ffd43b;"></span>Fragmentos</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#2563eb;border:1.5px solid #fff;"></span>Desafios P</span>
              <span class="ow-legend-item"><span class="ow-legend-dot" style="background:#fb7185;"></span>Pilotos</span>
              <button class="hub-nav-back" id="ow-map-close">✕ Fechar (M)</button>
            </div>
          </div>

          <div class="ow-map-body">
            <div class="ow-map-canvas-wrap">
              <canvas id="ow-fullmap-canvas" width="760" height="760"></canvas>
              <div class="ow-map-canvas-hint">Clique em um bioma no mapa ou na lista ao lado para Teleporte Rápido</div>
            </div>

            <div class="ow-map-sidebar">
              <div class="ow-sidebar-head">
                <div class="ow-sidebar-title">⚡ Teleporte Rápido</div>
                <div class="ow-sidebar-sub">Viaje instantaneamente para qualquer um dos 6 biomas</div>
              </div>
              <div class="ow-biome-list" id="ow-biome-list">
                ${t.biomes.map(n=>`
                  <button class="ow-biome-card" data-ft-biome="${n.id}" style="border-left-color:${n.color};">
                    <div class="ow-biome-card-top">
                      <div class="ow-biome-card-name">
                        <span class="ow-biome-dot" style="background:${n.color};width:10px;height:10px;"></span>
                        <span>${n.name}</span>
                      </div>
                      <div class="ow-biome-card-badges">
                        ${n.id===t.biomeId?'<span class="ow-biome-here-tag">Aqui</span>':""}
                        <span class="ow-biome-tp-pill">⚡ Ir</span>
                      </div>
                    </div>
                    <div class="ow-biome-card-sub">${n.subtitle}</div>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.owMapCanvas=document.getElementById("ow-fullmap-canvas"),document.getElementById("ow-map-close")?.addEventListener("click",()=>this.closeWorldMap(!0)),document.getElementById("ow-map-backdrop")?.addEventListener("click",n=>{n.target===n.currentTarget&&this.closeWorldMap(!0)}),e.querySelectorAll("[data-ft-biome]").forEach(n=>{const i=n.dataset.ftBiome;n.addEventListener("mouseenter",()=>{this.owMapHoverBiome=i,this.engine.audio.play2D("ui-focus",.3),this.owLastHUD&&this.drawFullWorldMap(this.owLastHUD)}),n.addEventListener("mouseleave",()=>{this.owMapHoverBiome===i&&(this.owMapHoverBiome=null),this.owLastHUD&&this.drawFullWorldMap(this.owLastHUD)}),n.addEventListener("click",()=>{const s=this.owLastHUD?.biomes.find(r=>r.id===i);this.triggerFastTravel(i,s?.name??"Mundo Aberto")})}),this.owMapCanvas){const n=i=>{if(!this.owMapCanvas||!this.owLastHUD)return null;const s=this.owMapCanvas.getBoundingClientRect(),r=(i.clientX-s.left)/s.width,a=(i.clientY-s.top)/s.height,c=this.owLastHUD.worldHalfSize||780,l=.055,h=1-l*2,d=(r-l)/h*(c*2)-c,u=(a-l)/h*(c*2)-c;let f=null,p=1/0;for(const v of this.owLastHUD.biomes){const m=Math.hypot(d-v.x,u-v.z),g=v.id==="singularity"?175:225;m<g&&m<p&&(p=m,f=v.id)}return f};this.owMapCanvas.addEventListener("mousemove",i=>{const s=n(i);s!==this.owMapHoverBiome&&(this.owMapHoverBiome=s,this.owMapCanvas.style.cursor=s?"pointer":"default",e.querySelectorAll("[data-ft-biome]").forEach(r=>{r.classList.toggle("hovered",r.dataset.ftBiome===s)}),this.owLastHUD&&this.drawFullWorldMap(this.owLastHUD))}),this.owMapCanvas.addEventListener("mouseleave",()=>{this.owMapHoverBiome=null,this.owMapCanvas&&(this.owMapCanvas.style.cursor="default"),e.querySelectorAll("[data-ft-biome]").forEach(i=>i.classList.remove("hovered")),this.owLastHUD&&this.drawFullWorldMap(this.owLastHUD)}),this.owMapCanvas.addEventListener("click",i=>{const s=n(i);if(!s||!this.owLastHUD)return;const r=this.owLastHUD.biomes.find(a=>a.id===s);this.triggerFastTravel(s,r?.name??"Mundo Aberto")})}this.drawFullWorldMap(t)}}closeWorldMap(e){this.owMapOpen=!1,this.owMapCanvas=null,this.owMapHoverBiome=null;const t=document.getElementById("ow-map-slot");t&&(t.innerHTML=""),e&&this.engine.audio.play2D("ui-cancel",.65)}triggerFastTravel(e,t){this.closeWorldMap(!1),this.engine.audio.play2D("ui-confirm",.9),this.playWipeTransition(`⚡ ${t.toUpperCase()}`,()=>{this.engine.fastTravelOpenWorld(e)})}updateFullWorldMapCounters(e){const t=document.getElementById("ow-map-shards"),n=document.getElementById("ow-map-challenges");t&&(t.textContent=`★ ${e.shardsCollected}/${e.shardsTotal} Fragmentos`),n&&(n.textContent=`⚡ ${e.challengesCompleted}/${e.challengesTotal} Desafios`)}drawFullWorldMap(e){const t=this.owMapCanvas;if(!t)return;const n=t.getContext("2d");if(!n)return;const i=t.width,s=t.height,r=e.worldHalfSize||780,a=i*.055,c=i-a*2,l=(p,v)=>({x:a+(p+r)/(r*2)*c,y:a+(v+r)/(r*2)*c}),h=c/(r*2);n.clearRect(0,0,i,s);const d=n.createRadialGradient(i*.5,s*.5,i*.14,i*.5,s*.5,i*.62);d.addColorStop(0,"#0ea5c6"),d.addColorStop(.58,"#086788"),d.addColorStop(1,"#042a44"),n.fillStyle=d,n.fillRect(0,0,i,s);const u=l(0,0);n.strokeStyle="rgba(186, 230, 253, 0.14)",n.lineWidth=1.5;for(const p of[710,745,780])n.beginPath(),n.arc(u.x,u.y,p*h,0,Math.PI*2),n.stroke();n.strokeStyle="rgba(255, 255, 255, 0.06)",n.lineWidth=1;for(let p=1;p<=5;p++){const v=i/6*p,m=s/6*p;n.beginPath(),n.moveTo(v,0),n.lineTo(v,s),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(i,m),n.stroke()}n.beginPath(),n.arc(u.x,u.y,688*h,0,Math.PI*2),n.fillStyle="#e7d294",n.fill(),n.beginPath(),n.arc(u.x,u.y,668*h,0,Math.PI*2),n.fillStyle="#183649",n.fill(),n.save(),n.beginPath(),n.arc(u.x,u.y,668*h,0,Math.PI*2),n.clip();for(const p of e.biomes){const v=l(p.x,p.z),m=(p.id==="singularity"?195:275)*h,g=this.owMapHoverBiome===p.id,y=n.createRadialGradient(v.x,v.y,12,v.x,v.y,m);y.addColorStop(0,g?`${p.color}78`:`${p.color}48`),y.addColorStop(.68,g?`${p.color}36`:`${p.color}1e`),y.addColorStop(1,`${p.color}00`),n.fillStyle=y,n.beginPath(),n.arc(v.x,v.y,m,0,Math.PI*2),n.fill(),g&&(n.beginPath(),n.arc(v.x,v.y,m*.72,0,Math.PI*2),n.setLineDash([8,6]),n.strokeStyle="#ffffff",n.lineWidth=2.5,n.stroke(),n.setLineDash([]))}n.restore(),n.lineCap="round",n.lineJoin="round";for(const p of e.roadPolylines)p.points.length<2||(n.beginPath(),p.points.forEach((v,m)=>{const g=l(v.x,v.z);m===0?n.moveTo(g.x,g.y):n.lineTo(g.x,g.y)}),p.closed&&n.closePath(),n.lineWidth=13,n.strokeStyle="#0c1426",n.stroke(),n.lineWidth=8.2,n.strokeStyle="#64748b",n.stroke(),n.save(),n.setLineDash([7,7]),n.lineWidth=1.8,n.strokeStyle="rgba(255, 224, 102, 0.85)",n.stroke(),n.restore());for(const p of e.shards){const v=l(p.x,p.z);p.collected?(n.beginPath(),n.arc(v.x,v.y,4.2,0,Math.PI*2),n.fillStyle="rgba(16, 185, 129, 0.45)",n.fill(),n.lineWidth=1.2,n.strokeStyle="rgba(167, 243, 208, 0.7)",n.stroke()):(xh(n,v.x,v.y,7.2,3.1),n.fillStyle="#ffd43b",n.fill(),n.lineWidth=1.4,n.strokeStyle="#0c1426",n.stroke())}for(const p of e.challenges){const v=l(p.x,p.z);n.beginPath(),n.arc(v.x,v.y,11.5,0,Math.PI*2),n.fillStyle=p.completed?"#10b981":"#2563eb",n.fill(),n.lineWidth=2.6,n.strokeStyle="#ffffff",n.stroke(),n.fillStyle="#ffffff",n.font="700 12px Fredoka, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(p.completed?"✓":"P",v.x,v.y+.5)}for(const p of e.rivals){const v=l(p.x,p.z);n.beginPath(),n.arc(v.x,v.y,5.5,0,Math.PI*2),n.fillStyle=p.color,n.fill(),n.lineWidth=2,n.strokeStyle="#0c1426",n.stroke()}for(const p of e.biomes){const v=l(p.x,p.z),m=this.owMapHoverBiome===p.id,g=p.id===e.biomeId;n.beginPath(),n.arc(v.x,v.y,m?11:8,0,Math.PI*2),n.fillStyle=p.color,n.fill(),n.lineWidth=m?3.5:2.5,n.strokeStyle="#ffffff",n.stroke();const y=v.y+(p.id==="singularity"?-28:p.z>320?-24:24);n.font="700 13.5px Fredoka, Nunito, sans-serif";const x=p.name,R=n.measureText(x).width+18,C=24;n.beginPath(),n.roundRect(v.x-R*.5,y-C*.5,R,C,999),n.fillStyle=m?"rgba(6, 78, 59, 0.94)":"rgba(12, 20, 38, 0.86)",n.fill(),n.lineWidth=m||g?2.4:1.6,n.strokeStyle=m?"#a7f3d0":g?"#ffd43b":p.color,n.stroke(),n.fillStyle="#ffffff",n.textAlign="center",n.textBaseline="middle",n.fillText(x,v.x,y+.5)}const f=l(e.playerX,e.playerZ);yh(n,f.x,f.y,e.playerHeading,1.15),n.save(),n.beginPath(),n.arc(36,36,18,0,Math.PI*2),n.fillStyle="rgba(12, 20, 38, 0.78)",n.fill(),n.lineWidth=2,n.strokeStyle="rgba(255, 212, 59, 0.75)",n.stroke(),n.fillStyle="#ffd43b",n.font="700 14px Fredoka, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("N",36,36.5),n.restore()}mountRaceHUD(){const e=this.playMode==="grand_prix"?`Copa AGI · Etapa ${this.cupRaceIndex+1}/2`:this.playMode==="time_trial"?"Contra o Relógio":mt[this.selectedTrackId].zones[0];this.container.innerHTML=`
      <div class="race-hud" id="race-hud">
        <div class="item-box-hud">
          <div class="item-slot" id="hud-item-slot">🎁</div>
          <div class="item-meta">
            <div class="item-meta-name" id="hud-item-name">Caixa de Item</div>
            <div class="item-meta-hint" id="hud-item-hint">Passe nos cubos brilhantes</div>
          </div>
        </div>

        <div class="top-center-hud">
          <div class="hud-row">
            <div class="hud-pill">VOLTA <span id="hud-lap">1/3</span></div>
            <div class="hud-pill"><span id="hud-time">0:00.00</span></div>
          </div>
          <div class="zone-subpill" id="hud-zone">${e}</div>
        </div>

        <div class="top-right-hud">
          <button class="pause-icon-btn" id="hud-btn-pause">⏸ Pausa</button>
          <div class="minimap-box">
            <canvas id="minimap-canvas" width="142" height="142"></canvas>
          </div>
        </div>

        <div class="center-banner" id="hud-center-banner"></div>

        <div class="bottom-left-hud">
          ${this.playMode==="time_trial"?"":`<div class="rank-display rank-other" id="hud-rank-wrap">
                  <span class="rank-num" id="hud-rank-num">7</span>
                  <span class="rank-suffix">º</span>
                  <span class="rank-total">/10</span>
                </div>`}
          <div class="token-pill">🪙 <span id="hud-tokens">0</span>/10</div>
        </div>

        <div class="bottom-right-hud">
          <div class="ctr-gauge-wrap" id="hud-ctr-wrap" style="opacity:0.42;">
            <div class="ctr-gauge-header">
              <span id="hud-drift-label">Drift Turbo</span>
              <span id="hud-drift-tier" style="color:#ffd43b;">Espaço + F</span>
            </div>
            <div class="ctr-bar-bg">
              <div class="ctr-sweet-zone"></div>
              <div class="ctr-bar-fill" id="hud-ctr-fill"></div>
            </div>
          </div>
          <div class="speed-badge" id="hud-speed-badge">
            <span class="speed-val" id="hud-speed-val">0</span>
            <span class="speed-unit">KM/H</span>
          </div>
        </div>
      </div>
      <div id="hud-modal-slot"></div>
    `,this.hudRoot=document.getElementById("race-hud"),this.minimapCanvas=document.getElementById("minimap-canvas"),document.getElementById("hud-btn-pause")?.addEventListener("click",()=>this.engine.togglePause())}updateRaceHUD(e){if(!this.hudRoot)return;const t=document.getElementById("hud-lap"),n=document.getElementById("hud-time"),i=document.getElementById("hud-zone");t&&(t.textContent=`${e.lap}/${e.totalLaps}`),n&&(n.textContent=Is(e.raceTime)),i&&(i.textContent=this.playMode==="grand_prix"?`Copa AGI (${this.cupRaceIndex+1}/2) · ${e.currentZone}`:e.currentZone);const s=document.getElementById("hud-rank-wrap"),r=document.getElementById("hud-rank-num");s&&r&&(r.textContent=String(e.rank),s.className=`rank-display ${e.rank<=3?`rank-${e.rank}`:"rank-other"}`);const a=document.getElementById("hud-tokens");a&&(a.textContent=String(e.tokens));const c=document.getElementById("hud-speed-val"),l=document.getElementById("hud-speed-badge");c&&(c.textContent=String(e.speedKmh)),l&&l.classList.toggle("boosting",e.isBoosting);const h=document.getElementById("hud-ctr-wrap"),d=document.getElementById("hud-ctr-fill"),u=document.getElementById("hud-drift-label"),f=document.getElementById("hud-drift-tier");if(h&&d&&u&&f)if(h.style.opacity=e.isDrifting||e.isBoosting?"1":"0.42",d.style.width=`${Math.round(e.ctrBoostGauge*100)}%`,e.isDrifting){const y=["Carregando...","Mini-Turbo","Super-Turbo","Ultra Turbo!"];u.textContent=y[e.driftTier],f.textContent=e.ctrBoostGauge>=.68?"Aperte F!":`Combo ×${e.ctrCombo}`}else e.isBoosting?(u.textContent="Turbo Ativo!",f.textContent="Velocidade Máxima",d.style.width="100%"):(u.textContent="Drift Turbo",f.textContent="Espaço + F");const p=document.getElementById("hud-item-slot"),v=document.getElementById("hud-item-name"),m=document.getElementById("hud-item-hint");if(p&&v&&m)if(p.classList.toggle("spinning",e.rouletteActive),e.rouletteActive){const y=or[e.rouletteDisplay];p.innerHTML=`${y.emoji}`,v.textContent="Sorteando Item...",m.textContent="Aguarde!"}else if(e.heldItem){const y=or[e.heldItem];p.innerHTML=`${y.emoji}${e.itemCharges>1?`<span class="item-charges-badge">×${e.itemCharges}</span>`:""}`,p.style.borderColor=y.glow,v.textContent=y.name,m.textContent="Aperte E para usar"}else p.innerHTML="🎁",p.style.borderColor="#ffffff",v.textContent="Sem Item",m.textContent=this.playMode==="time_trial"?"Turbos esgotados":"Passe nos cubos da pista";const g=document.getElementById("hud-center-banner");if(g){let y="";e.mode==="countdown"&&e.countdownValue>0?(y+=`<div class="countdown-big">${e.countdownValue}</div>`,e.rocketStartHint&&(y+=`<div><span class="rocket-hint-pill">${e.rocketStartHint}</span></div>`)):e.bannerText&&(y+=`<div class="event-banner">${e.bannerText}</div>`),e.wrongWay&&(y+='<div><span class="alert-pill">Direção errada! Vire!</span></div>'),e.trickArmed&&(y+='<div><span class="trick-pill">Aperte Espaço para Salto Turbo!</span></div>'),y!==this.lastRaceBannerHtml&&(this.lastRaceBannerHtml=y,g.innerHTML=y)}if(this.drawMinimap(e),e.mode!==this.lastMode){this.lastMode=e.mode;const y=document.getElementById("hud-modal-slot");if(!y)return;e.mode==="paused"?(y.innerHTML=`
          <div class="modal-backdrop">
            <div class="modal-card" style="width:min(440px,90vw);text-align:center;">
              <h2>Jogo Pausado</h2>
              <div style="color:#cbd5e1;font-weight:800;">${mt[this.selectedTrackId].name} · ${this.selectedCC}cc</div>
              <div class="modal-actions">
                <button class="action-btn" id="pause-resume">▶ Continuar</button>
                <button class="action-btn secondary" id="pause-options">⚙️ Opções</button>
                <button class="action-btn secondary" id="pause-restart">🔄 Reiniciar</button>
                <button class="action-btn secondary" id="pause-menu">🏠 Menu Principal</button>
              </div>
            </div>
          </div>
        `,document.getElementById("pause-resume")?.addEventListener("click",()=>this.engine.togglePause()),document.getElementById("pause-options")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-select",.7),this.openOptionsModal("hud-modal-slot",()=>{this.lastMode="",this.updateRaceHUD(e)})}),document.getElementById("pause-restart")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-confirm",.8),this.launchCurrentRace()}),document.getElementById("pause-menu")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.7),this.playWipeTransition("AGI RACE",()=>this.renderHubScreen())})):e.mode==="finished"?this.renderFinishModal(y,e):y.innerHTML=""}}renderFinishModal(e,t){const n=Px(this.selectedTrackId,t.raceTime),i=t.standings.find(d=>d.isPlayer);this.playMode==="grand_prix"&&t.standings.forEach(d=>{const u=Cx[d.rank-1]??1;this.cupPoints.set(d.id,(this.cupPoints.get(d.id)??0)+u)});const s=this.playMode==="grand_prix"&&this.cupRaceIndex<qi.length-1,r=this.playMode==="grand_prix"&&this.cupRaceIndex===qi.length-1,a=r?[...t.standings].sort((d,u)=>(this.cupPoints.get(u.id)??0)-(this.cupPoints.get(d.id)??0)).map((d,u)=>({...d,displayRank:u+1,pts:this.cupPoints.get(d.id)??0})):t.standings.map(d=>({...d,displayRank:d.rank,pts:this.cupPoints.get(d.id)??0})),c=a.find(d=>d.isPlayer)?.displayRank??t.rank,l=this.playMode==="time_trial"?n?"🏆 Novo Recorde Pessoal!":"⏱️ Tomada Concluída!":r?c===1?"🏆 Campeão da Copa AGI!":`🏁 ${c}º Lugar na Copa AGI!`:t.rank===1?"🏆 Vitória na Etapa!":`🏁 ${t.rank}º Lugar!`,h=this.selectedTrackId==="sunway"?"spaceport":"sunway";e.innerHTML=`
      <div class="modal-backdrop">
        <div class="modal-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <h2>${l}</h2>
              <div style="color:#fde68a;font-weight:800;font-size:0.92rem;">
                ${mt[this.selectedTrackId].name} · Tempo ${Is(t.raceTime)} · Drift Turbos: ${i?.driftBoosts??0}
              </div>
            </div>
            <div style="font-family:var(--font-display);font-weight:700;color:#38bdf8;">
              Melhor Volta: ${Is(i?.bestLap??0)}
            </div>
          </div>

          <div class="standings-list">
            ${a.map(d=>`
              <div class="standing-row ${d.isPlayer?"is-player":""}">
                <span style="color:${d.displayRank===1?"#ffd43b":d.displayRank===2?"#38bdf8":d.displayRank===3?"#fb923c":"#94a3b8"};font-family:var(--font-display);font-size:1.15rem;">#${d.displayRank}</span>
                <span style="display:flex;align-items:center;gap:8px;">
                  <span style="width:12px;height:12px;border-radius:50%;background:${d.color};display:inline-block;"></span>
                  <span>${d.name}${d.isPlayer?" ★":""}</span>
                  <span style="font-size:0.78rem;color:#94a3b8;">${d.org}</span>
                </span>
                <span style="font-size:0.82rem;color:#38bdf8;">${d.kartName}</span>
                <span style="font-family:var(--font-display);color:#fde047;">
                  ${this.playMode==="grand_prix"?`${d.pts} pts`:d.finished?Is(d.finishTime):"Na pista"}
                </span>
              </div>
            `).join("")}
          </div>

          <div class="modal-actions">
            ${s?`<button class="action-btn" id="res-cup-next">🏁 Etapa 2: ${mt[qi[1]].name} →</button>`:'<button class="action-btn" id="res-rematch">🔄 Correr de Novo</button>'}
            ${this.playMode!=="grand_prix"?`<button class="action-btn secondary" id="res-next">🗺️ ${mt[h].name}</button>`:""}
            <button class="action-btn secondary" id="res-menu">🏠 Menu Principal</button>
          </div>
        </div>
      </div>
    `,document.getElementById("res-cup-next")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-confirm",.85),this.cupRaceIndex++,this.selectedTrackId=qi[this.cupRaceIndex],this.launchCurrentRace()}),document.getElementById("res-rematch")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-confirm",.85),this.playMode==="grand_prix"&&(this.cupRaceIndex=0,this.cupPoints.clear(),vt.forEach(d=>this.cupPoints.set(d.id,0)),this.selectedTrackId=qi[0]),this.launchCurrentRace()}),document.getElementById("res-next")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-confirm",.85),this.selectedTrackId=h,this.launchCurrentRace()}),document.getElementById("res-menu")?.addEventListener("click",()=>{this.engine.audio.play2D("ui-cancel",.75),this.playWipeTransition("AGI RACE",()=>this.renderHubScreen())})}drawMinimap(e){const t=this.minimapCanvas;if(!t||e.minimapPoints.length<3)return;const n=t.getContext("2d");if(!n)return;const i=t.width,s=t.height;n.clearRect(0,0,i,s),n.beginPath(),e.minimapPoints.forEach((c,l)=>{const h=10+c.x*(i-20),d=10+c.z*(s-20);l===0?n.moveTo(h,d):n.lineTo(h,d)}),n.closePath(),n.lineWidth=8.5,n.strokeStyle="rgba(255,255,255,0.28)",n.stroke(),n.lineWidth=4.2,n.strokeStyle="#38bdf8",n.stroke();const r=e.minimapPoints[0];n.fillStyle="#ffd43b",n.fillRect(10+r.x*(i-20)-4,10+r.z*(s-20)-4,8,8);for(const c of e.minimapRacers){if(c.isPlayer)continue;const l=10+c.x*(i-20),h=10+c.z*(s-20);n.beginPath(),n.arc(l,h,3.4,0,Math.PI*2),n.fillStyle=c.color,n.fill(),n.lineWidth=1.2,n.strokeStyle="#0c1426",n.stroke()}const a=e.minimapRacers.find(c=>c.isPlayer);if(a){const c=10+a.x*(i-20),l=10+a.z*(s-20);n.beginPath(),n.arc(c,l,7.2,0,Math.PI*2),n.fillStyle="rgba(255, 212, 59, 0.35)",n.fill(),n.beginPath(),n.arc(c,l,4.8,0,Math.PI*2),n.fillStyle="#ffd43b",n.fill(),n.lineWidth=2,n.strokeStyle="#ffffff",n.stroke()}}}async function Ix(){const o=document.getElementById("game-canvas"),e=document.getElementById("ui-layer"),t=new $_,n=new j_,i=new Rx(o,t,n),s=new Lx(e,i);s.showLoading(5,"Preparando a pista..."),await t.preloadAll((c,l)=>{s.showLoading(c,l)}),i.startLoop();const r=new URLSearchParams(window.location.search),a=r.get("tour");if(a==="sunway"||a==="spaceport"){const c=parseFloat(r.get("t")??"0.01"),l=r.get("view")==="aerial"?"aerial":"road",d=window.__agiInspect?.viewTrackPoint(a,isNaN(c)?.01:c,l);e.innerHTML=`<div style="position:fixed;top:12px;left:12px;background:rgba(15,23,42,0.82);color:#ffd43b;font-family:Fredoka,sans-serif;font-weight:700;padding:6px 14px;border-radius:999px;border:2px solid #00e5ff;font-size:14px;">TOUR: ${a.toUpperCase()} · t=${c.toFixed(2)} · ${d?.zone??""} · ${d?.totalLengthMeters??0}m (${l})</div>`,s.hideLoading();return}s.renderMainMenu(),s.hideLoading()}Ix().catch(o=>{console.error("Erro ao inicializar AGI Race:",o)});
