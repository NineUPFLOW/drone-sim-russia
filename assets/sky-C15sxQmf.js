import{d as ec,r as Dn,X as Ui,bW as No,bX as Ps,m as le,bY as Kc,bZ as $c,_ as Jc,b_ as Qc,q as Ii,T as Fo,b$ as _r,f as tu,l as xs,a3 as ma,c0 as eu,aL as nu,c1 as iu,t as ru,c2 as su,c3 as au,c4 as ou,c5 as lu,c6 as wi,bM as Oo,c7 as cu,c8 as uu,c9 as nc,ca as hu,cb as ga,cc as ic,cd as fu,ce as Ds,cf as du,cg as pu,ch as mu,ci as gu,cj as vu,ck as xu,cl as Ls,cm as _u,cn as Mu,co as Us,cp as yu,cq as Su,cr as Is,cs as Eu,ct as Mr,cu as wu,cv as Wi,cw as Ns,cx as zo,cy as Bo,cz as ko,cA as bu,cB as nr}from"./index-BtKCJCSw.js";const so="167",Tu=0,Go=1,Au=2,rc=1,Ru=2,pn=3,Ln=0,Ce=1,Ye=2,Cn=0,Ri=1,va=2,Ho=3,Vo=4,Cu=5,Xn=100,Pu=101,Du=102,Lu=103,Uu=104,Iu=200,Nu=201,Fu=202,Ou=203,xa=204,_a=205,zu=206,Bu=207,ku=208,Gu=209,Hu=210,Vu=211,Wu=212,Xu=213,qu=214,Yu=0,ju=1,Zu=2,cs=3,Ku=4,$u=5,Ju=6,Qu=7,sc=0,th=1,eh=2,Pn=0,nh=1,ih=2,rh=3,sh=4,ah=5,oh=6,lh=7,ac=300,Ni=301,Fi=302,Ma=303,ya=304,_s=306,Oi=1e3,Yn=1001,Sa=1002,ve=1003,ch=1004,yr=1005,ze=1006,Fs=1007,Rn=1008,xn=1009,oc=1010,lc=1011,zi=1012,ao=1013,Jn=1014,sn=1015,dr=1016,oo=1017,lo=1018,Bi=1020,cc=35902,uc=1021,hc=1022,je=1023,fc=1024,dc=1025,Ci=1026,ki=1027,Ms=1028,co=1029,pc=1030,uo=1031,ho=1033,is=33776,rs=33777,ss=33778,as=33779,Ea=35840,wa=35841,ba=35842,Ta=35843,Aa=36196,Ra=37492,Ca=37496,Pa=37808,Da=37809,La=37810,Ua=37811,Ia=37812,Na=37813,Fa=37814,Oa=37815,za=37816,Ba=37817,ka=37818,Ga=37819,Ha=37820,Va=37821,os=36492,Wa=36494,Xa=36495,mc=36283,qa=36284,Ya=36285,ja=36286,uh=3200,hh=3201,gc=0,fh=1,An="",tn="srgb",In="srgb-linear",fo="display-p3",ys="display-p3-linear",us="linear",Zt="srgb",hs="rec709",fs="p3",ri=7680,Wo=519,dh=512,ph=513,mh=514,vc=515,gh=516,vh=517,xh=518,_h=519,Za=35044,qg=35048,Ka="300 es",gn=2e3,ds=2001;class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xo=1234567;const sr=Math.PI/180,or=180/Math.PI;function vn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[i&255]+xe[i>>8&255]+xe[i>>16&255]+xe[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function po(n,t){return(n%t+t)%t}function Mh(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function yh(n,t,e){return n!==t?(e-n)/(t-n):0}function ar(n,t,e){return(1-e)*n+e*t}function Sh(n,t,e,i){return ar(n,t,1-Math.exp(-e*i))}function Eh(n,t=1){return t-Math.abs(po(n,t*2)-t)}function wh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function bh(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Th(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ah(n,t){return n+Math.random()*(t-n)}function Rh(n){return n*(.5-Math.random())}function Ch(n){n!==void 0&&(Xo=n);let t=Xo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ph(n){return n*sr}function Dh(n){return n*or}function Lh(n){return(n&n-1)===0&&n!==0}function Uh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ih(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Nh(n,t,e,i,r){const s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+i)/2),u=a((t+i)/2),h=s((t-i)/2),f=a((t-i)/2),d=s((i-t)/2),m=a((i-t)/2);switch(r){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Yg={DEG2RAD:sr,RAD2DEG:or,generateUUID:vn,clamp:ye,euclideanModulo:po,mapLinear:Mh,inverseLerp:yh,lerp:ar,damp:Sh,pingpong:Eh,smoothstep:wh,smootherstep:bh,randInt:Th,randFloat:Ah,randFloatSpread:Rh,seededRandom:Ch,degToRad:Ph,radToDeg:Dh,isPowerOfTwo:Lh,ceilPowerOfTwo:Uh,floorPowerOfTwo:Ih,setQuaternionFromProperEuler:Nh,normalize:At,denormalize:Re};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,r,s,a,o,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],v=r[0],g=r[3],p=r[6],_=r[1],x=r[4],M=r[7],T=r[2],b=r[5],A=r[8];return s[0]=a*v+o*_+l*T,s[3]=a*g+o*x+l*b,s[6]=a*p+o*M+l*A,s[1]=c*v+u*_+h*T,s[4]=c*g+u*x+h*b,s[7]=c*p+u*M+h*A,s[2]=f*v+d*_+m*T,s[5]=f*g+d*x+m*b,s[8]=f*p+d*M+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,m=e*h+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(r*c-u*i)*v,t[2]=(o*i-r*a)*v,t[3]=f*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Os.makeScale(t,e)),this}rotate(t){return this.premultiply(Os.makeRotation(-t)),this}translate(t,e){return this.premultiply(Os.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Os=new Ut;function xc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fh(){const n=lr("canvas");return n.style.display="block",n}const qo={};function Pi(n){n in qo||(qo[n]=!0,console.warn(n))}function Oh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Yo=new Ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jo=new Ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xi={[In]:{transfer:us,primaries:hs,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[tn]:{transfer:Zt,primaries:hs,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ys]:{transfer:us,primaries:fs,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(jo),fromReference:n=>n.applyMatrix3(Yo)},[fo]:{transfer:Zt,primaries:fs,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(jo),fromReference:n=>n.applyMatrix3(Yo).convertLinearToSRGB()}},zh=new Set([In,ys]),Xt={enabled:!0,_workingColorSpace:In,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!zh.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Xi[t].toReference,r=Xi[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Xi[n].primaries},getTransfer:function(n){return n===An?us:Xi[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(Xi[t].luminanceCoefficients)}};function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let si;class Bh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{si===void 0&&(si=lr("canvas")),si.width=t.width,si.height=t.height;const i=si.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=si}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Di(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kh=0;class _c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bs(r[a].image)):s.push(Bs(r[a]))}else s=Bs(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Bs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gh=0;class pe extends Hi{constructor(t=pe.DEFAULT_IMAGE,e=pe.DEFAULT_MAPPING,i=Yn,r=Yn,s=ze,a=Rn,o=je,l=xn,c=pe.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=vn(),this.name="",this.source=new _c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}pe.DEFAULT_IMAGE=null;pe.DEFAULT_MAPPING=ac;pe.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,i=0,r=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(d+1)/2,T=(p+1)/2,b=(u+f)/4,A=(h+v)/4,D=(m+g)/4;return x>M&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=A/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=D/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=D/s),this.set(i,r,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hh extends Hi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pe(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _c(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends Hh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Mc extends pe{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vh extends pe{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],d=s[a+1],m=s[a+2],v=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==f||c!==d||u!==m){let g=1-o;const p=l*f+c*d+u*m+h*v,_=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),b=Math.atan2(T,p*_);g=Math.sin(g*b)/T,o=Math.sin(o*b)/T}const M=o*_;if(l=l*g+f*M,c=c*g+d*M,u=u*g+m*M,h=h*g+v*M,g===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],d=s[a+2],m=s[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),d=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(i>o&&i>h){const d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),u=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ks.copy(this).projectOnVector(t),this.sub(ks)}reflect(t){return this.sub(ks.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ks=new F,Zo=new pr;class ti{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(He.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(He.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=He.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,He):He.fromBufferAttribute(s,a),He.applyMatrix4(t.matrixWorld),this.expandByPoint(He);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sr.copy(i.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,He),He.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Er.subVectors(this.max,qi),ai.subVectors(t.a,qi),oi.subVectors(t.b,qi),li.subVectors(t.c,qi),Mn.subVectors(oi,ai),yn.subVectors(li,oi),Fn.subVectors(ai,li);let e=[0,-Mn.z,Mn.y,0,-yn.z,yn.y,0,-Fn.z,Fn.y,Mn.z,0,-Mn.x,yn.z,0,-yn.x,Fn.z,0,-Fn.x,-Mn.y,Mn.x,0,-yn.y,yn.x,0,-Fn.y,Fn.x,0];return!Gs(e,ai,oi,li,Er)||(e=[1,0,0,0,1,0,0,0,1],!Gs(e,ai,oi,li,Er))?!1:(wr.crossVectors(Mn,yn),e=[wr.x,wr.y,wr.z],Gs(e,ai,oi,li,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,He).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(He).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const cn=[new F,new F,new F,new F,new F,new F,new F,new F],He=new F,Sr=new ti,ai=new F,oi=new F,li=new F,Mn=new F,yn=new F,Fn=new F,qi=new F,Er=new F,wr=new F,On=new F;function Gs(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){On.fromArray(n,s);const o=r.x*Math.abs(On.x)+r.y*Math.abs(On.y)+r.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),u=i.dot(On);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wh=new ti,Yi=new F,Hs=new F;class ei{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Wh.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);const e=Yi.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Yi,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Hs)),this.expandByPoint(Yi.copy(t.center).sub(Hs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new F,Vs=new F,br=new F,Sn=new F,Ws=new F,Tr=new F,Xs=new F;class mo{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Vs.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(Vs);const s=t.distanceTo(e)*.5,a=-this.direction.dot(br),o=Sn.dot(this.direction),l=-Sn.dot(br),c=Sn.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const v=1/u;h*=v,f*=v,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vs).addScaledVector(br,f),d}intersectSphere(t,e){un.subVectors(t.center,this.origin);const i=un.dot(this.direction),r=un.dot(un)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,r,s){Ws.subVectors(e,t),Tr.subVectors(i,t),Xs.crossVectors(Ws,Tr);let a=this.direction.dot(Xs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Sn.subVectors(this.origin,t);const l=o*this.direction.dot(Tr.crossVectors(Sn,Tr));if(l<0)return null;const c=o*this.direction.dot(Ws.cross(Sn));if(c<0||l+c>a)return null;const u=-o*Sn.dot(Xs);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,r,s,a,o,l,c,u,h,f,d,m,v,g){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,u,h,f,d,m,v,g)}set(t,e,i,r,s,a,o,l,c,u,h,f,d,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/ci.setFromMatrixColumn(t,0).length(),s=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,d=a*h,m=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,m=c*u,v=c*h;e[0]=f-v*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*h,m=o*u,v=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=v-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-v*h}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xh,t,qh)}lookAt(t,e,i){const r=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),En.crossVectors(i,Ie),En.lengthSq()===0&&(Math.abs(i.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),En.crossVectors(i,Ie)),En.normalize(),Ar.crossVectors(Ie,En),r[0]=En.x,r[4]=Ar.x,r[8]=Ie.x,r[1]=En.y,r[5]=Ar.y,r[9]=Ie.y,r[2]=En.z,r[6]=Ar.z,r[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],_=i[3],x=i[7],M=i[11],T=i[15],b=r[0],A=r[4],D=r[8],E=r[12],y=r[1],R=r[5],C=r[9],L=r[13],I=r[2],G=r[6],B=r[10],q=r[14],W=r[3],st=r[7],it=r[11],rt=r[15];return s[0]=a*b+o*y+l*I+c*W,s[4]=a*A+o*R+l*G+c*st,s[8]=a*D+o*C+l*B+c*it,s[12]=a*E+o*L+l*q+c*rt,s[1]=u*b+h*y+f*I+d*W,s[5]=u*A+h*R+f*G+d*st,s[9]=u*D+h*C+f*B+d*it,s[13]=u*E+h*L+f*q+d*rt,s[2]=m*b+v*y+g*I+p*W,s[6]=m*A+v*R+g*G+p*st,s[10]=m*D+v*C+g*B+p*it,s[14]=m*E+v*L+g*q+p*rt,s[3]=_*b+x*y+M*I+T*W,s[7]=_*A+x*R+M*G+T*st,s[11]=_*D+x*C+M*B+T*it,s[15]=_*E+x*L+M*q+T*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*d-i*l*d)+v*(+e*l*d-e*c*f+s*a*f-r*a*d+r*c*u-s*l*u)+g*(+e*c*h-e*o*d-s*a*h+i*a*d+s*o*u-i*c*u)+p*(-r*o*u-e*l*h+e*o*f+r*a*h-i*a*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=h*g*c-v*f*c+v*l*d-o*g*d-h*l*p+o*f*p,x=m*f*c-u*g*c-m*l*d+a*g*d+u*l*p-a*f*p,M=u*v*c-m*h*c+m*o*d-a*v*d-u*o*p+a*h*p,T=m*h*l-u*v*l-m*o*f+a*v*f+u*o*g-a*h*g,b=e*_+i*x+r*M+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=_*A,t[1]=(v*f*s-h*g*s-v*r*d+i*g*d+h*r*p-i*f*p)*A,t[2]=(o*g*s-v*l*s+v*r*c-i*g*c-o*r*p+i*l*p)*A,t[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*d-i*l*d)*A,t[4]=x*A,t[5]=(u*g*s-m*f*s+m*r*d-e*g*d-u*r*p+e*f*p)*A,t[6]=(m*l*s-a*g*s-m*r*c+e*g*c+a*r*p-e*l*p)*A,t[7]=(a*f*s-u*l*s+u*r*c-e*f*c-a*r*d+e*l*d)*A,t[8]=M*A,t[9]=(m*h*s-u*v*s-m*i*d+e*v*d+u*i*p-e*h*p)*A,t[10]=(a*v*s-m*o*s+m*i*c-e*v*c-a*i*p+e*o*p)*A,t[11]=(u*o*s-a*h*s-u*i*c+e*h*c+a*i*d-e*o*d)*A,t[12]=T*A,t[13]=(u*v*r-m*h*r+m*i*f-e*v*f-u*i*g+e*h*g)*A,t[14]=(m*o*r-a*v*r-m*i*l+e*v*l+a*i*g-e*o*g)*A,t[15]=(a*h*r-u*o*r+u*i*l-e*h*l-a*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,m=s*h,v=a*u,g=a*h,p=o*h,_=l*c,x=l*u,M=l*h,T=i.x,b=i.y,A=i.z;return r[0]=(1-(v+p))*T,r[1]=(d+M)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(d-M)*b,r[5]=(1-(f+p))*b,r[6]=(g+_)*b,r[7]=0,r[8]=(m+x)*A,r[9]=(g-_)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=ci.set(r[0],r[1],r[2]).length();const a=ci.set(r[4],r[5],r[6]).length(),o=ci.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ve.copy(this);const c=1/s,u=1/a,h=1/o;return Ve.elements[0]*=c,Ve.elements[1]*=c,Ve.elements[2]*=c,Ve.elements[4]*=u,Ve.elements[5]*=u,Ve.elements[6]*=u,Ve.elements[8]*=h,Ve.elements[9]*=h,Ve.elements[10]*=h,e.setFromRotationMatrix(Ve),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=gn){const l=this.elements,c=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let d,m;if(o===gn)d=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===ds)d=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=gn){const l=this.elements,c=1/(e-t),u=1/(i-r),h=1/(a-s),f=(e+t)*c,d=(i+r)*u;let m,v;if(o===gn)m=(a+s)*h,v=-2*h;else if(o===ds)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ci=new F,Ve=new jt,Xh=new F(0,0,0),qh=new F(1,1,1),En=new F,Ar=new F,Ie=new F,Ko=new jt,$o=new pr;class on{constructor(t=0,e=0,i=0,r=on.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ko.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ko,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $o.setFromEuler(this),this.setFromQuaternion($o,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class yc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yh=0;const Jo=new F,ui=new pr,hn=new jt,Rr=new F,ji=new F,jh=new F,Zh=new pr,Qo=new F(1,0,0),tl=new F(0,1,0),el=new F(0,0,1),nl={type:"added"},Kh={type:"removed"},hi={type:"childadded",child:null},qs={type:"childremoved",child:null};class ce extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ce.DEFAULT_UP.clone();const t=new F,e=new on,i=new pr,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ut}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.multiply(ui),this}rotateOnWorldAxis(t,e){return ui.setFromAxisAngle(t,e),this.quaternion.premultiply(ui),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(ji,Rr,this.up):hn.lookAt(Rr,ji,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),ui.setFromRotationMatrix(hn),this.quaternion.premultiply(ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),hi.child=t,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),qs.child=t,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),hi.child=t,this.dispatchEvent(hi),hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Zh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}ce.DEFAULT_UP=new F(0,1,0);ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const We=new F,fn=new F,Ys=new F,dn=new F,fi=new F,di=new F,il=new F,js=new F,Zs=new F,Ks=new F;class rn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),We.subVectors(t,e),r.cross(We);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){We.subVectors(r,e),fn.subVectors(i,e),Ys.subVectors(t,e);const a=We.dot(We),o=We.dot(fn),l=We.dot(Ys),c=fn.dot(fn),u=fn.dot(Ys),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,dn.x),l.addScaledVector(a,dn.y),l.addScaledVector(o,dn.z),l)}static isFrontFacing(t,e,i,r){return We.subVectors(i,e),fn.subVectors(t,e),We.cross(fn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),We.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return rn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;fi.subVectors(r,i),di.subVectors(s,i),js.subVectors(t,i);const l=fi.dot(js),c=di.dot(js);if(l<=0&&c<=0)return e.copy(i);Zs.subVectors(t,r);const u=fi.dot(Zs),h=di.dot(Zs);if(u>=0&&h<=u)return e.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(fi,a);Ks.subVectors(t,s);const d=fi.dot(Ks),m=di.dot(Ks);if(m>=0&&d<=m)return e.copy(s);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(di,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return il.subVectors(s,r),o=(h-u)/(h-u+(d-m)),e.copy(r).addScaledVector(il,o);const p=1/(g+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(fi,a).addScaledVector(di,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function $s(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Xt.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Xt.workingColorSpace){if(t=po(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=$s(a,s,t+1/3),this.g=$s(a,s,t),this.b=$s(a,s,t-1/3)}return Xt.toWorkingColorSpace(this,r),this}setStyle(t,e=tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const i=Sc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Xt.fromWorkingColorSpace(_e.copy(this),t),Math.round(ye(_e.r*255,0,255))*65536+Math.round(ye(_e.g*255,0,255))*256+Math.round(ye(_e.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(_e.copy(this),e);const i=_e.r,r=_e.g,s=_e.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=tn){Xt.fromWorkingColorSpace(_e.copy(this),t);const e=_e.r,i=_e.g,r=_e.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(Cr);const i=ar(wn.h,Cr.h,e),r=ar(wn.s,Cr.s,e),s=ar(wn.l,Cr.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _e=new Bt;Bt.NAMES=Sc;let $h=0;class ni extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Ri,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xa&&(i.blendSrc=this.blendSrc),this.blendDst!==_a&&(i.blendDst=this.blendDst),this.blendEquation!==Xn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class go extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mn=Jh();function Jh(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Pe(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=ye(n,-65504,65504),mn.floatView[0]=n;const t=mn.uint32View[0],e=t>>23&511;return mn.baseTable[e]+((t&8388607)>>mn.shiftTable[e])}function ir(n){const t=n>>10;return mn.uint32View[0]=mn.mantissaTable[mn.offsetTable[t]+(n&1023)]+mn.exponentTable[t],mn.floatView[0]}const Qh={toHalfFloat:Pe,fromHalfFloat:ir},oe=new F,Pr=new It;class Ee{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Za,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Pi("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Re(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=At(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Re(e,this.array)),e}setX(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Re(e,this.array)),e}setY(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Re(e,this.array)),e}setZ(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Re(e,this.array)),e}setW(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Za&&(t.usage=this.usage),t}}class tf extends Ee{constructor(t,e,i){super(new Int8Array(t),e,i)}}class ef extends Ee{constructor(t,e,i){super(new Uint8Array(t),e,i)}}class Ec extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class wc extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class nf extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=ir(this.array[t*this.itemSize]);return this.normalized&&(e=Re(e,this.array)),e}setX(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize]=Pe(e),this}getY(t){let e=ir(this.array[t*this.itemSize+1]);return this.normalized&&(e=Re(e,this.array)),e}setY(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+1]=Pe(e),this}getZ(t){let e=ir(this.array[t*this.itemSize+2]);return this.normalized&&(e=Re(e,this.array)),e}setZ(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+2]=Pe(e),this}getW(t){let e=ir(this.array[t*this.itemSize+3]);return this.normalized&&(e=Re(e,this.array)),e}setW(t,e){return this.normalized&&(e=At(e,this.array)),this.array[t*this.itemSize+3]=Pe(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array)),this.array[t+0]=Pe(e),this.array[t+1]=Pe(i),this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array)),this.array[t+0]=Pe(e),this.array[t+1]=Pe(i),this.array[t+2]=Pe(r),this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[t+0]=Pe(e),this.array[t+1]=Pe(i),this.array[t+2]=Pe(r),this.array[t+3]=Pe(s),this}}class Kt extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}}let rf=0;const Oe=new jt,Js=new ce,pi=new F,Ne=new ti,Zi=new ti,fe=new F;class we extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xc(t)?wc:Ec)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ut().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Oe.makeRotationFromQuaternion(t),this.applyMatrix4(Oe),this}rotateX(t){return Oe.makeRotationX(t),this.applyMatrix4(Oe),this}rotateY(t){return Oe.makeRotationY(t),this.applyMatrix4(Oe),this}rotateZ(t){return Oe.makeRotationZ(t),this.applyMatrix4(Oe),this}translate(t,e,i){return Oe.makeTranslation(t,e,i),this.applyMatrix4(Oe),this}scale(t,e,i){return Oe.makeScale(t,e,i),this.applyMatrix4(Oe),this}lookAt(t){return Js.lookAt(t),Js.updateMatrix(),this.applyMatrix4(Js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(t){const e=[];for(let i=0,r=t.length;i<r;i++){const s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];Ne.setFromBufferAttribute(s),this.morphTargetsRelative?(fe.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(fe),fe.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(fe)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(fe.addVectors(Ne.min,Zi.min),Ne.expandByPoint(fe),fe.addVectors(Ne.max,Zi.max),Ne.expandByPoint(fe)):(Ne.expandByPoint(Zi.min),Ne.expandByPoint(Zi.max))}Ne.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)fe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(fe));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fe.fromBufferAttribute(o,c),l&&(pi.fromBufferAttribute(t,c),fe.add(pi)),r=Math.max(r,i.distanceToSquared(fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new F,l[D]=new F;const c=new F,u=new F,h=new F,f=new It,d=new It,m=new It,v=new F,g=new F;function p(D,E,y){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),f.fromBufferAttribute(s,D),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),m.sub(f);const R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(R),o[D].add(v),o[E].add(v),o[y].add(v),l[D].add(g),l[E].add(g),l[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,E=_.length;D<E;++D){const y=_[D],R=y.start,C=y.count;for(let L=R,I=R+C;L<I;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new F,M=new F,T=new F,b=new F;function A(D){T.fromBufferAttribute(r,D),b.copy(T);const E=o[D];x.copy(E),x.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(b,E);const R=M.dot(l[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,E=_.length;D<E;++D){const y=_[D],R=y.start,C=y.count;for(let L=R,I=R+C;L<I;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fe.fromBufferAttribute(t,e),fe.normalize(),t.setXYZ(e,fe.x,fe.y,fe.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Ee(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rl=new jt,zn=new mo,Dr=new ei,sl=new F,mi=new F,gi=new F,vi=new F,Qs=new F,Lr=new F,Ur=new It,Ir=new It,Nr=new It,al=new F,ol=new F,ll=new F,Fr=new F,Or=new F;class De extends ce{constructor(t=new we,e=new go){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Lr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Qs.fromBufferAttribute(h,t),a?Lr.addScaledVector(Qs,u):Lr.addScaledVector(Qs.sub(e),u))}e.add(Lr)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dr.copy(i.boundingSphere),Dr.applyMatrix4(s),zn.copy(t.ray).recast(t.near),!(Dr.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Dr,sl)===null||zn.origin.distanceToSquared(sl)>(t.far-t.near)**2))&&(rl.copy(s).invert(),zn.copy(t.ray).applyMatrix4(rl),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){const b=o.getX(M),A=o.getX(M+1),D=o.getX(M+2);r=zr(this,p,t,i,c,u,h,b,A,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),x=o.getX(g+1),M=o.getX(g+2);r=zr(this,a,t,i,c,u,h,_,x,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){const b=M,A=M+1,D=M+2;r=zr(this,p,t,i,c,u,h,b,A,D),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,x=g+1,M=g+2;r=zr(this,a,t,i,c,u,h,_,x,M),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}}function sf(n,t,e,i,r,s,a,o){let l;if(t.side===Ce?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Ln,o),l===null)return null;Or.copy(o),Or.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Or);return c<e.near||c>e.far?null:{distance:c,point:Or.clone(),object:n}}function zr(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,mi),n.getVertexPosition(l,gi),n.getVertexPosition(c,vi);const u=sf(n,t,e,i,mi,gi,vi,Fr);if(u){r&&(Ur.fromBufferAttribute(r,o),Ir.fromBufferAttribute(r,l),Nr.fromBufferAttribute(r,c),u.uv=rn.getInterpolation(Fr,mi,gi,vi,Ur,Ir,Nr,new It)),s&&(Ur.fromBufferAttribute(s,o),Ir.fromBufferAttribute(s,l),Nr.fromBufferAttribute(s,c),u.uv1=rn.getInterpolation(Fr,mi,gi,vi,Ur,Ir,Nr,new It)),a&&(al.fromBufferAttribute(a,o),ol.fromBufferAttribute(a,l),ll.fromBufferAttribute(a,c),u.normal=rn.getInterpolation(Fr,mi,gi,vi,al,ol,ll,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};rn.getNormal(mi,gi,vi,h.normal),u.face=h}return u}class mr extends we{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,s,0),m("z","y","x",1,-1,i,e,-t,a,s,1),m("x","z","y",1,1,t,i,e,r,a,2),m("x","z","y",1,-1,t,i,-e,r,a,3),m("x","y","z",1,-1,t,e,i,r,s,4),m("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(h,2));function m(v,g,p,_,x,M,T,b,A,D,E){const y=M/A,R=T/D,C=M/2,L=T/2,I=b/2,G=A+1,B=D+1;let q=0,W=0;const st=new F;for(let it=0;it<B;it++){const rt=it*R-L;for(let Mt=0;Mt<G;Mt++){const Rt=Mt*y-C;st[v]=Rt*_,st[g]=rt*x,st[p]=I,c.push(st.x,st.y,st.z),st[v]=0,st[g]=0,st[p]=b>0?1:-1,u.push(st.x,st.y,st.z),h.push(Mt/A),h.push(1-it/D),q+=1}}for(let it=0;it<D;it++)for(let rt=0;rt<A;rt++){const Mt=f+rt+G*it,Rt=f+rt+G*(it+1),X=f+(rt+1)+G*(it+1),Z=f+(rt+1)+G*it;l.push(Mt,Rt,Z),l.push(Rt,X,Z),W+=6}o.addGroup(d,W,E),d+=W,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gi(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Te(n){const t={};for(let e=0;e<n.length;e++){const i=Gi(n[e]);for(const r in i)t[r]=i[r]}return t}function af(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bc(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}const of={clone:Gi,merge:Te};var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tc extends ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new F,cl=new It,ul=new It;class Xe extends Tc{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=or*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return or*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,cl,ul),e.subVectors(ul,cl)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xi=-90,_i=1;class uf extends ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Xe(xi,_i,t,e);r.layers=this.layers,this.add(r);const s=new Xe(xi,_i,t,e);s.layers=this.layers,this.add(s);const a=new Xe(xi,_i,t,e);a.layers=this.layers,this.add(a);const o=new Xe(xi,_i,t,e);o.layers=this.layers,this.add(o);const l=new Xe(xi,_i,t,e);l.layers=this.layers,this.add(l);const c=new Xe(xi,_i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ac extends pe{constructor(t,e,i,r,s,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ni,super(t,e,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hf extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ac(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mr(5,5,5),s=new Ke({name:"CubemapFromEquirect",uniforms:Gi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ce,blending:Cn});s.uniforms.tEquirect.value=e;const a=new De(r,s),o=e.minFilter;return e.minFilter===Rn&&(e.minFilter=ze),new uf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const ta=new F,ff=new F,df=new Ut;class Vn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=ta.subVectors(i,e).cross(ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ta),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||df.getNormalMatrix(t),r=this.coplanarPoint(ta).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new ei,Br=new F;class vo{constructor(t=new Vn,e=new Vn,i=new Vn,r=new Vn,s=new Vn,a=new Vn){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],_=r[13],x=r[14],M=r[15];if(i[0].setComponents(l-s,f-c,g-d,M-p).normalize(),i[1].setComponents(l+s,f+c,g+d,M+p).normalize(),i[2].setComponents(l+a,f+u,g+m,M+_).normalize(),i[3].setComponents(l-a,f-u,g-m,M-_).normalize(),i[4].setComponents(l-o,f-h,g-v,M-x).normalize(),e===gn)i[5].setComponents(l+o,f+h,g+v,M+x).normalize();else if(e===ds)i[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Br.x=r.normal.x>0?t.max.x:t.min.x,Br.y=r.normal.y>0?t.max.y:t.min.y,Br.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rc(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function pf(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l._updateRange,f=l.updateRanges;if(n.bindBuffer(c,o),h.count===-1&&f.length===0&&n.bufferSubData(c,0,u),f.length!==0){for(let d=0,m=f.length;d<m;d++){const v=f[d];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}h.count!==-1&&(n.bufferSubData(c,h.offset*u.BYTES_PER_ELEMENT,u,h.offset,h.count),h.count=-1),l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Ss extends we{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*f-a;for(let x=0;x<c;x++){const M=x*h-s;m.push(M,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const x=_+c*p,M=_+c*(p+1),T=_+1+c*(p+1),b=_+1+c*p;d.push(x,M,b),d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.width,t.height,t.widthSegments,t.heightSegments)}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zf=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nd=`#ifdef USE_GRADIENTMAP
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
}`,id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ad=`uniform bool receiveShadow;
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
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,dd=`struct PhysicalMaterial {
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
}`,pd=`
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
#endif`,md=`#if defined( RE_IndirectDiffuse )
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wd=`#if defined( USE_POINTS_UV )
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
#endif`,bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Od=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mp=`uniform sampler2D t2D;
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,zp=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Hp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:vf,alphamap_pars_fragment:xf,alphatest_fragment:_f,alphatest_pars_fragment:Mf,aomap_fragment:yf,aomap_pars_fragment:Sf,batching_pars_vertex:Ef,batching_vertex:wf,begin_vertex:bf,beginnormal_vertex:Tf,bsdfs:Af,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Uf,color_fragment:If,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Of,common:zf,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:kf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Hf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Wf,colorspace_fragment:Xf,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Zf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:od,envmap_vertex:$f,fog_vertex:Jf,fog_pars_vertex:Qf,fog_fragment:td,fog_pars_fragment:ed,gradientmap_pars_fragment:nd,lightmap_pars_fragment:id,lights_lambert_fragment:rd,lights_lambert_pars_fragment:sd,lights_pars_begin:ad,lights_toon_fragment:ld,lights_toon_pars_fragment:cd,lights_phong_fragment:ud,lights_phong_pars_fragment:hd,lights_physical_fragment:fd,lights_physical_pars_fragment:dd,lights_fragment_begin:pd,lights_fragment_maps:md,lights_fragment_end:gd,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:Md,map_fragment:yd,map_pars_fragment:Sd,map_particle_fragment:Ed,map_particle_pars_fragment:wd,metalnessmap_fragment:bd,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ad,morphcolor_vertex:Rd,morphnormal_vertex:Cd,morphtarget_pars_vertex:Pd,morphtarget_vertex:Dd,normal_fragment_begin:Ld,normal_fragment_maps:Ud,normal_pars_fragment:Id,normal_pars_vertex:Nd,normal_vertex:Fd,normalmap_pars_fragment:Od,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Gd,opaque_fragment:Hd,packing:Vd,premultiplied_alpha_fragment:Wd,project_vertex:Xd,dithering_fragment:qd,dithering_pars_fragment:Yd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Kd,shadowmap_pars_vertex:$d,shadowmap_vertex:Jd,shadowmask_pars_fragment:Qd,skinbase_vertex:tp,skinning_pars_vertex:ep,skinning_vertex:np,skinnormal_vertex:ip,specularmap_fragment:rp,specularmap_pars_fragment:sp,tonemapping_fragment:ap,tonemapping_pars_fragment:op,transmission_fragment:lp,transmission_pars_fragment:cp,uv_pars_fragment:up,uv_pars_vertex:hp,uv_vertex:fp,worldpos_vertex:dp,background_vert:pp,background_frag:mp,backgroundCube_vert:gp,backgroundCube_frag:vp,cube_vert:xp,cube_frag:_p,depth_vert:Mp,depth_frag:yp,distanceRGBA_vert:Sp,distanceRGBA_frag:Ep,equirect_vert:wp,equirect_frag:bp,linedashed_vert:Tp,linedashed_frag:Ap,meshbasic_vert:Rp,meshbasic_frag:Cp,meshlambert_vert:Pp,meshlambert_frag:Dp,meshmatcap_vert:Lp,meshmatcap_frag:Up,meshnormal_vert:Ip,meshnormal_frag:Np,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:zp,meshphysical_frag:Bp,meshtoon_vert:kp,meshtoon_frag:Gp,points_vert:Hp,points_frag:Vp,shadow_vert:Wp,shadow_frag:Xp,sprite_vert:qp,sprite_frag:Yp},at={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},en={basic:{uniforms:Te([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Te([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Te([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Te([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Te([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Te([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Te([at.points,at.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Te([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Te([at.common,at.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Te([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Te([at.sprite,at.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:Te([at.common,at.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:Te([at.lights,at.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};en.physical={uniforms:Te([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const kr={r:0,b:0,g:0},kn=new on,jp=new jt;function Zp(n,t,e,i,r,s,a){const o=new Bt(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const M=m(_);M===null?p(o,l):M&&M.isColor&&(p(M,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,x){const M=m(x);M&&(M.isCubeTexture||M.mapping===_s)?(u===void 0&&(u=new De(new mr(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Gi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),kn.copy(x.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(jp.makeRotationFromEuler(kn)),u.material.toneMapped=Xt.getTransfer(M.colorSpace)!==Zt,(h!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new De(new Ss(2,2),new Ke({name:"BackgroundMaterial",uniforms:Gi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(M.colorSpace)!==Zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(kr,bc(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:g}}function Kp(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(y,R,C,L,I){let G=!1;const B=h(L,C,R);s!==B&&(s=B,c(s.object)),G=d(y,L,C,I),G&&m(y,L,C,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(y,R,C,L),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,R,C){const L=C.wireframe===!0;let I=i[y.id];I===void 0&&(I={},i[y.id]=I);let G=I[R.id];G===void 0&&(G={},I[R.id]=G);let B=G[L];return B===void 0&&(B=f(l()),G[L]=B),B}function f(y){const R=[],C=[],L=[];for(let I=0;I<e;I++)R[I]=0,C[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,R,C,L){const I=s.attributes,G=R.attributes;let B=0;const q=C.getAttributes();for(const W in q)if(q[W].location>=0){const it=I[W];let rt=G[W];if(rt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function m(y,R,C,L){const I={},G=R.attributes;let B=0;const q=C.getAttributes();for(const W in q)if(q[W].location>=0){let it=G[W];it===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));const rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),I[W]=rt,B++}s.attributes=I,s.attributesNum=B,s.index=L}function v(){const y=s.newAttributes;for(let R=0,C=y.length;R<C;R++)y[R]=0}function g(y){p(y,0)}function p(y,R){const C=s.newAttributes,L=s.enabledAttributes,I=s.attributeDivisors;C[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),I[y]!==R&&(n.vertexAttribDivisor(y,R),I[y]=R)}function _(){const y=s.newAttributes,R=s.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==y[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function x(y,R,C,L,I,G,B){B===!0?n.vertexAttribIPointer(y,R,C,I,G):n.vertexAttribPointer(y,R,C,L,I,G)}function M(y,R,C,L){v();const I=L.attributes,G=C.getAttributes(),B=R.defaultAttributeValues;for(const q in G){const W=G[q];if(W.location>=0){let st=I[q];if(st===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){const it=st.normalized,rt=st.itemSize,Mt=t.get(st);if(Mt===void 0)continue;const Rt=Mt.buffer,X=Mt.type,Z=Mt.bytesPerElement,ut=X===n.INT||X===n.UNSIGNED_INT||st.gpuType===ao;if(st.isInterleavedBufferAttribute){const ht=st.data,Ct=ht.stride,Nt=st.offset;if(ht.isInstancedInterleavedBuffer){for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot,ht.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let Ot=0;Ot<W.locationSize;Ot++)x(W.location+Ot,rt/W.locationSize,X,it,Ct*Z,(Nt+rt/W.locationSize*Ot)*Z,ut)}else{if(st.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)p(W.location+ht,st.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ht=0;ht<W.locationSize;ht++)g(W.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Rt);for(let ht=0;ht<W.locationSize;ht++)x(W.location+ht,rt/W.locationSize,X,it,rt*Z,rt/W.locationSize*ht*Z,ut)}}else if(B!==void 0){const it=B[q];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(W.location,it);break;case 3:n.vertexAttrib3fv(W.location,it);break;case 4:n.vertexAttrib4fv(W.location,it);break;default:n.vertexAttrib1fv(W.location,it)}}}}_()}function T(){D();for(const y in i){const R=i[y];for(const C in R){const L=R[C];for(const I in L)u(L[I].object),delete L[I];delete R[C]}delete i[y]}}function b(y){if(i[y.id]===void 0)return;const R=i[y.id];for(const C in R){const L=R[C];for(const I in L)u(L[I].object),delete L[I];delete R[C]}delete i[y.id]}function A(y){for(const R in i){const C=i[R];if(C[y.id]===void 0)continue;const L=C[y.id];for(const I in L)u(L[I].object),delete L[I];delete C[y.id]}}function D(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function $p(n,t,e){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];for(let v=0;v<f.length;v++)e.update(m,i,f[v])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jp(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==je&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const A=b===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==xn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==sn&&!A)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:p,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:M,maxSamples:T}}function Qp(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new Vn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const _=s?0:i,x=_*4;let M=p.clippingState||null;l.value=M,M=u(m,f,x,d);for(let T=0;T!==x;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,M=d;x!==v;++x,M+=4)a.copy(h[x]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function tm(n){let t=new WeakMap;function e(a,o){return o===Ma?a.mapping=Ni:o===ya&&(a.mapping=Fi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ma||o===ya)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hf(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",r),e(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class xo extends Tc{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ti=4,hl=[.125,.215,.35,.446,.526,.582],qn=20,ea=new xo,fl=new Bt;let na=null,ia=0,ra=0,sa=!1;const Wn=(1+Math.sqrt(5))/2,Mi=1/Wn,dl=[new F(-Wn,Mi,0),new F(Wn,Mi,0),new F(-Mi,0,Wn),new F(Mi,0,Wn),new F(0,Wn,-Mi),new F(0,Wn,Mi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class pl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,ra),this._renderer.xr.enabled=sa,t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),ra=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:dr,format:je,colorSpace:In,depthBuffer:!1},r=ml(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ml(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=em(s)),this._blurMaterial=nm(s,t,e)}return r}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,i,r){const o=new Xe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(fl),u.toneMapping=Pn,u.autoClear=!1;const d=new go({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),m=new De(new mr,d);let v=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,v=!0):(d.color.copy(fl),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;Gr(r,_*x,p>2?x:0,x,x),u.setRenderTarget(r),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Ni||t.mapping===Fi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ea)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=dl[(r-s-1)%dl.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new De(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*qn-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):qn;g>qn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qn}`);const p=[];let _=0;for(let A=0;A<qn;++A){const D=A/v,E=Math.exp(-D*D/2);p.push(E),A===0?_+=E:A<g&&(_+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-i;const M=this._sizeLods[r],T=3*M*(r>x-Ti?r-x+Ti:0),b=4*(this._cubeSize-M);Gr(e,T,b,3*M,2*M),l.setRenderTarget(e),l.render(h,ea)}}function em(n){const t=[],e=[],i=[];let r=n;const s=n-Ti+1+hl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>n-Ti?l=hl[a-n+Ti-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),x=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let b=0;b<d;b++){const A=b%3*2/3-1,D=b>2?0:-1,E=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];_.set(E,v*m*b),x.set(f,g*m*b);const y=[b,b,b,b,b,b];M.set(y,p*m*b)}const T=new we;T.setAttribute("position",new Ee(_,v)),T.setAttribute("uv",new Ee(x,g)),T.setAttribute("faceIndex",new Ee(M,p)),t.push(T),r>Ti&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ml(n,t,e){const i=new Un(n,t,e);return i.texture.mapping=_s,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gr(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function nm(n,t,e){const i=new Float32Array(qn),r=new F(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_o(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function gl(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_o(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function vl(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_o(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function _o(){return`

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
	`}function im(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ma||l===ya,u=l===Ni||l===Fi;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new pl(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&r(d)?(e===null&&(e=new pl(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function rm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Pi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sm(n,t,e,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)t.update(f[m],n.ARRAY_BUFFER);const d=h.morphAttributes;for(const m in d){const v=d[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(h){const f=[],d=h.index,m=h.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let x=0,M=_.length;x<M;x+=3){const T=_[x+0],b=_[x+1],A=_[x+2];f.push(T,b,b,A,A,T)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const T=x+0,b=x+1,A=x+2;f.push(T,b,b,A,A,T)}}else return;const g=new(xc(f)?wc:Ec)(f,1);g.version=v;const p=s.get(h);p&&t.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function am(n,t,e){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*a),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,f*a,m),e.update(d,i,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function h(f,d,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_];for(let _=0;_<v.length;_++)e.update(p,i,v[_])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function om(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function lm(n,t,e){const i=new WeakMap,r=new ne;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let E=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let M=o.attributes.position.count*x,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*T*4*h),A=new Mc(b,M,T,h);A.type=sn,A.needsUpdate=!0;const D=x*4;for(let y=0;y<h;y++){const R=g[y],C=p[y],L=_[y],I=M*T*4*y;for(let G=0;G<R.count;G++){const B=G*D;d===!0&&(r.fromBufferAttribute(R,G),b[I+B+0]=r.x,b[I+B+1]=r.y,b[I+B+2]=r.z,b[I+B+3]=0),m===!0&&(r.fromBufferAttribute(C,G),b[I+B+4]=r.x,b[I+B+5]=r.y,b[I+B+6]=r.z,b[I+B+7]=0),v===!0&&(r.fromBufferAttribute(L,G),b[I+B+8]=r.x,b[I+B+9]=r.y,b[I+B+10]=r.z,b[I+B+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new It(M,T)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function cm(n,t,e,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}class Mo extends pe{constructor(t,e,i,r,s,a,o,l,c,u=Ci){if(u!==Ci&&u!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ci&&(i=Jn),i===void 0&&u===ki&&(i=Bi),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ve,this.minFilter=l!==void 0?l:ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Cc=new pe,xl=new Mo(1,1),Pc=new Mc,Dc=new Vh,Lc=new Ac,_l=[],Ml=[],yl=new Float32Array(16),Sl=new Float32Array(9),El=new Float32Array(4);function Vi(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=_l[r];if(s===void 0&&(s=new Float32Array(r),_l[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function he(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Es(n,t){let e=Ml[t];e===void 0&&(e=new Int32Array(t),Ml[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function um(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2fv(this.addr,t),he(e,t)}}function fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ue(e,t))return;n.uniform3fv(this.addr,t),he(e,t)}}function dm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4fv(this.addr,t),he(e,t)}}function pm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),he(e,t)}else{if(ue(e,i))return;El.set(i),n.uniformMatrix2fv(this.addr,!1,El),he(e,i)}}function mm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),he(e,t)}else{if(ue(e,i))return;Sl.set(i),n.uniformMatrix3fv(this.addr,!1,Sl),he(e,i)}}function gm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),he(e,t)}else{if(ue(e,i))return;yl.set(i),n.uniformMatrix4fv(this.addr,!1,yl),he(e,i)}}function vm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2iv(this.addr,t),he(e,t)}}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3iv(this.addr,t),he(e,t)}}function Mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4iv(this.addr,t),he(e,t)}}function ym(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ue(e,t))return;n.uniform2uiv(this.addr,t),he(e,t)}}function Em(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ue(e,t))return;n.uniform3uiv(this.addr,t),he(e,t)}}function wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ue(e,t))return;n.uniform4uiv(this.addr,t),he(e,t)}}function bm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(xl.compareFunction=vc,s=xl):s=Cc,e.setTexture2D(t||s,r)}function Tm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Dc,r)}function Am(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Lc,r)}function Rm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Pc,r)}function Cm(n){switch(n){case 5126:return um;case 35664:return hm;case 35665:return fm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return Mm;case 5125:return ym;case 36294:return Sm;case 36295:return Em;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(n,t){n.uniform1fv(this.addr,t)}function Dm(n,t){const e=Vi(t,this.size,2);n.uniform2fv(this.addr,e)}function Lm(n,t){const e=Vi(t,this.size,3);n.uniform3fv(this.addr,e)}function Um(n,t){const e=Vi(t,this.size,4);n.uniform4fv(this.addr,e)}function Im(n,t){const e=Vi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nm(n,t){const e=Vi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fm(n,t){const e=Vi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Om(n,t){n.uniform1iv(this.addr,t)}function zm(n,t){n.uniform2iv(this.addr,t)}function Bm(n,t){n.uniform3iv(this.addr,t)}function km(n,t){n.uniform4iv(this.addr,t)}function Gm(n,t){n.uniform1uiv(this.addr,t)}function Hm(n,t){n.uniform2uiv(this.addr,t)}function Vm(n,t){n.uniform3uiv(this.addr,t)}function Wm(n,t){n.uniform4uiv(this.addr,t)}function Xm(n,t,e){const i=this.cache,r=t.length,s=Es(e,r);ue(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Cc,s[a])}function qm(n,t,e){const i=this.cache,r=t.length,s=Es(e,r);ue(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Dc,s[a])}function Ym(n,t,e){const i=this.cache,r=t.length,s=Es(e,r);ue(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Lc,s[a])}function jm(n,t,e){const i=this.cache,r=t.length,s=Es(e,r);ue(i,s)||(n.uniform1iv(this.addr,s),he(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Pc,s[a])}function Zm(n){switch(n){case 5126:return Pm;case 35664:return Dm;case 35665:return Lm;case 35666:return Um;case 35674:return Im;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return zm;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return jm}}class Km{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cm(e.type)}}class $m{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}}class Jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function wl(n,t){n.seq.push(t),n.map[t.id]=t}function Qm(n,t,e){const i=n.name,r=i.length;for(aa.lastIndex=0;;){const s=aa.exec(i),a=aa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){wl(e,c===void 0?new Km(o,n,t):new $m(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Jm(o),wl(e,h)),e=h}}}class ls{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Qm(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function bl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const t0=37297;let e0=0;function n0(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function i0(n){const t=Xt.getPrimaries(Xt.workingColorSpace),e=Xt.getPrimaries(n);let i;switch(t===e?i="":t===fs&&e===hs?i="LinearDisplayP3ToLinearSRGB":t===hs&&e===fs&&(i="LinearSRGBToLinearDisplayP3"),n){case In:case ys:return[i,"LinearTransferOETF"];case tn:case fo:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Tl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+n0(n.getShaderSource(t),a)}else return r}function r0(n,t){const e=i0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function s0(n,t){let e;switch(t){case nh:e="Linear";break;case ih:e="Reinhard";break;case rh:e="OptimizedCineon";break;case sh:e="ACESFilmic";break;case oh:e="AgX";break;case lh:e="Neutral";break;case ah:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Hr=new F;function a0(){Xt.getLuminanceCoefficients(Hr);const n=Hr.x.toFixed(4),t=Hr.y.toFixed(4),e=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function l0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function rr(n){return n!==""}function Al(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function $a(n){return n.replace(u0,f0)}const h0=new Map;function f0(n,t){let e=Lt[t];if(e===void 0){const i=h0.get(t);if(i!==void 0)e=Lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return $a(e)}const d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(n){return n.replace(d0,p0)}function p0(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pl(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function g0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ni:case Fi:t="ENVMAP_TYPE_CUBE";break;case _s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fi:t="ENVMAP_MODE_REFRACTION";break}return t}function x0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sc:t="ENVMAP_BLENDING_MULTIPLY";break;case th:t="ENVMAP_BLENDING_MIX";break;case eh:t="ENVMAP_BLENDING_ADD";break}return t}function _0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M0(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=m0(e),c=g0(e),u=v0(e),h=x0(e),f=_0(e),d=o0(e),m=l0(s),v=r.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?Lt.tonemapping_pars_fragment:"",e.toneMapping!==Pn?s0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,r0("linearToOutputTexel",e.outputColorSpace),a0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=$a(a),a=Al(a,e),a=Rl(a,e),o=$a(o),o=Al(o,e),o=Rl(o,e),a=Cl(a),o=Cl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ka?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ka?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=_+g+a,M=_+p+o,T=bl(r,r.VERTEX_SHADER,x),b=bl(r,r.FRAGMENT_SHADER,M);r.attachShader(v,T),r.attachShader(v,b),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){const C=r.getProgramInfoLog(v).trim(),L=r.getShaderInfoLog(T).trim(),I=r.getShaderInfoLog(b).trim();let G=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,b);else{const q=Tl(r,T,"vertex"),W=Tl(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+q+`
`+W)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(L===""||I==="")&&(B=!1);B&&(R.diagnostics={runnable:G,programLog:C,vertexShader:{log:L,prefix:g},fragmentShader:{log:I,prefix:p}})}r.deleteShader(T),r.deleteShader(b),D=new ls(r,v),E=c0(r,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,t0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=b,this}let y0=0;class S0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new E0(t),e.set(t,i)),i}}class E0{constructor(t){this.id=y0++,this.code=t,this.usedTimes=0}}function w0(n,t,e,i,r,s,a){const o=new yc,l=new S0,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,y,R,C,L){const I=C.fog,G=L.geometry,B=E.isMeshStandardMaterial?C.environment:null,q=(E.isMeshStandardMaterial?e:t).get(E.envMap||B),W=q&&q.mapping===_s?q.image.height:null,st=m[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const it=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=it!==void 0?it.length:0;let Mt=0;G.morphAttributes.position!==void 0&&(Mt=1),G.morphAttributes.normal!==void 0&&(Mt=2),G.morphAttributes.color!==void 0&&(Mt=3);let Rt,X,Z,ut;if(st){const Gt=en[st];Rt=Gt.vertexShader,X=Gt.fragmentShader}else Rt=E.vertexShader,X=E.fragmentShader,l.update(E),Z=l.getVertexShaderID(E),ut=l.getFragmentShaderID(E);const ht=n.getRenderTarget(),Ct=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Ot=!!E.map,Qt=!!E.matcap,U=!!q,ie=!!E.aoMap,qt=!!E.lightMap,Yt=!!E.bumpMap,vt=!!E.normalMap,re=!!E.displacementMap,bt=!!E.emissiveMap,Pt=!!E.metalnessMap,P=!!E.roughnessMap,S=E.anisotropy>0,V=E.clearcoat>0,$=E.dispersion>0,J=E.iridescence>0,K=E.sheen>0,xt=E.transmission>0,ot=S&&!!E.anisotropyMap,ft=V&&!!E.clearcoatMap,Dt=V&&!!E.clearcoatNormalMap,Q=V&&!!E.clearcoatRoughnessMap,ct=J&&!!E.iridescenceMap,zt=J&&!!E.iridescenceThicknessMap,wt=K&&!!E.sheenColorMap,dt=K&&!!E.sheenRoughnessMap,Tt=!!E.specularMap,Ft=!!E.specularColorMap,$t=!!E.specularIntensityMap,N=xt&&!!E.transmissionMap,tt=xt&&!!E.thicknessMap,Y=!!E.gradientMap,j=!!E.alphaMap,nt=E.alphaTest>0,yt=!!E.alphaHash,kt=!!E.extensions;let se=Pn;E.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(se=n.toneMapping);const me={shaderID:st,shaderType:E.type,shaderName:E.name,vertexShader:Rt,fragmentShader:X,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:ut,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:In,alphaToCoverage:!!E.alphaToCoverage,map:Ot,matcap:Qt,envMap:U,envMapMode:U&&q.mapping,envMapCubeUVHeight:W,aoMap:ie,lightMap:qt,bumpMap:Yt,normalMap:vt,displacementMap:f&&re,emissiveMap:bt,normalMapObjectSpace:vt&&E.normalMapType===fh,normalMapTangentSpace:vt&&E.normalMapType===gc,metalnessMap:Pt,roughnessMap:P,anisotropy:S,anisotropyMap:ot,clearcoat:V,clearcoatMap:ft,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Q,dispersion:$,iridescence:J,iridescenceMap:ct,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:wt,sheenRoughnessMap:dt,specularMap:Tt,specularColorMap:Ft,specularIntensityMap:$t,transmission:xt,transmissionMap:N,thicknessMap:tt,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Ri&&E.alphaToCoverage===!1,alphaMap:j,alphaTest:nt,alphaHash:yt,combine:E.combine,mapUv:Ot&&v(E.map.channel),aoMapUv:ie&&v(E.aoMap.channel),lightMapUv:qt&&v(E.lightMap.channel),bumpMapUv:Yt&&v(E.bumpMap.channel),normalMapUv:vt&&v(E.normalMap.channel),displacementMapUv:re&&v(E.displacementMap.channel),emissiveMapUv:bt&&v(E.emissiveMap.channel),metalnessMapUv:Pt&&v(E.metalnessMap.channel),roughnessMapUv:P&&v(E.roughnessMap.channel),anisotropyMapUv:ot&&v(E.anisotropyMap.channel),clearcoatMapUv:ft&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&v(E.sheenRoughnessMap.channel),specularMapUv:Tt&&v(E.specularMap.channel),specularColorMapUv:Ft&&v(E.specularColorMap.channel),specularIntensityMapUv:$t&&v(E.specularIntensityMap.channel),transmissionMapUv:N&&v(E.transmissionMap.channel),thicknessMapUv:tt&&v(E.thicknessMap.channel),alphaMapUv:j&&v(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(vt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Ot||j),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ot&&E.map.isVideoTexture===!0&&Xt.getTransfer(E.map.colorSpace)===Zt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ye,flipSided:E.side===Ce,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)y.push(R),y.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(_(y,E),x(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function _(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.doubleSided&&o.enable(10),y.flipSided&&o.enable(11),y.useDepthPacking&&o.enable(12),y.dithering&&o.enable(13),y.transmission&&o.enable(14),y.sheen&&o.enable(15),y.opaque&&o.enable(16),y.pointsUvs&&o.enable(17),y.decodeVideoTexture&&o.enable(18),y.alphaToCoverage&&o.enable(19),E.push(o.mask)}function M(E){const y=m[E.type];let R;if(y){const C=en[y];R=of.clone(C.uniforms)}else R=E.uniforms;return R}function T(E,y){let R;for(let C=0,L=u.length;C<L;C++){const I=u[C];if(I.cacheKey===y){R=I,++R.usedTimes;break}}return R===void 0&&(R=new M0(n,y,E,s),u.push(R)),R}function b(E){if(--E.usedTimes===0){const y=u.indexOf(E);u[y]=u[u.length-1],u.pop(),E.destroy()}}function A(E){l.remove(E)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:u,dispose:D}}function b0(){let n=new WeakMap;function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function e(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function T0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ll(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,f,d,m,v,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function o(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function l(h,f,d,m,v,g){const p=a(h,f,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||T0),i.length>1&&i.sort(f||Dl),r.length>1&&r.sort(f||Dl)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function A0(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ll,n.set(i,[a])):r>=s.length?(a=new Ll,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function R0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function C0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let P0=0;function D0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function L0(n){const t=new R0,e=C0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new jt,a=new jt;function o(c){let u=0,h=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,x=0,M=0,T=0,b=0,A=0;c.sort(D0);for(let E=0,y=c.length;E<y;E++){const R=c[E],C=R.color,L=R.intensity,I=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=C.r*L,h+=C.g*L,f+=C.b*L;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],L);A++}else if(R.isDirectionalLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,W=e.get(R);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[d]=W,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=B,d++}else if(R.isSpotLight){const B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(C).multiplyScalar(L),B.distance=I,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[v]=B;const q=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,q.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[v]=q.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,M++}v++}else if(R.isRectAreaLight){const B=t.get(R);B.color.copy(C).multiplyScalar(L),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=B,g++}else if(R.isPointLight){const B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){const q=R.shadow,W=e.get(R);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=R.shadow.matrix,x++}i.point[m]=B,m++}else if(R.isHemisphereLight){const B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(L),B.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==x||D.numSpotShadows!==M||D.numSpotMaps!==T||D.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=A,D.directionalLength=d,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=T,D.numLightProbes=A,i.version=P0++)}function l(c,u){let h=0,f=0,d=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const x=c[p];if(x.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(x.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const M=i.rectArea[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Ul(n){const t=new L0(n),e=[],i=[];function r(u){c.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function U0(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Ul(n),t.set(r,[o])):s>=a.length?(o=new Ul(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class I0 extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class N0 extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const F0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O0=`uniform sampler2D shadow_pass;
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
}`;function z0(n,t,e){let i=new vo;const r=new It,s=new It,a=new ne,o=new I0({depthPacking:hh}),l=new N0,c={},u=e.maxTextureSize,h={[Ln]:Ce,[Ce]:Ln,[Ye]:Ye},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:F0,fragmentShader:O0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new we;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new De(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(b,A,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const E=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Cn),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=p!==pn&&this.type===pn,I=p===pn&&this.type!==pn;for(let G=0,B=b.length;G<B;G++){const q=b[G],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const st=W.getFrameExtents();if(r.multiply(st),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/st.x),r.x=s.x*st.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/st.y),r.y=s.y*st.y,W.mapSize.y=s.y)),W.map===null||L===!0||I===!0){const rt=this.type!==pn?{minFilter:ve,magFilter:ve}:{};W.map!==null&&W.map.dispose(),W.map=new Un(r.x,r.y,rt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const it=W.getViewportCount();for(let rt=0;rt<it;rt++){const Mt=W.getViewport(rt);a.set(s.x*Mt.x,s.y*Mt.y,s.x*Mt.z,s.y*Mt.w),C.viewport(a),W.updateMatrices(q,rt),i=W.getFrustum(),M(A,D,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===pn&&_(W,D),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,y,R)};function _(b,A){const D=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Un(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(A,null,D,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(A,null,D,d,v,null)}function x(b,A,D,E){let y=null;const R=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const C=y.uuid,L=A.uuid;let I=c[C];I===void 0&&(I={},c[C]=I);let G=I[L];G===void 0&&(G=y.clone(),I[L]=G,A.addEventListener("dispose",T)),y=G}if(y.visible=A.visible,y.wireframe=A.wireframe,E===pn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const C=n.properties.get(y);C.light=D}return y}function M(b,A,D,E,y){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===pn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);const L=t.update(b),I=b.material;if(Array.isArray(I)){const G=L.groups;for(let B=0,q=G.length;B<q;B++){const W=G[B],st=I[W.materialIndex];if(st&&st.visible){const it=x(b,st,E,y);b.onBeforeShadow(n,b,A,D,L,it,W),n.renderBufferDirect(D,null,L,it,b,W),b.onAfterShadow(n,b,A,D,L,it,W)}}}else if(I.visible){const G=x(b,I,E,y);b.onBeforeShadow(n,b,A,D,L,G,null),n.renderBufferDirect(D,null,L,G,b,null),b.onAfterShadow(n,b,A,D,L,G,null)}}const C=b.children;for(let L=0,I=C.length;L<I;L++)M(C[L],A,D,E,y)}function T(b){b.target.removeEventListener("dispose",T);for(const D in c){const E=c[D],y=b.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}function B0(n){function t(){let N=!1;const tt=new ne;let Y=null;const j=new ne(0,0,0,0);return{setMask:function(nt){Y!==nt&&!N&&(n.colorMask(nt,nt,nt,nt),Y=nt)},setLocked:function(nt){N=nt},setClear:function(nt,yt,kt,se,me){me===!0&&(nt*=se,yt*=se,kt*=se),tt.set(nt,yt,kt,se),j.equals(tt)===!1&&(n.clearColor(nt,yt,kt,se),j.copy(tt))},reset:function(){N=!1,Y=null,j.set(-1,0,0,0)}}}function e(){let N=!1,tt=null,Y=null,j=null;return{setTest:function(nt){nt?ut(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(nt){tt!==nt&&!N&&(n.depthMask(nt),tt=nt)},setFunc:function(nt){if(Y!==nt){switch(nt){case Yu:n.depthFunc(n.NEVER);break;case ju:n.depthFunc(n.ALWAYS);break;case Zu:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case Ku:n.depthFunc(n.EQUAL);break;case $u:n.depthFunc(n.GEQUAL);break;case Ju:n.depthFunc(n.GREATER);break;case Qu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=nt}},setLocked:function(nt){N=nt},setClear:function(nt){j!==nt&&(n.clearDepth(nt),j=nt)},reset:function(){N=!1,tt=null,Y=null,j=null}}}function i(){let N=!1,tt=null,Y=null,j=null,nt=null,yt=null,kt=null,se=null,me=null;return{setTest:function(Gt){N||(Gt?ut(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Gt){tt!==Gt&&!N&&(n.stencilMask(Gt),tt=Gt)},setFunc:function(Gt,ln,$e){(Y!==Gt||j!==ln||nt!==$e)&&(n.stencilFunc(Gt,ln,$e),Y=Gt,j=ln,nt=$e)},setOp:function(Gt,ln,$e){(yt!==Gt||kt!==ln||se!==$e)&&(n.stencilOp(Gt,ln,$e),yt=Gt,kt=ln,se=$e)},setLocked:function(Gt){N=Gt},setClear:function(Gt){me!==Gt&&(n.clearStencil(Gt),me=Gt)},reset:function(){N=!1,tt=null,Y=null,j=null,nt=null,yt=null,kt=null,se=null,me=null}}}const r=new t,s=new e,a=new i,o=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,f=[],d=null,m=!1,v=null,g=null,p=null,_=null,x=null,M=null,T=null,b=new Bt(0,0,0),A=0,D=!1,E=null,y=null,R=null,C=null,L=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,B=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=B>=2);let W=null,st={};const it=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),Mt=new ne().fromArray(it),Rt=new ne().fromArray(rt);function X(N,tt,Y,j){const nt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(N,yt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Y;kt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(tt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return yt}const Z={};Z[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),s.setFunc(cs),Yt(!1),vt(Go),ut(n.CULL_FACE),ie(Cn);function ut(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function ht(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Ct(N,tt){return u[N]!==tt?(n.bindFramebuffer(N,tt),u[N]=tt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=tt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Nt(N,tt){let Y=f,j=!1;if(N){Y=h.get(tt),Y===void 0&&(Y=[],h.set(tt,Y));const nt=N.textures;if(Y.length!==nt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,kt=nt.length;yt<kt;yt++)Y[yt]=n.COLOR_ATTACHMENT0+yt;Y.length=nt.length,j=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,j=!0);j&&n.drawBuffers(Y)}function Ot(N){return d!==N?(n.useProgram(N),d=N,!0):!1}const Qt={[Xn]:n.FUNC_ADD,[Pu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};Qt[Lu]=n.MIN,Qt[Uu]=n.MAX;const U={[Iu]:n.ZERO,[Nu]:n.ONE,[Fu]:n.SRC_COLOR,[xa]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[ku]:n.DST_COLOR,[zu]:n.DST_ALPHA,[Ou]:n.ONE_MINUS_SRC_COLOR,[_a]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[Bu]:n.ONE_MINUS_DST_ALPHA,[Vu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Xu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function ie(N,tt,Y,j,nt,yt,kt,se,me,Gt){if(N===Cn){m===!0&&(ht(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),N!==Cu){if(N!==v||Gt!==D){if((g!==Xn||x!==Xn)&&(n.blendEquation(n.FUNC_ADD),g=Xn,x=Xn),Gt)switch(N){case Ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.ONE,n.ONE);break;case Ho:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case va:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ho:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}p=null,_=null,M=null,T=null,b.set(0,0,0),A=0,v=N,D=Gt}return}nt=nt||tt,yt=yt||Y,kt=kt||j,(tt!==g||nt!==x)&&(n.blendEquationSeparate(Qt[tt],Qt[nt]),g=tt,x=nt),(Y!==p||j!==_||yt!==M||kt!==T)&&(n.blendFuncSeparate(U[Y],U[j],U[yt],U[kt]),p=Y,_=j,M=yt,T=kt),(se.equals(b)===!1||me!==A)&&(n.blendColor(se.r,se.g,se.b,me),b.copy(se),A=me),v=N,D=!1}function qt(N,tt){N.side===Ye?ht(n.CULL_FACE):ut(n.CULL_FACE);let Y=N.side===Ce;tt&&(Y=!Y),Yt(Y),N.blending===Ri&&N.transparent===!1?ie(Cn):ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);const j=N.stencilWrite;a.setTest(j),j&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(N){E!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),E=N)}function vt(N){N!==Tu?(ut(n.CULL_FACE),N!==y&&(N===Go?n.cullFace(n.BACK):N===Au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),y=N}function re(N){N!==R&&(G&&n.lineWidth(N),R=N)}function bt(N,tt,Y){N?(ut(n.POLYGON_OFFSET_FILL),(C!==tt||L!==Y)&&(n.polygonOffset(tt,Y),C=tt,L=Y)):ht(n.POLYGON_OFFSET_FILL)}function Pt(N){N?ut(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+I-1),W!==N&&(n.activeTexture(N),W=N)}function S(N,tt,Y){Y===void 0&&(W===null?Y=n.TEXTURE0+I-1:Y=W);let j=st[Y];j===void 0&&(j={type:void 0,texture:void 0},st[Y]=j),(j.type!==N||j.texture!==tt)&&(W!==Y&&(n.activeTexture(Y),W=Y),n.bindTexture(N,tt||Z[N]),j.type=N,j.texture=tt)}function V(){const N=st[W];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(N){Mt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Mt.copy(N))}function dt(N){Rt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Rt.copy(N))}function Tt(N,tt){let Y=l.get(tt);Y===void 0&&(Y=new WeakMap,l.set(tt,Y));let j=Y.get(N);j===void 0&&(j=n.getUniformBlockIndex(tt,N.name),Y.set(N,j))}function Ft(N,tt){const j=l.get(tt).get(N);o.get(tt)!==j&&(n.uniformBlockBinding(tt,j,N.__bindingPointIndex),o.set(tt,j))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},W=null,st={},u={},h=new WeakMap,f=[],d=null,m=!1,v=null,g=null,p=null,_=null,x=null,M=null,T=null,b=new Bt(0,0,0),A=0,D=!1,E=null,y=null,R=null,C=null,L=null,Mt.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ut,disable:ht,bindFramebuffer:Ct,drawBuffers:Nt,useProgram:Ot,setBlending:ie,setMaterial:qt,setFlipSided:Yt,setCullFace:vt,setLineWidth:re,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:P,bindTexture:S,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:ct,texImage3D:zt,updateUBOMapping:Tt,uniformBlockBinding:Ft,texStorage2D:Dt,texStorage3D:Q,texSubImage2D:K,texSubImage3D:xt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:wt,viewport:dt,reset:$t}}function Il(n,t,e,i){const r=k0(i);switch(e){case uc:return n*t;case fc:return n*t;case dc:return n*t*2;case Ms:return n*t/r.components*r.byteLength;case co:return n*t/r.components*r.byteLength;case pc:return n*t*2/r.components*r.byteLength;case uo:return n*t*2/r.components*r.byteLength;case hc:return n*t*3/r.components*r.byteLength;case je:return n*t*4/r.components*r.byteLength;case ho:return n*t*4/r.components*r.byteLength;case is:case rs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ss:case as:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ta:return Math.max(n,16)*Math.max(t,8)/4;case Ea:case ba:return Math.max(n,8)*Math.max(t,8)/2;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case os:case Wa:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mc:case qa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ya:case ja:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(n){switch(n){case xn:case oc:return{byteLength:1,components:1};case zi:case lc:case dr:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case Jn:case ao:case sn:return{byteLength:4,components:1};case cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function G0(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return d?new OffscreenCanvas(P,S):lr("canvas")}function v(P,S,V){let $=1;const J=Pt(P);if((J.width>V||J.height>V)&&($=V/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor($*J.width),xt=Math.floor($*J.height);h===void 0&&(h=m(K,xt));const ot=S?m(K,xt):h;return ot.width=K,ot.height=xt,ot.getContext("2d").drawImage(P,0,0,K,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+K+"x"+xt+")."),ot}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function g(P){return P.generateMipmaps&&P.minFilter!==ve&&P.minFilter!==ze}function p(P){n.generateMipmap(P)}function _(P,S,V,$,J=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=S;if(S===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),S===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),S===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),S===n.RGBA){const xt=J?us:Xt.getTransfer($);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=xt===Zt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(P,S){let V;return P?S===null||S===Jn||S===Bi?V=n.DEPTH24_STENCIL8:S===sn?V=n.DEPTH32F_STENCIL8:S===zi&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Jn||S===Bi?V=n.DEPTH_COMPONENT24:S===sn?V=n.DEPTH_COMPONENT32F:S===zi&&(V=n.DEPTH_COMPONENT16),V}function M(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ve&&P.minFilter!==ze?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function T(P){const S=P.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&u.delete(S)}function b(P){const S=P.target;S.removeEventListener("dispose",b),E(S)}function A(P){const S=i.get(P);if(S.__webglInit===void 0)return;const V=P.source,$=f.get(V);if($){const J=$[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&D(P),Object.keys($).length===0&&f.delete(V)}i.remove(P)}function D(P){const S=i.get(P);n.deleteTexture(S.__webglTexture);const V=P.source,$=f.get(V);delete $[S.__cacheKey],a.memory.textures--}function E(P){const S=i.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let J=0;J<S.__webglFramebuffer[$].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[$][J]);else n.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)n.deleteFramebuffer(S.__webglFramebuffer[$]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=P.textures;for(let $=0,J=V.length;$<J;$++){const K=i.get(V[$]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[$])}i.remove(P)}let y=0;function R(){y=0}function C(){const P=y;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),y+=1,P}function L(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function I(P,S){const V=i.get(P);if(P.isVideoTexture&&re(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(V,P,S);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function G(P,S){const V=i.get(P);if(P.version>0&&V.__version!==P.version){Rt(V,P,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function B(P,S){const V=i.get(P);if(P.version>0&&V.__version!==P.version){Rt(V,P,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function q(P,S){const V=i.get(P);if(P.version>0&&V.__version!==P.version){X(V,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}const W={[Oi]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[Sa]:n.MIRRORED_REPEAT},st={[ve]:n.NEAREST,[ch]:n.NEAREST_MIPMAP_NEAREST,[yr]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[Fs]:n.LINEAR_MIPMAP_NEAREST,[Rn]:n.LINEAR_MIPMAP_LINEAR},it={[dh]:n.NEVER,[_h]:n.ALWAYS,[ph]:n.LESS,[vc]:n.LEQUAL,[mh]:n.EQUAL,[xh]:n.GEQUAL,[gh]:n.GREATER,[vh]:n.NOTEQUAL};function rt(P,S){if(S.type===sn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ze||S.magFilter===Fs||S.magFilter===yr||S.magFilter===Rn||S.minFilter===ze||S.minFilter===Fs||S.minFilter===yr||S.minFilter===Rn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,W[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,W[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,W[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,st[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,it[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ve||S.minFilter!==yr&&S.minFilter!==Rn||S.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Mt(P,S){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",T));const $=S.source;let J=f.get($);J===void 0&&(J={},f.set($,J));const K=L(S);if(K!==P.__cacheKey){J[K]===void 0&&(J[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),J[K].usedTimes++;const xt=J[P.__cacheKey];xt!==void 0&&(J[P.__cacheKey].usedTimes--,xt.usedTimes===0&&D(S)),P.__cacheKey=K,P.__webglTexture=J[K].texture}return V}function Rt(P,S,V){let $=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=n.TEXTURE_3D);const J=Mt(P,S),K=S.source;e.bindTexture($,P.__webglTexture,n.TEXTURE0+V);const xt=i.get(K);if(K.version!==xt.__version||J===!0){e.activeTexture(n.TEXTURE0+V);const ot=Xt.getPrimaries(Xt.workingColorSpace),ft=S.colorSpace===An?null:Xt.getPrimaries(S.colorSpace),Dt=S.colorSpace===An||ot===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Q=v(S.image,!1,r.maxTextureSize);Q=bt(S,Q);const ct=s.convert(S.format,S.colorSpace),zt=s.convert(S.type);let wt=_(S.internalFormat,ct,zt,S.colorSpace,S.isVideoTexture);rt($,S);let dt;const Tt=S.mipmaps,Ft=S.isVideoTexture!==!0,$t=xt.__version===void 0||J===!0,N=K.dataReady,tt=M(S,Q);if(S.isDepthTexture)wt=x(S.format===ki,S.type),$t&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,wt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,ct,zt,null));else if(S.isDataTexture)if(Tt.length>0){Ft&&$t&&e.texStorage2D(n.TEXTURE_2D,tt,wt,Tt[0].width,Tt[0].height);for(let Y=0,j=Tt.length;Y<j;Y++)dt=Tt[Y],Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,dt.width,dt.height,ct,zt,dt.data):e.texImage2D(n.TEXTURE_2D,Y,wt,dt.width,dt.height,0,ct,zt,dt.data);S.generateMipmaps=!1}else Ft?($t&&e.texStorage2D(n.TEXTURE_2D,tt,wt,Q.width,Q.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,ct,zt,Q.data)):e.texImage2D(n.TEXTURE_2D,0,wt,Q.width,Q.height,0,ct,zt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,wt,Tt[0].width,Tt[0].height,Q.depth);for(let Y=0,j=Tt.length;Y<j;Y++)if(dt=Tt[Y],S.format!==je)if(ct!==null)if(Ft){if(N)if(S.layerUpdates.size>0){const nt=Il(dt.width,dt.height,S.format,S.type);for(const yt of S.layerUpdates){const kt=dt.data.subarray(yt*nt/dt.data.BYTES_PER_ELEMENT,(yt+1)*nt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,yt,dt.width,dt.height,1,ct,kt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,dt.width,dt.height,Q.depth,ct,dt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,wt,dt.width,dt.height,Q.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,dt.width,dt.height,Q.depth,ct,zt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,wt,dt.width,dt.height,Q.depth,0,ct,zt,dt.data)}else{Ft&&$t&&e.texStorage2D(n.TEXTURE_2D,tt,wt,Tt[0].width,Tt[0].height);for(let Y=0,j=Tt.length;Y<j;Y++)dt=Tt[Y],S.format!==je?ct!==null?Ft?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,dt.width,dt.height,ct,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,dt.width,dt.height,ct,zt,dt.data):e.texImage2D(n.TEXTURE_2D,Y,wt,dt.width,dt.height,0,ct,zt,dt.data)}else if(S.isDataArrayTexture)if(Ft){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,wt,Q.width,Q.height,Q.depth),N)if(S.layerUpdates.size>0){const Y=Il(Q.width,Q.height,S.format,S.type);for(const j of S.layerUpdates){const nt=Q.data.subarray(j*Y/Q.data.BYTES_PER_ELEMENT,(j+1)*Y/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,ct,zt,nt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,zt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,Q.width,Q.height,Q.depth,0,ct,zt,Q.data);else if(S.isData3DTexture)Ft?($t&&e.texStorage3D(n.TEXTURE_3D,tt,wt,Q.width,Q.height,Q.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,zt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,wt,Q.width,Q.height,Q.depth,0,ct,zt,Q.data);else if(S.isFramebufferTexture){if($t)if(Ft)e.texStorage2D(n.TEXTURE_2D,tt,wt,Q.width,Q.height);else{let Y=Q.width,j=Q.height;for(let nt=0;nt<tt;nt++)e.texImage2D(n.TEXTURE_2D,nt,wt,Y,j,0,ct,zt,null),Y>>=1,j>>=1}}else if(Tt.length>0){if(Ft&&$t){const Y=Pt(Tt[0]);e.texStorage2D(n.TEXTURE_2D,tt,wt,Y.width,Y.height)}for(let Y=0,j=Tt.length;Y<j;Y++)dt=Tt[Y],Ft?N&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ct,zt,dt):e.texImage2D(n.TEXTURE_2D,Y,wt,ct,zt,dt);S.generateMipmaps=!1}else if(Ft){if($t){const Y=Pt(Q);e.texStorage2D(n.TEXTURE_2D,tt,wt,Y.width,Y.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,zt,Q)}else e.texImage2D(n.TEXTURE_2D,0,wt,ct,zt,Q);g(S)&&p($),xt.__version=K.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function X(P,S,V){if(S.image.length!==6)return;const $=Mt(P,S),J=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+V);const K=i.get(J);if(J.version!==K.__version||$===!0){e.activeTexture(n.TEXTURE0+V);const xt=Xt.getPrimaries(Xt.workingColorSpace),ot=S.colorSpace===An?null:Xt.getPrimaries(S.colorSpace),ft=S.colorSpace===An||xt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,Q=S.image[0]&&S.image[0].isDataTexture,ct=[];for(let j=0;j<6;j++)!Dt&&!Q?ct[j]=v(S.image[j],!0,r.maxCubemapSize):ct[j]=Q?S.image[j].image:S.image[j],ct[j]=bt(S,ct[j]);const zt=ct[0],wt=s.convert(S.format,S.colorSpace),dt=s.convert(S.type),Tt=_(S.internalFormat,wt,dt,S.colorSpace),Ft=S.isVideoTexture!==!0,$t=K.__version===void 0||$===!0,N=J.dataReady;let tt=M(S,zt);rt(n.TEXTURE_CUBE_MAP,S);let Y;if(Dt){Ft&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Tt,zt.width,zt.height);for(let j=0;j<6;j++){Y=ct[j].mipmaps;for(let nt=0;nt<Y.length;nt++){const yt=Y[nt];S.format!==je?wt!==null?Ft?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt,0,0,yt.width,yt.height,wt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt,Tt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt,0,0,yt.width,yt.height,wt,dt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt,Tt,yt.width,yt.height,0,wt,dt,yt.data)}}}else{if(Y=S.mipmaps,Ft&&$t){Y.length>0&&tt++;const j=Pt(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Tt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct[j].width,ct[j].height,wt,dt,ct[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Tt,ct[j].width,ct[j].height,0,wt,dt,ct[j].data);for(let nt=0;nt<Y.length;nt++){const kt=Y[nt].image[j].image;Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt+1,0,0,kt.width,kt.height,wt,dt,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt+1,Tt,kt.width,kt.height,0,wt,dt,kt.data)}}else{Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,wt,dt,ct[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Tt,wt,dt,ct[j]);for(let nt=0;nt<Y.length;nt++){const yt=Y[nt];Ft?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt+1,0,0,wt,dt,yt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,nt+1,Tt,wt,dt,yt.image[j])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),K.__version=J.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Z(P,S,V,$,J,K){const xt=s.convert(V.format,V.colorSpace),ot=s.convert(V.type),ft=_(V.internalFormat,xt,ot,V.colorSpace);if(!i.get(S).__hasExternalTextures){const Q=Math.max(1,S.width>>K),ct=Math.max(1,S.height>>K);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,K,ft,Q,ct,S.depth,0,xt,ot,null):e.texImage2D(J,K,ft,Q,ct,0,xt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),vt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,J,i.get(V).__webglTexture,0,Yt(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,J,i.get(V).__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(P,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){const $=S.depthTexture,J=$&&$.isDepthTexture?$.type:null,K=x(S.stencilBuffer,J),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=Yt(S);vt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,K,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,K,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,K,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{const $=S.textures;for(let J=0;J<$.length;J++){const K=$[J],xt=s.convert(K.format,K.colorSpace),ot=s.convert(K.type),ft=_(K.internalFormat,xt,ot,K.colorSpace),Dt=Yt(S);V&&vt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,ft,S.width,S.height):vt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),I(S.depthTexture,0);const $=i.get(S.depthTexture).__webglTexture,J=Yt(S);if(S.depthTexture.format===Ci)vt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(S.depthTexture.format===ki)vt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ct(P){const S=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");ht(S.__webglFramebuffer,P)}else if(V){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]=n.createRenderbuffer(),ut(S.__webglDepthbuffer[$],P,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),ut(S.__webglDepthbuffer,P,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(P,S,V){const $=i.get(P);S!==void 0&&Z($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ct(P)}function Ot(P){const S=P.texture,V=i.get(P),$=i.get(S);P.addEventListener("dispose",b);const J=P.textures,K=P.isWebGLCubeRenderTarget===!0,xt=J.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=S.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let ft=0;ft<S.mipmaps.length;ft++)V.__webglFramebuffer[ot][ft]=n.createFramebuffer()}else V.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)V.__webglFramebuffer[ot]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xt)for(let ot=0,ft=J.length;ot<ft;ot++){const Dt=i.get(J[ot]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&vt(P)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){const ft=J[ot];V.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);const Dt=s.convert(ft.format,ft.colorSpace),Q=s.convert(ft.type),ct=_(ft.internalFormat,Dt,Q,ft.colorSpace,P.isXRRenderTarget===!0),zt=Yt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,ct,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),rt(n.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Z(V.__webglFramebuffer[ot][ft],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else Z(V.__webglFramebuffer[ot],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ot=0,ft=J.length;ot<ft;ot++){const Dt=J[ot],Q=i.get(Dt);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture),rt(n.TEXTURE_2D,Dt),Z(V.__webglFramebuffer,P,Dt,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),g(Dt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),rt(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)Z(V.__webglFramebuffer[ft],P,S,n.COLOR_ATTACHMENT0,ot,ft);else Z(V.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,ot,0);g(S)&&p(ot),e.unbindTexture()}P.depthBuffer&&Ct(P)}function Qt(P){const S=P.textures;for(let V=0,$=S.length;V<$;V++){const J=S[V];if(g(J)){const K=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xt=i.get(J).__webglTexture;e.bindTexture(K,xt),p(K),e.unbindTexture()}}}const U=[],ie=[];function qt(P){if(P.samples>0){if(vt(P)===!1){const S=P.textures,V=P.width,$=P.height;let J=n.COLOR_BUFFER_BIT;const K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),ot=S.length>1;if(ot)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const Dt=i.get(S[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,V,$,0,0,V,$,J,n.NEAREST),l===!0&&(U.length=0,ie.length=0,U.push(n.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(U.push(K),ie.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[ft]);const Dt=i.get(S[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Yt(P){return Math.min(r.maxSamples,P.samples)}function vt(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function re(P){const S=a.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function bt(P,S){const V=P.colorSpace,$=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==In&&V!==An&&(Xt.getTransfer(V)===Zt?($!==je||J!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=G,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Nt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=vt}function H0(n,t){function e(i,r=An){let s;const a=Xt.getTransfer(r);if(i===xn)return n.UNSIGNED_BYTE;if(i===oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oc)return n.BYTE;if(i===lc)return n.SHORT;if(i===zi)return n.UNSIGNED_SHORT;if(i===ao)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===sn)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===uc)return n.ALPHA;if(i===hc)return n.RGB;if(i===je)return n.RGBA;if(i===fc)return n.LUMINANCE;if(i===dc)return n.LUMINANCE_ALPHA;if(i===Ci)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Ms)return n.RED;if(i===co)return n.RED_INTEGER;if(i===pc)return n.RG;if(i===uo)return n.RG_INTEGER;if(i===ho)return n.RGBA_INTEGER;if(i===is||i===rs||i===ss||i===as)if(a===Zt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ea||i===wa||i===ba||i===Ta)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ea)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ba)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===Ra||i===Ca)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Aa||i===Ra)return a===Zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ca)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pa||i===Da||i===La||i===Ua||i===Ia||i===Na||i===Fa||i===Oa||i===za||i===Ba||i===ka||i===Ga||i===Ha||i===Va)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pa)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Da)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ua)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Na)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===za)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ha)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return a===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===os||i===Wa||i===Xa)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===os)return a===Zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mc||i===qa||i===Ya||i===ja)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===os)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class V0 extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Vr extends ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const W0={type:"move"};class oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Vr;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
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

}`;class Y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new pe,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ke({vertexShader:X0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j0 extends Hi{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const v=new Y0,g=e.getContextAttributes();let p=null,_=null;const x=[],M=[],T=new It;let b=null;const A=new Xe;A.layers.enable(1),A.viewport=new ne;const D=new Xe;D.layers.enable(2),D.viewport=new ne;const E=[A,D],y=new V0;y.layers.enable(1),y.layers.enable(2);let R=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=x[X];return Z===void 0&&(Z=new oa,x[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=x[X];return Z===void 0&&(Z=new oa,x[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=x[X];return Z===void 0&&(Z=new oa,x[X]=Z),Z.getHandSpace()};function L(X){const Z=M.indexOf(X.inputSource);if(Z===-1)return;const ut=x[Z];ut!==void 0&&(ut.update(X.inputSource,X.frame,c||a),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",G);for(let X=0;X<x.length;X++){const Z=M[X];Z!==null&&(M[X]=null,x[X].disconnect(Z))}R=null,C=null,v.reset(),t.setRenderTarget(p),d=null,f=null,h=null,r=null,_=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",I),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),r.renderState.layers===void 0){const Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,Z),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Un(d.framebufferWidth,d.framebufferHeight,{format:je,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,ut=null,ht=null;g.depth&&(ht=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?ki:Ci,ut=g.stencil?Bi:Jn);const Ct={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(Ct),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Un(f.textureWidth,f.textureHeight,{format:je,type:xn,depthTexture:new Mo(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Rt.setContext(r),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(X){for(let Z=0;Z<X.removed.length;Z++){const ut=X.removed[Z],ht=M.indexOf(ut);ht>=0&&(M[ht]=null,x[ht].disconnect(ut))}for(let Z=0;Z<X.added.length;Z++){const ut=X.added[Z];let ht=M.indexOf(ut);if(ht===-1){for(let Nt=0;Nt<x.length;Nt++)if(Nt>=M.length){M.push(ut),ht=Nt;break}else if(M[Nt]===null){M[Nt]=ut,ht=Nt;break}if(ht===-1)break}const Ct=x[ht];Ct&&Ct.connect(ut)}}const B=new F,q=new F;function W(X,Z,ut){B.setFromMatrixPosition(Z.matrixWorld),q.setFromMatrixPosition(ut.matrixWorld);const ht=B.distanceTo(q),Ct=Z.projectionMatrix.elements,Nt=ut.projectionMatrix.elements,Ot=Ct[14]/(Ct[10]-1),Qt=Ct[14]/(Ct[10]+1),U=(Ct[9]+1)/Ct[5],ie=(Ct[9]-1)/Ct[5],qt=(Ct[8]-1)/Ct[0],Yt=(Nt[8]+1)/Nt[0],vt=Ot*qt,re=Ot*Yt,bt=ht/(-qt+Yt),Pt=bt*-qt;Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Pt),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const P=Ot+bt,S=Qt+bt,V=vt-Pt,$=re+(ht-Pt),J=U*Qt/S*P,K=ie*Qt/S*P;X.projectionMatrix.makePerspective(V,$,J,K,P,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function st(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;v.texture!==null&&(X.near=v.depthNear,X.far=v.depthFar),y.near=D.near=A.near=X.near,y.far=D.far=A.far=X.far,(R!==y.near||C!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,C=y.far,A.near=R,A.far=C,D.near=R,D.far=C,A.updateProjectionMatrix(),D.updateProjectionMatrix(),X.updateProjectionMatrix());const Z=X.parent,ut=y.cameras;st(y,Z);for(let ht=0;ht<ut.length;ht++)st(ut[ht],Z);ut.length===2?W(y,A,D):y.projectionMatrix.copy(A.projectionMatrix),it(X,y,Z)};function it(X,Z,ut){ut===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=or*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let rt=null;function Mt(X,Z){if(u=Z.getViewerPose(c||a),m=Z,u!==null){const ut=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ht=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let Nt=0;Nt<ut.length;Nt++){const Ot=ut[Nt];let Qt=null;if(d!==null)Qt=d.getViewport(Ot);else{const ie=h.getViewSubImage(f,Ot);Qt=ie.viewport,Nt===0&&(t.setRenderTargetTextures(_,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(_))}let U=E[Nt];U===void 0&&(U=new Xe,U.layers.enable(Nt),U.viewport=new ne,E[Nt]=U),U.matrix.fromArray(Ot.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Ot.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Nt===0&&(y.matrix.copy(U.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(U)}const Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Nt=h.getDepthInformation(ut[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(t,Nt,r.renderState)}}for(let ut=0;ut<x.length;ut++){const ht=M[ut],Ct=x[ut];ht!==null&&Ct!==void 0&&Ct.update(ht,Z,c||a)}rt&&rt(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null}const Rt=new Rc;Rt.setAnimationLoop(Mt),this.setAnimationLoop=function(X){rt=X},this.dispose=function(){}}}const Gn=new on,Z0=new jt;function K0(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,bc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ce&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ce&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),x=_.envMap,M=_.envMapRotation;x&&(g.envMap.value=x,Gn.copy(M),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),g.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(Gn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ce&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $0(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const M=x.program;i.uniformBlockBinding(_,M)}function c(_,x){let M=r[_.id];M===void 0&&(m(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",g));const T=x.program;i.updateUBOMapping(_,T);const b=t.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function u(_){const x=h();_.__bindingPointIndex=x;const M=n.createBuffer(),T=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=r[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,A=M.length;b<A;b++){const D=Array.isArray(M[b])?M[b]:[M[b]];for(let E=0,y=D.length;E<y;E++){const R=D[E];if(d(R,b,E,T)===!0){const C=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let I=0;for(let G=0;G<L.length;G++){const B=L[G],q=v(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,C+I,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,x,M,T){const b=_.value,A=x+"_"+M;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{const D=T[A];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return T[A]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function m(_){const x=_.uniforms;let M=0;const T=16;for(let A=0,D=x.length;A<D;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,R=E.length;y<R;y++){const C=E[y],L=Array.isArray(C.value)?C.value:[C.value];for(let I=0,G=L.length;I<G;I++){const B=L[I],q=v(B),W=M%T,st=W%q.boundary,it=W+st;M+=st,it!==0&&T-it<q.storage&&(M+=T-it),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,M+=q.storage}}}const b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class jg{constructor(t={}){const{canvas:e=Fh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),m=new Int32Array(4);let v=null,g=null;const p=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Pn,this.toneMappingExposure=1;const x=this;let M=!1,T=0,b=0,A=null,D=-1,E=null;const y=new ne,R=new ne;let C=null;const L=new Bt(0);let I=0,G=e.width,B=e.height,q=1,W=null,st=null;const it=new ne(0,0,G,B),rt=new ne(0,0,G,B);let Mt=!1;const Rt=new vo;let X=!1,Z=!1;const ut=new jt,ht=new F,Ct=new ne,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Qt(){return A===null?q:1}let U=i;function ie(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${so}`),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",nt,!1),U===null){const O="webgl2";if(U=ie(O,w),U===null)throw ie(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qt,Yt,vt,re,bt,Pt,P,S,V,$,J,K,xt,ot,ft,Dt,Q,ct,zt,wt,dt,Tt,Ft,$t;function N(){qt=new rm(U),qt.init(),Tt=new H0(U,qt),Yt=new Jp(U,qt,t,Tt),vt=new B0(U),re=new om(U),bt=new b0,Pt=new G0(U,qt,vt,bt,Yt,Tt,re),P=new tm(x),S=new im(x),V=new pf(U),Ft=new Kp(U,V),$=new sm(U,V,re,Ft),J=new cm(U,$,V,re),zt=new lm(U,Yt,Pt),Dt=new Qp(bt),K=new w0(x,P,S,qt,Yt,Ft,Dt),xt=new K0(x,bt),ot=new A0,ft=new U0(qt),ct=new Zp(x,P,S,vt,J,f,l),Q=new z0(x,J,Yt),$t=new $0(U,re,Yt,vt),wt=new $p(U,qt,re),dt=new am(U,qt,re),re.programs=K.programs,x.capabilities=Yt,x.extensions=qt,x.properties=bt,x.renderLists=ot,x.shadowMap=Q,x.state=vt,x.info=re}N();const tt=new j0(x,U);this.xr=tt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(G,B,!1))},this.getSize=function(w){return w.set(G,B)},this.setSize=function(w,O,k=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,B=O,e.width=Math.floor(w*q),e.height=Math.floor(O*q),k===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(G*q,B*q).floor()},this.setDrawingBufferSize=function(w,O,k){G=w,B=O,q=k,e.width=Math.floor(w*k),e.height=Math.floor(O*k),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(it)},this.setViewport=function(w,O,k,H){w.isVector4?it.set(w.x,w.y,w.z,w.w):it.set(w,O,k,H),vt.viewport(y.copy(it).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(rt)},this.setScissor=function(w,O,k,H){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,O,k,H),vt.scissor(R.copy(rt).multiplyScalar(q).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){vt.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(w=!0,O=!0,k=!0){let H=0;if(w){let z=!1;if(A!==null){const et=A.texture.format;z=et===ho||et===uo||et===co}if(z){const et=A.texture.type,lt=et===xn||et===Jn||et===zi||et===Bi||et===oo||et===lo,pt=ct.getClearColor(),mt=ct.getClearAlpha(),St=pt.r,Et=pt.g,_t=pt.b;lt?(d[0]=St,d[1]=Et,d[2]=_t,d[3]=mt,U.clearBufferuiv(U.COLOR,0,d)):(m[0]=St,m[1]=Et,m[2]=_t,m[3]=mt,U.clearBufferiv(U.COLOR,0,m))}else H|=U.COLOR_BUFFER_BIT}O&&(H|=U.DEPTH_BUFFER_BIT),k&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ot.dispose(),ft.dispose(),bt.dispose(),P.dispose(),S.dispose(),J.dispose(),Ft.dispose(),$t.dispose(),K.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",$e),tt.removeEventListener("sessionend",Ro),Nn.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const w=re.autoReset,O=Q.enabled,k=Q.autoUpdate,H=Q.needsUpdate,z=Q.type;N(),re.autoReset=w,Q.enabled=O,Q.autoUpdate=k,Q.needsUpdate=H,Q.type=z}function nt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){const O=w.target;O.removeEventListener("dispose",yt),kt(O)}function kt(w){se(w),bt.remove(w)}function se(w){const O=bt.get(w).programs;O!==void 0&&(O.forEach(function(k){K.releaseProgram(k)}),w.isShaderMaterial&&K.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,k,H,z,et){O===null&&(O=Nt);const lt=z.isMesh&&z.matrixWorld.determinant()<0,pt=qc(w,O,k,H,z);vt.setMaterial(H,lt);let mt=k.index,St=1;if(H.wireframe===!0){if(mt=$.getWireframeAttribute(k),mt===void 0)return;St=2}const Et=k.drawRange,_t=k.attributes.position;let Ht=Et.start*St,te=(Et.start+Et.count)*St;et!==null&&(Ht=Math.max(Ht,et.start*St),te=Math.min(te,(et.start+et.count)*St)),mt!==null?(Ht=Math.max(Ht,0),te=Math.min(te,mt.count)):_t!=null&&(Ht=Math.max(Ht,0),te=Math.min(te,_t.count));const ee=te-Ht;if(ee<0||ee===1/0)return;Ft.setup(z,H,pt,k,mt);let Le,Vt=wt;if(mt!==null&&(Le=V.get(mt),Vt=dt,Vt.setIndex(Le)),z.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*Qt()),Vt.setMode(U.LINES)):Vt.setMode(U.TRIANGLES);else if(z.isLine){let gt=H.linewidth;gt===void 0&&(gt=1),vt.setLineWidth(gt*Qt()),z.isLineSegments?Vt.setMode(U.LINES):z.isLineLoop?Vt.setMode(U.LINE_LOOP):Vt.setMode(U.LINE_STRIP)}else z.isPoints?Vt.setMode(U.POINTS):z.isSprite&&Vt.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const gt=z._multiDrawStarts,ge=z._multiDrawCounts,Wt=z._multiDrawCount,Ge=mt?V.get(mt).bytesPerElement:1,ii=bt.get(H).currentProgram.getUniforms();for(let Ue=0;Ue<Wt;Ue++)ii.setValue(U,"_gl_DrawID",Ue),Vt.render(gt[Ue]/Ge,ge[Ue])}else if(z.isInstancedMesh)Vt.renderInstances(Ht,ee,z.count);else if(k.isInstancedBufferGeometry){const gt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,ge=Math.min(k.instanceCount,gt);Vt.renderInstances(Ht,ee,ge)}else Vt.render(Ht,ee)};function me(w,O,k){w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=Ce,w.needsUpdate=!0,xr(w,O,k),w.side=Ln,w.needsUpdate=!0,xr(w,O,k),w.side=Ye):xr(w,O,k)}this.compile=function(w,O,k=null){k===null&&(k=w),g=ft.get(k),g.init(O),_.push(g),k.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),w!==k&&w.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const H=new Set;return w.traverse(function(z){const et=z.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){const pt=et[lt];me(pt,k,z),H.add(pt)}else me(et,k,z),H.add(et)}),_.pop(),g=null,H},this.compileAsync=function(w,O,k=null){const H=this.compile(w,O,k);return new Promise(z=>{function et(){if(H.forEach(function(lt){bt.get(lt).currentProgram.isReady()&&H.delete(lt)}),H.size===0){z(w);return}setTimeout(et,10)}qt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Gt=null;function ln(w){Gt&&Gt(w)}function $e(){Nn.stop()}function Ro(){Nn.start()}const Nn=new Rc;Nn.setAnimationLoop(ln),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(w){Gt=w,tt.setAnimationLoop(w),w===null?Nn.stop():Nn.start()},tt.addEventListener("sessionstart",$e),tt.addEventListener("sessionend",Ro),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(O),O=tt.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,O,A),g=ft.get(w,_.length),g.init(O),_.push(g),ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Rt.setFromProjectionMatrix(ut),Z=this.localClippingEnabled,X=Dt.init(this.clippingPlanes,Z),v=ot.get(w,p.length),v.init(),p.push(v),tt.enabled===!0&&tt.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&Ts(et,O,-1/0,x.sortObjects)}Ts(w,O,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,st),Ot=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ot&&ct.addToRenderList(v,w),this.info.render.frame++,X===!0&&Dt.beginShadows();const k=g.state.shadowsArray;Q.render(k,w,O),X===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=v.opaque,z=v.transmissive;if(g.setupLights(),O.isArrayCamera){const et=O.cameras;if(z.length>0)for(let lt=0,pt=et.length;lt<pt;lt++){const mt=et[lt];Po(H,z,w,mt)}Ot&&ct.render(w);for(let lt=0,pt=et.length;lt<pt;lt++){const mt=et[lt];Co(v,w,mt,mt.viewport)}}else z.length>0&&Po(H,z,w,O),Ot&&ct.render(w),Co(v,w,O);A!==null&&(Pt.updateMultisampleRenderTarget(A),Pt.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(x,w,O),Ft.resetDefaultState(),D=-1,E=null,_.pop(),_.length>0?(g=_[_.length-1],X===!0&&Dt.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Ts(w,O,k,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Rt.intersectsSprite(w)){H&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);const lt=J.update(w),pt=w.material;pt.visible&&v.push(w,lt,pt,k,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Rt.intersectsObject(w))){const lt=J.update(w),pt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ct.copy(lt.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(pt)){const mt=lt.groups;for(let St=0,Et=mt.length;St<Et;St++){const _t=mt[St],Ht=pt[_t.materialIndex];Ht&&Ht.visible&&v.push(w,lt,Ht,k,Ct.z,_t)}}else pt.visible&&v.push(w,lt,pt,k,Ct.z,null)}}const et=w.children;for(let lt=0,pt=et.length;lt<pt;lt++)Ts(et[lt],O,k,H)}function Co(w,O,k,H){const z=w.opaque,et=w.transmissive,lt=w.transparent;g.setupLightsView(k),X===!0&&Dt.setGlobalState(x.clippingPlanes,k),H&&vt.viewport(y.copy(H)),z.length>0&&vr(z,O,k),et.length>0&&vr(et,O,k),lt.length>0&&vr(lt,O,k),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Po(w,O,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[H.id]===void 0&&(g.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?dr:xn,minFilter:Rn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));const et=g.state.transmissionRenderTarget[H.id],lt=H.viewport||y;et.setSize(lt.z,lt.w);const pt=x.getRenderTarget();x.setRenderTarget(et),x.getClearColor(L),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Ot&&ct.render(k);const mt=x.toneMapping;x.toneMapping=Pn;const St=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),g.setupLightsView(H),X===!0&&Dt.setGlobalState(x.clippingPlanes,H),vr(w,k,H),Pt.updateMultisampleRenderTarget(et),Pt.updateRenderTargetMipmap(et),qt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let _t=0,Ht=O.length;_t<Ht;_t++){const te=O[_t],ee=te.object,Le=te.geometry,Vt=te.material,gt=te.group;if(Vt.side===Ye&&ee.layers.test(H.layers)){const ge=Vt.side;Vt.side=Ce,Vt.needsUpdate=!0,Do(ee,k,H,Le,Vt,gt),Vt.side=ge,Vt.needsUpdate=!0,Et=!0}}Et===!0&&(Pt.updateMultisampleRenderTarget(et),Pt.updateRenderTargetMipmap(et))}x.setRenderTarget(pt),x.setClearColor(L,I),St!==void 0&&(H.viewport=St),x.toneMapping=mt}function vr(w,O,k){const H=O.isScene===!0?O.overrideMaterial:null;for(let z=0,et=w.length;z<et;z++){const lt=w[z],pt=lt.object,mt=lt.geometry,St=H===null?lt.material:H,Et=lt.group;pt.layers.test(k.layers)&&Do(pt,O,k,mt,St,Et)}}function Do(w,O,k,H,z,et){w.onBeforeRender(x,O,k,H,z,et),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.transparent===!0&&z.side===Ye&&z.forceSinglePass===!1?(z.side=Ce,z.needsUpdate=!0,x.renderBufferDirect(k,O,H,z,w,et),z.side=Ln,z.needsUpdate=!0,x.renderBufferDirect(k,O,H,z,w,et),z.side=Ye):x.renderBufferDirect(k,O,H,z,w,et),w.onAfterRender(x,O,k,H,z,et)}function xr(w,O,k){O.isScene!==!0&&(O=Nt);const H=bt.get(w),z=g.state.lights,et=g.state.shadowsArray,lt=z.state.version,pt=K.getParameters(w,z.state,et,O,k),mt=K.getProgramCacheKey(pt);let St=H.programs;H.environment=w.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(w.isMeshStandardMaterial?S:P).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,St===void 0&&(w.addEventListener("dispose",yt),St=new Map,H.programs=St);let Et=St.get(mt);if(Et!==void 0){if(H.currentProgram===Et&&H.lightsStateVersion===lt)return Uo(w,pt),Et}else pt.uniforms=K.getUniforms(w),w.onBeforeCompile(pt,x),Et=K.acquireProgram(pt,mt),St.set(mt,Et),H.uniforms=pt.uniforms;const _t=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=Dt.uniform),Uo(w,pt),H.needsLights=jc(w),H.lightsStateVersion=lt,H.needsLights&&(_t.ambientLightColor.value=z.state.ambient,_t.lightProbe.value=z.state.probe,_t.directionalLights.value=z.state.directional,_t.directionalLightShadows.value=z.state.directionalShadow,_t.spotLights.value=z.state.spot,_t.spotLightShadows.value=z.state.spotShadow,_t.rectAreaLights.value=z.state.rectArea,_t.ltc_1.value=z.state.rectAreaLTC1,_t.ltc_2.value=z.state.rectAreaLTC2,_t.pointLights.value=z.state.point,_t.pointLightShadows.value=z.state.pointShadow,_t.hemisphereLights.value=z.state.hemi,_t.directionalShadowMap.value=z.state.directionalShadowMap,_t.directionalShadowMatrix.value=z.state.directionalShadowMatrix,_t.spotShadowMap.value=z.state.spotShadowMap,_t.spotLightMatrix.value=z.state.spotLightMatrix,_t.spotLightMap.value=z.state.spotLightMap,_t.pointShadowMap.value=z.state.pointShadowMap,_t.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Et,H.uniformsList=null,Et}function Lo(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=ls.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Uo(w,O){const k=bt.get(w);k.outputColorSpace=O.outputColorSpace,k.batching=O.batching,k.batchingColor=O.batchingColor,k.instancing=O.instancing,k.instancingColor=O.instancingColor,k.instancingMorph=O.instancingMorph,k.skinning=O.skinning,k.morphTargets=O.morphTargets,k.morphNormals=O.morphNormals,k.morphColors=O.morphColors,k.morphTargetsCount=O.morphTargetsCount,k.numClippingPlanes=O.numClippingPlanes,k.numIntersection=O.numClipIntersection,k.vertexAlphas=O.vertexAlphas,k.vertexTangents=O.vertexTangents,k.toneMapping=O.toneMapping}function qc(w,O,k,H,z){O.isScene!==!0&&(O=Nt),Pt.resetTextureUnits();const et=O.fog,lt=H.isMeshStandardMaterial?O.environment:null,pt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:In,mt=(H.isMeshStandardMaterial?S:P).get(H.envMap||lt),St=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Et=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!k.morphAttributes.position,Ht=!!k.morphAttributes.normal,te=!!k.morphAttributes.color;let ee=Pn;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ee=x.toneMapping);const Le=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Vt=Le!==void 0?Le.length:0,gt=bt.get(H),ge=g.state.lights;if(X===!0&&(Z===!0||w!==E)){const Fe=w===E&&H.id===D;Dt.setState(H,w,Fe)}let Wt=!1;H.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==ge.state.version||gt.outputColorSpace!==pt||z.isBatchedMesh&&gt.batching===!1||!z.isBatchedMesh&&gt.batching===!0||z.isBatchedMesh&&gt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&gt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&gt.instancing===!1||!z.isInstancedMesh&&gt.instancing===!0||z.isSkinnedMesh&&gt.skinning===!1||!z.isSkinnedMesh&&gt.skinning===!0||z.isInstancedMesh&&gt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&gt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&gt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&gt.instancingMorph===!1&&z.morphTexture!==null||gt.envMap!==mt||H.fog===!0&&gt.fog!==et||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==Dt.numPlanes||gt.numIntersection!==Dt.numIntersection)||gt.vertexAlphas!==St||gt.vertexTangents!==Et||gt.morphTargets!==_t||gt.morphNormals!==Ht||gt.morphColors!==te||gt.toneMapping!==ee||gt.morphTargetsCount!==Vt)&&(Wt=!0):(Wt=!0,gt.__version=H.version);let Ge=gt.currentProgram;Wt===!0&&(Ge=xr(H,O,z));let ii=!1,Ue=!1,As=!1;const ae=Ge.getUniforms(),_n=gt.uniforms;if(vt.useProgram(Ge.program)&&(ii=!0,Ue=!0,As=!0),H.id!==D&&(D=H.id,Ue=!0),ii||E!==w){ae.setValue(U,"projectionMatrix",w.projectionMatrix),ae.setValue(U,"viewMatrix",w.matrixWorldInverse);const Fe=ae.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,ht.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),E!==w&&(E=w,Ue=!0,As=!0)}if(z.isSkinnedMesh){ae.setOptional(U,z,"bindMatrix"),ae.setOptional(U,z,"bindMatrixInverse");const Fe=z.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ae.setValue(U,"boneTexture",Fe.boneTexture,Pt))}z.isBatchedMesh&&(ae.setOptional(U,z,"batchingTexture"),ae.setValue(U,"batchingTexture",z._matricesTexture,Pt),ae.setOptional(U,z,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",z._indirectTexture,Pt),ae.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",z._colorsTexture,Pt));const Rs=k.morphAttributes;if((Rs.position!==void 0||Rs.normal!==void 0||Rs.color!==void 0)&&zt.update(z,k,Ge),(Ue||gt.receiveShadow!==z.receiveShadow)&&(gt.receiveShadow=z.receiveShadow,ae.setValue(U,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_n.envMap.value=mt,_n.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(_n.envMapIntensity.value=O.environmentIntensity),Ue&&(ae.setValue(U,"toneMappingExposure",x.toneMappingExposure),gt.needsLights&&Yc(_n,As),et&&H.fog===!0&&xt.refreshFogUniforms(_n,et),xt.refreshMaterialUniforms(_n,H,q,B,g.state.transmissionRenderTarget[w.id]),ls.upload(U,Lo(gt),_n,Pt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ls.upload(U,Lo(gt),_n,Pt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(U,"center",z.center),ae.setValue(U,"modelViewMatrix",z.modelViewMatrix),ae.setValue(U,"normalMatrix",z.normalMatrix),ae.setValue(U,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Fe=H.uniformsGroups;for(let Cs=0,Zc=Fe.length;Cs<Zc;Cs++){const Io=Fe[Cs];$t.update(Io,Ge),$t.bind(Io,Ge)}}return Ge}function Yc(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function jc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,O,k){bt.get(w.texture).__webglTexture=O,bt.get(w.depthTexture).__webglTexture=k;const H=bt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const k=bt.get(w);k.__webglFramebuffer=O,k.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,k=0){A=w,T=O,b=k;let H=!0,z=null,et=!1,lt=!1;if(w){const mt=bt.get(w);mt.__useDefaultFramebuffer!==void 0?(vt.bindFramebuffer(U.FRAMEBUFFER,null),H=!1):mt.__webglFramebuffer===void 0?Pt.setupRenderTarget(w):mt.__hasExternalTextures&&Pt.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);const St=w.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(lt=!0);const Et=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Et[O])?z=Et[O][k]:z=Et[O],et=!0):w.samples>0&&Pt.useMultisampledRTT(w)===!1?z=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Et)?z=Et[k]:z=Et,y.copy(w.viewport),R.copy(w.scissor),C=w.scissorTest}else y.copy(it).multiplyScalar(q).floor(),R.copy(rt).multiplyScalar(q).floor(),C=Mt;if(vt.bindFramebuffer(U.FRAMEBUFFER,z)&&H&&vt.drawBuffers(w,z),vt.viewport(y),vt.scissor(R),vt.setScissorTest(C),et){const mt=bt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,k)}else if(lt){const mt=bt.get(w.texture),St=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,mt.__webglTexture,k||0,St)}D=-1},this.readRenderTargetPixels=function(w,O,k,H,z,et,lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){vt.bindFramebuffer(U.FRAMEBUFFER,pt);try{const mt=w.texture,St=mt.format,Et=mt.type;if(!Yt.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&k>=0&&k<=w.height-z&&U.readPixels(O,k,H,z,Tt.convert(St),Tt.convert(Et),et)}finally{const mt=A!==null?bt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(w,O,k,H,z,et,lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){vt.bindFramebuffer(U.FRAMEBUFFER,pt);try{const mt=w.texture,St=mt.format,Et=mt.type;if(!Yt.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-H&&k>=0&&k<=w.height-z){const _t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.bufferData(U.PIXEL_PACK_BUFFER,et.byteLength,U.STREAM_READ),U.readPixels(O,k,H,z,Tt.convert(St),Tt.convert(Et),0),U.flush();const Ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);await Oh(U,Ht,4);try{U.bindBuffer(U.PIXEL_PACK_BUFFER,_t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,et)}finally{U.deleteBuffer(_t),U.deleteSync(Ht)}return et}}finally{const mt=A!==null?bt.get(A).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,mt)}}},this.copyFramebufferToTexture=function(w,O=null,k=0){w.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-k),z=Math.floor(w.image.width*H),et=Math.floor(w.image.height*H),lt=O!==null?O.x:0,pt=O!==null?O.y:0;Pt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,lt,pt,z,et),vt.unbindTexture()},this.copyTextureToTexture=function(w,O,k=null,H=null,z=0){w.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],O=arguments[2],z=arguments[3]||0,k=null);let et,lt,pt,mt,St,Et;k!==null?(et=k.max.x-k.min.x,lt=k.max.y-k.min.y,pt=k.min.x,mt=k.min.y):(et=w.image.width,lt=w.image.height,pt=0,mt=0),H!==null?(St=H.x,Et=H.y):(St=0,Et=0);const _t=Tt.convert(O.format),Ht=Tt.convert(O.type);Pt.setTexture2D(O,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const te=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Le=U.getParameter(U.UNPACK_SKIP_PIXELS),Vt=U.getParameter(U.UNPACK_SKIP_ROWS),gt=U.getParameter(U.UNPACK_SKIP_IMAGES),ge=w.isCompressedTexture?w.mipmaps[z]:w.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,ge.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,pt),U.pixelStorei(U.UNPACK_SKIP_ROWS,mt),w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,St,Et,et,lt,_t,Ht,ge.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,St,Et,ge.width,ge.height,_t,ge.data):U.texSubImage2D(U.TEXTURE_2D,z,St,Et,et,lt,_t,Ht,ge),U.pixelStorei(U.UNPACK_ROW_LENGTH,te),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gt),z===0&&O.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),vt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,k=null,H=null,z=0){w.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,w=arguments[2],O=arguments[3],z=arguments[4]||0);let et,lt,pt,mt,St,Et,_t,Ht,te;const ee=w.isCompressedTexture?w.mipmaps[z]:w.image;k!==null?(et=k.max.x-k.min.x,lt=k.max.y-k.min.y,pt=k.max.z-k.min.z,mt=k.min.x,St=k.min.y,Et=k.min.z):(et=ee.width,lt=ee.height,pt=ee.depth,mt=0,St=0,Et=0),H!==null?(_t=H.x,Ht=H.y,te=H.z):(_t=0,Ht=0,te=0);const Le=Tt.convert(O.format),Vt=Tt.convert(O.type);let gt;if(O.isData3DTexture)Pt.setTexture3D(O,0),gt=U.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Pt.setTexture2DArray(O,0),gt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const ge=U.getParameter(U.UNPACK_ROW_LENGTH),Wt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ge=U.getParameter(U.UNPACK_SKIP_PIXELS),ii=U.getParameter(U.UNPACK_SKIP_ROWS),Ue=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ee.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,St),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Et),w.isDataTexture||w.isData3DTexture?U.texSubImage3D(gt,z,_t,Ht,te,et,lt,pt,Le,Vt,ee.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(gt,z,_t,Ht,te,et,lt,pt,Le,ee.data):U.texSubImage3D(gt,z,_t,Ht,te,et,lt,pt,Le,Vt,ee),U.pixelStorei(U.UNPACK_ROW_LENGTH,ge),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Wt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ge),U.pixelStorei(U.UNPACK_SKIP_ROWS,ii),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ue),z===0&&O.generateMipmaps&&U.generateMipmap(gt),vt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Pt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Pt.setTextureCube(w,0):w.isData3DTexture?Pt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Pt.setTexture2DArray(w,0):Pt.setTexture2D(w,0),vt.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,vt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===fo?"display-p3":"srgb",e.unpackColorSpace=Xt.workingColorSpace===ys?"display-p3":"srgb"}}class J0 extends ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Q0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Za,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Pi("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const be=new F;class Uc{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Re(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=At(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=At(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=At(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=At(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=At(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Re(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Re(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Re(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Re(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),i=At(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),i=At(i,this.array),r=At(r,this.array),s=At(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Uc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ic extends pe{constructor(t=null,e=1,i=1,r,s,a,o,l,c=ve,u=ve,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nl extends Ee{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yi=new jt,Fl=new jt,Wr=[],Ol=new ti,t1=new jt,Ki=new De,$i=new ei;class Zg extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,t1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yi),Ol.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(Ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yi),$i.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(i),t.ray.intersectsSphere($i)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,yi),Fl.multiplyMatrices(i,yi),Ki.matrixWorld=Fl,Ki.raycast(t,Wr);for(let a=0,o=Wr.length;a<o;a++){const l=Wr[a];l.instanceId=s,l.object=this,e.push(l)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(r*this.count),r,this.count,Ms,sn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class e1 extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ps=new F,ms=new F,zl=new jt,Ji=new mo,Xr=new ei,la=new F,Bl=new F;class n1 extends ce{constructor(t=new we,e=new e1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)ps.fromBufferAttribute(e,r-1),ms.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=ps.distanceTo(ms);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Xr.radius+=s,t.ray.intersectsSphere(Xr)===!1)return;zl.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(zl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=u.getX(v),_=u.getX(v+1),x=qr(this,t,Ji,l,p,_);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(d),p=qr(this,t,Ji,l,v,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=c){const p=qr(this,t,Ji,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=qr(this,t,Ji,l,m-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function qr(n,t,e,i,r,s){const a=n.geometry.attributes.position;if(ps.fromBufferAttribute(a,r),ms.fromBufferAttribute(a,s),e.distanceSqToSegment(ps,ms,la,Bl)>i)return;la.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(la);if(!(l<t.near||l>t.far))return{distance:l,point:Bl.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,object:n}}const kl=new F,Gl=new F;class Kg extends n1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)kl.fromBufferAttribute(e,r),Gl.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+kl.distanceTo(Gl);t.setAttribute("lineDistance",new Kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class i1 extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new jt,Ja=new mo,Yr=new ei,jr=new F;class r1 extends ce{constructor(t=new we,e=new i1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),Yr.radius+=s,t.ray.intersectsSphere(Yr)===!1)return;Hl.copy(r).invert(),Ja.copy(t.ray).applyMatrix4(Hl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){const g=c.getX(m);jr.fromBufferAttribute(h,g),Vl(jr,g,l,r,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,v=d;m<v;m++)jr.fromBufferAttribute(h,m),Vl(jr,m,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Vl(n,t,e,i,r,s,a){const o=Ja.distanceSqToPoint(n);if(o<e){const l=new F;Ja.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class s1 extends pe{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nc extends we{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new F,u=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=i+h/e*r;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fc extends we{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const v=[],g=i/2;let p=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function _(){const M=new F,T=new F;let b=0;const A=(e-t)/i;for(let D=0;D<=s;D++){const E=[],y=D/s,R=y*(e-t)+t;for(let C=0;C<=r;C++){const L=C/r,I=L*l+o,G=Math.sin(I),B=Math.cos(I);T.x=R*G,T.y=-y*i+g,T.z=R*B,h.push(T.x,T.y,T.z),M.set(G,A,B).normalize(),f.push(M.x,M.y,M.z),d.push(L,1-y),E.push(m++)}v.push(E)}for(let D=0;D<r;D++)for(let E=0;E<s;E++){const y=v[E][D],R=v[E+1][D],C=v[E+1][D+1],L=v[E][D+1];u.push(y,R,L),u.push(R,C,L),b+=6}c.addGroup(p,b,0),p+=b}function x(M){const T=m,b=new It,A=new F;let D=0;const E=M===!0?t:e,y=M===!0?1:-1;for(let C=1;C<=r;C++)h.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const R=m;for(let C=0;C<=r;C++){const I=C/r*l+o,G=Math.cos(I),B=Math.sin(I);A.x=E*B,A.y=g*y,A.z=E*G,h.push(A.x,A.y,A.z),f.push(0,y,0),b.x=G*.5+.5,b.y=B*.5*y+.5,d.push(b.x,b.y),m++}for(let C=0;C<r;C++){const L=T+C,I=R+C;M===!0?u.push(I,I+1,L):u.push(I+1,I,L),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const a1={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Oc(n,0,r,e,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,h,f,d;if(i&&(s=h1(n,t,s,e)),n.length>80*e){o=c=n[0],l=u=n[1];for(let m=e;m<r;m+=e)h=n[m],f=n[m+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return cr(s,a,e,o,l,d,0),a}};function Oc(n,t,e,i,r){let s,a;if(r===S1(n,t,e,i)>0)for(s=t;s<e;s+=i)a=Wl(s,n[s],n[s+1],a);else for(s=e-i;s>=t;s-=i)a=Wl(s,n[s],n[s+1],a);return a&&ws(a,a.next)&&(hr(a),a=a.next),a}function Qn(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ws(e,e.next)||Jt(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function cr(n,t,e,i,r,s,a){if(!n)return;!a&&s&&g1(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?l1(n,i,r,s):o1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=c1(Qn(n),t,e),cr(n,t,e,i,r,s,2)):a===2&&u1(n,t,e,i,r,s):cr(Qn(n),t,e,i,r,s,1);break}}}function o1(n){const t=n.prev,e=n,i=n.next;if(Jt(t,e,i)>=0)return!1;const r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,f=r>s?r>a?r:a:s>a?s:a,d=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Ai(r,o,s,l,a,c,m.x,m.y)&&Jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function l1(n,t,e,i){const r=n.prev,s=n,a=n.next;if(Jt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=u<h?u<f?u:f:h<f?h:f,v=o>l?o>c?o:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,p=Qa(d,m,t,e,i),_=Qa(v,g,t,e,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=p&&M&&M.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Ai(o,u,l,h,c,f,x.x,x.y)&&Jt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&Ai(o,u,l,h,c,f,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==a&&Ai(o,u,l,h,c,f,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&Ai(o,u,l,h,c,f,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function c1(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!ws(r,s)&&zc(r,i,i.next,s)&&ur(r,s)&&ur(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),hr(i),hr(i.next),i=n=s),i=i.next}while(i!==n);return Qn(i)}function u1(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_1(a,o)){let l=Bc(a,o);a=Qn(a,a.next),l=Qn(l,l.next),cr(a,t,e,i,r,s,0),cr(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function h1(n,t,e,i){const r=[];let s,a,o,l,c;for(s=0,a=t.length;s<a;s++)o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=Oc(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(x1(c));for(r.sort(f1),s=0;s<r.length;s++)e=d1(r[s],e);return e}function f1(n,t){return n.x-t.x}function d1(n,t){const e=p1(n,t);if(!e)return t;const i=Bc(e,n);return Qn(i,i.next),Qn(e,e.next)}function p1(n,t){let e=t,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,h;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Ai(a<c?s:i,a,l,c,a<c?i:s,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(s-e.x),ur(e,n)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&m1(r,e)))&&(r=e,u=h)),e=e.next;while(e!==o);return r}function m1(n,t){return Jt(n.prev,n,t.prev)<0&&Jt(t.next,n,n.next)<0}function g1(n,t,e,i){let r=n;do r.z===0&&(r.z=Qa(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,v1(r)}function v1(n){let t,e,i,r,s,a,o,l,c=1;do{for(e=n,n=null,s=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(a>1);return n}function Qa(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function x1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ai(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function _1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!M1(n,t)&&(ur(n,t)&&ur(t,n)&&y1(n,t)&&(Jt(n.prev,n,t.prev)||Jt(n,t.prev,t))||ws(n,t)&&Jt(n.prev,n,n.next)>0&&Jt(t.prev,t,t.next)>0)}function Jt(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ws(n,t){return n.x===t.x&&n.y===t.y}function zc(n,t,e,i){const r=Kr(Jt(n,t,e)),s=Kr(Jt(n,t,i)),a=Kr(Jt(e,i,n)),o=Kr(Jt(e,i,t));return!!(r!==s&&a!==o||r===0&&Zr(n,e,t)||s===0&&Zr(n,i,t)||a===0&&Zr(e,n,i)||o===0&&Zr(e,t,i))}function Zr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kr(n){return n>0?1:n<0?-1:0}function M1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zc(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ur(n,t){return Jt(n.prev,n,n.next)<0?Jt(n,t,n.next)>=0&&Jt(n,n.prev,t)>=0:Jt(n,t,n.prev)<0||Jt(n,n.next,t)<0}function y1(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bc(n,t){const e=new to(n.i,n.x,n.y),i=new to(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Wl(n,t,e,i){const r=new to(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function to(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function S1(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class gr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return gr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Xl(t),ql(i,t);let a=t.length;e.forEach(Xl);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,ql(i,e[l]);const o=a1.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Xl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ql(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class yo extends we{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,f=new F,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const _=[],x=p/i;let M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(r+b*s)*Math.sin(a+x*o),h.y=t*Math.cos(a+x*o),h.z=t*Math.sin(r+b*s)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(b+M,1-x),_.push(c++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const x=u[p][_+1],M=u[p][_],T=u[p+1][_],b=u[p+1][_+1];(p!==0||a>0)&&d.push(x,M,b),(p!==i-1||l<Math.PI)&&d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kc extends we{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const v=m/r*s,g=d/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/r),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;a.push(v,g,_),a.push(g,p,_)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class E1 extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $g extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Yl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class w1{constructor(t,e,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}}const b1=new w1;class So{constructor(t){this.manager=t!==void 0?t:b1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}So.DEFAULT_MATERIAL_NAME="__DEFAULT";class T1 extends So{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Yl.get(t);if(a!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0),a;const o=lr("img");function l(){u(),Yl.add(t,this),e&&e(this),s.manager.itemEnd(t)}function c(h){u(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(t),o.src=t,o}}class A1 extends So{constructor(t){super(t)}load(t,e,i,r){const s=new pe,a=new T1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class Gc extends ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Jg extends Gc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ca=new jt,jl=new F,Zl=new F;class R1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class C1 extends R1{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qg extends Gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ce.DEFAULT_UP),this.updateMatrix(),this.target=new ce,this.shadow=new C1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tv extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class ev extends Q0{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:so}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=so);function P1(n,t,e,i,r){const s=n.data.relief?25:75;let a=Math.min(n.ground(t,e),n.ground(i,r));for(let o=0;o<3;o++){const l=o===0?t:o===1?e:t+e,c=o===0?i:o===1?r:i+r;for(let u=(Math.floor(Math.min(l,c)/s)+1)*s;u<Math.max(l,c);u+=s){const h=(u-l)/(c-l);a=Math.min(a,n.ground(t+(i-t)*h,e+(r-e)*h))}}return a}const Be=12830920,Eo=6391701,an=14738141,Li=4214615,Kl=new F(0,1,0),$l=new F,ua=new F,D1=new F;function Je(n,t,e){return[n[t]??0,e,n[t+1]??0]}class nv{constructor(){this.plan=0,this.datum=-1/0,this.pos=[],this.attr=[],this.uv=[],this.normals=[],this.idx=[],this.wires=[]}get length(){return this.pos.length/3}add(t,e,i,r,s,a,o){this.pos.push(t[0],t[1],t[2]),this.uv.push(i,r),this.normals.push(Math.round(e.x*127),Math.round(e.y*127),Math.round(e.z*127)),this.attr.push(Math.round((s>>16)*o),Math.round((s>>8&255)*o),Math.round((s&255)*o),a+this.plan*32)}quad(t,e,i,r,s,a=10,o=0,l=.91,c=0){$l.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),ua.set(r[0]-t[0],r[1]-t[1],r[2]-t[2]);const u=ua.length(),h=D1.crossVectors($l,ua).normalize(),f=this.length;return this.add(t,h,o,t[1]-c,s,a,l),this.add(e,h,o,e[1]-c,s,a,1),this.add(i,h,o+u,i[1]-c,s,a,1),this.add(r,h,o+u,r[1]-c,s,a,l),this.idx.push(f,f+1,f+2,f,f+2,f+3),u}walls(t,e,i,r,s,a,o=0,l=.78,c=0,u){const h=ec(t)<0;for(let f=0;f<t.length;f+=2){const d=(f+2)%t.length;if((u==null?void 0:u.has(f))===!0){o+=Math.hypot((t[f]??0)-(t[d]??0),(t[f+1]??0)-(t[d+1]??0));continue}const m=h?d:f,v=h?f:d;if(this.land&&i>.012&&i<=this.datum+.012){const g=P1(this.land,t[m]??0,t[m+1]??0,t[v]??0,t[v+1]??0);if(g<i-.002){const p=this.plan;this.plan=0,this.quad(Je(t,m,g-.21),Je(t,m,i),Je(t,v,i),Je(t,v,g-.21),7829874,10,o,.59),this.plan=p}}o+=this.quad(Je(t,m,i),Je(e,m,r),Je(e,v,r),Je(t,v,i),s,a,o,l,c)}}cap(t,e,i,r=9,s){const a=[],o=this.length;for(let c=0;c<t.length;c+=2){const u=Je(t,c,e);(t.length!==8||s)&&a.push(new It(u[0],u[2])),this.add(u,Kl,u[0],u[2],i,r,1)}if(t.length===8&&!s){this.idx.push(o,o+2,o+1,o,o+3,o+2);return}const l=(s==null?void 0:s.map(c=>{const u=[];for(let h=0;h<c.length;h+=2){const f=Je(c,h,e);u.push(new It(f[0],f[2])),this.add(f,Kl,f[0],f[2],i,r,1)}return u}))??[];for(const c of gr.triangulateShape(a,l))this.idx.push(o+(c[0]??0),o+(c[2]??0),o+(c[1]??0))}box(t,e,i,r,s,a,o,l=10,c=0){const u=Dn(t,i,r,a,c);this.walls(u,u,e,e+s,o,l),this.cap(u,e+s,o,l===11?11:10)}cone(t,e,i,r,s,a,o,l=10,c=20,u=1){const h=Ui(t,i,r,c,r*u),f=Ui(t,i,s,c,s*u);this.walls(h,f,e,e+a,o,l),this.cap(f,e+a,o,l===11?11:10)}beam(t,e,i,r,s=10,a=5){const o=new F(...t),l=new F(...e),c=l.clone().sub(o).normalize(),u=new F().crossVectors(c,Math.abs(c.y)>.97?new F(1,0,0):new F(0,1,0)).normalize().multiplyScalar(i),h=new F().crossVectors(c,u),f=(m,v)=>{const g=v*2*Math.PI/a,p=m.clone().addScaledVector(u,Math.cos(g)).addScaledVector(h,Math.sin(g));return[p.x,p.y,p.z]},d=this.idx;i<.41&&l.distanceToSquared(o)>400&&(this.idx=this.wires);for(let m=0;m<a;m++)this.quad(f(o,m+1),f(l,m+1),f(l,m),f(o,m),r,s);this.idx=d}build(t,e=!1,i){let r=1;if(i){let l=1;for(let c=0;c<this.pos.length;c+=3)this.pos[c]=(this.pos[c]??0)-i.x,this.pos[c+2]=(this.pos[c+2]??0)-i.z,l=Math.max(l,Math.abs(this.pos[c]??0),Math.abs(this.pos[c+1]??0),Math.abs(this.pos[c+2]??0));r=l<=255?128:l<=511?64:l<=1023?32:1}else if(e){let l=1;for(const c of this.pos)l=Math.max(l,Math.abs(c));for(const c of this.uv)l=Math.max(l,Math.abs(c));r=l<=2047?16:l<=4095?8:1}const s=(l,c)=>{if(r===1)return new Kt(l,c);if(i&&c===2){const h=new Uint16Array(l.length);for(let f=0;f<h.length;f++)h[f]=Qh.toHalfFloat(Math.min(65504,Math.max(-65504,(l[f]??0)*r)));return new nf(h,2)}const u=new Int16Array(l.length);for(let h=0;h<u.length;h++)u[h]=Math.round((l[h]??0)*r);return new Ee(u,c)},a=new we;if(a.setAttribute("position",s(this.pos,3)),a.setAttribute("normal",new tf(this.normals,3,!0)),a.setAttribute("surface",new ef(this.attr,4,!1)),a.setAttribute("uv",s(this.uv,2)),this.wires.length>0){a.userData.casters=this.idx.length;for(const l of this.wires)this.idx.push(l);this.wires=[]}a.setIndex(this.idx),a.computeBoundingSphere(),this.pos=[],this.uv=[],this.normals=[],this.idx=[],this.attr=[];const o=new De(a,t);return o.scale.setScalar(1/r),i&&o.position.set(i.x,0,i.z),o}}function L1(n,t,e,i){const{p:r,q:s,top:a,y:o}=e,l=t.base,c=a>43?10:8,u=(f,d)=>r.map((m,v)=>{const g=v%2===0?t.x:t.z;return g+(le(m,s[v]??m,f)-g)*d});n.walls(r,s,l+o,l+a,8692139,17);for(let f=0;f<c;f++){const d=(a-o)/c,m=l+o+d*f,v=(p,_,x,M)=>{const T=u((f+p)/c,x),b=u((f+_)/c,x);n.walls(T,b,m+d*p,m+d*_,M,10),n.cap(b,m+d*_,15395033,10)},g=f%3===0?1.026:f%3===1?1.013:1.019;v(0,.341,g,15722972),i||v(.355,.46,g+.006,10919313),v(.89,.985,g+.004,13881543)}for(let f=0;f<r.length;f+=2){const d=(f+2)%r.length,m=Math.hypot((r[d]??0)-(r[f]??0),(r[d+1]??0)-(r[f+1]??0)),v=Math.ceil(m/(i?5.4:3)),g=(p,_,x)=>{const M=A=>le(r[A]??0,s[A]??0,_),T=le(M(f),M(d),p),b=le(M(f+1),M(d+1),p);return[t.x+(T-t.x)*x,l+le(o,a,_),t.z+(b-t.z)*x]};for(let p=0;p<v;p++){const _=p/v,x=1.009,M=(m<24?.48:.26)/v;for(let T=0;T<c;T++){if((p+T)%5===1&&m>=24)continue;const b=T/c,A=(T+1)/c,D=M*(1+(p*17+T*5)%7*.146);n.quad(g(_,b,x),g(_,A,x),g(_+D,A,x),g(_+D,b,x),(p+T)%4===0?12630959:15460316)}}}n.cap(s,l+a,13683648,9);const h=u(1,1.017);n.walls(s,h,l+a-.045,l+a+.21,15657439,10)}function U1(n,t,e,i){const{x:r,z:s,base:a}=t,o=Math.cos(Ps),l=Math.sin(Ps),c=e.y,u=e.top,h=Kc,f=$c,d=(x,M,T)=>[r+o*x-l*T,a+M,s+l*x+o*T],m=5657429,v=11739159,g=9511196,p=3484978,_=(x,M,T,b,A,D,E,y=10)=>{const R=d(x,M,T);n.box(R[0],R[1],R[2],b,A,D,E,y,Ps)};n.cap(e.q,a+u,6710625,9),n.quad(d(-h/2,c,-f/2),d(h/2,c,-f/2),d(h/2,c,f/2),d(-h/2,c,f/2),p);for(let x=0;x<4;x++){const M=x%2===0?h:f,T=(R,C,L)=>x===0?d(R,C,-f*.5+L):x===1?d(h*.5-L,C,R):x===2?d(-R,C,f*.5-L):d(-h*.5+L,C,-R),b=6,A=20,D=(u-c)/b,E=M/A,y=(R,C,L,I,G,B,q)=>{n.quad(T(R,L,G),T(R,I,G),T(C,I,G),T(C,L,G),B,q,R)};for(let R=0;R<b;R++){const C=c+R*D;for(let L=0;L<A;){const I=(L*73+13*x+R*341+(R+11)*(L+17)*29)%53,G=I%11<3&&R!==5&&L!==0&&L<A-1,B=G?Math.min(1+I%3,A-1-L):1,q=E*(L-A*.5),W=q+E*B;if(!G)y(q,W,C,C+D,0,I%4===0?5000014:m,31),!i&&I%7===1&&y(q+.12,W-.24,C+.22,C+.43,-.051,g,11);else{const st=.711+I%6*.203,it=C+.2+(I+x+L)%5*.36,rt=C+D-.23-(R*17+L*31)%5*.41,Mt=q+.45+.081*(L%9),Rt=W-.36-.21*(I%6);y(q,W,C,it,0,m,31),y(q,W,rt,C+D,0,m,31),y(q,Mt,it,rt,0,m,31),y(Rt,W,it,rt,0,m,31),y(Mt,Rt,it,rt,st,p,12);for(const Z of[Mt,Rt])n.quad(T(Z,it,0),T(Z,rt,0),T(Z,rt,st),T(Z,it,st),I%2===0?g:v,11);for(const Z of[it,rt])n.quad(T(Mt,Z,0),T(Mt,Z,st),T(Rt,Z,st),T(Rt,Z,0),v,I%2===0?11:10);const X=(x+R+L)%4;if(X!==0&&y(Mt,Mt+(Rt-Mt)*(.157+.13*X),it,rt,.176,v,30),!i)for(let Z=1;Z<=B*2;Z++){const ut=le(Mt,Rt,Z/(B*2+1));y(ut-.07,ut+.07,it,rt,st-.08,5586236,10)}}L+=B}}}for(const x of[-1,1])_(x*h*.442,c-.29,0,1.21,.42,f,m),_(0,c-.21,x*f*.445,h,.34,1.13,14245430,11),_(x*h*.405,u,-4.2,2.15,.36,f*.69,4277834);for(let x=0;x<5;x++)if(_(-26+x*12.7,u,12.3,10,.21,32.4,5592659),!i)for(let M=0;M<5;M++)_(-26+x*12.7,u+.23,-1.5+M*6.15,9.2,.16,5.56,7834514,12)}function iv(n,t,e,i){const r=t.base;n.walls(t.p,t.p,r-.23,r+t.h,10393222,10),n.cap(t.p,r+t.h,11971997,30);for(const s of e.tiers)s.form==="bronze"?U1(n,t,s,i):s.form==="glass"?(n.walls(s.p,s.q,r+s.y,r+s.top,6782088,17),n.cap(s.q,r+s.top,6780794,10)):e.accent==="folio"?L1(n,t,s,i):n.walls(s.p,s.q,r+s.y,r+s.top,6771793,10);if(e.accent==="folio"){const s=Dn(t.x-50.2,t.z-6.7,1.6,19.4,No);n.walls(s,s,r+.28,r+34.76,7898763,13);for(let a=0;a<5;a++){const o=Dn(t.x+34-a*18,t.z+3.2-a*1.86,17.28,19.4,No);n.walls(o,o,r+34.76,r+35.21,9017756,10),n.cap(o,r+35.21,8101288,12)}}}const I1=`
 if(k>29.5&&k<30.5){
  if(N.y>.9){
   vec2 tile=wp.xz*vec2(.768,1.34);
   tile.x+=.5*mod(floor(tile.y),2.);
   vec2 gutter=abs(fract(tile)-.5);
   float grain=textureLod(uGrain,floor(tile)/256.,0.).b;
   float edge=smoothstep(.466,.5,max(gutter.x,gutter.y));
   color=tint*(illum+.051)*(.98+.11*grain-.31*edge);
  }else{
   vec2 panel=abs(fract(tex*vec2(.912,.193))-.5);
   float rivet=smoothstep(.443,.51,max(panel.x,panel.y));
   float mesh=textureLod(uGrain,tex*.134,1.).g;
   color=tint*(.73+.58*(1.-uDay)+illum)*(.76+.31*mesh-.25*rivet);
  }
 }
 if(k>30.5){
  vec2 sheet=tex*vec2(1.083,.74);
  vec2 q=abs(fract(sheet)-.5);
  float fade=1.-smoothstep(.34,1.42,length(fwidth(sheet)));
  float joint=smoothstep(.438,.5,max(q.x,q.y))*fade;
  float grain=textureLod(uGrain,floor(sheet)/256.,0.).b;
  vec3 metal=mix(tint,vec3(.31,.332,.36),grain*.13)*(illum+.07+.17*(1.-uDay));
  color=metal*(.84+.32*grain-.395*joint)+uColor*.062*pow(max(dot(R,uSun),.0),13.);
 }
`,N1=[[[.55,.7,2.4,1.96],[.2,3.66,2.12,4.82],[.71,9.31,2.86,6.43],[3.44,2.98,9.74,2.98],[4.9,.32,4.9,6.23],[8.14,.23,8.14,6.21],[2.94,6.21,10,6.21],[5.67,7.37,3.04,9.56],[7.48,7.48,9.9,9.45]],[[1.44,.59,1.44,2.34,8.56,2.34,8.56,.59],[4.99,.05,4.99,2.34],[9.72,3.64,1.48,3.64,1.48,6.92,.93,8.62,.08,9.63],[3.25,5.42,8.27,5.42],[5.8,4.32,5.8,6.45],[2.55,6.5,9.23,6.5],[3.34,8.1,8.34,8.1],[5.8,7.07,5.8,9.37],[2.01,9.48,9.89,9.48]],[[.46,.46,2.19,1.85],[.04,3.41,1.92,4.57],[.43,9.51,2.31,6.38],[3.49,9.61,3.49,.78,9.58,.78,9.58,9.37,8.07,9.51],[4.45,2.72,8.46,2.72],[4.96,4.4,7.99,4.4,7.99,7.5,4.96,7.5,4.96,4.4]]];function F1(n,t){for(const[e,i]of N1.entries()){const r=(s,a)=>t(-19.49-e*7.06-(s-5)*.511,35.07-a*.518,-29.92);for(const s of i)for(let a=2;a<s.length;a+=2){const o=r(s[a-2]??0,s[a-1]??0),l=r(s[a]??0,s[a+1]??0);n.beam(o,l,.216,16757573,11,5)}}}const wo=10369313,bi=13867077,O1=3687497,jn=14274483,ke=(n,t,e)=>[n[t%n.length]??0,e,n[(t+1)%n.length]??0],Ae=(n,t,e,i=0)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e+i,n[2]+(t[2]-n[2])*e];function bo(n,t,e,i,r,s,a,o=!1){for(let l=0;l<t.length;l+=2){const c=(l+2)%t.length,u=ke(t,l,i),h=ke(t,c,i),f=ke(e,l,i+r),d=ke(e,c,i+r),m=p=>Ae(u,h,p,r*.27*Math.abs(2*p-1)**3),v=p=>Ae(m(p),Ae(f,d,p),.52,-.21*r),g=o?2:4;for(let p=0;p<g;p++){const _=p/g,x=(p+1)/g,M=m(_),T=m(x),b=v(_),A=v(x);n.quad(M,b,A,T,s,21),n.quad(b,Ae(f,d,_),Ae(f,d,x),A,s,21),!o&&(n.beam(M,T,.195,a,10,4),n.beam([M[0],M[1]-.29,M[2]],[T[0],T[1]-.29,T[2]],.17,wo,10,4),p===0&&(n.beam(M,b,.21,a),n.beam(b,f,.21,a)))}}n.cap(e,i+r,s,10)}function rv(n,t,e){const{x:i,z:r,h:s,r:a,kind:o}=t,l=t.rz??a,c=o==="pagoda"||o==="hall"&&t.name!=="Большой монастырь"||t.name==="Башня жёлтого аиста",u=c?8:4,h=o==="bell"||o==="gate"||o==="drum"?s*.29:s*.077,f=t.name==="Солнечная пагода озера"?9:t.name==="Большой монастырь"?2:o==="gate"||o==="hall"?1:o==="drum"?2:o==="bell"?3:o==="pagoda"?a<10?7:5:s>40?5:s>19?3:1,d=(s-h)*(o==="pagoda"?.84:.97)/(f+.4),m=t.name==="Солнечная пагода озера"?13932594:t.name==="Лунная пагода озера"?3508380:o==="hall"||t.name==="Башня жёлтого аиста"||t.name==="Павильон покровителя города"?12023578:o==="bell"?3172437:O1,v=_=>c?Ui(i,r,a*_,u,l*_):Dn(i,r,a*2*_,l*2*_),g=v(.94);if(n.walls(g,g,e-2,e+h,9736581,10),n.cap(g,e+h,12958626,10),h>4&&!c){const _=h*.37;for(const x of[-1,1]){n.box(i,e,r+l*.94*x,_*2,h*.52,.4,Li),n.box(i+a*.94*x,e,r,.4,h*.52,_*2,Li);for(let M=0;M<9;M++){const T=(M+.5)*20*Jc;n.box(i+_*Math.cos(T),e+h*.52,r+l*.947*x,_*.36,Math.sin(T)*_,.21,Li)}}}for(let _=0;_<f;_++){const x=_/f,M=1-(o==="pagoda"?.34:.2)*x,T=e+h+_*d,b=v(.87*M),A=v(.56*M),D=v(.742*M),E=a<9;n.walls(b,b,T-.25,T+.25,jn,10),n.cap(b,T+.25,10119750,10),n.walls(A,A,T+.22,T+d*.78,o==="pagoda"?9460015:10893860,10),n.walls(v(.574*M),v(.574*M),T+d*.29,T+d*.59,4206632,10);for(let C=0;C<u*2;C+=2){const L=ke(D,C,T),I=ke(D,C+2,T),G=E?1:c?3:6;for(let B=0;B<G;B++)n.beam(Ae(L,I,B/G),Ae(L,I,B/G,d*.756),E?.16:.33,wo,10,5),E||n.beam(Ae(L,I,B/G,.1),Ae(L,I,B/G,1.3),.15,jn,10,4);n.beam(Ae(L,I,0,.91),Ae(L,I,1,.91),.17,jn,10,4),n.beam(Ae(L,I,0,d*.683),Ae(L,I,1,d*.683),E?.18:.29,bi,11,4)}const y=_===f-1,R=y?c?v(.08):Dn(i,r,a*M*(o==="bell"?.23:1.02),.85):v(.526*M);bo(n,v(M),R,T+d*.69,d*(y?.71:.39),m,bi),y&&!c&&n.beam(ke(R,0,T+d*1.41),ke(R,2,T+d*1.41),.31,bi)}const p=e+h+d*(f+.4);if(o==="pagoda"||o==="bell"||o==="hall"){n.cone(i,p-.3,r,a*.081,.085,Math.max(1,s+e-p),bi,12,12);for(let _=0;_<6;_++)n.cone(i,p+_*(s+e-p)/9,r,a*(.112-.011*_),a*(.071-.007*_),.32,bi,12,12)}}function sv(n,t,e){const{x:i,z:r,base:s,p:a,h:o,hall:l}=t;if(!l)return;let c=0,u=0;for(let x=0;x<a.length;x+=2){const M=(x+2)%a.length,T=(a[M]??0)-(a[x]??0),b=(a[M+1]??0)-(a[x+1]??0),A=Math.hypot(T,b);A>c&&(c=A,u=Math.atan2(b,T))}const h=Math.cos(u),f=Math.sin(u);let d=0,m=0;for(let x=0;x<a.length;x+=2){const M=(a[x]??i)-i,T=(a[x+1]??r)-r;d=Math.max(d,Math.abs(M*h+T*f)),m=Math.max(m,Math.abs(T*h-M*f))}d=Math.min(d*1.9,c*1.4),m=Math.min(m*1.92,t.area/d*1.22);const v=l.kind==="lakeside",g=s+l.plinth;n.walls(a,a,s-2,g,12368300,10),n.cap(a,g,12695456,10);const p=(o-l.plinth)/l.tiers,_=l.kind!=="house"&&!v;for(let x=0;x<l.tiers;x++){const M=g+x*p,T=1-.104*x,b=L=>Dn(i,r,d*T*L,m*T*L,u),A=e||!_,D=b(l.kind==="pavilion"?.55:v?.845:.71),E=M+p*.614;n.walls(D,D,M,E,v?14735300:9779233,10);const y=b(l.kind==="pavilion"?.567:v?.85:.714);n.walls(y,y,M+p*.125,E-p*.091,v?6838090:6371878,v?22:23);const R=b(.89);if(n.walls(R,R,E-p*.087,E+.04,v?5457723:3302755,10),n.walls(R,R,E-p*.106,E-p*.08,v?14471865:12685379,10),!A){const L=b(.807);for(let I=0;I<8;I+=2){const G=ke(L,I,M),B=ke(L,I+2,M),q=Math.max(2,Math.round((I%4===0?d:m)/4.1));for(let W=0;W<q;W++)n.beam(Ae(G,B,W/q),Ae(G,B,W/q,p*.577),.193,wo,10,5)}}const C=Dn(i,r,d*T*(l.kind==="pavilion"?.13:.59),.34,u);bo(n,b(1),C,E,p*.374,l.tint,l.tint===11433264?3438178:8810574,A),A||n.beam(ke(C,0,E+.366*p),ke(C,2,E+.366*p),.193,l.tint)}}function av(n,t,e){const{x:i,z:r,r:s,h:a,kind:o}=t,l=t.rz??s;if(o==="wheel"){const c=e+a*.54;for(let u=0;u<44;u++){const h=u*Math.PI/22,f=(u+1)*Math.PI/22,d=[i+s*.93*Math.cos(h),c+s*.93*Math.sin(h),r],m=[i+s*.93*Math.cos(f),c+s*.93*Math.sin(f),r];n.beam(d,m,.49,u%5===0?14739705:16732771,11),n.beam(d,[i,c,r],.093,Be),u%2===0&&n.box(d[0],d[1]-1.4,r,2.7,2.7,3.6,9908520)}for(const u of[-1,1])for(const h of[-1,1])n.beam([i+u*s*.56,e,r+h*6],[i,c,r],.94,Be);return}if(o==="facade"){for(let c=0;c<5;c++){const u=s*(2-c*.255);n.box(i,e+a*c/5,r,u,a*.2,2.1,10392964);for(let h=0;h<6-c;h++)n.box(i+(h/(5-c)-.5)*u,e+a*c/5,r,.95,a*.2,3,jn);n.box(i,e+a*(c+1)/5,r,u+1,.5,3.2,jn)}return}if(n.box(i,e,r,s*2,a*.15,l*2,12892576),n.box(i,e+a*.15,r,s*1.47,a*.71,l*1.47,o==="clock"?10778710:jn),n.box(i,e+a*.77,r,s*1.65,a*.036,l*1.65,jn),n.cone(i,e+a*.86,r,s,s*.36,a*.102,Li,10,8),n.cone(i,e+a*.96,r,s*.24,.16,a*.04,bi,11,8),o==="clock")for(const c of[-1,1])n.box(i,e+a*.634,r+c*s*.74,s*.92,a*.123,.36,16768947,11),n.box(i+c*s*.74,e+a*.634,r,.36,a*.123,s*.92,16768947,11),n.box(i,e+a*.69,r+c*s*.794,.25,a*.046,.22,Li),n.box(i,e+a*.69,r+c*s*.794,s*.28,.25,.22,Li)}const gs=Qc,$r=Math.cos(gs),Jr=Math.sin(gs),Hn=6895133,ha=3684408,Si=16558410;function ov(n,t,e,i){var l;const r=t.base,s=n.plan;n.plan=1;const a=(c,u,h)=>[t.x+$r*c-Jr*h,r+u,t.z+c*Jr+h*$r];n.walls(t.p,t.p,r-5,r+t.h,9797996,29),n.cap(t.p,r+t.h,9405553);for(const c of((l=t.site)==null?void 0:l.tiers)??[])(c.form==="glass"||c.form==="stone")&&(n.walls(c.p,c.q,r+c.y,r+c.top,c.form==="glass"?4936009:9862500,c.form==="glass"?16:29),n.cap(c.p,r+c.top,9142384));const o=(c,u,h,f,d,m,v,g=10)=>{const p=a(c,u,h);n.box(p[0],p[1],p[2],f,d,m,v,g,gs)};o(-26.96,29.54,-12.07,25.44,6.09,35.24,5518113);for(const c of[29.27,35.63])o(-26.96,c,-29.21,25.75,.34,1.88,ha),o(-26.96,c+.04,-30.21,25.75,.153,.16,Si,11);F1(n,a),o(3.6,1.04,-28.96,180.43,5.83,.91,Hn,23),o(3.6,7.51,-29.26,181,.65,2.32,Hn),o(3.6,7.68,-30.47,181,.21,.18,Si,11);for(let c=0;c<=32;c++){const u=-86.27+c*5.63;o(u,.14,-29.71,.52,7.65,.75,6898482),o(u,.17,-29.71,.86,1.24,1.13,10786169),o(u,6.24,-29.71,1.04,.71,1.18,8204832),c<32&&o(u+2.815,5.88,-29.91,4.61,1.19,.24,c%3===0?2246472:9318682),c%2===0&&(o(u,4.83,-30.27,.36,1.12,.44,15350546,11),o(u,5.97,-30.26,.62,.19,.72,ha))}n.plan=0;for(let c=0;c<7;c++){const u=a(-37.2+c*3.51,7.99,-24.23);n.cone(u[0],u[1],u[2],4.82,3.71,18.3+3.64*Math.cos(c*1.6),4937034,16,7)}for(const[c,u,h]of[[-28.4,4.43,27.73],[-23.3,3.06,25.58],[-33.41,2.92,23.83]]){const f=(d,m)=>{const v=d/17,g=(.538-.132*v)*m;return a(c+u*(g+.033*Math.sin(2.82*d+c)*m+.05*Math.cos(d*.845+c)),8.32+v*(h-8.32),-29.73+v*.33+.071*Math.sin(d))};for(let d=0;d<17;d++)n.quad(f(d,-1),f(d+1,-1),f(d+1,1),f(d,1),8959687,31)}n.plan=1;for(const[c,u]of e.entries()){const{width:h,depth:f,x:d,z:m,base:v,rise:g,floors:p,lip:_,tiles:x}=u,M=C=>Dn(d,m,h+C,f+C,gs),T=M(-2.66),b=M(-.15),A=M(.57),D=(C,L,I)=>[d+$r*C-Jr*I,r+L,m+Jr*C+$r*I],E=[8998181,10373657,6437150,9589285][c%4]??Hn;n.walls(T,T,r+v,r+_,Hn,23);const y=Math.round(h/4.31);for(let C=0;C<p;C++){const L=v+C*g;n.walls(A,A,r+L,r+L+.406,ha,10),n.cap(A,r+L+.406,7488810,10),n.walls(b,b,r+L+.403,r+L+.884,E,10),n.walls(b,b,r+L+1.37,r+L+1.575,c%4===1?13791527:Si,11),i||n.walls(A,A,r+L+.093,r+L+.247,16356656,11);const I=-f*.5;for(let G=0;G<y;G++){const B=(G+.5)/y*h-h*.5;if(i||n.beam(D(B,L+.87,I),D(B,L+1.42,I),.071,Hn,10,4),(c+C+G)%3===0){const q=D(B,L+g-1.52,I);n.cone(q[0],q[1],q[2],.254,.264,.826,(c+C)%4===0?16419609:16725781,11,6)}}}for(const C of[-1,1]){const L=(f*.5-.19)*C;for(let G=0;G<=y;G++){const B=(h-.55)*(G/y-.5);n.beam(D(B,v,L),D(B,_+.18,L),.237,E,10,5),!i&&G%2===0&&n.beam(D(B,v,L+C*.238),D(B,_,L+C*.238),.065,16552493,11,4)}const I=(h*.5-.233)*C;for(let G=1;G<4;G++)n.beam(D(I,v,f*(G/4-.5)),D(I,_,f*(G/4-.5)),.216,Hn,10,4)}n.walls(A,A,r+_-.36,r+_+.02,Hn,10);const R=x.top-x.y;bo(n,x.p,x.q,r+_,R,c%3===0?4736069:3422520,7553831,i);for(const C of[-1,1]){const L=I=>D((h+1.12)*I,_+.27*R*Math.abs(2*I)**3-.04,C*(f+1.28)*.5);for(let I=0;I<4;I++)n.beam(L(I*.25-.5),L(I*.25-.25),.217,Si,11,4);n.beam(D(h*.303*C,x.top,0),L(C*.5),.178,Si,11,4)}n.beam(D(-h*.32,x.top,0),D(h*.32,x.top,0),.178,Si,11,4)}n.plan=s}const z1=`
 if(plan>.5&&plan<1.5){
  if(k>10.5&&k<11.5)color*=.48+.52*(1.-uDay);
  if(k>22.5&&k<23.5){
   vec2 room=floor(tex/vec2(4.17,5.46));
   float power=textureLod(uGrain,(room+.5)/256.,0.).r;
   float shutter=smoothstep(.22,.38,abs(fract(tex.x/4.17)-.5));
   float panel=1.-.39*shutter;
   color=mix(color*.12+vec3(.054,.022,.01),color*vec3(.97,.955,.87),.12+panel*smoothstep(.095,.83,power));
   color+=uDay*vec3(.174,.104,.059)*(.54+.46*power);
  }
 }
 if(k>30.5){
  vec2 q=vec2(tex.x*.39,(wp.y+uTime*5.4)*.084);
  float thread=texture2D(uGrain,q*.089).g;
  float froth=texture2D(uGrain,(q+thread)*vec2(.041,.019)).r;
  vec2 v=wp.xz-vec2(-213.5,-285.);
  float u=dot(v,vec2(.9404,-.34007));
  float strip=min(abs(u+28.4)*.59,min(abs(u+23.3)*.87,abs(u+33.41)*.92));
  float haze=texture2D(uGrain,vec2(u*.27,wp.y*.005)).r;
  float cuts=1.-smoothstep(.38,1.23,strip-.3*haze-.24*thread);
  float wet=.18+.66*thread+.38*froth+.24*haze;
  color=mix(vec3(.087,.151,.176),vec3(.744,.856,.86),smoothstep(.32,1.17,wet))*(illum+.34*(1.-uDay))*(.14+.86*cuts);
 }
`,Jl=[1346,18,8,1,2,13,208,3,1,16,1,37,45,1,30,3,119,16,5,34,21,6,2,1,49,5,105,2,6,1,1,2,7,6,3,38,23,4,2,2,54,1,97,4,5,1,8,4,1,8,6,35,62,2,23,4,1,2,93,9,3,2,1,2,1,9,15,28,54,4,19,18,16,6,1,2,62,5,15,4,24,25,53,3,17,1,1,20,87,4,1,9,2,4,1,1,3,7,1,2,15,21,1,1,53,2,10,3,1,1,3,35,7,5,24,1,15,2,22,1,3,10,5,3,3,12,14,21,33,1,1,2,17,2,7,46,1,14,3,1,15,1,12,16,4,1,1,4,1,1,1,1,3,11,1,2,1,3,4,2,4,7,9,2,1,19,30,10,20,2,3,66,1,2,4,5,2,2,8,37,4,3,4,2,1,4,2,3,6,4,10,17,32,17,3,2,3,2,1,9,1,3,1,81,6,57,7,8,6,14,34,19,3,1,1,17,2,75,3,2,4,57,1,1,7,5,2,1,8,9,12,6,18,7,3,7,3,100,14,50,3,4,5,6,9,8,13,4,19,8,1,111,12,51,6,2,8,2,12,6,34,9,2,113,10,51,12,4,16,5,34,8,3,96,3,1,1,7,18,6,1,2,6,33,12,6,53,9,7,90,4,2,28,3,11,32,11,10,41,2,6,2,2,4,5,83,13,2,28,2,1,1,14,31,10,10,40,2,8,1,2,3,3,84,12,5,24,2,20,33,6,12,40,2,7,1,1,2,5,82,14,4,48,34,3,15,34,3,2,2,6,4,1,86,2,1,1,1,9,3,50,34,2,16,33,2,2,4,2,99,9,2,52,50,38,4,1,98,1,1,9,1,53,44,6,2,40,99,1,1,65,1,1,38,1,2,4,4,35,103,1,1,66,42,6,1,37,29,1,71,2,1,66,45,42,22,3,1,2,7,4,60,70,40,1,1,45,10,2,9,7,6,3,61,4,1,65,39,43,9,6,2,2,8,9,5,3,58,5,2,66,37,45,8,4,1,2,2,3,6,3,3,3,6,2,55,76,35,47,6,6,1,4,1,2,2,3,16,2,48,2,4,9,1,67,35,46,7,11,1,3,2,2,16,3,46,5,2,8,2,68,33,48,5,11,1,4,1,3,17,2,49,3,2,6,2,70,32,54,8,18,59,5,2,5,3,70,31,50,12,19,59,8,2,1,1,76,27,50,14,17,61,6,3,78,1,1,23,51,18,3,4,7,62,89,16,3,3,51,93,90,12,9,2,49,42,2,51,87,2,1,10,10,2,48,33,1,10,2,49,90,1,1,9,11,1,47,34,2,11,4,44,91,1,2,8,13,1,44,36,2,10,2,1,8,36,2,1,93,6,58,37,3,14,7,34,2,1,95,6,12,2,43,38,2,14,7,14,2,15,101,6,5,2,7,2,41,38,2,13,11,10,4,10,2,1,103,6,3,3,10,3,37,39,2,12,11,8,7,8,2,2,105,9,51,39,3,9,13,7,8,9,10,1,99,7,51,40,2,7,15,6,9,1,1,8,9,1,103,7,47,41,2,4,18,4,13,8,115,4,47,42,1,2,20,4,13,1,1,6,116,2,48,43,23,3,13,1,2,5,117,2,5,7,1,3,33,41,1,4,18,3,13,1,3,2,11,1,108,2,1,2,1,11,33,46,18,2,1,1,12,1,16,1,1,1,108,1,1,14,33,44,22,1,29,3,111,14,33,43,22,1,13,2,10,1,4,1,112,18,31,2,2,1,5,30,34,2,1,2,9,2,117,19,43,27,35,2,1,2,7,3,116,20,43,25,38,2,1,1,5,5,115,21,43,24,39,3,5,6,1,4,110,22,41,24,41,3,4,6,3,1,6,1,103,26,39,22,43,2,4,5,2,2,7,2,1,2,100,29,36,20,45,2,6,2,2,2,7,8,96,32,34,20,46,1,10,1,1,1,9,7,94,33,34,19,47,2,18,1,2,7,5,1,88,32,34,19,50,3,17,7,95,31,34,19,60,1,12,1,2,2,8,1,86,29,36,19,172,28,37,19,65,1,6,1,100,26,37,20,6,1,57,4,4,1,100,26,37,20,5,2,53,2,1,4,5,2,15,1,85,24,36,20,4,3,53,10,2,3,102,23,36,19,4,4,52,12,1,4,22,1,79,22,37,16,6,4,51,18,102,21,38,16,6,4,49,22,100,21,39,15,6,3,48,24,12,1,87,19,41,15,6,3,47,26,99,16,44,15,6,3,47,27,98,15,46,12,58,28,97,15,46,12,58,28,96,16,47,11,59,27,96,15,48,10,60,27,96,14,50,8,61,10,2,15,96,14,50,7,62,6,8,12,97,9,1,3,52,1,67,3,11,1,1,9,97,11,140,8,16,1,80,11,141,7,17,1,79,10,166,3,77,8,168,2,77,7,149,2,17,2,79,7,150,1,16,2,80,7,166,2,81,5,166,3,82,6,249,7,249,6,251,4,6,2,244,4,253,4,255,1,1541,2,251,1,253,2,82,5,21,1,9,3,3,5,4,10,111,1,79,17,8,48,100,6,68,4,1,21,6,58,92,2,1,4,39,1,6,47,3,68,64,4,17,1,2,5,34,130,46,1,1,2,12,19,1,10,31,131,36,55,33,130,34,52,1,2,30,136,28,59,19,2,7,142,24,2,7,51,19,5,6,1,3,136,36,55,4,3,5,3,11,138,33,66,5,154,31,229,8,13,13,998];function Qr(n){const t=new s1(n.canvas);return t.wrapS=t.wrapT=Oi,t.anisotropy=2,t.flipY=!1,t}function B1(){const t=Ii(65),e=new Uint8Array(256*256*4);for(let s=0;s<e.length;s++)e[s]=Math.floor(255*t());let i=3;for(let s=0;s<Jl.length;s++){const a=i+(Jl[s]??0)*4;for(;i<a;i+=4)e[i]=s%2*255}const r=new Ic(e,256,256);return r.magFilter=ze,r.minFilter=Rn,r.generateMipmaps=!0,r.wrapS=r.wrapT=Oi,r.needsUpdate=!0,r}const Hc=["Зал высшей гармонии","Зал полной гармонии","Зал сохранённой гармонии","Южные ворота","Ворота высшей гармонии","Ворота небесной чистоты","Зал небесной чистоты","Зал единства","Ворота земного покоя","Северные ворота","","Передние ворота","Павильон вечной весны","","Ворота Чжэнъян"],fa="#dba451";function k1(n="palace"){var i;if(n==="nanning"){const r=Fo(512,72),s=((i=_r[n])==null?void 0:i[0])??"",a=r.createLinearGradient(0,0,0,72);a.addColorStop(0,"#243748"),a.addColorStop(1,"#425361"),r.fillStyle=a,r.fillRect(0,0,512,72),r.textAlign="center",r.textBaseline="middle",r.font='bold 48px "Microsoft YaHei",sans-serif',r.shadowColor="#0a1218",r.shadowOffsetY=3,r.shadowBlur=2;const o=r.createLinearGradient(0,8,0,62);o.addColorStop(0,"#cf862b"),o.addColorStop(.36,"#fff4cb"),o.addColorStop(.65,"#f2bc5d"),o.addColorStop(1,"#b47728"),r.fillStyle=o;for(const[l,c]of Array.from(s).entries())r.fillText(c,46+60*l,38);return Qr(r)}const t=Fo(512,512);if(n==="changchun"){t.fillStyle="#a39887",t.fillRect(0,0,512,512),t.textAlign="center",t.textBaseline="middle",t.font='bold 55px "KaiTi", "FangSong", serif',t.fillStyle="#4a3821";for(const[r,s]of(_r[n]??[]).entries())for(let a=0;a<s.length;a++)t.fillText(s.charAt(a),46+a*60,54+90*r);return Qr(t)}if(n==="yinchuan"){for(const[r,s]of(_r[n]??[]).entries()){const a=r*102;t.fillStyle=r===1?"#756050":r===2?"#584a3e":r===4?"#503a2b":"#877057",t.fillRect(0,a,512,102),t.textAlign="center",t.textBaseline="middle",t.font="bold "+(s.length>6?"58":"73")+'px "KaiTi","FangSong",serif',t.shadowColor="#291908",t.shadowBlur=3,t.shadowOffsetX=1,t.shadowOffsetY=4;const o=t.createLinearGradient(0,a,0,a+94);o.addColorStop(0,"#c18b47"),o.addColorStop(.25,"#ffe6b3"),o.addColorStop(.73,"#e3b354"),o.addColorStop(1,"#a87c3e"),t.fillStyle=o;const l=451/s.length;for(let c=0;c<s.length;c++)t.fillText(s.charAt(c),256+(c-(s.length-1)*.5)*l,a+52);t.shadowColor="transparent"}return Qr(t)}t.fillStyle="#143951",t.fillRect(0,0,512,512);for(const[r,s]of(_r[n]??Hc).entries()){if(s.length===0)continue;t.save(),t.translate(64*(r%8),144+(r>7?184:0));const a=t.createLinearGradient(0,0,64,184);a.addColorStop(0,"#0a1929"),a.addColorStop(.44,"#163d57"),a.addColorStop(.95,"#081722"),t.fillStyle=a,t.fillRect(1,0,62,184),t.strokeStyle=fa,t.lineWidth=2,t.strokeRect(4,4,56,176),t.strokeStyle="#a3612d",t.lineWidth=1,t.strokeRect(7,7,50,170),t.textAlign="center",t.textBaseline="middle",t.font="bold "+(s.length>3?"34":"42")+'px "KaiTi", "FangSong", serif',t.fillStyle="#ffd488";for(let o=0;o<s.length;o++)t.fillText(s.charAt(o),32,94+(o-(s.length-1)*.5)*(s.length>3?40:50));t.restore()}const e=n==="wuhan"?"Башня трёх провинций":n==="hefei"?"Храм памяти Бао":n==="nanchang"?"Обновлённый павильон князя":"";if(e!==""){t.save(),t.fillStyle=n==="nanchang"?"#c9c3aa":"#152534",t.fillRect(0,338,512,121),t.strokeStyle=n==="nanchang"?"#705541":"#deac55",t.lineWidth=3,t.strokeRect(6,344,500,109),t.lineWidth=1,t.strokeRect(11,349,490,99),t.textAlign="center",t.textBaseline="middle";const r=e.length===6?62:81;t.font="bold "+String(r)+'px "KaiTi", "FangSong", serif',t.fillStyle=n==="nanchang"?"#4c4239":"#f3c572";for(const[s,a]of Array.from(e).entries())t.fillText(a,18+(s+.5)*476/e.length,398);t.restore()}if(n==="xian"||n==="taiyuan"){const r=n==="taiyuan"?["Вышивальный дворец","Павильон западных холмов"]:["Павильон письменности","Слуховая башня"];for(const[s,a]of r.entries()){const o=338+s*86;t.save(),t.fillStyle="#101d1c",t.fillRect(0,o,512,82),t.strokeStyle="#d2993d",t.lineWidth=3,t.strokeRect(5,o+4,502,74),t.lineWidth=1,t.strokeRect(11,o+8,490,66),t.textAlign="center",t.textBaseline="middle",t.font='bold 62px "KaiTi", "FangSong", serif',t.fillStyle="#f2ce82";for(const[l,c]of Array.from(a).entries())t.fillText(c,79+118*l,o+42);t.restore()}}if(n==="dapeng")for(const[r,s]of["Южные ворота","Восточные ворота","Западные ворота"].entries())t.fillStyle="#b9ad95",t.fillRect(167*r,335,166,90),t.textBaseline="middle",t.textAlign="center",t.font='bold 64px "KaiTi", "FangSong", serif',t.fillStyle="#3e3931",t.fillText(s,167*r+83,381);if(n==="huangshan")for(const[r,s]of["Горная метеостанция","Горная усадьба на вершине"].entries()){t.fillStyle=r===1?"#513623":"#204662",t.fillRect(0,152+92*r,512,88),t.strokeStyle=r===1?"#af894d":"#8aabba",t.lineWidth=3,t.strokeRect(5,156+92*r,502,79),t.textAlign="center",t.textBaseline="middle",t.font='bold 66px "KaiTi", "FangSong", serif',t.fillStyle=r===1?"#ffce7c":"#f4f6f8";for(const[a,o]of Array.from(s).entries())t.fillText(o,68+94*a,199+92*r)}if(n==="shaolin"){t.fillStyle="#101313",t.fillRect(256,329,255,94),t.strokeStyle="#ca9032",t.lineWidth=2.7,t.strokeRect(261,334,245,84),t.textBaseline="middle",t.textAlign="center",t.font='bold 63px "KaiTi", "FangSong", serif',t.fillStyle="#f3c572";for(const[r,s]of Array.from("Монастырь в роще").entries())t.fillText(s,310+74*r,378)}t.fillStyle="#163754",t.fillRect(0,0,512,144),t.lineWidth=2,t.strokeStyle=fa;for(const[r,s]of[[3,"#db9e42"],[12,"#2c897b"],[16,"#dda23b"],[19,"#206383"]])t.fillStyle=s,t.fillRect(0,r,512,3),t.fillRect(0,141-r,512,3);t.fillStyle="#11605a",t.fillRect(0,28,512,88),t.strokeStyle="#7aab8b",t.strokeRect(5,26,502,92),t.strokeStyle=fa;for(const r of[-1,1]){t.save(),t.translate(256,72),t.scale(r,1),t.beginPath(),t.moveTo(0,0),t.lineTo(50,-41),t.lineTo(116,-41),t.arc(162,0,37.5,Math.PI*1.32,Math.PI*.68),t.lineTo(116,41),t.lineTo(50,41),t.closePath(),t.fillStyle="#163d62",t.fill(),t.stroke(),t.save(),t.beginPath(),t.arc(0,0,51,-Math.PI*.5,Math.PI*.5),t.fillStyle="#183557",t.fill(),t.stroke(),t.restore();for(let s=0;s<9;s++)t.save(),t.rotate((s-4)*Math.PI*.113),t.fillStyle=s%2!==0?"#b97530":"#edc474",t.beginPath(),t.ellipse(31,0,11.9,3.97,.41,0,Math.PI*2),t.fill(),t.restore();for(let s=0;s<4;s++){t.save(),t.translate(63+s*55,s%2!==0?21:-17);const a=s%2===0?1:-1;t.scale(1,a),t.beginPath(),t.moveTo(-8,0),t.bezierCurveTo(12,-24,47,-13,35,13),t.bezierCurveTo(28,25,5,20,13,4),t.bezierCurveTo(19,-8,34,1,24,8),t.strokeStyle="#f2ca7a",t.stroke(),t.beginPath(),t.moveTo(58,13),t.quadraticCurveTo(32,38,-11,30),t.bezierCurveTo(4,29,4,23,19,26),t.strokeStyle="#72a5a1",t.stroke(),t.restore()}t.restore()}return t.fillStyle="#cea55b",t.beginPath(),t.arc(256,72,12,0,Math.PI*2),t.fill(),Qr(t)}function lv(n){return(Hc[n-10]??"").length>0}function cv(n,t){const e=t-10,i=e%8/8,r=(144+(e>7?184:0))/512,s=i+.004,a=i+.121,o=r+.003,l=r+181/512;n.uv.splice(n.uv.length-8,8,a,l,a,o,s,o,s,l)}function Ze(n,t,e,i,r,s=10,a=!1,o){const l=t+1,c=n.length;for(let h=0;h<=e;h++)for(let f=0;f<=t;f++){const d=f/t,m=h/e,v=i(d,m),g=o?o(d,m):1;n.pos.push(v[0],v[1],v[2]),n.attr.push(Math.round((r>>16)*g),Math.round((r>>8&255)*g),Math.round((r&255)*g),s+n.plan*32),n.uv.push(d,m);const p=c+h*l+f;h>0&&f>0&&n.idx.push(p-l-1,p-l,p,p-l-1,p,p-1)}const u=(h,f,d)=>(n.pos[3*h+d]??0)-(n.pos[3*f+d]??0);for(let h=0;h<=e;h++)for(let f=0;f<=t;f++){const d=c+h*l+f,m=h===e?d:d+l,v=h===0?d:d-l;let g=f===0?a?d+t-1:d:d-1,p=f===t?a?d-t+1:d:d+1;(h===0||h===e)&&Math.hypot(u(p,g,0),u(p,g,1),u(p,g,2))<1e-6&&(g+=h===0?l:-l,p+=h===0?l:-l);const _=u(p,g,0),x=u(p,g,1),M=u(p,g,2),T=u(m,v,0),b=u(m,v,1),A=u(m,v,2),D=x*A-M*b,E=M*T-_*A,y=_*b-x*T,R=127/Math.max(1e-10,Math.hypot(D,E,y));n.normals.push(Math.round(D*R),Math.round(E*R),Math.round(y*R))}}function nn(n,t,e,i,r,s,a=10,o=6,l=0,c=10){const u=Math.cos(l),h=Math.sin(l);Ze(n,a,o,(f,d)=>{const m=(d-.5)*Math.PI,v=Math.cos(m),g=f*2*Math.PI,p=e*v*Math.sin(g),_=r*v*Math.cos(g);return[t[0]+u*p-h*_,t[1]+i*Math.sin(m),t[2]+h*p+u*_]},s,c,!0,(f,d)=>.75+.25*Math.min(1,1.4*d))}const fr=14078660,eo=10855060,Ql=14735813;function bs(n,t,e,i){const r=xs(n,t,e);return[r.x,i,r.z]}function G1(n,{f:t,y:e},i){const r=t.w*.5,s=(l,c,u)=>bs(t,l,c,e+u),a=Math.max(1,Math.round(t.w/(i?3.92:2.91))),o=n.plan;n.plan=4;for(const l of[-1,1]){const c=l*t.d*.26;n.quad(s(r*l,c,.076),s(r*l,c,.747),s(-r*l,c,.747),s(-r*l,c,.076),fr,31,0,.75,e)}n.plan=o,n.beam(s(-r,0,.782),s(r,0,.782),.119,Ql,10,4),n.beam(s(-r,0,.1),s(r,0,.1),.135,eo,10,4);for(let l=0;l<=a;l++){const c=(l/a-.5)*(t.w-.31),u=s(c,0,0),h=s(c,0,1.062);n.beam(u,h,.208,fr,10,4),i||n.cone(h[0],e+.865,h[2],.195,.154,.215,Ql,10,4)}}function H1(n,{f:t,y:e,h:i,n:r,carved:s}){const a=t.w*.5,o=(l,c,u)=>bs(t,a*u,t.d*(.5-l/r),e+i*c/r);if(s===!0){const l=n.plan;n.plan=7,n.quad(o(0,0,1),o(r,r,1),o(r,r,-1),o(0,0,-1),14208171,31,0,.974,e),n.uv.splice(n.uv.length-8,8,0,0,0,1,1,1,1,0),n.plan=l}else for(let l=0;l<r;l++){const c=l+1;n.quad(o(l,l,1),o(l,c,1),o(l,c,-1),o(l,l,-1),eo,29,0,.68),n.quad(o(l,c,1),o(c,c,1),o(c,c,-1),o(l,c,-1),l%5===1?12697524:13158076,30,0,.945)}for(const l of[-1,1]){const c=o(0,0,l),u=o(r,r,l),h=o(r,0,l);n.quad(c,u,h,h,eo,29);const f=o(0,s===!0?0:1,l),d=o(r,r,l);n.beam(f,d,.198,fr,10,4)}}function uv(n,{f:t,r:e,spring:i,top:r,bottom:s,branch:a},o,l=!1){const c=t.d*.5,u=o?12:22,h=(g,p,_)=>bs(t,g,p,_),f=(g,p,_=0)=>{const x=Math.PI*g/u;return h(-(e+_)*Math.cos(x),p,i+(e+_)*Math.sin(x))},d=.49,m=.043;n.cap(tu(t),r,10788752,30);const v=n.plan;for(let g=0;g<u;g++){const p=g+1;n.plan=0,n.quad(f(g,-c),f(p,-c),f(p,c),f(g,c),6838611,29,0,.98);for(const _ of a===!0?[1]:[-1,1]){const x=c*_,M=_<0?g:p,T=_<0?p:g,b=f(M,x),A=f(T,x);n.plan=1;const D=r-.41;n.quad(b,[b[0],D,b[2]],[A[0],D,A[2]],A,l?8749176:11155494,l?29:31,0,.95),n.quad([b[0],D,b[2]],[b[0],r,b[2]],[A[0],r,A[2]],[A[0],D,A[2]],11641746,29,0,.75);const E=x+_*m;n.quad(f(M,E),f(M,E,d),f(T,E,d),f(T,E),g%4===0?12564132:fr,10,0,.92)}}for(const g of[-1,1]){const p=g*e;for(const _ of a===!0?[1]:[-1,1]){const x=_*(c+m),M=g===_?p:p+g*d,T=g===_?p+g*d:p;n.quad(h(M,x,s),h(M,x,i),h(T,x,i),h(T,x,s),fr,29)}}n.plan=v}function hv(n,{f:t,r:e,spring:i},r){const s=r?12:22,a=n.plan;n.plan=0;for(let o=0;o<4;o++){const l={...t,a:t.a+o*Math.PI*.5},c=(u,h)=>{const f=Math.PI*u/s,d=-e*Math.cos(f);return bs(l,d,h?e:Math.abs(d),i+e*Math.sin(f))};for(let u=0;u<s;u++){const h=c(u,!1),f=c(u+1,!1),d=c(u+1,!0),m=c(u,!0);u===0?n.quad(f,d,m,h,6838611,29,0,.98):n.quad(h,f,d,m,6838611,29,0,.98)}}n.plan=a}const Qi=13617854,tr=12236972,V1=9803147;function W1(n,t){const e=t.vaults;if(!e)return;const i=e.length===1,r=t.width*.5,s=(f,d,m=0)=>{const v=ma(t,.5+f/t.len,d,m);return[v.x,v.y,v.z]},a=(f,d,m)=>{const v=s(f,d);return v[1]=m,v},o=(f,d,m,v)=>{const g=-r,p=r;n.quad(s(f,g),s(f,p),s(d,p),s(d,g),i?13156783:11250333,30,0,.98),n.quad(a(f,g,m),a(d,g,v),a(d,p,v),a(f,p,m),i?10590854:9802375,29);for(const _ of[-1,1]){const x=_*r;n.quad(a(f,x,m),s(f,x),s(d,x),a(d,x,v),i?13355967:10526611,29,0,.91),n.quad(s(f,x*1.005,-.224),s(f,x*1.005,-.063),s(d,x*1.005,-.063),s(d,x*1.005,-.224),tr,30)}};let l=-t.len*.5;const c=f=>{const d=Math.max(2,Math.ceil((f-l)/(i?.32:1.7)));for(let m=0;m<d;m++)o(l+(f-l)*m/d,l+(f-l)*(m+1)/d,-.5,-.5)},u=i?48:20;for(const f of e){c(f.offset-f.span);for(let d=0;d<u;d++){const m=Math.PI*d/u,v=Math.PI*(d+1)/u,g=(x,M)=>f.offset-(f.span+M)*Math.cos(x),p=(x,M)=>f.spring+(f.rise+M)*Math.sin(x),_=i?.54:.39;o(g(m,0),g(v,0),p(m,0),p(v,0));for(const x of[-1,1]){const M=x*r,T=(y,R,C=.037)=>a(g(y,R),M+x*C,p(y,R)),b=T(m,0),A=T(m,_),D=T(v,_),E=T(v,0);if(n.quad(b,A,D,E,d%4===1?11973539:13025973,10,0,.95),n.quad(T(m,0,.045),T(m,_,.045),T(m+.006,_,.045),T(m+.006,0,.045),5855567,10),d===0||d===u-1){const y=f.offset+(d===0?-f.span:f.span),R=y+(d===0?-_:_);n.quad(a(y,M,-.5),a(y,M,f.spring),a(R,M,f.spring),a(R,M,-.5),tr,10)}}}for(const d of[-1,1]){const m=f.offset+d*f.span;n.quad(a(m,-r,-.5),a(m,-r,f.spring),a(m,r,f.spring),a(m,r,-.5),V1,29)}l=f.offset+f.span}c(t.len*.5);const h=t.levelDeck===!0?Math.ceil(t.len/2.04):i?24:63;for(const f of[-1,1]){const d=(r-.108)*f;for(let m=0;m<=h;m++){const v=t.len*(m/h-.5);n.beam(s(v,d),s(v,d,.975),.167,tr,30,4);const[g,p,_]=s(v,d,.922);if(n.cone(g,p,_,.19,.158,.083,Qi,10,6),n.cone(g,p+.078,_,.117,.11,.163,tr,10,6),m===h)continue;const x=v+t.len/h;if(n.beam(s(v,d,.838),s(x,d,.838),.096,Qi,30,5),n.quad(s(v,d,.098),s(v,d,.693),s(x,d,.693),s(x,d,.098),12500142,29),n.beam(s(v,d,.15),s(x,d,.15),.093,tr,30,4),n.beam(s(v,d,.675),s(x,d,.675),.083,Qi,10,4),n.beam(s(v,d+f*.157,-.022),s(x,d+f*.157,-.022),.111,Qi,10,4),i)for(let M=0;M<3;M++){const T=v+(x-v)*M/3;n.beam(s(T,-r+.16,.023),s(T,r-.16,.023),.041,Qi,10,4)}}}}const ts=12171177,es=9606282;function fv(n,t){if(t.vaults){W1(n,t);return}const e=(l,c,u)=>{const h=ma(t,l,u,c);return[h.x,h.y,h.z]},i=t.width*.5,r=t.opening??0,s=(l,c)=>{const u=e(l,0,c);return u[1]=eu(t,l),u},a=[0,1];if(r>0){const l=t.imperial===!0?8:18,c=t.imperial===!0?3:11;for(let u=0;u<=l;u++)a.push(.5-Math.cos(u*Math.PI/l)*r/t.len);for(let u=1;u<c;u++){const h=(.5-r/t.len)*u/c;a.push(h,1-h)}a.sort((u,h)=>u-h)}for(let l=1;l<a.length;l++){const c=a[l-1]??0,u=a[l]??1;n.quad(e(c,0,-i),e(c,0,i),e(u,0,i),e(u,0,-i),r>0?11314837:12037270,r>0?30:10,0,1),n.quad(s(c,-i),s(u,-i),s(u,i),s(c,i),6908261);for(const h of[-1,1]){const f=h*i,d=h<0?c:u,m=h<0?u:c;if(n.quad(s(d,f),e(d,0,f),e(m,0,f),s(m,f),r>0?11447195:es,r>0?29:10,0,.95),r>0&&Math.abs((c+u)*.5-.5)*t.len<r){const v=p=>{const _=s(p,f),x=1+.357/r,M=e(.5,0,f);return[M[0]+x*(_[0]-M[0]),(_[1]+.27)*x-.27,M[2]+x*(_[2]-M[2])]},g=p=>s(p,h*(i+.051));n.quad(g(c),v(c),v(u),g(u),l%3===0?11644055:13420987),t.imperial!==!0&&n.beam(g(c),v(c),.014,4802109,10,3)}r>0&&t.imperial!==!0&&n.beam(e(c,-.092,f),e(u,-.092,f),.122,ts,10,4)}}const o=Math.ceil(t.len/(r>0?3.52:2.83));for(const l of[-1,1]){const c=l*(i-.103);for(let u=0;u<=o;u++){const h=u/o;if(n.beam(e(h,0,c),e(h,.948,c),r>0?.143:.094,ts,10,4),r>0&&t.imperial!==!0){const[d,m,v]=e(h,.912,c);n.cone(d,m,v,.157,.132,.088,ts,10,5)}if(u===o)continue;const f=(u+1)/o;n.beam(e(h,.782,c),e(f,.782,c),.078,ts,10,4),r>0?n.quad(e(h,.09,c),e(h,.58,c),e(f,.58,c),e(f,.09,c),10526093):n.beam(e(h,.261,c),e(f,.261,c),.052,es,10,4)}}if(r===0){const l=Math.max(1,Math.round(t.len/6));for(let u=0;u<l;u++)for(const h of[-1,1]){const f=e(u/l,-t.depth+.06,.76*i*h);n.beam([f[0],-.33,f[2]],f,.184,es,10,5)}const c=ma(t,0);n.cone(c.x,c.y-t.depth,c.z,i*1.015,i*1.017,t.depth-.021,es,10,9)}}const tc=`
 if(k>28.5&&k<30.5){
  bool pavement=k>29.5;
  vec2 stone=pavement?wp.xz*vec2(1.26,2.13):vec2(dot(wp.xz,normalize(vec2(N.z+.00001,-N.x))),wp.y)*vec2(1.,2.65);
  float edgeFade=1.-smoothstep(.18,1.12,length(fwidth(stone)));
  stone.x+=.5*mod(floor(stone.y),2.);
  float granite=textureLod(uGrain,(floor(stone)+.5)/256.,0.).r;
  float wear=texture2D(uGrain,.073*stone).g;
  vec2 seam=abs(fract(stone)-.5);
  float mortar=smoothstep(.451,.496,max(seam.x,seam.y));
  float joint=(.79+.22*granite+.305*(wear-.5)-.227*mortar)*edgeFade+.922*(1.-edgeFade);
  float waterline=pavement?1.:.52+.48*smoothstep(.11,.64,wp.y+wear*.23);
  color=tint*illum*joint*waterline;
 }
`,X1=new Set(["yitong","hkClock","hkCustom","nxMuseum","nxArt","nxBooks","nxDing","palace","lha","stupa","bazaar","market","dome","monument","organ","artEgg","pagoda","pavilion","moons","hall","gate","bell","drum","clock","cathedral","academy","memorial","facade","statue","nest","pavilionCN"]),q1=new Set(["zun","cctv","spiral","ping","bamboo","raffles","prism","spring","portal","civicring","bank","nanshan","crystal","tier","lotus","tower","exchange","tube"]),Y1=new Set(["hibiscus","hkCloud","nxOpera","egg","artGlass","meeting","sunShell","moonShell","stadium","wing","congress","wave","saucer","sail"]);function dv(n){return n.name==="Лунная пагода озера"?3:X1.has(n.kind)?1:q1.has(n.kind)?2:Y1.has(n.kind)?3:["pearl","canton","needle","wheel"].includes(n.kind)?4:0}const j1=`
vec3 illuminate(vec3 c,vec3 p,vec3 n,vec3 tint,float k,float plan,float t){
 float darkness=1.-uDay+.32*uDusk;
 if(plan<.5||plan>4.5||darkness<.001)return c;
 float band=.75+.25*cos(p.y*.033);
 if(plan<1.5){
  // Grazing warm wash and a brighter line on the gilded eaves.
  float lamp=.58+.42*pow(.5+.5*sin(t*.72),2.);
  vec3 ochre=vec3(1.,.575,.21);
  vec3 wash=(.22+tint*.74)*ochre*lamp;
  if(k>20.5&&k<21.5)wash*=.61;
  if(k>8.5&&k<9.5)wash*=.12;
  if(k>9.5&&k<10.5&&tint.r>.52&&tint.g<.74)wash+=ochre*.34;
  if(k>10.5&&k<11.5)return c;
  return c+wash*darkness;
 }
 if(plan<2.5){
  float silver=step(9.5,k)*step(k,12.5);
  vec3 LEDs=mix(vec3(.14,.42,.81),vec3(.79,.83,1.),.34+.22*band);
  float fall=.15+.85*pow(max(0.,n.y),4.);
  return c+LEDs*(.105*band+.38*silver+.09*fall)*darkness;
 }
 if(plan<3.5){
  vec3 flood=mix(vec3(.122,.47,.87),vec3(.83,.87,1.),.31+.29*n.y);
  return c+flood*(.265+.56*tint)*darkness;
 }
 float sweep=.5+.5*sin(.031*p.y+uTime*.42);
 vec3 colour=mix(vec3(.23,.25,.95),vec3(1.,.08,.31),sweep);
 return c+colour*(.39+.20*band)*darkness;
}`,Z1=new Set(["qingdao","shanghai","hangzhou","zhengzhou","qianjiang","hongkong","suzhou","guilin","wuhan","tianjin","nanchang","xiamen","chongqing","macau"]);function pv(n,t,e){if(t.uDay.value>0&&t.uDusk.value===0)return null;const i=[],r=[],s=(h,f,d,m,v)=>{i.push(h,f,d),r.push(m,v)};for(const h of n.features){const f=n.ground(h.x,h.z);if(h.h>125&&s(h.x,f+h.h+1.3,h.z,0,25),h.kind==="pearl")for(const d of[75,267,350])s(h.x,f+d,h.z,3,85);if(h.kind==="moons")for(const[d,m]of nu)s(d,f+.81,m,1,5);if(h.kind==="pagoda"||h.kind==="pavilion"){const d=h.kind==="pagoda"?8:4;for(let m=0;m<d;m++){const v=m*2*Math.PI/d;s(h.x+h.r*Math.cos(v),f+.18*h.h,h.z+(h.rz??h.r)*Math.sin(v),1,13)}s(h.x,f+h.h+.2,h.z,1,13)}}if(n.bund){for(const h of n.bund)h.kind==="globe"&&s(h.x,h.y+.49,h.z,1,13.5);s(-858,49.89,425.5,0,13),s(-1081.45,89.91,42.6,0,11)}for(const h of n.blocks)h.h>=115&&h.seed>.51&&s(h.p[0]??h.x,h.base+h.h+1.6,h.p[1]??h.z,0,15);if(Z1.has(n.city.id)){const h=e?57:33;let f=0;for(const d of n.data.geo.w){let m=6;for(let v=2;v<d.length&&f<980;v+=2){const g=d[v-2]??0,p=d[v-1]??0,_=(d[v]??0)-g,x=(d[v+1]??0)-p,M=Math.hypot(_,x);if(!(M<.1)){for(;m<M;m+=h){const T=g+m*_/M,b=p+m*x/M;if(Math.max(Math.abs(T),Math.abs(b))>1920)continue;const A=x/M*2.8,D=-_/M*2.8,E=n.waterAt(T+A,b+D)?-1:1;if(n.waterAt(T+A*E,b+D*E))continue;const y=n.ground(T+A*E,b+D*E);y>16||(s(T+A*E,y+2.7,b+D*E,f%11===0?2:1,12),f++)}m-=M}}}}if(i.length===0)return null;const a=new we;a.setAttribute("position",new Kt(i,3)),a.setAttribute("lamp",new Kt(r,2));const o={value:512},l=new Ke({uniforms:{...t,uScale:o},transparent:!0,depthWrite:!1,blending:va,vertexShader:`
   attribute vec2 lamp;
   uniform float uDay,uDusk,uScale,uRain,uTime;
   varying vec3 col;
   varying float core;
   void main(){
    vec4 p=viewMatrix*vec4(position,1.);
    float d=max(1.,length(p.xyz));
    gl_Position=projectionMatrix*p;
    float beacon=.19+.81*smoothstep(.84,1.,cos(uTime*3.55+position.z*.027));
    col=lamp.x<.5?vec3(1.,.052,.03)*beacon:lamp.x<1.5?vec3(1.,.56,.18):lamp.x<2.5?vec3(.25,.56,1.):vec3(.96,.22,.42);
    col*=(1.-uDay+.51*uDusk)*exp(-d*(.00031+.0008*uRain));
    gl_PointSize=clamp(lamp.y*uScale/max(1.,-p.z),2.4,85.);
    core=lamp.x<.5?.079:.064;
   }`,fragmentShader:`
   varying vec3 col;varying float core;
   void main(){
    float d=length(gl_PointCoord-.5);
    float f=.82*(1.-smoothstep(.012,core,d))+.43*exp(-9.4*d)*(1.-smoothstep(.38,.5,d));
    gl_FragColor=vec4(col,f);
   }`}),c=new r1(a,l);c.layers.enable(1),c.renderOrder=15;let u=512;return c.onBeforeRender=h=>{o.value=h.getRenderTarget()?158:u},{points:c,resize:h=>{u=h}}}const vs=Math.PI;function qe(n,t,e,i,r,s,a=34){const o=(u,h)=>{var f;return((f=e[Math.min(e.length-1,Math.max(u,0))])==null?void 0:f[h])??0},l=(u,h)=>{const f=u*(e.length-1),d=Math.floor(f),m=f-d,v=o(d-1,h),g=o(d,h),p=o(d+1,h),_=o(d+2,h);return g+.5*m*(p-v+m*(2*v-5*g+4*p-_+m*(3*(g-p)+_-v)))},c=(u,h)=>{const f=vs*(2*u-1),d=r>0?f*r+h*3.4+.43*Math.sin(f*4+h*4):(h*6.9+1.36*Math.cos(f)+.55*Math.sin(f))*-r;return Math.sin(d)*.66+.29*Math.sin(2*d+.65)+.14*Math.sin(3*d)};Ze(n,a,Math.max(15,(e.length-1)*3),(u,h)=>{const f=vs*(2*u-1),d=l(h,0),m=1+s*c(u,h);return t(l(h,4)+m*l(h,1)*Math.sin(f),d,l(h,3)+m*l(h,2)*Math.cos(f))},i,16,!0,(u,h)=>Math.min(1,.87+.08*h+.108*c(u,h)))}function Se(n,t,e,i,r,s=14,a=7){const o=[];let l=[1,0,0];for(let c=0;c<=s;c++){const u=c/s,h=e(u),f=e(Math.max(0,u-.001)),d=e(Math.min(1,u+.001)),m=(b,A,D)=>{const E=1/Math.max(1e-6,Math.hypot(b,A,D));return[b*E,A*E,D*E]},[v,g,p]=m(d[0]-f[0],d[1]-f[1],d[2]-f[2]);c===0&&Math.abs(v)>.85&&(l=[0,1,0]);const[_,x,M]=l,T=m(g*M-p*x,p*_-v*M,v*x-g*_);l=m(T[1]*p-T[2]*g,T[2]*v-T[0]*p,T[0]*g-T[1]*v),o.push({c:h,u:l,v:T,r:i(u)})}Ze(n,a,s,(c,u)=>{const h=o[Math.round(u*s)];if(!h)return t(0,0,0);const f=h.r*Math.cos(c*vs*2),d=h.r*Math.sin(c*vs*2);return t(h.c[0]+f*h.u[0]+d*h.v[0],h.c[1]+f*h.u[1]+d*h.v[1],h.c[2]+f*h.u[2]+d*h.v[2])},r,16,!0,(c,u)=>le(.8,1,Math.min(1,u*4)))}function mv(n,t,e){const i=n.plan,r=Ii(881),s=Math.PI*2,a=(o,l,c)=>[t.x+o,e+l,t.z+c];iu(t,([o,l,c,u],[h,f,d,m])=>{n.plan=0;const v=u>.17?6836288:6572082;u>.119?Se(n,a,g=>[o+(h-o)*g,l+(f-l)*g,c+(d-c)*g],g=>u+(m-u)*g,v,3,8):n.beam(a(o,l,c),a(h,f,d),u*.778,v,10,4)},(o,l,c,u,h,f,d)=>{n.plan=2;const m=r()*s;Ze(n,13,6,(v,g)=>{const p=v*s,_=Math.sin(g*Math.PI)**.736,x=1-.187*Math.sin(p*5+m)*Math.cos(g*7.17+m)-.073*Math.sin(8*p+m),M=_*x;return a(o+u*M*Math.cos(p),l-f*Math.cos(g*Math.PI),c-h*M*Math.sin(p))},d<.31?3888428:d<.68?4679220:5468214,16,!0,(v,g)=>Math.min(1,.64+.26*g+.116*Math.sin(s*v*4+m)))}),n.plan=i}const K1=`
 if(abs(k-16.)<.35){
  vec2 xy=wp.xz+vec2(.291,.67)*wp.y;
  if(plan>1.5&&plan<2.5){
   vec3 tree=materialSample(xy*.276,vec2(1.,0.));
   float leaf=texture2D(uGrain,xy*.108).r;
   vec3 hue=mix(tint,tree,.39)*(.56+.91*leaf);
   color=hue*(illum+vec3(.135,.106,.104)*uDay)*(.73+.28*N.y);
  }else{
   vec3 weights=pow(abs(N),vec3(3.));
   weights/=max(.001,dot(weights,vec3(1.)));
   vec3 cliff=materialSample(vec2(wp.x,-wp.y)*.077,vec2(0.))*weights.z+
    materialSample(vec2(wp.z,-wp.y)*.089,vec2(0.))*weights.x+
    materialSample(wp.xz*.056,vec2(0.))*weights.y;
   float grain=texture2D(uGrain,xy*.03).r;
   color=tint*(.49+.213*grain+.571*cliff)*illum;
  }
 }
`;function gv(n,t,e){const i=r=>[r.x,e+r.high,r.z];au(t,([r,s,a,o],l)=>{n.quad(i(r),i(s),i(a),i(o),l?8881528:13549484,16,0,.84)})}function vv(n,t,e){const{x:i,z:r,h:s}=t,a=e+10.628,o=ou;n.cone(i,e-4.5,r,6.37,6.28,13.94,12041146,22,40),n.cone(i,a-1.194,r,6.436,6.793,.996,14211023,10,40),n.cone(i,a-.207,r,6.85,6.85,.207,7829370,10,40);const l=(u,h,f)=>[i+f*Math.cos(u*Math.PI/18),a+h,r+f*Math.sin(u*Math.PI/18)];for(let u=0;u<36;u++){n.beam(l(u,0,6.56),l(u,.926,6.56),.047,6054495,10,4);for(const h of[.471,.888])n.beam(l(u,h,6.56),l(u+1,h,6.56),.035,7698808,10,4)}const c=n.plan;n.plan=1,Ze(n,60,35,(u,h)=>{const f=u*Math.PI*2,d=(h-.5)*Math.PI;return[i+o*Math.sin(f)*Math.cos(d),e+s-o+o*Math.sin(d),r+o*Math.cos(f)*Math.cos(d)]},13028040,14,!0,(u,h)=>.671+.329*Math.min(1,h*1.8)),n.plan=c}function xv(n,t){const{base:e,p:i,h:r}=t,s=t.arch===10,a=e+r,o=a,l=ru(i),c=C=>i.map((L,I)=>L+(L-(I%2===0?l.x:l.z))*C);n.walls(i,i,e-8,a-.312,s?11839893:12040115,10,0,.784,e);const{q:u,f:h,canopy:f,posts:d,equipment:m,lip:v}=su(t,()=>{}),g=c(.0095);n.walls(g,g,e-16.29,e+.44,s?7432287:8750981,29,0,.67,e),n.walls(g,g,e+.44,e+.535,12894129,10);for(const C of u.slabs)n.walls(C.p,C.p,C.bottom,C.top-.31,7828846,29,0,.71,e),n.walls(C.p,C.p,C.top-.31,C.top,12958892,10),n.cap(C.p,C.top,11773849,30);for(const C of u.stairs)H1(n,C);for(const C of u.rails)G1(n,C,!1);for(const C of d)n.box(C.x,e,C.z,C.w,2.8,C.d,11183256,10,C.a),n.box(C.x,e,C.z,.47,.419,.47,8748917,10,C.a);n.box(f.x,e+2.75,f.z,f.w,.41,f.d,s?7890002:4413029,10,h.a),n.box(f.x,e+3.16,f.z,f.w+.137,.108,f.d+.14,9935776,10,h.a);const p=s?-.26:0,_=(C,L,I)=>{const G=xs(h,C+p,L);return[G.x,e+I,G.z]},x=s?6375735:4147017;for(let C=-2;C<=2;C++){const[L,I,G]=_(C*.825,.133,0);if(n.box(L,I,G,.829,2.757,.163,x,10,h.a),n.box(L,I+.211,G,.737,2.381,.18,3557465,17,h.a),Math.abs(C)===1){const[B,q,W]=_(C*.527,.274,.969);n.box(B,q,W,.062,.533,.092,12558960,10,h.a)}}const M=s?3.01:2.33,[T,b,A]=_(0,3.493,2.744);n.box(T,b,A,2*M+.1,.88,.18,x,10,h.a);const D=n.plan,E=s?244:152;n.plan=5,n.quad(_(M,3.68,2.77),_(M,3.68,3.59),_(-M,3.68,3.59),_(-M,3.68,2.77),16777215,31);const y=(E+87)/512,R=(E+1)/512;n.uv.splice(n.uv.length-8,8,.998,y,.998,R,.002,R,.002,y),n.plan=D;for(let C=1;C<=(s?2:1);C++){const L=e+C*(s?3.11:3.61);n.walls(c(.008),c(.008),L-.08,L+.101,s?8418405:9410199,10)}n.walls(c(.012),v,a-.345,a,5461593,10),n.cap(v,a,9210497,30);for(let C=0;C<i.length;C+=2){const L=i[C]??0,I=i[C+1]??0,G=(C+2)%i.length,B=(i[G]??0)-L,q=(i[G+1]??0)-I,W=Math.hypot(B,q),st=Math.floor(W/(s?3.379:4.31));for(let it=0;it<st;it++){const rt=(it+.5)/st;for(let Mt=0;Mt<(s?3:2);Mt++){if(C===(s?8:2)&&Mt===(s?2:1)&&Math.abs((rt-.5)*W)<2.82)continue;const Rt=a-2.923-Mt*(s?3.11:3.61),X=Math.atan2(q,B);n.box(L+rt*B,Rt,I+rt*q,2.13,1.686,.221,4214098,10,X),n.box(L+rt*B,Rt+.12,I+rt*q,1.883,1.387,.24,5597813,17,X),n.box(L+rt*B,Rt+.12,I+rt*q,.081,1.426,.262,14211018,10,X),n.box(L+rt*B,Rt-.143,I+rt*q,2.38,.177,.382,11381154,10,X)}}}for(const C of m)n.box(C.x,o,C.z,C.w,C.h,C.d,C.w>3?10524805:9209985,10,C.a),C.w<3&&n.cone(C.x,o+C.h,C.z,.517,.502,.012,4605764,10,12)}const $1=`
 if(k>13.5&&k<14.5&&abs(plan-1.)<.45){
  vec2 field=tex*vec2(22.,11.);
  float angle=sin(tex.y*PI);
  float row=floor(field.y);
  float u=tex.x*max(3.,floor(22.*angle+.5))+.5*mod(row,2.);
  float line=abs(fract(field.y)-.5);
  float crossbar=abs(fract(u+abs(fract(field.y)-.5)*.97)-.5);
  float fade=1.-smoothstep(.21,.94,length(fwidth(field)));
  float joint=smoothstep(.461,.499,max(line,crossbar))*fade;
  float p=textureLod(uGrain,(floor(vec2(u,field.y))+.5)/256.,0.).g;
  vec3 base=mix(tint,tint*.757,joint)*(.873+.078*p);
  color=base*(illum+uDay*vec3(.117,.089,.07))+.10*pow(max(0.,dot(R,uSun)),23.)*uColor;
 }
`;function J1(n,t){const e=(r,s=0)=>[r.x,t+r.high+s,r.z],i=r=>[r.x,t+r.low,r.z];lu(([r,s,a,o],l,c)=>{n.quad(i(s),e(s),e(a),i(a),8878181,29,l,.734,t),n.quad(i(o),e(o),e(r),i(r),8746852,29,l,.68,t),n.quad(e(r),e(o),e(a),e(s),11905687,30);for(const[u,h]of[[r,o],[s,a]])n.beam(e(u,-.121),e(h,-.121),.169,12364951,10,4);c>64&&(n.quad(i(r),e(r),e(s),i(s),8616034,29),n.quad(i(a),e(a),e(o),i(o),8616034,29))},([r,,,s],a)=>{const o=(l,c)=>[le(r.x,s.x,l),t+le(r.high,s.high,l)+c-1.073,le(r.z,s.z,l)];for(const l of[.085,.652,1.026])n.beam(o(0,l),o(1,l),l<.2?.119:.061,6637626,10,5);for(let l=0;l<a;l++){const c=l/a;n.beam(o(c,0),o(c,1.147),.107,5716017,10,5),n.beam(o(c,.04),o(c,.233),.188,9995113,10,5)}})}const Qe=Math.PI,Zn=n=>n*n,Me=(n,t)=>Math.exp(-Zn(n)-Zn(t)),da=n=>Math.max(2e-5,1-Zn(n*2-1));function To(n,t,e,i,r,s,a=!1){const o=r?.343:a?.358:.408,l=p=>o*Math.pow(da(p),.305)*(1-.094*wi(.24,.047,p)),c=p=>.422+.03*Zn((p-.143)/.127)+.007*(p-.143),u=p=>.503+.075*Math.sin(Oo((p-.021)*10.41,0,Qe)),h=p=>.164+.014*Zn(p/.109)-.004*Math.cos(p*68)*Math.exp(-Zn(p/.036)),f=(p,_,x=0)=>{const M=l(_)*Math.sin(p),T=Math.abs(M)/(o/.343),b=Math.cos(p),A=c(T),D=h(T),y=(.316+.033*_)*Math.pow(da(_),.38)*b+.045*(_-.39);let R=0;if(b>0){R+=.031*Me((T-.177)/.111,(_-.311)/.119),R+=.035*Me(T/.166,(_-.088)/.114),R+=.016*Me(T/.177,(_-.208)/.074),R-=.029*Me((T-.149)/.129,(_-A-.031)/.064),R+=.02*Me((T-.146)/.121,(_-u(T))/.035),R+=.022*Me((T-.144)/.094,(_-A-.02)/.035),R-=.012*Me((T-.144)/.103,(_-A)/.011);const C=wi(.61,.31,_)*wi(.24,.31,_);R+=(r?.076:.067)*C*Math.exp(-Zn(T/(.041+.017*C))),R+=.06*Me(T/.056,(_-.288)/.05),R+=.046*Me((T-.069)/.037,(_-.286)/.038),R-=.013*Me((T-.045)/.022,(_-.266)/.016),R+=.023*Me((T-.039)/.066,(_-D-.021)/.022),R+=.024*Me(T/.082,(_-D+.023)/.024),R-=.009*Me(T/.097,(_-D)/.011),R-=.013*Me((T-.112)/.018,(_-.177)/.022)}return t(i*M,i*(_-.062*y),i*(y+R*wi(0,.49,b)+x))},d=n.plan;n.plan=2;const m=p=>{const _=2*p-1;return Qe*_*(.352+.648*_*_)};Ze(n,a?28:114,a?22:65,(p,_)=>f(m(p),_),s,16,!0,(p,_)=>{const x=l(_)*Math.abs(Math.sin(m(p)))*.343/o,M=Math.cos(m(p))>0?.358*Me((x-.054)/.034,(_-.26)/.019)+.124*Me((x-.145)/.107,(_-c(x))/.021):0;return(.72+.28*wi(.02,.21,_))*(1-M)});const v=(p,_,x,M,T,b)=>{Ze(n,a?10:29,a?2:5,(A,D)=>{const E=p+A*(_-p),y=Math.max(0,Math.sin(Qe*A))**.53,R=x(Math.abs(E))+(D-.5)*M*y;return f(Math.asin(Oo(E*o/.343/l(R),-.998,.998)),R,.0036+(a?.006:0)+b*y*Math.sin(Qe*D))},T,16)},g=r?9992297:10127732;for(const p of[-1,1]){const _=p>0?.036:-.254,x=p>0?.254:-.036;v(_,x,T=>c(T)+.018,.042,s,.0087),v(_,x,c,.0118,r?5061427:4932410,.003),v(p>0?.023:-.301,p>0?.301:-.023,u,.017,r?7688513:g,.005),a||v(p>0?.022:-.082,p>0?.082:-.022,T=>.263-.007*Math.cos((T-.048)*73),.014,r?5716008:5655873,9e-4);const M=p*o*1.045;nn(n,t(M*i,.363*i,-.021*i),i*.066,i*.235,i*.092,g,a?8:16,a?6:12,e,16),a||(nn(n,t(M*i,.401*i,.047*i),i*.044,i*.144,i*.024,r?7490360:7497047,14,9,e,16),Ze(n,23,5,(T,b)=>{const A=(T*.827-.11)*Qe*2;return t(i*(M+p*(.012+.044*Math.sin(A)+.0135*Math.sin(2*Qe*b))),i*(.4+.162*Math.cos(A)),i*(.051+.024*Math.cos(2*Qe*b)))},s,16))}v(-.111,.111,p=>h(p)+.014,.031,r?10049606:10586994,.003),v(-.112,.112,h,.009,r?6700593:4997174,.003),a||(n.plan=r?3:4,Ze(n,r?90:60,r?26:19,(p,_)=>{const x=2*Qe*(p-.5),M=Math.cos(x),T=.532+.173*M+.012*Math.cos(x*4),b=T+(1-T)*Math.sin(Qe*.5*_),A=.006*Math.sin((r?40:24)*x+13*_)*Math.sin(Qe*_),D=l(b)+(.017+A)*(1-_*_);return t(i*D*Math.sin(x),i*(b+.002-.017*M*(1-_)),i*((.316+.033*b)*Math.pow(da(b),.38)*M+(.02+A)*(1-_*_)*M+.045*(b-.39)))},r?5129532:6708560,16,!0),r||nn(n,t(0,.899*i,-.059*i),.244*i,.122*i,.259*i,7431257,26,11,e,16)),n.plan=d}const Kn=13153690,$n=11509896,no=9602417,de=Math.PI;function Q1(n,t,e,i){Ze(n,62,18,(r,s)=>{const a=r*de*2,o=(1-s)*e,l=i*(.73+s*.24+.12*Math.sin(41*s)+.041*Math.sin(35*a+1.2*Math.sin(9*s)));return t(o*Math.sin(a),o*Math.cos(a),l)},$n,16,!0,(r,s)=>.8+.131*Math.cos(44*s)+.059*Math.sin(35*r*2*de));for(const[r,s,a]of[[.951,.93,.041],[.713,1.02,.025],[.636,1.04,.022]])Se(n,t,o=>[e*r*Math.cos(o*2*de),e*r*Math.sin(o*2*de),i*s],()=>e*a,Kn,54,5);for(let r=0;r<23;r++){const s=2*de*r/23,a=Math.sin(s),o=Math.cos(s);Se(n,t,l=>[(.715+l*.209)*e*a,(.715+l*.209)*e*o,i*1.02],l=>.009+.034*e*Math.sin(de*l),$n,5,5)}}function tg(n,t,e,i){const{role:r,h:s,theta:a}=i,o=Math.cos(a),l=Math.sin(a),c=(g,p,_)=>t(i.u+o*g+l*_,p,i.v+o*_-l*g),u=r===3?.735:r===4?.792:r===5?.79:.837,h=r===1?9864560:r===5?9996662:10719612,f=r>3?1.43:1.14,d=(g,p,_)=>c(g*f,p*s,_);qe(n,d,[[.011,1.16,.85,0],[.082,1.12,.97,-.06],[.35,.914,.74,.02],[.515,.841,.786,.021],[.639,1.149,.802,.048],[.717,1.11,.711,.003],[.764,.6,.54,.018],[u+.014,.52,.471,.071]],h,r<=3?8:-4,.056,19),qe(n,d,[[.008,1.19,.91,0],[.031,1.24,.984,.009],[.071,1.127,.918,.018],[.09,.89,.81,0]],no,7,.042,14);for(const g of[-1,1]){const p=r<=3,_=(i.u>0?g:-g)===1?1:-1;Se(n,c,x=>[g*f*(1.015+.206*Math.sin(x*de)-(p?.83:.46)*x*x),s*(.689-.243*x+.098*x*x*(p?1:_)),.069+x*(p?1.15:.74)],x=>f*(.382-.16*x),$n,11,6),(r===3||r===4)&&Se(n,c,x=>[g*(.87+.291*x),s*(.8-.613*x),.037+.51*Math.sin(de*x)],()=>.13,Kn,12,5)}const m=s*(r===3?.147:.16);if(To(n,(g,p,_)=>c(g,p+s*u,.102+_),e-a,m,!1,Kn,!0),r>=3){const g=s*u+m*.81;if(qe(n,c,[[g,.54,.51,0],[g+.17,.69,.63,0],[g+.36,.72,.663,0],[s-.12,r===3?.511:.33,.39,0],[s,.12,.118,0]],no,8,.099,17),r===3)for(let p=0;p<7;p++){const _=(p-3)/3;Se(n,c,x=>[_*(.526+x*.326),g+.186+x*(1.17-.42*_*_),.57-.38*_*_-.042*x],x=>.06+.081*Math.sin(x*de),Kn,6,5)}}for(let g=0;g<(r===3?3:1);g++)Se(n,c,p=>[f*.941*(p*2-1),s*(.708-(.127+g*.076)*Math.sin(de*p)),.399+.529*Math.sin(p*de)],()=>.063,Kn,17,5)}function eg(n,t,e){const i=n.plan;n.plan=1,Q1(n,(r,s,a)=>t(r,14.79+s,a-3.74),4.17,1.56),qe(n,t,[[0,4.48,3.45,.03],[.52,4.64,3.739,.029],[.87,4.14,3.32,.13],[1.42,3.72,2.91,.06],[2.69,3.91,3.23,.18],[3.74,4.56,3.79,.461],[4.24,4.7,3.69,.51],[4.52,4.21,3.14,.68]],no,19,.061,64);for(let r=0;r<22;r++){const s=(r+.5)*de/22-de*.5,a=Math.sin(s),o=Math.cos(s);Se(n,t,l=>[(3.686+.827*l)*a,1.665+1.963*l,(3.18+.639*l)*o+.429],l=>.122+.256*Math.sin(l*de),$n,9,6)}qe(n,t,[[3.991,3.713,3.327,.544],[4.76,4.81,3.68,.78],[5.51,4.67,3.432,.781],[6.316,3.163,3.17,.657],[7.01,3.054,2.78,.539],[8.76,3.089,2.398,.1],[10.523,3.27,2.39,.003],[11.37,3.534,2.18,-.12],[12.331,3.063,1.94,-.131],[12.813,2.15,1.6,-.11],[13.347,1.301,1.34,.097],[14,1.069,1.041,.05]],$n,10,.017,44);for(const r of[-1,1]){nn(n,t(2.316*r,5.16,2.18),2.54,1.066,1.96,$n,21,11,e,16),Se(n,t,s=>[r*(2.57+.93*Math.sin(s*de)-.384*s),11.693-(r>0?4.86:5.347)*s,.103+1.47*s],s=>.953+.19*Math.sin(de*s)-.235*s,$n,16,12);for(let s=0;s<3;s++)Se(n,t,a=>[r*(1.72+.33*s-.386*a+.71*Math.sin(a*de)),12.646-.185*s-6.479*a,1.162+.281*a+.94*a*a],()=>.113,Kn)}for(let r=0;r<6;r++){const s=1.93+r*.072;Se(n,t,a=>{const o=a*2-1,l=Math.sin(a*de);return[s*o,12.473-.639*r-(1.46+.182*r)*l,1.24+.14*r+1.028*l]},()=>.112,Kn,25,6)}n.plan=2,To(n,(r,s,a)=>t(r,s+13.14,a+.603),e,4,!1,12694171),n.plan=1;for(const r of cu)tg(n,t,e,r);n.plan=i}const ns=9659730,er=11039573,Ei=11697762;function ng(n,t,e){const i=n.plan;n.plan=1,qe(n,t,[[-.09,12.6,10.1,1.6],[12.9,12.8,10.6,.37],[23.1,11.94,11.34,1.82],[28.8,10.24,10.36,2.69],[32.26,10.2,7.23,2.02],[33,8.7,6,1.77]],8868159,12,.022);for(let r=0;r<5;r++)Se(n,t,s=>[(s-.5)*15.82,28.46-r*2.94-4.48*Math.sin(Math.PI*s),13.1-.8*r+.66*Math.sin(Math.PI*s)],()=>.41,ns);qe(n,t,[[24.4,8.38,6.67,.03],[27.93,10.78,8.12,1.06],[31.85,10.24,8.4,.97],[36.88,9.74,8.49,-.26],[41,10.23,8.18,-.74],[46.52,11.26,8.17,-1.02],[49.35,12.12,7.63,-1.47],[51.24,11.56,7.21,-1.61],[52.41,9.24,6.83,-1.92],[53.37,6.14,5.63,-1.87],[53.84,4.72,4.45,-1.61]],er,-5,.018,52),qe(n,t,[[50.11,4.75,4.61,-1.14],[53.6,4.29,4.72,-1.17],[55.91,4.04,4.07,-.96],[58.33,4.19,4.35,-1.12],[59.77,3.21,3.86,-.81]],Ei,-3,.017);for(let r=0;r<3;r++){const s=6.17+r*1.73;Se(n,t,a=>{const o=2*a-1,l=1-o*o,c=o*s,u=52.79-(5.93+3.29*r)*l-r*.889-o*r*.44,h=Math.max(0,Math.min(1,(52.79-u)/5.4)),f=7.45+4.48*h-Math.max(0,47.39-u)*.19;return[c,u,-1.86+1.29*h+.086*(46-u)+(6.37+1.17*h)*Math.sqrt(Math.max(0,1-(c/f)**2))]},a=>.374+.123*Math.sin(Math.PI*a),r%2===0?10513233:ns,31,8)}for(const r of[-1,1]){const s=(a,o,l)=>t(a+5.71*r,o,l);nn(n,t(5.71*r,26.14,6.99),4.92,6.54,8.81,er,24,14,e,16),qe(n,s,[[.07,3.56,3.99,11.34],[3.47,3.8,3.77,11.66],[7.87,4.18,4.2,11.92],[16.88,4.72,4.64,11.86],[23.71,4.8,4.81,11.93],[28.26,4.67,5.02,12.16],[30.9,4.19,4.59,12.2],[32.51,3.02,3.43,12],[33.13,.17,.18,11.8]],10183760,11,.023,34);for(let a=0;a<3;a++)Se(n,s,o=>[(3.94+.18*a)*Math.sin((o-.5)*3.28),9+a*5.72-2.2*Math.sin(o*Math.PI),11.86+(4.23+.191*a)*Math.cos((o-.5)*3.28)],()=>.33,ns);qe(n,s,[[-.17,4.22,8.13,16.1],[1.45,4.23,8.35,16.1],[2.7,4.06,7.94,15.98],[4.14,3.95,6.41,14.99],[5.14,3.13,4.61,13.94],[5.76,2.2,2.5,13.17]],Ei,5,.014);for(let a=0;a<5;a++){const o=r*(-3.04+1.55*a),l=22.92-.191*a;nn(n,s(o,1.72,l),1.01-.058*a,1.55-.109*a,1.94-.11*a,Ei,11,8,e,16),nn(n,s(o,2.86-.102*a,l+.77),.604-.05*a,.337,.8-.06*a,er,8,6,e,16)}qe(n,t,[[26.76,2.71,3.94,2.17,r*10.1],[29.73,3.37,5.61,3.48,r*10.35],[36.21,3.27,5.89,2.68,r*10.41],[42.97,3.56,5.01,.81,r*10.21],[48.26,3.48,4.67,.05,r*9.78],[51.17,2.27,3.18,-.69,r*9.26],[51.92,.52,1.72,-.92,r*8.7]],ns,-4,.047),Se(n,t,a=>[r*(11.09-3.68*a),40.99-8.53*a-.54*Math.sin(a*Math.PI),4.2+9.44*a],a=>2.43+.48*Math.sin(a*Math.PI)-.66*a,er,17,14),nn(n,t(7.31*r,31.95,13.81),2.78,2.34,3.39,Ei,23,13,e,16);for(let a=0;a<5;a++){const o=a===0,l=r*(4.66+1.206*a),c=o?14.51:17.18-.25*Math.abs(a-2),u=o?27.15:24.26+.335*(a-2)**2,h=o?.75:.656-.025*(a-1);Se(n,t,f=>[l+r*(.86-.46*a)*(1-f),33.19-(33.19-u)*f,c-2.07*(1-f)**3+.76*Math.sin(Math.PI*f)],f=>h*(1.15-.22*f),Ei,14,9),nn(n,t(l,u,c),h*.935,h,h*.95,Ei,8,6,e,16),nn(n,t(l,u+.55,c+.61),h*.679,.739,.132,er,8,5,e,16)}}n.plan=2,To(n,(r,s,a)=>t(r,56.3+s,a-.47),e,14.7,!0,11372138),n.plan=i}const pa=10184780,ig=5519402,rg=10832419;function sg(n,t){const e=([r,s,a],o=0)=>[r,t+a+o,s],i=(r,s)=>{const a=s[0]-r[0],o=s[1]-r[1],l=s[2]-r[2],c=Math.ceil(Math.hypot(a,o)/1.37);for(let u=0;u<=c;u++){const h=u/c,f=[r[0]+a*h,r[1]+o*h,r[2]+l*h];n.beam(e(f,-.113),e(f,1.008),.053,ig,10,4)}for(const u of[.44,.928])n.beam(e(r,u),e(s,u),.047,rg,10,4)};uu(({point:r,a:s,c:a,width:o,overhang:l,shelf:c,steps:u})=>{const h=o*.5;if(c){const m=(v,g)=>{const p=c.p[2*v]??0,_=c.p[2*v+1]??0;return[p,t+(g?c.height:c.base)(p,_),_]};for(let v=0;v<4;v++){const g=(v+1)%4;n.quad(m(v,!1),m(g,!1),m(g,!0),m(v,!0),8212799,16)}n.quad(m(0,!0),m(1,!0),m(2,!0),m(3,!0),10056032,16),n.quad(m(3,!1),m(2,!1),m(1,!1),m(0,!1),7425346,16)}const f=(m,v,g=0)=>e(r(m/u,v,g)),d=(s[2]-a[2])/u;for(let m=0;m<u;m++)n.quad(f(m,-h),f(m,h),f(m+1,h,d),f(m+1,-h,d),11966076,30),n.quad(f(m+1,-h,d),f(m+1,h,d),f(m+1,h),f(m+1,-h),pa,29);for(const m of[1,-1]){const v=h*m;n.quad(f(0,v,-l),f(u,v,-l),f(u,v,d),f(0,v,d),pa,29),i(r(0,v,0),r(1,v,0))}n.quad(f(0,-h,-l),f(u,-h,-l),f(u,h,-l),f(0,h,-l),6438705,29)},(r,s,a)=>{n.walls(r,r,t+a,t+s,pa,29),n.cap(r,t+s,10582366,30)},i)}function _v(n,t,e){const i=nc(t),r=n.plan,s=(u,h,f)=>{const d=xs(i,u,f);return[d.x,e+h,d.z]},a=u=>[u.x,e+u.high,u.z],o=u=>[u.x,e+u.low,u.z],l=i.large,c=l?12087377:11378051;n.plan=0,hu(i,(u,h,[f,d,m,v])=>{n.quad(a(f),a(d),a(m),a(v),l?7963737:9343081,16),u.u<=-i.w*.5+.01&&n.quad(o(v),o(f),a(f),a(v),c,16),h.u>=i.w*.5-.01&&n.quad(o(d),o(m),a(m),a(d),c,16),n.quad(o(m),o(v),a(v),a(m),c,16)}),Ze(n,l?144:119,l?39:28,(u,h)=>{const f=ga(i,(u-.5)*i.w),d=ic(i,f,1-h),m=d.high,v=.101*Math.sin(.62*m+.43*Math.sin(.339*f.u))+.083*Math.cos(1.335*m+f.u*.487),p=(l?1.53:1.19)*v*Math.sin(h*Math.PI);return[d.x+(l?-p:p),e+m,d.z]},c,16,!1,(u,h)=>.688+.202*h+.11*wi(.042,.237,Math.abs(u-.5)));for(const u of[.01,.64]){const h=l?.03:.071,f=l?18.14:15.34,d=l?27.21:9.84;for(const m of[-1,1]){for(let g=0;g<7;g++){const p=(l?8.9:7.54)+g*(f-(l?8.9:7.54))/6;u<.1&&n.beam(s(m*p,h,d),s(m*p,h+1.08,d),.061,5259575,10,5)}const v=l?8.9:7.54;n.beam(s(v*m,h+u+.32,d),s(f*m,h+u+.32,d),.047,6437934,10,5)}}if(fu(i,(u,h,f,d)=>{n.walls(u,u,e+f,e+h,d,29),n.cap(u,e+h,d,30)}),l)sg(n,e),ng(n,s,i.a);else{for(const u of[-1,1]){const h=(f,d)=>{const m=pu(f);return s(m.u+u*(m.width*.5-.102),m.h+d,m.v)};for(let f=0;f<=Ds;f+=2)(f%6===0||f===Ds)&&n.beam(h(f,.19),h(f,1.076),.052,5323825,10,5);for(const f of[.746,1.07])n.beam(h(0,f),h(Ds,f),.048,6308915,10,5)}J1(n,e),eg(n,s,i.a)}n.plan=r}function Mv(n,t,e){const i=n.features[0];if(!i)return;const r=nc(i),s=r.large?749:209,a=Ii(42317),o=n.ground(r.x,r.z);if(!r.large){const l=Ii(18133);for(const c of[-1,1]){for(let u=0;u<135;u++){const h=c*(30.1+l()*137),d=32.93+(h-29)*.282-l()*10.4,m=362-h,v=n.ground(d,m);n.waterAt(d,m)||n.surface(d,m).top>v+.36||d>32.3+.286*h||t(d,m,4.3+l()*6.22,v-.22)}for(let u=0;u<17;u++){const h=c*(7.63+l()*12.92),f=31.6+l()*Math.max(1,6.2+.246*h),d=362-h,m=n.ground(f,d);n.surface(f,d).top>m+.44||t(f,d,2.39+l()*4.83,m-.14)}}for(let c=0;c<(e?540:1100);c++){const u=l()*167-121,h=362+(l()-.5)*324,f=n.ground(u,h);f<1.12||n.surface(u,h).top>f+.271||u>-32&&u<36&&Math.abs(h-362)<43||u>=36&&Math.abs(h-365)<9||t(u,h,3.89+7.09*l(),f-.351)}}for(let l=0;l<(e?.48:1)*(r.large?416:127);l++){const c=(a()-.5)*r.w;if(Math.abs(c)<(r.large?c<0?31:24:17.4))continue;const u=ic(r,ga(r,c),a()**1.14*.933),h=n.surface(u.x,u.z).top;if(Math.abs(h-o-u.high)>5.64||h<1)continue;const f=(r.large?2.34:1.71)*(1+a()*.81);t(u.x,u.z,f,h-f*.392)}for(let l=0;l<(e?.54:1)*s;l++){const c=(a()-.5)*r.w,u=ga(r,c),h=le(u.back,u.v,a()**.87);if(Math.abs(c)<(r.large?13:5)&&h>(r.large?-13.5:-5))continue;const f=xs(r,c,h),d=n.surface(f.x,f.z).top,m=r.large?3.2+7.4*a():2.76+4.39*a();r.large&&du(f.x,f.z)||d<o+Math.min(u.h,u.rear)-2||d>o+Math.max(u.h,u.rear)+2.8||t(f.x,f.z,m,d-.39)}}const ag=`
 if(k>15.5&&k<16.5){
  float ledge=step(.5,plan);
  vec3 w=pow(abs(N),vec3(4.));
  w/=max(.001,dot(w,vec3(1.)));
  vec2 proj=vec2(wp.z+wp.x*.638,wp.y+wp.z*.065);
  vec3 wash=texture2D(uGrain,proj*vec2(.0013,.00063)).rgb;
  vec3 streak=texture2D(uGrain,proj*vec2(.0041,.0015)).rgb;
  vec3 layer=texture2D(uGrain,proj*vec2(.0011,.009)+wash.rb*.0032).rgb;
  vec3 stone=wp*(.027+.042*ledge);
  stone.y=-stone.y;
  vec3 grit=materialSample(stone.zy,vec2(0.))*w.x+
            materialSample(stone.xz,vec2(0.))*w.y+
            materialSample(stone.xy,vec2(0.))*w.z;
  float ao=dot(grit,vec3(.34,.44,.22));
  float vein=wash.g*.48+streak.b*.31+layer.g*.21;
  float moss=smoothstep(.56,.77,vein+.105*N.y+.041*layer.g);
  vec3 pigment=tint;
  vec3 uplight=vec3(.08,.065,.046);
  if(plan<.5){
   vec3 bed=materialSample((wp.zy+wp.xy*vec2(.72,0.))*vec2(.0078,.016)+.013*wash.rr,vec2(0.));
   float split=smoothstep(.24,.5,streak.g*.73+layer.r*.27);
   pigment*=.17+1.15*ao+.28*split+.22*layer.g;
   pigment*=.53+bed.g*.91;
   pigment=mix(pigment,grit*(.68+.26*split),.18+.26*wash.g);
   vec3 green=materialSample(proj*.018,vec2(1.,0.))*.84+vec3(.047,.084,.034);
   pigment=mix(pigment,green,clamp(moss*.74+smoothstep(.29,.84,N.y)*.853,0.,1.));
  }else{
   float isFace=step(1.5,plan);
   pigment*=mix(.33+.83*ao+.22*streak.b+.205*layer.g,.795+.25*ao+.087*layer.g,isFace);
   pigment=mix(pigment,grit*.53,moss*mix(.49,.143,isFace));
   uplight=vec3(.312,.243,.18)*(.61+.39*max(0.,N.y+0.62));
   if(plan>2.5){
    float row=tex.y*15.,n=max(4.,floor(70.*cos(tex.y*1.35)));
    vec2 braid=fract(vec2(tex.x*n+.5*mod(floor(row),2.),row))-.5;
    float curl=1.-smoothstep(.19,.56,length(braid));
    float coil=.5+.5*cos(length(braid)*29.+atan(braid.y,braid.x));
    float cut=mix(.672+.433*curl+.124*coil,1.,smoothstep(26.,123.,dist));
    pigment*=cut;
   }
  }
  float cavity=.62+.38*smoothstep(-.96,.23,N.y);
  vec3 light=illum+uplight*uDay*(1.-ndl*.69);
  color=pigment*light*cavity;
  if(plan>.5)color+=tint*vec3(1.,.59,.259)*(.63+.34*N.y)*(1.-uDay);
 }
`;function yv(n,t){const e=o=>[o.x,o.high+t,o.z],i=o=>[o.x,o.low+t,o.z],r=(o,l)=>{const c=(h,f)=>{const d=h.low+f*(h.high-h.low),m=.074*Math.sin(f*Math.PI)*(1+.82*Math.sin(.335*d+.083*h.x+.031*h.z));return[h.x+m,t+d,h.z+m]};for(let h=0;h<12;h++){const f=h/12,d=(h+1)/12;n.quad(c(o,f),c(o,d),c(l,d),c(l,f),11642763,16,0,.96)}};mu(([o,l,c,u],h,f)=>{n.quad(e(o),e(l),e(c),e(u),8225890,16),(o.low>-1||c.low>-1)&&n.quad(i(o),i(u),i(c),i(l),9205859,16),h&&r(o,u),f&&r(c,l)}),gu((o,l,c,u)=>{n.walls(o,l,t+c,t+u,10985097,16,0,.91),u-c<11&&n.cap(l,t+u,7830605,16)});for(const[o,l,c,u,h]of vu){const f=xu(o,l,c,u);n.walls(f,f,t-12,t+h,8943718,29),n.cap(f,t+h,h>1?10252634:11576718,30)}const s=(o,l,c=0)=>{const u=Mu(o,l);return[u.x,t+Us(l)+c,u.z]},a=yu*.5;for(let o=0;o<Ls;o++){const l=o/Ls,c=(o+1)/Ls,u=Us(c)-Us(l);n.quad(s(-a,l),s(-a,l,u),s(a,l,u),s(a,l),7630437,29),n.quad(s(-a,l,u),s(-a,c),s(a,c),s(a,l,u),o%27===0?11707789:10326658,30)}for(const o of[-a,0,a])for(let c=0;c<=108;c++){const u=c/108;if(n.beam(s(o,u),s(o,u,1.23),.116,c%6===0?6046273:8612186,10,4),c!==108){for(const h of[.63,1.14])n.beam(s(o,u,h),s(o,(c+1)/108,h),.079,9786420,10,4);if(o!==0){const h=c/108,f=(c+1)/108;n.quad(s(o,h,-21),s(o,h,.1),s(o,f,.1),s(o,f,-21),8551535,29)}}}}function Sv(n,t){const e=Ii(204493);for(let i=0;i<2580;i++){const r=378+(e()-.5)*398,s=98+(e()-.5)*266,a=n.surface(r,s).top;if(a<_u+36||a<=n.ground(r,s)+.3)continue;const o=3.1+e()*6.6;Math.abs(n.surface(r+1.1,s+1.1).top-a)>3.45||t(r,s,o,a-.52)}}const og=`
 if(k>15.5&&k<16.5){
  vec3 geo=wp-vec3(378.,1048.,98.);
  vec2 uv=vec2(geo.x*.889-geo.z*.459,geo.y+geo.x*.049+geo.z*.061);
  vec2 crossFace=vec2(geo.z*.889+geo.x*.459,uv.y);
  vec2 plane=mix(uv,crossFace,smoothstep(.43,.81,abs(dot(N,vec3(.889,0.,-.459)))));
  plane=mix(plane,geo.xz,smoothstep(.68,.91,abs(N.y)));
  vec3 large=texture2D(uGrain,plane*vec2(.0041,.002)).rgb;
  vec2 fracture=plane+vec2(1.12,1.43)*(large.rg-.5);
  vec3 veins=texture2D(uGrain,fracture*vec2(.074,.011)).rgb;
  vec3 strata=texture2D(uGrain,(plane*vec2(.0038,.056)+large.rb*.041)).rgb;
  vec3 grit=materialSample(fracture*vec2(.031,.021),vec2(0.));
  float vertical=1.-smoothstep(.028,.077,abs(fract((plane.x+large.b*.52+uv.y*.053)*.153)-.5));
  float weathering=smoothstep(.18,.79,strata.g*.54+veins.r*.24+large.b*.48);
  vec3 limestone=mix(vec3(.263,.241,.208),vec3(.73,.664,.548),weathering);
  vec3 albedo=limestone*(.52+grit*.56+veins.b*.3)*(.72+.51*strata.r);
  float crack=(1.-smoothstep(.34,.62,veins.g))*.27+vertical*.22;
  float patchMix=texture2D(uGrain,plane*.0031).r;
  float plant=smoothstep(.27,.84,N.y+large.g*.39)+.82*smoothstep(.54,.89,.64*large.r+.17*strata.r+.38*patchMix);
  plant*=.19+.81*smoothstep(-.3,.36,N.y+uv.y*.0017);
  albedo*=.83+.31*patchMix;
  vec3 green=materialSample(plane*.0227,vec2(1.,0.))*.83+vec3(.048,.075,.032);
  albedo=mix(albedo*(1.-crack),green,clamp(plant,0.,1.));
  float horizon=clamp(.4+geo.y/280.,.16,1.);
  color=albedo*illum*(.78+.41*horizon)*mix(.72,1.,smoothstep(-.97,-.1,N.y));
 }
`;function lg(n,t,e){const{x:i,z:r,h:s}=t;n.cone(i,e,r,77,75,12.84,Eo,17,48),n.cone(i,e+12.84,r,75.6,75.6,1.41,Be,12,48),n.cone(i,e+14.23,r,75,76.58,19.93,7247260,17,48),n.cone(i,e+34.16,r,76.58,77,2,13686743,10,48),n.cone(i,e+56.85,r,2.15,.61,s-56.85,an,12,12);const a=(l,c,u)=>[i+Math.cos(l)*c,e+u,r+Math.sin(l)*c],o=(l,c,u=0)=>a(l,c,wu(c)+u);for(let l=0;l<24;l++){const c=l*Math.PI/12,u=c+Math.PI/24,h=c+Math.PI/12;for(const[d,m]of[[2,19],[19,45],[45,86],[86,91]])n.quad(o(c,m),o(c,d),o(u,d,-1.86),o(u,m,-1.86),d===19?12043464:15131869,12),n.quad(o(u,m,-1.86),o(u,d,-1.86),o(h,d),o(h,m),d===19?13752790:16118239,10),n.beam(o(c,d),o(c,m),.58,an,10,4);n.beam(o(c,91),o(u,91,-1.86),.515,13036025,11,5),n.beam(o(u,91,-1.86),o(h,91),.515,13036025,11,5),n.beam(a(c,76.69,1),o(c,76.91),.606,Be,12,5),n.beam(a(c,75.31,12.65),a(h,75.31,12.65),.39,16764281,11,4);const f=Su(t,l);n.beam([i,e+103,r],[f.x,f.y+e,f.z],.212,an,12,4),n.beam(a(c,1.42,102),a(c,6.86,98.3),.331,Be,10,4)}n.cone(i,e+s-.91,r,1.13,.8,.91,15291980,11,8),n.cone(i,e+55.91,r,7.16,5.55,2.69,an,12,24),n.cone(i,e+102.1,r,2.01,1.84,1.9,Be,12,12)}function cg(n,t){n.walls(Is,Is,t-.16,t+17.42,6848907,17),n.cap(Is,t+17.42,Be,12);const e=Eu,i=[];for(let a=0;a<e.length;a+=2)i.push(new It(e[a],e[a+1]));n.walls(e,e,t-.2,t+24.9,8690073,17,0,.77);const r=(a,o,l=0)=>[a,t+Mr(a,o)+l,o];for(let a=0;a<i.length;a++){const o=i[a],l=i[(a+1)%i.length];if(!o||!l)continue;const c=Math.max(1,Math.ceil(o.distanceTo(l)/8.4));for(let u=0;u<c;u++){const h=o.clone().lerp(l,u/c),f=o.clone().lerp(l,(u+1)/c),d=r(h.x,h.y),m=r(f.x,f.y);n.quad([h.x,t+24.88,h.y],d,m,[f.x,t+24.88,f.y],11911359,24),n.beam([h.x,t,h.y],d,.535,an,12,5);for(const v of[7.33,23.54,24.9])n.beam([h.x,t+v,h.y],[f.x,t+v,f.y],v>24?.78:.391,v>24?Be:16760925,v>24?10:11,4);n.beam(d,m,.693,an,12,5)}}const s=8;for(const a of gr.triangulateShape(i,[])){const o=i[a[0]??0],l=i[a[1]??0],c=i[a[2]??0];if(!o||!l||!c)continue;const u=(h,f)=>r(o.x+((l.x-o.x)*h+(c.x-o.x)*f)/s,o.y+((l.y-o.y)*h+(c.y-o.y)*f)/s);for(let h=0;h<s;h++)for(let f=0;f+h<s;f++){const d=u(h+1,f),m=h+f+2<=s?u(h+1,f+1):d;n.quad(u(h,f),u(h,f+1),m,d,13093578,31,0,.99)}}for(let a=0;a<=10;a++){const o=a/10,l=le(172,317,o),c=le(257,339,o),u=r(l,c,.29),h=le(244,400,o),f=le(101,166,o);for(let d=0;d<8;d++){const m=d/8,v=d===0?u:r(le(l,h,m),le(c,f,m),.29),g=r(le(l,h,m+.125),le(c,f,m+.125),.29);n.beam(v,g,.487,14935006,12,4)}}for(let a=0;a<7;a++){const o=(a+.5)/7,l=257.6+o*123,c=21.8-o*55,u=Ui(l,c,2.8,10);n.walls(u,u,t+Mr(l,c)-.44,t+Mr(l,c)+.75,Be,10),n.cap(u,t+Mr(l,c)+.75,Eo,17)}}const ug=14594913;function hg(n,{x:t,z:e},i){const r=l=>Ui(t,e,l,48);n.walls(Wi,Wi,i-.24,i+13.87,Eo,17),n.walls(Wi,Wi,i+13.87,i+14.61,12040632,12),n.cap(Wi,i+14.61,9475727,9),n.cone(t,i,e,37,36,6.38,8869423,17,48),n.cone(t,i+6.32,e,39,38.5,.48,an,11,48);const s=(l,c=0)=>r(zo(l)+c),a=4.45;for(let l=0;l<60;l++){const c=6.4+a*l,u=s(c),h=s(c+a);n.walls(u,h,i+c,i+c+a,11703139,29,0,.86,0);const f=s(c,1.02);n.walls(u,f,i+c+.28,i+c+1.37,14397540,29,0,.96),n.walls(f,h,i+c+1.37,i+c+1.68,9272674,10),n.walls(s(c,1.03),s(c,1.03),i+c+1.25,i+c+1.46,l%6===0?16762995:14204549,l%6===0?11:12)}const o=zo(277);n.cone(t,i+272.64,e,o+.19,o+.2,.36,8157548,10,48),n.walls(r(o),r(o+.67),i+272.78,i+279.64,15059606,29),n.walls(r(26.41),r(26.41),i+273,i+280,12299156,24);for(let l=0;l<48;l++){const c=(u,h,f)=>[t+u*Math.cos(f*Math.PI/24),i+h,e+u*Math.sin(f*Math.PI/24)];if(n.quad(c(o+.67,279.64,l),c(26.41,280,l),c(26.41,280,l+1),c(o+.67,279.64,l+1),ug,11),n.beam(c(13,273.28,l),c(.4,276.55,l),.082,Be,12,4),l%2===0&&n.beam(c(16,273.19,l),c(25.5,273.19,l),.176,Be,10,4),l%4===0){const[u,h,f]=c(20.5,273,l);n.box(u,h,f,5.22,1.62,2.81,10132373,24,l*Math.PI/24)}}n.cone(t,i+273.01,e,13.03,.18,3.5,6138804,12,48);for(let l=0;l<16;l++){const[c,u]=Ui(t,e,36.4,16).slice(l*2,l*2+2);c!==void 0&&u!==void 0&&n.cone(c,i,u,.55,.57,6.54,13219725,12,6)}}function fg(n,t,e){const{h:i}=t;n.plan=0;const r=s=>.301+.699*Math.sin((s/23-.271)*1.959);for(let s=0;s<23;s++){const a=s===0?0:Math.max(0,r(s)),o=s===22?1:Math.max(0,r(s+1));if(o<=a)continue;const l=Ns(t,a),c=Ns(t,o),u=a<.21;if(n.walls(l,c,e+i*a,e+i*o,u?7115668:12691573,u?17:30,0,.97),s===8||s===13||s===19)for(let h=0;h<64;h+=2){const f=(h+2)%64;n.beam([l[h]??0,e+i*a,l[h+1]??0],[l[f]??0,e+i*a,l[f+1]??0],.112,16504180,11,4)}}n.cap(Ns(t,1),e+i,14993288,12)}function dg(n,t,e){const{x:i,z:r,h:s}=t;for(let a=0;a<9;a++){const o=8.46-a*.94;n.box(-209-o*Math.cos(.68),e,171+o*Math.sin(.68),1.04,4.24-a*.443,22.55,12039598,10,-.68)}n.box(i,e,r,20.32,3.5,21.52,11515313,10,-.677),n.cone(i,e+3.5,r,6.24,5.32,s-5.58,6858411,17,12),n.cone(i,e+s-2.08,r,5.36,3.26,2.08,an,11,12);for(let a=0;a<12;a++){const o=a*Math.PI/6;n.beam([i+6.29*Math.cos(o),e+3.51,r+6.29*Math.sin(o)],[i+5.39*Math.cos(o),e+s-1.87,r+5.39*Math.sin(o)],.216,a%2===0?9690362:an,a%2===0?11:12,4)}for(const a of[-1,1]){const o=(l,c,u=0)=>{const h=l/32,f=Bo(a,h).y*c,{x:d,z:m}=Bo(a,h,f);return[d+u,e+f,m-u]};for(let l=0;l<32;l++){for(const c of[-.83,.83])n.quad(o(l,0,c),o(l,1,c),o(l+1,1,c),o(l+1,0,c),8963787,17),n.beam(o(l,0,c),o(l,1.018,c),.235,an,12,4);n.beam(o(l,1),o(l+1,1),1.09,14476513,12,4),n.beam(o(l,1,1.21),o(l+1,1,1.21),.189,12645375,11,4);for(const c of[.18,.58])n.beam(o(l,c,.99),o(l+1,c,.99),.134,Be,12,4)}}}function Ev(n,t,e){if(t.kind==="corn")hg(n,t,e);else if(t.kind==="artEgg")fg(n,t,e);else if(t.kind==="artGlass")dg(n,t,e);else if(t.kind==="meeting")lg(n,t,e);else if(t.kind==="congress")cg(n,e);else return!1;return!0}const pg=`
 if(k>30.5){
  vec2 st=wp.xz-vec2(296.,151.);
  float u=dot(vec2(.909,.416),st);
  float v=dot(vec2(-.416,.909),st);
  vec2 p=vec2(u/14.05,v/20.);
  vec2 rim=abs(fract(p)-.5);
  float arch=mix(1.-smoothstep(.061,.134,rim.x),.189,smoothstep(.136,.84,length(fwidth(p))));
  float frame=smoothstep(.42,.497,rim.y);
  color=mix(tint*illum,mix(vec3(.24,.52,.64)*(.52+.46*uDay),tint,frame),.87*arch);
  color+=uColor*pow(max(.0,dot(R,uSun)),42.)*.39;
 }
 if(k>28.5&&k<29.5){
  vec2 p=vec2(tex.x*.69,(wp.y-6.4)/4.45);
  vec2 edge=abs(fract(p)-.5);
  float soft=smoothstep(.23,.98,length(fwidth(p)));
  float rib=mix(max(smoothstep(.427,.488,edge.x),smoothstep(.369,.49,edge.y)),.34,soft);
  float chance=textureLod(uGrain,(floor(p)+.5)/256.,0.).b;
  float silver=smoothstep(-.46,.48,R.y+.00076*wp.y);
  vec3 thin=mix(vec3(.076,.11,.138),uHaze*.71,silver);
  vec3 lamp=vec3(.92,.56,.144)*(.77+.21*cos(.14*wp.y)+.09*chance);
  vec3 pane=thin*(.58+.27*chance)+.057*tint+uColor*pow(max(0.,dot(R,uSun)),28.)*.65;
  color=mix(pane,mix(tint,vec3(.91,.87,.76),.35)*illum,rib);
  float metal=smoothstep(.63,.774,tint.r);
  color=mix(color,tint*(.27+illum*.94)+uColor*.61*pow(max(0.,dot(R,uSun)),43.),metal);
  color=mix(color,lamp*(.78+.27*rib+step(.79,chance)*.38+.28*metal),.982*(1.-uDay));
 }
 if(k>29.5&&k<30.5){
  vec2 seam=vec2(tex.x*.77,wp.y*.892);
  float fade=1.-smoothstep(.28,.93,length(fwidth(seam)));
  vec2 tile=abs(fract(seam)-.5);
  float joint=smoothstep(.446,.493,max(tile.x,tile.y));
  float plated=.144*textureLod(uGrain,(floor(seam)+.5)/256.,0.).x;
  float shine=pow(max(0.,dot(R,uSun)),29.);
  float lightRibbon=.49+.51*cos(wp.y*.78+.66*sin(wp.x*.096+wp.z*.077));
  vec3 glow=vec3(.98,.57,.156)*(.356+.384*lightRibbon)*(1.-uDay+.16*uDusk);
  color=(tint*(illum+.17)+glow)*(.94+fade*(plated-.165*joint))+uColor*shine*.68;
 }
`,io=new Set(["shanghai","tianjin","harbin","shenyang","xian","xiamen","macau"]);function wv(n,t){const{x:e,z:i,h:r,area:s,usage:a,seed:o,role:l}=n;if(r>34||s>4600||s<26||a===8||l===3)return 0;if(t==="shanghai"){if(e>=-975||i<-1540||i>1550)return 0;if(e>-1260&&i<603&&i>-526)return o<.8?1:3;if(r<19&&o>.51)return i>805?4:3}return t==="harbin"&&e>-362&&e<1350&&i>-290&&i<1220&&o>.19?o>.72?3:1:t==="tianjin"&&(e<-575&&i>-425||e<188&&i<-191)&&o>.28?o>.67?1:3:t==="shenyang"&&Math.abs(e)<740&&i>-63&&i<622&&r<16?4:t==="xian"&&e<-134&&e>-1420&&i>-720&&i<640&&r<14&&o>.33?6:t==="xiamen"&&e<220&&i>-55&&r<25?o>.38?3:1:t==="macau"&&Math.abs(e+430)<465&&i<-597&&i>-1265&&o>.47?1:0}const mg=`
uniform sampler2D uLegacy;
vec3 bayGlass(vec2 meters,vec3 tint,vec3 R,vec3 illum){
  vec2 dir=vec2(.66*R.z+.35*R.x,-.87*R.y);
  vec2 q=fract(vec2(.018*meters.x,.045*meters.y)+dir);
  vec3 reflected=texture2D(uLegacy,(.03+.94*q)*.5).rgb;
  float blinds=sin(21.*meters.x+.87*sin(meters.y));
  vec3 room=vec3(.48,.26,.098)*(.91+.11*blinds+.26*sin(meters.x*1.82));
  vec3 pane=tint*(.58+.24*illum)+(.15+.28*uDay)*reflected*vec3(.58,.69,.94);
  return mix(pane,room+pane*.27,(1.-uDay+.36*uDusk)*(.65+.27*sin(1.92*meters.x)));
}
vec3 carved(float style,vec2 meters,vec3 tint,vec3 R,vec3 illum,float d){
 bool arch=style>1.5&&style<2.5;
 bool domestic=style>2.5;
 vec2 ratio=arch?vec2(16.9,17.46):style<1.5?vec2(22.,21.5):style<3.5?vec2(17.85,14.3):vec2(13.15,12.9);
 vec2 f=vec2(meters.x,-meters.y)/ratio;
 vec2 quadrant=vec2(mod(floor(style+.5)-1.,2.),float(domestic));
 vec2 tc=(quadrant+vec2(.014)+.972*fract(f))*.5;
 vec3 stone=textureGrad(uLegacy,tc,dFdx(f)*.481,dFdy(f)*.481).rgb;
 float glazing=domestic?1.-smoothstep(.177,.39,stone.r):1.-smoothstep(.01,.141,stone.r-stone.b);
 float day=uDay-.24*uDusk;
 float night=1.-day;
 vec3 masonry=stone*(.64+.52*tint);
 vec3 wash=vec3(1.,.626,.304)*night;
 vec3 light=illum+vec3(.121,.112,.098)*(.54+.46*day);
 float patina=sin(.51*meters.x)*.075+.83;
 vec3 result=masonry*(light+wash*patina*(domestic?.33:.96));
 vec3 reflection=mix(vec3(.117,.176,.224),uHaze*.59,smoothstep(-.25,.63,R.y))*(.26+.69*day);
 vec2 panes=arch?vec2(3.):style<1.5?vec2(7.,4.4):style<3.5?vec2(6.,4.):vec2(4.);
 float value=textureLod(uGrain,(floor(f*panes)+.5)/256.,0.).r;
 float windowLight=mix(step(.718,value),.26,smoothstep(311.,870.,d));
 vec3 glass=reflection*(.35+stone.g)+stone*light*.46+wash*windowLight*.83;
 return mix(result,glass,glazing*(domestic?.286:.77));
}
`,ro=(n,t)=>{const e=n.v/(n.v-t.v);return{x:n.x+(t.x-n.x)*e,z:n.z+(t.z-n.z)*e,u:n.u+(t.u-n.u)*e,v:0}};function gg(n,t){const e=[];for(let i=0;i<n.length;i++){const r=n[i],s=n[(i+1)%n.length];!r||!s||(r.v*t>=0&&e.push(r),r.v*s.v<0&&e.push(ro(r,s)))}return e}function bv(n,t,e,i){const{p:r,base:s,seed:a}=t,o=s+t.h,l=e.grey?a>.61?12695460:a>.28?11184282:9474948:a>.74?13617078:12432286,c=e.grey?a>.6?4738384:5855310:a>.76?6380883:a>.28?4343879:5593171,u=o-e.rise,h=s-.37,f=[];for(let p=0;p<r.length;p+=2){const _=r[p]??0,x=r[p+1]??0,M=ko(e,_,x,!0),T=ko(e,_,x,!1);f.push({x:_,z:x,u:M,v:Math.abs(T)<1e-7?0:T})}ec(r)<0&&f.reverse();const d=(p,_)=>[p.x,_,p.z],m=p=>d(p,bu(e,o,p.x,p.z)),v=[];n.plan=4;for(let p=0;p<f.length;p++){const _=f[p],x=f[(p+1)%f.length];if(!_||!x)continue;(_.v<=0&&x.v>0||_.v>0&&x.v<=0)&&v.push(ro(_,x));const M=(T,b)=>{const A=m(T),D=m(b);n.quad(d(T,h),A,D,d(b,h),l,22,a*41,.7,s);const E=n.uv.length,y=e.floors/(u-s);for(let R=E-7;R<E;R+=2)n.uv[R]=(n.uv[R]??0)*y;!i&&Math.abs(b.v-T.v)>.7*Math.abs(b.u-T.u)&&t.area>84&&n.beam(A,D,.114,6645342,10,4)};if(_.v*x.v<0){const T=ro(_,x);M(_,T),M(T,x)}else M(_,x)}n.plan=1;const g=gr.triangulateShape(f.map(p=>new It(p.x,p.z)),[]);for(const p of g){const _=p.map(x=>f[x]).filter(x=>x!==void 0);for(const x of[-1,1]){const M=gg(_,x),T=M[0],b=M[1],A=M[2],D=M[3]??M[2];if(!T||!b||!A||!D)continue;n.quad(m(T),m(D),m(A),m(b),c,21,0,.962);let y=n.uv.length-8;for(const R of[T,D,A,b])n.uv[y++]=R.u,n.uv[y++]=e.d*.5-Math.abs(R.v)}}if(n.plan=0,!i||t.area>115){v.sort((p,_)=>p.u-_.u);for(let p=0;p<v.length;p+=2){const _=v[p],x=v[p+1];_&&x&&x.u-_.u>1.56&&n.beam(m(_),m(x),.155,7828327,10,4)}}}const vg=`
  if(k>21.5&&k<22.5&&plan>3.5&&plan<4.5){
   vec2 coord=vec2(tex.x*.3125,tex.y);
   vec2 square=abs(fract(coord)-.5);
   float faded=1.-smoothstep(.21,.91,length(fwidth(coord)));
   float drip=texture2D(uGrain,wp.xz*vec2(.143,.193)+wp.y*.01).g;
   float plaster=texture2D(uGrain,wp.xz*.163+wp.y*.217).b;
   float edge=step(.425,square.y);
   float dirt=1.-smoothstep(.0,.24,coord.y+plaster*.037);
   vec3 lime=tint*(.873+.19*drip+.13*plaster-.227*edge-.326*dirt);
   float light=textureLod(uGrain,(floor(coord)+.5)/256.,0.).r;
   float door=step(light,.26)*step(coord.y,1.);
   vec2 face=vec2(square.x,abs(fract(coord.y)-.565+door*.177));
   float border=max(face.x*1.28,face.y*(1.-.47*door));
   float grid=step(.405,max(abs(fract(coord.x*13.)-.5),abs(fract(coord.y*11.)-.5)))*faded;
   float wood=max(smoothstep(.119,.18,border),grid);
   vec3 beam=vec3(.276,.14,.073);
   vec3 window=mix(vec3(.051,.052,.042),vec3(.412,.208,.097),door);
   window+=vec3(.947,.571,.218)*(1.-uDay)*step(.374,light);
   vec3 front=mix(window,beam*(illum+.16),wood);
   color=mix(lime*(illum+.024),front,(1.-smoothstep(.22,.244,border))*step(0.,coord.y)*(.6+.4*faded));
  }`;function Tv(n,t){const e=n+745.5,i=t+978;if(Math.abs(e)<190&&Math.abs(i)<175){const r=e-15,s=i-56,a=Math.hypot(e-i*.14,i*.78);return Math.hypot(e/.89,i)<82||Math.abs(a-90)<6.1||Math.abs(Math.hypot(r*.9+48,s+44)-123)<5.7||Math.abs(Math.hypot(r,s)-47)<5.3||Math.min(Math.abs(r)-17.5,Math.abs(s+26)-10.5)<0&&s>-55||Math.hypot(r,s)<34}return n>-1450&&n<-1122&&Math.abs(t-844)<140?Math.abs(t-826)<9||Math.abs(t-862)<9||Math.abs(n+1232.5)<7:!1}function Av(n,t){const e=Ii(39135);for(let i=0;i<274;i++){const r=e()*Math.PI*2,s=Math.cos(r),a=Math.sin(r),o=e(),l=-745+s*(119+41*o)+a*21,c=-978+a*(118+69*o);o<.5&&a>.5&&s>-.05||c<-1128||c>-808||c<-950&&l<-858||t(l,c)||n(l,c,4.6+6.3*e())}for(const i of[-1,1])for(let r=0;r<26;r++){const s=-745+i*83,a=-1062+6.3*r;Math.sin(r*.47)<.6&&n(s,a,4+1.7*e())}for(let i=0;i<84;i++){const r=-1237+56*e(),s=731+209*e();Math.abs(s-823)>16&&!t(r,s)&&n(r,s,4.6+6.1*e())}}const Rv=`
 {
  vec2 skyHall=wp.xz+vec2(745.5,978.);
  vec2 sailHall=wp.xz+vec2(1351.5,-844.);
  float obs=length(skyHall/vec2(181.,166.));
  float dock=max(abs(sailHall.x-67.)/165.,abs(sailHall.y)/140.);
  if(min(obs,dock)<1.){
   float maskArea=1.-smoothstep(.88,1.,min(obs,dock));
   vec3 lawn=mix(vec3(.155,.274,.123),vec3(.34,.401,.165),.74*grit.r+stone.b*.31);
   lawn*=.65+foliage*.79+.32*stone.r;
   vec3 gravel=(.26+.57*tile)*vec3(1.,.951,.88)*(.87+.3*stone.b-.13*paver);
   vec2 q=skyHall-vec2(15.,56.);
   float u=length(q);
   float orbitPath=abs(length(vec2(skyHall.x-skyHall.y*.14,skyHall.y*.78))-90.)-3.2;
   float arcs=abs(length(vec2(q.x*.9+48.,q.y+44.))-123.)-3.3;
   float paths=min(abs(u-47.)-2.3,min(orbitPath,arcs));
   float ramp=max(min(abs(q.x)-15.,abs(q.y+26.)-8.),-q.y-52.);
   float concrete=min(min(u-32.,ramp),min(paths,length(skyHall/vec2(.89,1.))-78.));
   if(dock<1.){
    vec2 d=abs(sailHall-vec2(0.,-5.));
    concrete=min(max(d.x-81.,d.y-107.),min(abs(d.y-18.)-6.1,abs(d.x-119.)-4.2));
   }
   float edge=1.-smoothstep(.12,.6,abs(concrete));
   float groundMix=1.-smoothstep(-.2,.2,concrete);
   vec3 garden=mix(lawn,gravel,groundMix)+.143*edge;
   if(obs<1.){
    float line=abs(length(q)-29.8);
    float strip=abs(fract((q.x+q.y*.31)*.081)-.5);
    garden*=1.-.207*groundMix*(1.-smoothstep(.021,.044,strip));
    garden=mix(garden,vec3(.512,.34,.15),1.-smoothstep(.12,.31,line));
   }
   albedo=mix(albedo,garden,maskArea);
   trees=mix(trees,1.-groundMix,maskArea);
  }
 }`,xg=`
 if(k>9.5&&k<10.5&&wp.y>6.&&wp.y<59.&&N.y>.09){
  vec2 s=wp.xz+vec2(745.5,978.);
  vec2 m=wp.xz+vec2(1351.5,-844.);
  if(length(s)<91.||length(m)<127.){
   vec2 panel=m*vec2(.931,.42)+wp.y*vec2(.846,.091);
   if(length(s)<91.)panel=vec2((s.x-s.y*.233)*.708,(s.y+s.x*.233)*.327);
   float fade=1.-smoothstep(.28,1.21,max(length(dFdx(panel)),length(dFdy(panel))));
   vec2 f=abs(fract(panel)-.5);
   float groove=max(smoothstep(.45,.491,f.x),smoothstep(.472,.498,f.y));
   float roll=textureLod(uGrain,(floor(panel)+.5)/256.,0.).r;
   vec3 environment=clouds(R);
   color=color*(.781+fade*(.079*roll-.135*groove))+.138*environment;
   color+=vec3(.121,.075,.034)*(1.-uDay);
  }
 }`;function _g(n){if(n==="shanghai")return 0;let t=17;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return(t>>>0)/4294967296}function Mg(n,t,e){const i=new ne(0,0,0,0),r=new ne(0,0,0,0);if(e&&n.y>.15&&n.y<.999){const s=Math.hypot(n.x,n.z),a=1600/n.y,o=n.x/s,l=n.z/s,c=1/(2*Math.PI*a*s),u=-1/(Math.PI*a);i.set(-l*c,0,o*c,Math.atan2(n.x,-n.z)/(2*Math.PI)+.46),r.set(n.y*o*u,-s*u,n.y*l*u,.428+Math.asin(n.y)/Math.PI+t*s*u)}return{u:i,v:r}}const yg=`
uniform sampler2D uSky;
uniform float uCloudTurn,uTime,uFlow;
uniform vec4 uArc,uElevation;
varying float vClear;
float cloudLight(vec3 p){
 if(uElevation.y==0.)return 1.;
 vec4 q=vec4(p,1.);
 float band=clamp(dot(q,uElevation),.553,.83);
 vec2 uv=vec2(dot(q,uArc)+uCloudTurn+uTime*.00009*uFlow,band);
 vec3 cloud=textureLod(uSky,uv,5.0).rgb;
 float density=smoothstep(.427,.824,cloud.r+.65*(cloud.r-cloud.b));
 return 1.018-.262*density;
}
`;function Cv(n){const t=[];for(let s=-1800;s<=1800;s+=300)for(let a=-1800;a<=1800;a+=300)t.push(n.ground(a,s));t.sort((s,a)=>s-a);const e=t[52]??0,i=Math.max(0,(t[149]??e)-(t[20]??e)),r=Math.min(235,76+i*.263);return{top:e+r+.29*i,depth:r}}const Sg=`
uniform vec3 uDawn;
float integratedMist(float a){
 float c=clamp(a,0.,1.);
 return c*(a-.5*c);
}
vec3 sunriseMist(vec3 col,vec3 ray,float d,float sun){
 float t=clamp((uDawn.y-.5*uDawn.z-cameraPosition.y)*ray.y/(ray.y*ray.y+.00049),.0,d);
 vec2 vaporUV=cameraPosition.xz+ray.xz*mix(.76*d,t,.52);
 vaporUV+=uTime*vec2(-.66,.43)*uFlow;
 float drift=(textureLod(uGrain,vaporUV*.000014,0.).g-.5)*.67+(textureLod(uGrain,vaporUV*.000047,0.).b-.5)*.22;
 float a=(uDawn.y-cameraPosition.y)/uDawn.z+drift;
 float delta=-ray.y*d/uDawn.z;
 float density=abs(delta)<.001?clamp(a+.5*delta,0.,1.):(integratedMist(a+delta)-integratedMist(a))/delta;
 float fade=1.-exp(-.00092*max(0.,d-24.)*max(0.,density));
 vec3 cloud=mix(vec3(.612,.72,.839),vec3(.986,.814,.748),sun);
 return mix(col,cloud,fade*(1.-.72*uRain)*.72*(1.-smoothstep(2650.,5350.,d)));
}
`,Vc=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
#define texture2D texture
`,Eg=Vc+`
#define attribute in
#define varying out
uniform mat4 modelMatrix,projectionMatrix,viewMatrix;
in vec3 position,normal;
in vec2 uv;
`,wg=Vc+`
#define varying in
layout(location = 0) out highp vec4 surfaceColor;
#define gl_FragColor surfaceColor
uniform vec3 cameraPosition;
`;function bg(n){return new E1({...n,glslVersion:Ka,vertexShader:Eg+n.vertexShader,fragmentShader:wg+n.fragmentShader})}class Tg{constructor(){this.entries=new Map,this.loader=new A1,this.uses=0,this.clear=()=>{this.timer!==void 0&&window.clearTimeout(this.timer),this.timer=void 0,this.entries.clear(),this.lastMap=void 0,typeof document<"u"&&document.removeEventListener("visibilitychange",this.hidden)},this.hidden=()=>{document.hidden&&this.clear()}}own(t){this.uses++;const e=()=>{if(t.removeEventListener("dispose",e),this.uses--,!(this.uses!==0||this.entries.size===0)){if(typeof window>"u"||document.hidden){this.clear();return}this.timer=window.setTimeout(this.clear,15e3)}};return t.addEventListener("dispose",e),t}async get(t,e=!1){this.timer!==void 0&&(window.clearTimeout(this.timer),this.timer=void 0),typeof document<"u"&&document.addEventListener("visibilitychange",this.hidden),e&&t!==this.lastMap&&(this.lastMap!==void 0&&this.entries.delete(this.lastMap),this.lastMap=t);const i=this.entries.get(t);if(i){const a=new pe(await i);return a.needsUpdate=!0,this.own(a)}const r=this.loader.loadAsync(t),s=r.then(a=>a.image);this.entries.set(t,s);try{return await s,this.own(await r)}catch(a){throw typeof globalThis.__instrumentedCatchMonitor=="function"&&globalThis.__instrumentedCatchMonitor(a),this.entries.get(t)===s&&this.entries.delete(t),this.entries.size===0&&this.clear(),a}}}async function Ag(n,t){const e=await t.loadAsync(n);if(e.flipY=!1,typeof createImageBitmap=="function")try{const i=await createImageBitmap(e.image);e.image=i;const r=()=>{e.removeEventListener("dispose",r),i.close()};e.addEventListener("dispose",r)}catch{}return e}const Rg=""+new URL("heritage-D_qmCnhW.webp",import.meta.url).href,Cg=`
 if(k>20.5&&k<21.5&&(tint.r>.586||plan>.5&&plan<1.5)){
  vec2 cell=tex*vec2(3.74,3.22);
  float close=1.-smoothstep(.31,1.3,length(fwidth(cell)));
  float crown=cos(cell.x*6.2831853);
  float join=1.-smoothstep(.018,.114,fract(cell.y));
  float tile=textureLod(uGrain,(floor(cell)+.5)/256.,0.).b;
  float variation=texture2D(uGrain,tex*.028).r;
  float runoff=texture2D(uGrain,vec2(tex.x*.035,tex.y*.0031)).b;
  float shine=pow(max(0.,dot(R,uSun)),14.);
  vec3 spec=vec3(1.,.844,.56)*direct*uDay;
  float rib=sin(6.2831853*cell.x);
  vec3 axis=normalize(cross(N,vec3(.00001,1.,.0)));
  vec3 enamel=reflect(dir,normalize(N+axis*clamp(rib,-.83,.83)*.58));
  float glaze=pow(max(0.,dot(enamel,uSun)),26.);
  float line=.73+.22*crown+.11*tile+.18*max(0.,rib*dot(axis,uSun))-.23*join;
  float ring=1.-smoothstep(.03,.158,tex.y);
  vec3 amber=tint*(illum+.052)*mix(.962,line,close);
  color=amber*(.836+.116*variation+.153*runoff)+spec*(.145*shine+.57*glaze*close+.092*ring);
 }
 if(k>29.5&&k<30.5&&plan>.5&&plan<1.5){
  vec2 lane=vec2(wp.x-.0371*wp.z+48.,wp.z+.0371*(wp.x+48.));
  float band=1.-smoothstep(3.87,4.13,abs(lane.x));
  float seam=1.-smoothstep(.197,.248,abs(abs(lane.x)-4.127));
  float wear=texture2D(uGrain,lane*.006).g;
  float fog=texture2D(uGrain,lane*.00069).r;
  float shade=smoothstep(4.,17.,abs(lane.y-28.5)-17.);
  shade=max(shade,smoothstep(25.,37.,abs(lane.x)));
  float center=step(7.99,wp.y)*step(wp.y,8.18);
  color*=.774+wear*.068+.119*fog+center*((.114*band-.344*seam)-.276*(1.-shade));
 }
 if(plan>.5&&plan<1.5&&((k>20.5&&k<21.5)||(k>28.5&&k<30.5))){
  float dusk=1.-uDay+.18*uDusk;
  float edge=1.-smoothstep(0.,2.03,tex.y);
  float sheen=texture2D(uGrain,wp.xz*.00047).r;
  vec2 lane=vec2(wp.x-.0371*wp.z+48.,wp.z+.0371*(wp.x+48.));
  float distanceToWall=max(abs(lane.y-28.5)-17.,abs(lane.x)-30.);
  float pool=1.-smoothstep(1.,17.,distanceToWall);
  float lantern=.64+.36*cos(lane.x*1.05);
  float flow=step(.2,abs(N.y));
  vec3 warm=vec3(1.,.579,.237);
  if(k>29.5){
   color+=warm*dusk*(.056+.327*pool*(.39+.61*lantern))*(sheen*.55+.73);
  }else if(k>28.5){
   color+=warm*dusk*(.23+.089*sheen)*tint;
  }else{
   color+=warm*dusk*(.174+.134*sheen+.426*edge)*(.35+.59*tint)*(.61+.39*flow);
  }
 }
 if(k>30.5){
  float night=1.-uDay+.268*uDusk;
  if(plan<1.5){
   float gr=texture2D(uGrain,wp.xz*.018+wp.y*.042).b;
   float fade=1.-smoothstep(.0,1.38,tex.y+gr*.344);
   float pool=pow(.5+.5*cos(dot(wp.xz,vec2(.54,.557))),4.);
   vec3 light=illum+.081+vec3(.93,.414,.083)*night*(.24+pool*.47)*plan;
   color=tint*light*(.924-.22*fade+.188*gr);
  }else if(plan<2.5){
   vec2 m=abs(fract(tex)-.5);
   float frame=smoothstep(.437,.47,m.x);
   float doors=step(.042,tex.y)*(1.-smoothstep(.78,.83,tex.y));
   vec2 cell=fract(tex*vec2(6.,1.));
   float distFade=1.-smoothstep(.13,.99,length(fwidth(tex*vec2(6.,8.))));
   float stile=smoothstep(.407,.485,abs(cell.x-.5));
   vec2 grid=abs(fract(vec2(cell.x*3.,tex.y*16.))-.5);
   float fret=smoothstep(.329,.482,max(grid.x,grid.y))*distFade;
   float upper=smoothstep(.31,.36,tex.y);
   float seam=smoothstep(.391,.477,abs(fract(tex.y*4.)-.5));
   float brass=step(.87,cos(tex.y*101.))*step(.62,cos((cell.x-.5)*6.283));
   vec3 gold=vec3(.82,.57,.21)*(illum+.197+night*.46);
   vec3 wood=tint*(illum+.106+night*.46);
   vec3 pane=mix(vec3(.052,.07,.083)+night*vec3(.93,.491,.13),gold*.69,fret);
   vec3 door=mix(wood*(.787+.134*seam)+gold*brass*.78,pane,upper);
   color=mix(wood,mix(door,wood,max(stile,seam*.41)),doors*(1.-frame));
   color=mix(color,gold*.88,smoothstep(.958,.994,cos(tex.y*31.42))*.57*distFade);
  }else if(plan<3.5){
   vec2 cp=vec2(fract(tex.x),1.-tex.y);
   vec2 tc=vec2(cp.x,.002+cp.y*.276);
   vec3 paint=textureGrad(uHeritage,tc,dFdx(tex)*vec2(1.,.276),dFdy(tex)*vec2(1.,.276)).rgb;
   color=paint*(illum+.169+night*.457);
  }else if(plan>6.5){
   vec2 p=tex*vec2(1.,7.45);
   float u=abs(fract(p.x)-.5);
   float border=smoothstep(.43,.48,u);
   vec2 relief=vec2((p.x-.5)*1.66-.234*sin(p.y*4.3),fract(p.y)-.5);
   float carved=cos(length(relief)*41.)*.056+.092*cos(atan(relief.x,relief.y)*5.);
   float fade=1.-smoothstep(.61,1.52,length(fwidth(p)*1.69));
   float chips=texture2D(uGrain,wp.xz*.067).r;
   color=tint*(illum+vec3(.13,.067,.034)*night)*(.878+.163*chips+fade*(carved-.148*border));
  }else if(plan>5.5){
   float col=abs(fract(tex.x*.286)-.5);
   float interval=step(.165,tex.y)*(1.-smoothstep(.691,.733,tex.y));
   float pier=smoothstep(.33,.39,col);
   float grid=step(.399,abs(fract(tex.x*2.78)-.5));
   float lock=step(.9,fract(tex.y*11.));
   float fade=1.-smoothstep(.12,1.13,length(fwidth(tex*vec2(2.78,11.))));
   vec3 glass=mix(vec3(.145,.109,.077),vec3(.56,.304,.147),max(grid,lock)*fade+.09);
   vec3 panel=mix(tint,glass,interval*(1.-pier));
   panel=mix(panel,vec3(.106,.246,.212)+.115*step(.34,col),step(.792,tex.y));
   panel=mix(panel,vec3(.585,.539,.491),1.-step(.136,tex.y));
   color=panel*(illum+.075)*(1.-.31*smoothstep(.73,.99,tex.y));
   color+=night*interval*(1.-pier)*vec3(.326,.148,.041)*(.68-.4*grid*fade);
  }else if(plan>4.5){
   vec3 inscription=texture2D(uHeritage,tex).rgb;
   color=inscription*(illum+.222+night*.447);
  }else{
   vec2 cell=abs(fract(tex*vec2(.928,1.361))-.5);
   float bevel=smoothstep(.362,.432,max(cell.x,cell.y));
   float wear=texture2D(uGrain,tex*.06).g;
   color=tint*(illum+night*vec3(.264,.162,.086))*(.774+.204*bevel+.143*wear);
  }
 }
`,Pv=`
 vec2 c=vec2(wp.x+48.-.0371*wp.z,wp.z+.0371*(wp.x+48.));
 float side=abs(c.x);
 float reach=c.y< -151.?52.:c.y<410.?93.:c.y<941.?43.:32.;
 if(side<reach&&c.y> -430.&&c.y<983.){
  float band=1.-smoothstep(5.22,5.35,side);
  float curbstone=1.-smoothstep(.064,.17,abs(side-5.25));
  vec2 grid=c*mix(vec2(1.82,2.87),vec2(.94,1.86),band);
  grid.x+=.5*mod(floor(grid.y),2.)*(1.-band);
  float near=1.-smoothstep(.34,1.48,length(fwidth(grid)));
  float grain=textureLod(uGrain,(floor(grid)+.5)/256.,0.).g;
  vec2 block=abs(fract(grid)-.5);
  float seam=smoothstep(.437,.497,max(block.x,block.y));
  vec3 base=mix(vec3(.507,.467,.411),vec3(.738,.678,.583),band);
  float textureFactor=.787+.21*stone.r+.225*grit.b+near*(.18*(grain-.5)-.245*seam-.327*curbstone);
  vec3 pavingStone=base*textureFactor*illum*shadow;
  float night=1.-uDay+.268*uDusk;
  pavingStone+=night*band*vec3(.063,.031,.009);
  if(uRain>.5)pavingStone=mix(pavingStone*.83,uHaze,.16+.191*(1.-abs(dir.y)));
  col=mix(col,pavingStone,1.-smoothstep(reach-4.,reach,side));
 }
`,Dv=`
 {
  vec2 bell=wp.xz-vec2(31.45,-1.31);
  bool atBell=wp.x>-119.;
  vec2 c=atBell?mat2(.999923,.0124,-.0124,.999923)*bell:wp.xz+vec2(290.56,84.22);
  vec2 ax=abs(c);
  float radius=length(c);
  if(radius<55.){
   float corners=max(ax.x,ax.y);
   float path=atBell?min(ax.x,ax.y):ax.x;
   float bound=atBell?max(corners-21.1,min(path-3.68,radius-25.6)):max(ax.x-30.,ax.y-23.7);
   if(atBell)bound=min(bound,min(path-3.49,corners-21.1));
   float edge=atBell?1.-smoothstep(44.,50.,radius):1.-smoothstep(36.,38.,radius);
   float slab=1.-smoothstep(-.07,.14,bound);
   if(!atBell)slab=max(slab,1.-smoothstep(4.73,4.91,path));
   vec2 grid=c*vec2(1.13,2.24);
   grid.x+=.5*mod(floor(grid.y),2.);
   float near=1.-smoothstep(.36,1.39,length(fwidth(grid)));
   float joint=smoothstep(.443,.491,max(abs(fract(grid.x)-.5),abs(fract(grid.y)-.5)));
   float rough=textureLod(uGrain,(floor(grid)+.5)/256.,0.).r;
   float trim=1.-smoothstep(.18,.24,abs(bound+.36));
   vec3 paint=mix(vec3(.475,.451,.41),vec3(.747,.696,.637),trim)*(.75+.24*stone.g+.16*grit.r+near*(.16*(rough-.5)-.31*joint));
   vec3 lawn=col;
   if(atBell){
    float outer=abs(radius-38.3);
    float border=smoothstep(.06,.3,abs(outer-2.16));
    float shrubs=(1.-smoothstep(2.,2.37,outer))*smoothstep(5.1,5.49,path);
    vec3 grass=vec3(.229,.384,.117)*(.581+.66*stone.g+.24*grit.g);
    vec3 flowers=mix(vec3(.626,.289,.092),vec3(.689,.162,.134),step(.5,fract(path*.155)));
    lawn=mix(grass,flowers*(.31+.66*grit.b+.43*stone.r)*(.71+.29*border),shrubs)*illum*shadow;
   }
   vec3 plaza=mix(lawn,paint*(illum+.144*trim)*shadow,slab);
   float shade=1.-smoothstep(14.,21.,corners);
   plaza*=1.-.46*shade;
   plaza+=(1.-uDay+.38*uDusk)*vec3(.39,.19,.065)*(.16+.49*slab+.23*trim);
   col=mix(col,plaza,edge*(1.-smoothstep(.05,.56,paving)));
  }
 }
`,Pg=`
 // Illuminated terrazzo on the observation deck.
 if(k>29.5&&k<30.5){
  vec2 st=wp.xz-vec2(31.5,-915.);
  vec2 mat=st*vec2(.846,1.19);
  vec2 tileUV=abs(fract(mat)-.5);
  float fine=1.-smoothstep(.18,.98,length(fwidth(mat)));
  float edge=smoothstep(.416,.487,max(tileUV.x,tileUV.y))*fine;
  vec2 u=abs(fract(st/11.4)-.5);
  float line=smoothstep(.47,.498,max(u.x,u.y));
  float hue=textureLod(uGrain,(floor(mat)+.5)/256.,0.).x;
  float ao=smoothstep(.3,4.,abs(abs(st.x)-14.78));
  float glow=(.3+.62*ao)*(1.-uDay+.16*uDusk);
  vec3 stone=vec3(.79,.765,.708)*(.84-.132*edge-.23*line+mix(.12,.212*hue,fine));
  vec3 wet=mix(stone*illum*(.81+.19*ao),uHaze, (.09+uRain*.22)*(1.-abs(dir.y)));
  color=wet+vec3(.253,.282,.34)*glow+vec3(.26,.34,.63)*line*glow;
 }
 // An original, continuous sweep over the Futian axis in blue hour.
 if(uDay<.5&&((k>16.5&&k<17.5)||k<3.5)&&abs(wp.x)<657.&&wp.z> -1024.&&wp.z<615.&&wp.y>36.){
  float p=wp.x*.0075+wp.z*.0014;
  float beat=uTime*.29;
  float flight=.8*sin(p*.69-beat)+.47*sin(p+beat*1.16);
  float band=wp.y*.030-4.38-1.71*flight;
  float distant=smoothstep(380.,1370.,dist);
  float ribbon=smoothstep(.04,.96,.5+.5*cos(band+sin(2.*p+beat)*.81));
  float strip=1.-smoothstep(.031,.225,abs(fract(tex.x*.72)-.5));
  float rhythm=.37+.62*smoothstep(-.84,.45,cos(uTime*.161));
  float coverage=(1.-smoothstep(490.,566.,wp.y))*smoothstep(36.,69.,wp.y);
  vec3 cold=mix(vec3(.05,.254,.92),vec3(.025,.92,.95),smoothstep(-.36,.61,flight));
  vec3 warm=mix(vec3(.89,.164,.056),vec3(1.,.72,.24),smoothstep(-.2,.83,flight));
  vec3 show=mix(cold,warm,smoothstep(.03,.82,sin(beat*.51+.4)));
  float leds=mix(.41+.55*strip,.61,distant)*coverage*rhythm*(.14+.86*ribbon);
  color=color*(1.-.48*leds)+show*leds*.774;
 }
 if(k>28.5&&k<29.5){
  vec2 cell=vec2(tex.x*.816,tex.y*1.062);
  float width=clamp(length(fwidth(cell)),.012,1.);
  vec2 pv=abs(fract(cell)-.5);
  float line=smoothstep(.453-width*.38,.497+width*.38,max(pv.x,pv.y))*(1.-width);
  float wave=sin(wp.z*.028+wp.x*.047-uTime*.44)*.63+.4*cos(wp.y*.235-uTime*.31);
  vec3 tintLED=mix(vec3(.028,.32,.94),vec3(.38,.92,.96),.5+.5*wave);
  float sweep=cos(wp.y*.209+wave*2.+uTime*.35);
  tintLED=mix(tintLED,vec3(.97,.56,.198),smoothstep(.84,1.,sweep));
  vec3 glass=tint*illum*.68+uHaze*.46+uColor*pow(max(.0,dot(R,uSun)),25.)*.5;
  color=mix(glass,tintLED,1.-uDay+.32*uDusk)*(1.-line*.45);
 }
`,Lv=`
 if(uv.y< -174.&&uv.y> -849.){
  float x=abs(uv.x-34.73-(uv.y+727.)*.0123);
  float z=uv.y+707.;
  float axial=1.-smoothstep(88.,90.,x);
  float civic=axial*smoothstep(-133.,-130.,z)*(1.-smoothstep(103.,108.,z));
  float path=(1.-smoothstep(16.,19.,x))*smoothstep(238.,257.,z);
  float s=x+.18;
  float y=z-.41;
  float lod=1.-smoothstep(140.,680.,dist);
  vec2 grout=abs(fract(vec2(s*.73,y*.96))-.5);
  float joint=smoothstep(.429,.492,max(grout.x,grout.y))*lod;
  float dark=step(.84,fract(x/14.1+.16))+.57*step(.886,fract(y/14.1+.07));
  float rim=1.-smoothstep(.36,1.44,abs(x-70.));
  float border=1.-smoothstep(1.64,2.3,abs(x-83.6));
  float mat=.828+.097*stone.r+.078*grit.b-.117*dark-.20*rim-.27*border-.081*joint;
  vec3 terrace=vec3(.758,.746,.681)*mat;
  vec2 grid=fract(vec2(x,y)*.238)-.5;
  float L=1.-smoothstep(.016,.108,length(grid));
  L=mix(.018,L,1.-smoothstep(.09,.28,length(fwidth(vec2(x,y)*.238))));
  vec3 lamps=(vec3(.27,.81,1.)*rim*.71+vec3(1.,.69,.28)*L)*(.38*uDusk+1.-uDay);
  col=mix(col,terrace*illum*shadow+lamps*(.35+.75*lod),max(civic,path));
 }
`,Wc=`
  if(k>29.5&&k<30.5){
   vec2 p=(tex-6.52)*vec2(-1.,1.)/5.37;
   float r=length(p),aa=clamp(fwidth(r)*.81,.008,.057);
   float dark=1.-uDay+.32*uDusk;
   vec3 clockFace=vec3(.974,.911,.771)*(.72+.52*illum+dark*.26);
   float a=atan(p.x,p.y);
   float tick=abs(fract(a*1.90986+.5)-.5);
   float marks=(1.-smoothstep(.04,.04+aa,tick))*smoothstep(.725,.762,r);
   float time=mix(20.43,14.62,uDay)+3.73*uDusk+uTime/3600.;
   vec2 rot=vec2(time*.523599,time*6.283185);
   vec2 across=abs(p.x*cos(rot)-p.y*sin(rot));
   vec2 along=p.x*sin(rot)+p.y*cos(rot);
   vec2 hands=(1.-smoothstep(vec2(.037,.024),vec2(.037,.024)+aa,across))*step(vec2(-.06),along)*step(along,vec2(.56,.797));
   marks=max(max(marks,max(hands.x,hands.y)),1.-smoothstep(.041,.09,r));
   clockFace=mix(clockFace,vec3(.095,.079,.063),marks*(1.-smoothstep(.063,.125,aa)));
   clockFace=mix(clockFace,vec3(.18,.134,.084),smoothstep(.88,.89+aa,r));
   vec3 frame=vec3(.876,.81,.703)*illum+vec3(.65,.37,.108)*dark;
   color=mix(clockFace,frame,smoothstep(.95,.96+aa,r));
  }
`,Dg=`
  if(wp.x< -894.&&wp.x> -1258.&&abs(wp.z)<590.&&wp.y<81.){
   if(k>13.5&&k<14.5){
    vec2 grid=tex*vec2(.365,.251);
    vec2 pane=abs(fract(grid)-.5);
    float farWall=smoothstep(.24,.82,length(fwidth(grid)));
    vec2 edge=pane*vec2(1.17,1.);
    float shell=max(edge.x,edge.y);
    float windowMask=1.-smoothstep(.29,.311,shell);
    float bevel=smoothstep(.299,.317,shell)*(1.-smoothstep(.341,.362,shell));
    vec2 bricks=tex*vec2(.732,1.756);
    bricks.x+=.5*mod(floor(bricks.y),2.);
    float grain=texture2D(uGrain,tex*.036).r;
    float block=textureLod(uGrain,(floor(bricks)+.5)/256.,0.).r;
    float groove=expansionJoint(bricks);
    float line=1.-smoothstep(.004,.027,abs(fract(grid.y)-.155));
    vec3 mineral=tint*(1.01+.094*block+.114*grain-.26*groove-.22*bevel+.089*line)*(.06+illum);
    vec2 cell=floor(grid);
    vec2 row=textureLod(uGrain,(cell+.5)/256.,0.).rg;
    float brass=1.-smoothstep(.011,.025,min(pane.x,abs(fract(grid.y)-.65)));
    float reflection=.171+.28*smoothstep(-.27,.58,R.y);
    vec3 sky=mix(vec3(.164,.196,.211),uHaze*(reflection+.129),row.x*.67+.13);
    vec3 glass=sky*(.12+.98*uDay)*(.71+.29*row.y)+vec3(.57,.29,.13)*step(.654,row.x)*(1.-uDay);
    glass=mix(glass,vec3(.767,.678,.521)*(.24+.853*illum),brass);
    color=mix(mineral,glass,windowMask);
    color=mix(color,mineral*.68,farWall);
   }
   if(k>9.5&&k<10.5&&plan>.5&&plan<1.5&&N.y<.67){
    vec2 joints=tex*vec2(.682,1.842);
    joints.x+=.5*mod(floor(joints.y),2.);
    float pitting=texture2D(uGrain,tex*.039).r;
    float g=textureLod(uGrain,(floor(joints)+.5)/256.,0.).g;
    color=(color+.034*tint*uDay)*(.94+.147*pitting+.087*g-.147*expansionJoint(joints));
   }
   if(k>22.5&&k<23.5&&plan>.5&&plan<1.5){
    float rib=uDay*(1.-smoothstep(.15,.35,length(fwidth(tex))));
    float gold=1.-uDay+.34*uDusk;
    float grooves=.906+.108*cos(tex.x*20.6);
    float g=texture2D(uGrain,tex*.027).r;
    color=tint*(illum+.117+.099*gold)*(.966+.116*g)*mix(.955,grooves,rib);
    color+=vec3(.277,.148,.067)*gold*(.82+.18*cos(1.184*tex.x));
   }
  }
  if(wp.x< -762.&&wp.x> -1044.&&wp.z> -432.&&wp.z<471.&&k>9.5&&k<10.5&&wp.y<3.34){
   if(N.y>.97&&abs(wp.y-3.3125)<.012){
    vec2 stonesUV=wp.xz*vec2(.84,1.36);
    float joints=expansionJoint(stonesUV);
    float wideJoint=expansionJoint(stonesUV*.125);
    float speckle=texture2D(uGrain,stonesUV*.044).g-.5;
    float slab=textureLod(uGrain,(floor(stonesUV+.5)+.5)/256.,0.).r;
    color*=.964+.089*slab+.116*speckle-.24*joints-.39*wideJoint;
    vec2 edgeDistance=vec2(tex.x-1.32,mod(tex.y+9.48,20.)-10.);
    float pool=exp(-dot(edgeDistance,edgeDistance)*.023);
    float spots=exp(-abs(tex.x)*.32)*.25;
    color+=vec3(.688,.412,.173)*(.62*pool+spots+.081)*(1.-uDay+.21*uDusk);
   }else if(tint.g>1.15*tint.r&&tint.g>1.4*tint.b){
    vec2 coord=wp.xz+wp.yy;
    vec3 foliage=texture2D(uGrain,coord*.024).rgb;
    vec3 leaves=mix(vec3(.07,.191,.063),vec3(.448,.524,.129),foliage.r*foliage.g);
    float bed=.6+.31*sin(.68*wp.z+wp.y*2.)+.23*sin(.24*wp.z-.44*wp.x);
    vec3 flowers=mix(vec3(.804,.057,.066),vec3(1.,.63,.203),foliage.b);
    color=mix(leaves,flowers,smoothstep(.96,1.26,bed+.438*foliage.b))*(.75*illum+.073);
    color+=vec3(.274,.123,.068)*(1.-uDay);
   }
  }
  if(k>9.5&&k<10.5&&wp.y>.51&&wp.y<.596&&N.y>.9){
   vec2 q=wp.xz+vec2(64.6,140.2);
   float radius=length(q);
   if(radius<22.61){
    float t=atan(q.y,q.x);
    vec2 seed=texture2D(uGrain,wp.xz*.027).rb;
    float ripple=sin(7.*t+radius*.36);
    float petals=smoothstep(-.1,.1,cos(radius*.763+1.61*ripple)+1.27*(seed.g-.5));
    vec3 bloom=mix(vec3(.465,.045,.105),vec3(.936,.522,.652),seed.g);
    vec3 grass=mix(vec3(.09,.185,.047),vec3(.275,.401,.122),seed.r);
    grass=mix(grass,vec3(.73,.792,.249),smoothstep(.83,.99,ripple)*.52);
    vec3 ground=mix(grass,bloom,petals*smoothstep(.23,.34,seed.r));
    float rim=1.-smoothstep(.15,.38,abs(radius-18.));
    ground=mix(ground,vec3(.885,.802,.379),rim);
    if(radius>19.)ground=grass;
    color=ground*(.78*illum+.08+.32*(1.-uDay))*(.78+.38*seed.r);
   }
  }
  if(k>9.5&&k<10.5&&wp.y>7.891&&wp.y<7.97&&N.y>.9){
    vec2 q=wp.xz+vec2(69.3,127.7);
    float r=length(q);
    if(r<63.81&&r>53.81){
     vec2 a=vec2(atan(q.x,q.y)*77.35,r*1.34);
     float seam=expansionJoint(a);
     vec2 v=abs(fract(a)-.5);
     float ring=smoothstep(.0,.21,min(abs(r-61.9),abs(r-55.69)));
     color*=mix(vec3(.672,.528,.415),vec3(.95,.97,1.),ring)*(.963-.26*seam);
     color+=vec3(.653,.687,.766)*(.133+.035*cos(a.x*.52))*(1.-uDay+.12*uDusk);
     color+=vec3(.14,.113,.089)*(1.-ring)*(.38+.12*v.x);
    }
  }
  if(k>11.5&&k<12.5&&length(wp.xz-vec2(17.,-37.))<5.18){
   vec3 rr=normalize(wp-vec3(17.,wp.y-.001,-37.));
   rr=reflect(dir,normalize(rr+N*.115));
   vec3 env=uGlass>.5?neighbourhood(wp,rr,.386):clouds(rr);
   float tread=fract(wp.y*.912+atan(rr.x,rr.z)*.286);
   vec3 sheen=vec3(.463,.652,.68)*(.872+.151*tread);
   vec3 pane=mix(sheen,env,.318+.102*abs(dot(-dir,N)))+vec3(.171,.165,.146)*(.88*uDusk+1.-uDay);
   color=mix(pane,color,smoothstep(.79,.95,N.y));
  }
  if(k>19.5&&k<20.5){
   vec2 room=vec2(.58*tex.x,.254*wp.y);
   vec2 grid=abs(fract(room)-.5);
   float pattern=1.-smoothstep(.15,.48,grid.y);
   float office=textureLod(uGrain,(floor(room)+.5)/256.,0.).g;
   float sharp=1.-smoothstep(.21,1.,length(fwidth(room)));
   vec3 reflected=uGlass>.5?neighbourhood(wp,R,.545):clouds(R);
   vec3 finish=reflected*vec3(1.,.754,.39)*.79;
   float gold=.34+.066*office+.081*pattern*sharp;
   color=mix(color,finish,gold*uDay);
   color*=1.-sharp*(.22*smoothstep(.387,.489,grid.y)+.18*smoothstep(.442,.483,grid.x));
   color+=vec3(.55,.28,.15)*sharp*step(.72,office)*pattern*(1.-uDay);
  }
  if(k>28.5&&k<29.5){
   vec2 coord=tex*vec2(.0078125,.015625);
   float el=(coord.y-.5)*PI,az=coord.x*PI*2.;
   vec3 axis=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));
   vec2 pane=tex*.625;
   vec2 cell=abs(fract(pane)-.5);
   float distant=smoothstep(.31,.9,length(fwidth(pane)));
   float coverage=clamp(.34*length(fwidth(pane)),.019,.125);
   float crossbar=mix(smoothstep(.46-coverage,.46+coverage,max(cell.x,cell.y)),.097,distant);
   vec2 chart=vec2(1.27-coord.x,clamp(.5-.5*coord.y,.002,.498));
   float map=texture2D(uGrain,chart).a;
   float land=smoothstep(.31,.67,map);
   vec3 n=normalize(mix(N,axis,.85));
   vec3 rr=reflect(dir,n);
   vec3 env=clouds(rr)*vec3(.51,.79,.92);
   if(uGlass>.5)env=mix(env,neighbourhood(wp,rr,.84),.34);
   vec3 globe=mix(vec3(.049,.193,.294),vec3(.201,.489,.301),land);
   float glow=.32*uDusk+1.-uDay;
   vec3 enamel=globe*(.31+.29*illum+glow*.68)+env*.32;
   enamel+=vec3(1.,.835,.71)*pow(max(0.,dot(rr,uSun)),161.)*uDay;
   color=mix(enamel,vec3(.77,.832,.798)*(illum+.51*glow),crossbar);
  }
  ${Wc}
`,Uv=`
    if(wp.x>-174.&&wp.x<92.&&wp.z>-212.&&wp.z<38.&&paving<.93&&park<.8){
     vec2 q=wp.xz-vec2(17.,-37.);
     float r=length(q);
     float approach=1.-smoothstep(49.,53.,r);
     vec2 sq=wp.xz+vec2(69.3,127.7);
     float distToWalk=abs(length(sq)-59.);
     float urban=max(approach,1.-smoothstep(24.,39.,distToWalk));
     vec2 joint=mat2(.882,.471,-.471,.882)*q;
     float groove=expansionJoint(joint*vec2(.6,1.19));
     vec3 base=vec3(.504,.49,.455)+.115*(stone.r-.5)+.125*(grit.r-.5);
     float broad=expansionJoint(joint*vec2(.0844,.119));
     base*=.97-.119*groove-.201*broad;
     float radius=abs(r-40.);
     float arc=1.-smoothstep(.386,.533,radius);
     base=mix(base,vec3(.264,.276,.267),arc);
     base*=.74+.26*smoothstep(4.,6.,distToWalk);
     albedo=mix(albedo,base,urban*(1.-park)*(1.-paving)*.918);
     if(r>29.85&&r<48.6)albedo*=.98-.11*(1.-smoothstep(.43,.57,abs(r-33.5)));
    }
`,Lg=Wc+`
 if(k>30.5&&plan>6.5){
  vec2 cell=tex*vec2(3.9,10.24);
  cell.x+=mod(floor(cell.y),2.)*.5;
  float detail=1.-smoothstep(.34,1.03,length(fwidth(cell)));
  vec2 line=abs(fract(cell)-.5);
  vec2 mortar=smoothstep(vec2(.437,.394),vec2(.478,.482),line);
  float brick=textureLod(uGrain,(floor(cell)+.5)/256.,0.).g;
  float rough=texture2D(uGrain,tex*.262).r;
  float night=1.-uDay+.39*uDusk;
  vec3 tile=tint*(.766+brick*.292+rough*.13);
  tile=mix(tile,vec3(.79,.66,.563),.51*detail*max(mortar.x,mortar.y));
  color=tile*(illum+vec3(.562,.242,.114)*night);
 }
`;function Iv(n,t,e,i){if(i||t.uDay.value===0)return;const r=1792,s=new Mo(r,r,zi);s.minFilter=s.magFilter=ve;const a=new Un(r,r,{depthBuffer:!0,depthTexture:s,generateMipmaps:!1,format:Ms,minFilter:ve,magFilter:ve}),o=new xo(-2620,2620,2260,-2260,50,9800),l=new F(0,190,0);o.position.copy(t.uSun.value).multiplyScalar(4950).add(l),o.lookAt(l),o.updateMatrixWorld(!0),t.uSunVP.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);const c=new J0,u=new go({side:Ye,colorWrite:!1});c.add(e),c.overrideMaterial=u;const h=[];for(const f of e.children){if(!(f instanceof De))continue;const d=f.geometry,m=d.userData.casters;typeof m=="number"&&(d.setDrawRange(0,m),h.push(d))}try{n.setRenderTarget(a),n.clear(),n.render(c,o)}finally{for(const f of h)f.setDrawRange(0,1/0);n.setRenderTarget(null),c.remove(e),u.dispose()}return t.uOcclusion.value=s,t.uTexel.value=1/r,a}const Ug=`
uniform mat4 uSunVP;
uniform sampler2D uOcclusion;
uniform float uTexel;
float exposureAt(vec3 pos, float slope) {
 if(uTexel<=0.)return 1.;
 vec3 q=(uSunVP*vec4(pos,1.)).xyz*.5+.5;
 if(max(abs(q.x-.5),abs(q.y-.5))>.498)return 1.;
 float z=q.z-(.000117+.00034*slope);
 float softness=.000076+.00019*slope;
 vec2 f=fract(q.xy/uTexel-.5);
 vec2 a=q.xy-f*uTexel;
 float p0=smoothstep(z-softness,z+softness,texture2D(uOcclusion,a).r);
 float p1=smoothstep(z-softness,z+softness,texture2D(uOcclusion,a+vec2(uTexel,0.)).r);
 float p2=smoothstep(z-softness,z+softness,texture2D(uOcclusion,a+vec2(0.,uTexel)).r);
 float p3=smoothstep(z-softness,z+softness,texture2D(uOcclusion,a+vec2(uTexel)).r);
 return mix(mix(p0,p1,f.x),mix(p2,p3,f.x),f.y);
}
`,Ig=""+new URL("sky-BrWdzWdZ.webp",import.meta.url).href,Ng=`
uniform sampler2D uUrban;
vec3 urbanTile(vec2 st,vec2 offset,vec2 rect){
 return textureGrad(uUrban,offset+fract(st)*rect,dFdx(st)*rect,dFdy(st)*rect).rgb;
}
vec3 midrise(float k,vec2 face,vec3 N,vec3 R,vec3 light,vec3 paint,float direct){
 bool industrial=k>27.5,school=k>25.5&&!industrial;
 vec2 dim=industrial?vec2(17.2,12.):school?vec2(15.,10.15):vec2(15.,13.6);
 vec2 st=vec2(face.x,-face.y)/dim;
 vec2 offset=industrial?vec2(.507,.511):school?vec2(.508,.015):vec2(.01,.014);
 vec2 rect=industrial?vec2(.484,.48):school?vec2(.484,.411):vec2(.48,.452);
 if(industrial&&face.y>12.){
  st.y=-(face.y-12.)/6.;
  rect.y=.248;
 }
 vec3 sheet=urbanTile(st,offset,rect);
 float loc=1.-smoothstep(.42,.94,length(fwidth(st)));
 float window=(1.-smoothstep(.28,.58,sheet.g))*smoothstep(.0,.057,sheet.b-sheet.r+.047)*loc;
 vec3 c=sheet*light*(.58*paint+.47);
 c*=.95+.11*textureLod(uGrain,(floor(st)+1.5)/256.,0.).r;
 vec3 fake=mix(vec3(.04,.087,.12),uHaze*.82,smoothstep(-.37,.64,R.y));
 vec2 room=st*vec2(3.,industrial?2.:3.);
 vec3 variation=textureLod(uGrain,(floor(room)+.5+floor(N.xz*106.))/256.,0.).rgb;
 float pane=window*(.54-.19*float(industrial));
 float glint=pow(max(.0,dot(R,uSun)),65.)*direct;
 vec3 sky=fake*(.52+.27*variation.b)+sheet*.38+uColor*.83*glint;
 vec3 warm=vec3(1.,.67,.37)*(.73+.22*variation.g);
 vec3 cool=vec3(.72,.82,.92)*(.58+.25*variation.b);
 float lamps=(1.-uDay+.18*uDusk)*step(industrial?.84:school?.77:.43,variation.r);
 float detail=.11+.89*smoothstep(.113,.392,sheet.g);
 float slats=1.-.42*step(.66,variation.g)*(1.-smoothstep(.24,.87,fract(room).x));
 return mix(c,sky,pane)+window*mix(warm,cool,school?.85:.18)*lamps*slats*detail;
}
vec3 lobby(vec3 base,vec2 uv,float plan,float dist,vec3 R,vec3 light){
 bool street=plan<5.5;
 float h=street?4.36:5.53;
 float a=1.-smoothstep(h-.13,h+.13,uv.y);
 float near=1.-smoothstep(225.,690.,dist);
 float x=uv.x/(street?13.4:16.35);
 vec2 st=vec2(x,clamp(1.-uv.y/h,.007,.994));
 vec3 src=urbanTile(st,street?vec2(.006,.556):vec2(.006,.014),street?vec2(.484,.438):vec2(.487,.144));
 vec3 variation=textureLod(uGrain,vec2(floor(x*3.)+.5,153.5)/256.,0.).rgb;
 vec3 ref=mix(vec3(.045,.101,.147),uHaze*.82,smoothstep(-.39,.51,R.y));
 float pane=smoothstep(street?.27:.06,street?.34:.11,st.y);
 float night=(1.-uDay)+.37*uDusk;
 float grey=dot(src,vec3(.27,.59,.14));
 src=mix(vec3(grey),src,street?mix(.33,.78,pane):.78);
 if(street&&st.y<.28){
  vec3 sign=mix(vec3(.55,.204,.12),vec3(.076,.25,.32),smoothstep(.23,.78,variation.b));
  src=mix(src,sign*(.55+.86*grey),.74*(1.-smoothstep(.24,.28,st.y)));
 }
 vec3 color=src*(.46+.65*light)*(.86+.20*variation.r);
 color*=mix(vec3(.86,.88,.89),vec3(1.03,1.,.96),variation.g);
 color=mix(color,ref,.125*pane);
 color+=src*vec3(.95,.81,.61)*night*(.14+.60*pane)*(.71+variation.r*.40);
 color*=.74+.26*smoothstep(.0,.44,uv.y);
 return mix(base,color,a*near);
}
`,Fg=""+new URL("urban-DtZNHWY5.webp",import.meta.url).href,Og=""+new URL("facade-DjpDzupe.webp",import.meta.url).href,zg=""+new URL("close-COcFYK7M.webp",import.meta.url).href,Bg=""+new URL("surface-COXSIP7N.webp",import.meta.url).href,kg=""+new URL("tree-B1rycDhQ.webp",import.meta.url).href,Tn=new Tg;async function Gg(n,t=""){const e={loadAsync:d=>Tn.get(d,!0)},i=[Tn.get(Ig),Ag(n,e),Tn.get(Og),Tn.get(Bg),Tn.get(Fg),Tn.get(kg).catch(()=>{}),Promise.resolve(nr(t)?k1(t):void 0),Tn.get(zg).catch(()=>{}),Promise.resolve(io.has(t)?Tn.get(Rg).catch(()=>{}):void 0)],[r,s,a,o,l,c,u,h,f]=await Promise.all(i).catch(async d=>{var m;for(const v of await Promise.allSettled(i))v.status==="fulfilled"&&((m=v.value)==null||m.dispose());throw d});return h&&(h.flipY=!1,h.anisotropy=4),c&&(c.flipY=!1,c.premultiplyAlpha=!0),r.wrapS=Oi,s.flipY=!1,a.flipY=!1,a.anisotropy=2,o.flipY=!1,o.anisotropy=2,l.flipY=!1,l.anisotropy=2,u&&(u.flipY=!1,u.anisotropy=2),f&&(f.flipY=!1,f.anisotropy=2),{sky:r,earth:s,facade:a,urban:l,leaf:c,extra:o,heritage:u,detail:h,legacy:f}}function Hg(n,t,e,i="",r=0,s=!1){const a=e==="shower",o=e==="calm"?0:e==="breeze"?1:3,l=n==="dawn",c=n==="golden",u=n==="blue",h=(l?new F(.955,.109,-.276):c?new F(-.89,.147,.435):u?new F(-.77,.125,.46):new F(-.65,.62,.435)).normalize();i==="luoyang"&&n==="day"&&h.set(.742,.52,.419).normalize();const f=Mg(h,r,s&&n==="day"&&!a),d=l?[.868,.829,.818]:c?[1,.735,.558]:u?[.146,.223,.402]:[.765,.841,.894],m=l?[1.278,.929,.727]:c?[1.32,.887,.58]:u?[.29,.4,.72]:[1.11,1.043,.93];return{uDawn:{value:new F(l?1:0,76,76)},uRain:{value:a?1:0},uFlow:{value:o},uCloudTurn:{value:_g(i)},uArc:{value:f.u},uElevation:{value:f.v},uSun:{value:h},uDay:{value:u?0:1},uDusk:{value:l?.46:c?1:0},uColor:{value:new F().fromArray(m).multiplyScalar(a?.54:1)},uHaze:{value:new F().fromArray(d).lerp(new F(.42,.52,.561),a?u?.12:.52:0)},uMicro:{value:t.detail??t.extra},uNearDetail:{value:t.detail?1:0},uLegacy:{value:t.legacy??t.urban},uHeritage:{value:t.heritage??t.urban},uSurface:{value:t.extra},uSky:{value:t.sky},uEarth:{value:t.earth},uGrain:{value:B1()},uUrban:{value:t.urban},uAtlas:{value:t.facade},uTime:{value:0},uProbe:{value:null},uCenter:{value:new F},uGlass:{value:0},uSunVP:{value:new jt},uTexel:{value:0},uOcclusion:{value:t.sky}}}const Xc=`
uniform sampler2D uSurface,uMicro;
uniform float uNearDetail;
// Mirror the atlas at each repeat to hide the abrupt scan boundary.
vec3 detailTexel(vec2 p,vec2 quadrant){
 vec2 uv=(.014+.972*abs(fract(.5*p)*2.-1.)+quadrant)*.5;
 vec2 dx=dFdx(p),dy=dFdy(p);
 return textureGrad(uMicro,uv,clamp(dx*.424,vec2(-.038),vec2(.038)),clamp(dy*.424,vec2(-.038),vec2(.038))).rgb;
}
float expansionJoint(vec2 uv){
 vec2 edge=abs(fract(uv)-.5);
 vec2 aa=.5*fwidth(uv)+.0012;
 vec2 cut=1.-smoothstep(vec2(.0015),aa+.0034,edge);
 return max(cut.x*(1.-smoothstep(.0,.012,aa.x)),cut.y*(1.-smoothstep(.0,.012,aa.y)));
}
vec3 materialSample(vec2 p,vec2 quadrant){
 vec2 uv=(.016+.968*fract(p)+quadrant)*.5;
 return textureGrad(uSurface,uv,dFdx(p)*.473,dFdy(p)*.473).rgb;
}`,Ao=`
uniform sampler2D uSky,uGrain;
uniform vec3 uSun,uHaze,uColor;
uniform float uTime,uDay,uDusk,uRain,uFlow,uCloudTurn;
const float PI = 3.14159265;
${Sg}
vec3 lowSky(vec3 ray){
 float light=pow(max(dot(ray,uSun),0.),5.);
 if(uDawn.x>.5)return mix(vec3(.839,.752,.766),vec3(.999,.848,.754),light);
 return mix(vec3(.977,.693,.526),vec3(1.,.827,.578),light);
}
vec3 clouds(vec3 v){
 float yaw=atan(v.x,-v.z)*.159155+.46;
 float h=clamp(v.y,0.,1.);
 vec2 skyUV=vec2(fract(yaw+uCloudTurn+uTime*.00009*uFlow),.428+asin(h)*.31831);
 vec3 base=textureLod(uSky,skyUV,0.).rgb;
 float border=min(skyUV.x,1.-skyUV.x);
 if(border<.032)base=mix(base,textureLod(uSky,vec2(1.-skyUV.x,skyUV.y),0.).rgb,.5*(1.-smoothstep(.0,.032,border)));
 float cosTheta=max(0.,dot(v,uSun));
 vec3 sky=base*mix(vec3(.09,.18,.36),vec3(1.),uDay);
 vec3 warm=base*vec3(.84,.66,.73)+vec3(.29,.109,.01)*pow(1.-h,3.);
 sky=mix(sky,warm,uDusk);
 if(uDawn.x>.5){
  float pink=pow(1.-h,3.1);
  sky=mix(sky,base*vec3(.716,.837,.985)+pink*vec3(.24,.061,.105),.68);
  sky+=vec3(.285,.126,.035)*pink*pow(cosTheta,4.);
 }
 sky=mix(uHaze,sky,smoothstep(-.028,.125,v.y));
 sky+=uDusk*pow(cosTheta,9.)*vec3(.32,.14,.003);
 sky+=vec3(.14,.043,.085)*(1.-uDay)*pow(1.-h,5.);
 float halo=pow(cosTheta,12.)*.089+pow(cosTheta,140.)*.195+pow(cosTheta,1700.)*.34;
 sky+=halo*mix(vec3(.4,.52,.84),vec3(1.,.85,.53),uDay);
 if(uDawn.x>.5||uDusk>.7){
  sky*=uDawn.x>.5?vec3(.986,.942,1.03):vec3(1.,.968,.963);
  vec3 knee=uDawn.x>.5?vec3(.807,.734,.765):vec3(.772,.697,.673);
  vec3 bright=max(sky-knee,vec3(0.));
  vec3 room=vec3(1.,.956,.998)-knee;
  sky=min(sky,knee)+room*bright/(bright+room);
  sky=mix(lowSky(v),sky,smoothstep(.004,.167,v.y));
  sky+=pow(cosTheta,115.)*vec3(.077,.032,.009);
  sky+=pow(cosTheta,1480.)*vec3(.09,.053,.053);
 }
 sky=mix(sky,mix(vec3(.916,.96,1.),vec3(1.,1.,.94),uDay),smoothstep(.99988,.99994,cosTheta));
 if(uRain>.5){
  float conf=dot(base,vec3(.21,.64,.15));
  vec3 cloud=mix(vec3(.065,.105,.17),vec3(.48,.539,.588),uDay)*(.44+.64*conf);
  sky=mix(uHaze,cloud+.025*sky,smoothstep(-.017,.28,h));
 }
 return sky;
}
vec3 aerial(vec3 col,vec3 dir,float dist){
 float dens=dist*(.000168+uDusk*.000023+uRain*.000391);
 float f=min(1.,1.-exp(-dens*(.66+dens*.82))+.32*smoothstep(2500.,5150.,dist));
 float facing=pow(max(dot(dir,uSun),.0),6.);
 vec3 mist=uHaze+facing*uColor*vec3(.17,.12,.076)*(1.-.75*uRain);
 if(uDusk>.1&&uRain<.5)mist=lowSky(dir);
 vec3 c=mix(col,mist,clamp(f,0.,1.));
 if(uDawn.x>.5)c=sunriseMist(c,dir,dist,facing);
 c=mix(c,1.045*c-.024,.84);
 return c;
}`;function Vg(n){const t=new De(new yo(5600,40,20),new Ke({uniforms:n,depthWrite:!1,side:Ce,vertexShader:"varying vec3 dir;void main(){dir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}",fragmentShader:Ao+"varying vec3 dir;void main(){gl_FragColor=vec4(clouds(normalize(dir)),1.);}"}));return t.frustumCulled=!1,t.renderOrder=100,t}function Wg(n,t=""){return bg({side:Ye,uniforms:n,vertexShader:yg+`
 attribute vec4 surface;
 varying vec3 wp,norm,tint;
 varying vec2 tex;
 varying float k,plan;
 void main(){
  mat4 local=modelMatrix;
  wp=(local*vec4(position,1.)).xyz;
  vClear=cloudLight(wp);
  norm=mat3(local)*normal;
  tex=uv*length(modelMatrix[0].xyz);tint=surface.xyz/255.;plan=floor(surface.w/32.);k=surface.w-plan*32.;
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`,fragmentShader:Ao+Ug+Xc+j1+Ng+(io.has(t)?mg:"")+(nr(t)?"uniform sampler2D uHeritage;":"")+`
 uniform sampler2D uAtlas;
 varying float vClear;
 uniform samplerCube uProbe;
 uniform vec3 uCenter;
 uniform float uGlass;
 vec3 neighbourhood(vec3 pos,vec3 ray,float roughness){
  vec3 shift=pos-uCenter;
  vec3 r=ray+vec3(.36,1.,.36)*shift/max(445.,length(shift.xz)*1.23);
  return textureLod(uProbe,r,roughness).rgb;
 }
 varying vec3 wp,norm,tint;
 varying vec2 tex;
 varying float k,plan;
 void main(){
  vec3 dir=wp-cameraPosition;
  float dist=length(dir);dir/=max(.01,dist);
  vec3 N=normalize(norm);
  float ndl=max(.0,dot(N,uSun));
  float height=smoothstep(-14.,170.,wp.y);
  float direct=ndl>0.001?exposureAt(wp+N*.78,1.-ndl):0.;
  float skylight=.68+.29*height+.09*max(N.y,0.);
  vec3 ambient=mix(vec3(.107,.152,.278),vec3(.409,.514,.658),uDay);
  ambient*=mix(vec3(1.),vec3(1.03,.91,.94),uDusk);
  vec3 illum=ambient*skylight+uColor*(ndl*direct*vClear*.987+.042);
  vec3 color=tint*illum;
  vec3 R=reflect(dir,N);
  if(k<9.5){
   bool office=k<3.5;
   bool roof=k>8.5;
   float index=k>7.5?(roof?8.:5.):floor(k+.5);
   vec2 tile=vec2(mod(index,3.),floor(index/3.));
   float scale=office?(index==1.?33.:28.):roof?37.:index==5.?25.:21.7;
   vec2 st=vec2(tex.x,-tex.y)/scale;
   vec3 sheet=textureGrad(uAtlas,(tile+.012+.976*fract(st))/3.,dFdx(st)*.324,dFdy(st)*.324).rgb;
   vec3 balance=office?vec3(1.31,1.05,.97):vec3(1.05);
   vec3 base=sheet*balance*(office?tint*1.18+.43:tint*1.1+.22);
   color=base*illum;
   if(roof){
    vec3 mech=materialSample(vec2(tex.x*.027,-tex.y*.027),vec2(1.));
    color=mix(color,mech*(.38+.84*tint)*illum,.87*(1.-smoothstep(480.,1350.,dist)));
   }
   if(!roof){
    float fres=pow(1.-min(1.,abs(dot(dir,N))),3.);
    float win=1.-smoothstep(.25,.72,sheet.g);
    // Work in the photographed bay and floor spacing. Split the texture
    // into rooms before choosing blinds and lamp colour.
    vec2 interval=index<.5?vec2(9.,8.):index<1.5?vec2(15.,8.1):index<2.5?vec2(6.,8.):index<3.5?vec2(7.,7.77):index<4.5?vec2(4.,7.18):index<5.5?vec2(4.,7.36):vec2(5.,6.68);
    vec2 rooms=st*interval+vec2(.02,index>3.5?.035:.04);
    vec2 cell=floor(rooms)+floor(N.xz*121.);
    vec3 rand=textureLod(uGrain,(cell+.5)/256.,0.).rgb;
    float sky=smoothstep(-.30,.56,R.y+wp.y*.00114);
    vec3 low=mix(vec3(.022,.051,.133),vec3(.055,.119,.165),uDay);
    vec3 high=mix(uHaze,vec3(.25,.514,.769),.56*uDay);
    vec3 reflected=mix(low,high,sky)*(.60+.62*sheet.g);
    float mask=office?.26+.28*win:.26*win;
    if(office&&uGlass>.5&&dist<1450.){
     vec3 env=neighbourhood(wp,R+vec3(rand.r-.5,rand.b-.5,0.)*.009,.73);
     float strength=(1.-smoothstep(440.,1450.,dist))*(.53+.18*win);
     reflected=mix(reflected,env*vec3(.79,.93,1.01)*(.62+.52*sheet.g),strength);
     mask+=strength*win*(.22+.09*fres);
    }
    float blinds=smoothstep(.29,.65,rand.g)*.17;
    float edginess=1.-smoothstep(.31,1.,length(fwidth(rooms)));
    reflected*=1.-blinds*win*edginess;
    vec3 glass=reflected*(.85+.32*fres)+color*.33;
    float glint=pow(max(.0,dot(R,uSun)),122.);
    glass+=uColor*glint*1.49*direct;
    color=mix(color,glass,mask);
    float shine=smoothstep(.987,1.,max(dot(R,uSun),.0));
    color+=shine*uColor*.17;
    float lamp=1.-uDay+.27*uDusk;
    if(lamp>.0){
     float lod=max(length(dFdx(rooms)),length(dFdy(rooms)));
     float coverage=smoothstep(.38,1.45,lod);
     float floorSeed=textureLod(uGrain,vec2(.387,(cell.y+.5)/256.),0.).b;
     float useRoom=step((office?.73:.81)+.39*(floorSeed-.5),rand.r);
     vec2 uv=abs(fract(rooms)-.5);
     float pane=(1.-smoothstep(.416,.49,uv.x))*(1.-smoothstep(.345,.452,uv.y));
     float transmission=smoothstep(.095,.38,sheet.g)*(1.-smoothstep(.43,.66,sheet.r));
     float frame=1.-smoothstep(.6,.93,sheet.r);
     float highlight=mix(.16,.97,transmission)*frame;
     if(!office)highlight*=.19+.81*smoothstep(.0,.175,sheet.b-sheet.r+.13);
     float curtain=1.-.65*smoothstep(.53,.66,rand.b)*(1.-smoothstep(.26,.75,fract(rooms).x));
     float mullion=office?.58+.42*smoothstep(.012,.04,uv.x):1.;
     vec3 lit=mix(vec3(1.,.53,.24),office?vec3(.69,.87,1.):vec3(1.,.84,.53),step(office?.43:.77,rand.g));
     float area=useRoom*(.46+rand.b*.57)*(.055+.945*pane)*highlight*curtain*mullion;
     float band=mix(.56,1.16,smoothstep(.1,.6,textureLod(uGrain,vec2(.721,(rooms.y+.5)/256.),1.).b));
     vec3 interior=mix(lit*area,vec3(.13,.103,.079)*(office?1.:.64)*band,coverage);
     color+=interior*(.40+.56*win)*lamp;
     if(office)color+=uColor*height*pow(1.-abs(dot(dir,N)),4.)*.095*lamp;
    }
   }
  }
  if(N.y>.99&&k>8.5&&k<10.5&&dist<68.&&uNearDetail>.5){
   vec2 loc=mat2(.97,.243,-.243,.97)*wp.xz;
   vec3 mineral=detailTexel(loc*.413,vec2(1.,0.));
   float nearSurface=1.-smoothstep(18.,67.,dist);
   float grain=texture2D(uGrain,loc*.063).r-.5;
   float seams=expansionJoint(wp.xz*vec2(.39,.407));
   float stamp=textureLod(uGrain,(floor(wp.xz*vec2(.39,.407)+.5)+.5)/256.,0.).r;
   float rough=.96+.12*grain+.086*stamp-.44*seams;
   vec3 micro=mix(color,color*vec3(.97,.98,1.)*(.1+1.29*mineral),.91);
   color=mix(color,micro*rough,nearSurface);
  }
  if(k>10.5&&k<11.5)color=tint*(.61+.83*(1.-uDay)+.39*uDusk)+tint*illum*.34;
  if(k>11.5&&k<12.5)color=mix(color,tint*vec3(.65,.79,1.1),.32)+uColor*pow(max(.0,dot(R,uSun)),26.)*.78+(.29*(1.-uDay)+.11*uDusk)*tint;
  if(k>12.5&&k<13.5){
   vec2 pane=vec2(tex.x/1.52,tex.y/1.77);
   vec2 grid=abs(fract(pane)-.5);
   float farLOD=smoothstep(.34,1.31,max(length(dFdx(pane)),length(dFdy(pane))));
   float rib=mix(max(smoothstep(.17,.34,grid.y),smoothstep(.39,.48,grid.x)),.64,farLOD);
   vec3 metal=tint*(illum+.24+1.02*(1.-uDay)) + uColor*pow(max(.0,dot(R,uSun)),39.)*.91;
   vec3 paneColor=mix(vec3(.046,.112,.148),uHaze*.74,smoothstep(-.39,.48,R.y))*(.72+.28*uDay);
   color=mix(paneColor,metal,rib)+vec3(.31,.14,.02)*(1.-uDay);
  }
  if(k>13.5&&k<15.5){
   bool arch=k>14.5;
   vec2 st=tex/(arch?vec2(3.5,4.66):vec2(4.15,4.36));
   vec2 cell=abs(fract(st)-.5);
   float kx=arch?length(vec2(cell.x,max(0.,fract(st.y)-.61))):max(cell.x,cell.y*.69);
   float mask=(1.-smoothstep(.145,.203,kx))*step(.21,fract(st.y));
   if(!arch)mask*=step(.15,textureLod(uGrain,(floor(st)+.5)/256.,0.).r);
   float occ=smoothstep(.26,1.13,max(length(dFdx(st)),length(dFdy(st))));
   vec3 frame=tint*illum*(.91+.09*textureLod(uGrain,tex*.053,1.).x);
   float lamp=(1.-uDay)*step(.79,textureLod(uGrain,(floor(st)+.5)/256.,0.).b);
   vec3 dip=vec3(.091,.056,.053)+vec3(.96,.59,.25)*lamp;
   color=mix(frame,dip,mix(mask,.16,occ)) + tint*(.24*(1.-uDay));
  }
  if(k>15.5&&k<16.5){
   vec3 weights=pow(abs(N),vec3(3.));
   weights/=max(.001,dot(weights,vec3(1.)));
   vec2 face=vec2(wp.x,-wp.y)/vec2(27.,23.);
   vec2 side=vec2(wp.z,-wp.y)/vec2(26.,24.);
   vec3 rock=materialSample(face,vec2(0.))*weights.z+materialSample(side,vec2(0.))*weights.x;
   vec3 plant=materialSample(wp.xz*.023,vec2(1.,0.));
   vec3 top=materialSample(wp.xz*.033,vec2(0.));
   float grass=smoothstep(.41,.98,N.y+.31*(texture2D(uGrain,face*.016).r-.5));
   color=(rock+mix(top,plant,grass)*weights.y)*illum*(.81+.39*tint);
  }
  if(k>16.5&&k<17.5){
   vec2 fy=vec2(tex.x*.545,wp.y*.244);
   float farLOD=smoothstep(.27,.84,max(length(dFdx(fy)),length(dFdy(fy))));
   vec2 panel=abs(fract(fy)-.5);
   float glass=mix((1.-smoothstep(.412,.479,panel.x))*(1.-smoothstep(.29,.45,panel.y)),.68,farLOD);
   float band=textureLod(uGrain,vec2(.27,(floor(fy.y)+.5)/256.),0.).r;
   float net=textureLod(uGrain,(floor(fy)+.5)/256.,0.).b;
   float height=smoothstep(-.21,.38,R.y+.0009*wp.y);
   float fres=pow(1.-min(1.,abs(dot(dir,N))),2.6);
   vec3 reflection=mix(vec3(.04,.088,.148),mix(uHaze,vec3(.27,.51,.698),.74*uDay),height)*(.56+.44*uDay);
   float intensity=0.;
   if(uGlass>.5){
    vec3 neighbour=neighbourhood(wp,R+vec3(net-.5,band-.5,0.)*.009,.24);
    intensity=(.86+.12*fres)*(1.-smoothstep(730.,2080.,dist));
    reflection=mix(reflection,neighbour*vec3(.79,.935,1.04),intensity);
   }
   float sky=pow(max(.0,dot(R,uSun)),43.);
   vec3 bodyTint=tint*(.25+.21*band)*illum+reflection*(.33+.42*fres)*(.82+.27*net);
   bodyTint+=reflection*intensity*.218;
   vec3 metal=tint*illum*(.76+.19*band)+uColor*sky*.43;
   metal=mix(metal,reflection*.73+tint*.22,intensity*.43);
   float glow=mix(step(.69,net)*(.44+.56*band),.185,farLOD);
   bodyTint+=mix(vec3(.36,.64,1.),vec3(1.,.68,.43),step(.54,band))*glow*(1.-uDay+.27*uDusk);
   color=mix(metal,bodyTint,glass)+uColor*sky*.51*direct;
  }
  if(k>17.5&&k<18.5){
   float facets=textureLod(uGrain,floor(tex*vec2(.43,.65))/256.,0.).g;
   float env=smoothstep(-.63,.42,R.y);
   color=tint*(illum*.85+env*.18+facets*.17)+uColor*pow(max(.0,dot(R,uSun)),25.)*.88;
   color+=(1.-uDay+.22*uDusk)*vec3(.67,.087,.15)*(.67+facets*.59);
  }
  if(k>19.5&&k<20.5){
   vec2 folio=abs(fract(tex*vec2(.61,.27))-.5);
   float spark=textureLod(uGrain,floor(tex*vec2(.61,.27))/256.,0.).b;
   float env=smoothstep(-.34,.49,R.y);
   float light=.63+.16*env+.15*spark+.08*(1.-smoothstep(.44,.5,folio.x));
   vec3 glint=vec3(1.,.85,.65)*pow(max(.0,dot(R,uSun)),41.)*.88;
   vec3 metal=tint*(illum*.81+light*.69+(.7+.14*spark)*(1.-uDay));
   color=mix(metal,vec3(.21,.15,.087)+env*vec3(.35,.3,.21),.27*(1.-smoothstep(.07,.15,folio.y)))+glint;
  }
  if(k>18.5&&k<19.5){
   vec2 st=tex*.17;
   float a=3.,b=3.;
   vec2 cell=floor(st),p=fract(st);
   vec2 value=vec2(0.);
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 d=vec2(float(i),float(j));
    vec2 r=textureLod(uGrain,(cell+d+.5)/256.,0.).rg;
    vec2 f=d+.19+.62*r-p;
    float dist2=dot(f,f);
    if(dist2<a){b=a;a=dist2;value=r;}else if(dist2<b)b=dist2;
   }
   float seam=1.-smoothstep(.018,.10,b-a);
   vec3 blue=mix(vec3(.214,.492,.602),vec3(.44,.714,.789),value.r);
   color=blue*(.50+.29*uDay+.13*value.y)+.16*illum*seam+.13*illum;
   color+=uColor*pow(max(.0,dot(R,uSun)),26.)*.49;
   color=mix(color,vec3(.05,.52,1.)*(.45+.56*value.g)+.33*seam,.87*(1.-uDay));
  }
  if(k>20.5&&k<21.5){
   vec2 roofUV=vec2(tex.x*4.9,tex.y*8.1);
   float ridges=.86+.13*cos(roofUV.x*6.283);
   float overlap=.79+.21*smoothstep(.02,.21,fract(roofUV.y));
   float nearTile=1.-smoothstep(.37,1.48,length(fwidth(roofUV)));
   float wear=texture2D(uGrain,wp.xz*.0043).r;
   color=tint*illum*(.91+.26*wear)*mix(.94,ridges*overlap*1.19,nearTile);
  }
  if(k>21.5&&k<22.5){
   vec2 cell=vec2(tex.x*.292,tex.y*.315);
   float trim=1.-smoothstep(.004,.048,fract(cell.y));
   vec2 u=abs(fract(cell)-.5);
   float win=(1.-smoothstep(.244,.28,u.x))*(1.-smoothstep(.21,.26,u.y));
   float sash=1.-smoothstep(.012,.039,min(u.x,abs(u.y-.119)));
   float glow=step(.82,textureLod(uGrain,(floor(cell)+.5)/256.,0.).b);
   vec3 panel=mix(vec3(.06,.119,.15),vec3(.29,.20,.16)*illum,sash)+vec3(.73,.37,.115)*(1.-uDay)*glow;
   float farWall=smoothstep(.44,1.18,length(fwidth(cell)));
   color=mix(mix(color*(.93-.33*trim),panel,win),color*.78,farWall)*.87;
  }
  if(k>22.5&&k<23.5){
   vec2 pane=abs(fract(tex*vec2(.72,.93))-.5);
   float muntin=smoothstep(.395,.48,max(pane.x,pane.y));
   vec2 fine=abs(fract(tex*vec2(3.6,4.65))-.5);
   float grid=smoothstep(.383,.49,max(fine.x,fine.y))*(1.-smoothstep(.32,1.72,length(fwidth(tex))));
   vec3 glow=mix(vec3(.094,.106,.11),vec3(.84,.424,.124),.88*(1.-uDay));
   color=mix(glow,color*1.45,max(muntin,grid));
  }
  if(k>23.5&&k<24.5){
   vec2 grid=vec2(tex.x*.595,wp.y*.727);
   float fade=smoothstep(.38,.95,length(fwidth(grid)));
   vec2 uv=abs(fract(grid)-.5);
   float rim=smoothstep(.46,.495,max(uv.x,uv.y))*(1.-fade);
   float variation=textureLod(uGrain,(floor(grid)+.5)/256.,0.).r;
   float glint=pow(max(0.,dot(R,uSun)),26.);
   color=tint*(illum+.093+.47*(1.-uDay))*(.93+.123*variation-.235*rim)+glint*uColor*.31;
  }
  ${["guangzhou","fuzhou","chongqing","macau","wuhan","guilin","qingdao","harbin","lanzhou","kunming"].includes(t)?`
  if(k>28.5&&k<29.5){
   vec2 ashlar=tex*${t==="harbin"?"vec2(2.51,6.42)":"vec2(.954,2.27)"};
   ashlar.x+=mod(floor(ashlar.y),2.)*.5;
   float fade=1.-smoothstep(.32,1.48,length(fwidth(ashlar)));
   vec2 ledge=abs(fract(ashlar)-.5);
   float rim=smoothstep(.418,.496,max(ledge.x,ledge.y));
   float stain=textureLod(uGrain,(floor(ashlar)+.5)/256.,0.).r;
   color=tint*illum*(.965+fade*(stain*.218-rim*.24));
  }`:""}
  ${t==="harbin"?`
  if(k>29.5&&k<30.5){
   vec2 u=mat2(.95513,.29619,-.29619,.95513)*(wp.xz-vec2(954.6,865.08));
   vec2 cells=u*vec2(1.24,1.746);
   float tile=textureLod(uGrain,(floor(cells)+.5)/256.,0.).r;
   float seams=expansionJoint(cells);
   float fade=1.-smoothstep(.39,1.45,length(fwidth(cells)));
   float stain=texture2D(uGrain,wp.xz*.009).r;
   vec2 broad=abs(fract(u*.095)-.5);
   float bands=1.-smoothstep(.023,.074,min(broad.x,broad.y));
   float r=length(u+vec2(44.,0.));
   float radial=1.-smoothstep(.16,.34,min(abs(r-8.),min(abs(r-9.1),abs(r-16.))));
   float inner=step(r,15.8);
   float star=step(.5,fract(atan(u.y,u.x+44.)*2.547+.5))*(1.-smoothstep(2.5,7.75,r));
   float light=1.+.12*inner-.18*bands*(1.-inner)-.31*radial-.26*star;
   float wear=.88+.21*stain+fade*(tile*.134-.067-.25*seams);
   color=tint*illum*(tint.g>tint.r?.77+.46*stain:wear*light);
  }`:""}
  ${t==="macau"?`
  if(k>29.5&&k<30.5){
   vec2 u=mat2(.968,.251,-.251,.968)*(wp.xz-vec2(-285.49,-904.47));
   vec2 ring=abs(abs(u)-vec2(33.8,22.1));
   float path=max(1.-smoothstep(1.2,1.48,min(ring.x,ring.y)),1.-smoothstep(1.36,1.61,abs(u.x)));
   float grain=texture2D(uGrain,wp.xz*.0067).r;
   float grass=texture2D(uGrain,wp.xz*.002).g;
   vec3 lawn=tint*(.53+.8*grain+.27*grass);
   color=mix(lawn,vec3(.745,.675,.55)*(.81+.315*grain),path)*illum;
  }`:""}
  if(k>24.5&&k<28.5)color=midrise(k,tex,N,R,illum,tint,direct);
  ${t==="shanghai"?Dg:t==="haikou"?Lg:t==="shenzhen"?Pg:["lanzhou","fuzhou","kunming","nanchang","jinan","wuhan","hefei","xian","taiyuan"].includes(t)?"if(plan>.5){"+tc+"}":t==="hangzhou"||nr(t)||t==="badaling"?tc:t==="zhengzhou"?pg:""}
  ${t==="chongqing"?z1:t==="guangzhou"?I1:""}
  ${nr(t)?Cg:""}
  ${t==="dapeng"||t==="lijiang"||t==="lingyin"?vg:""}
  ${t==="huangshan"?$1+K1:t==="dishui"?xg:t==="zhangjiajie"?og:t==="leshan"||t==="luoyang"?ag:""}
  if(k<30.5&&plan>4.5&&dist<690.&&tex.y<5.8)color=lobby(color,tex,plan,dist,R,illum);
  if(uRain>.5&&N.y>.7)color=mix(color,uHaze,.12+.24*pow(1.-abs(dot(N,dir)),2.));
  ${t==="harbin"?"if(k>30.5&&plan>4.5)color=bayGlass(tex,tint,R,illum);else ":""}${t==="xian"?"if(k>30.5&&abs(plan-6.)<.5)color=carved(plan,tex,tint,R,illum,dist);else if(k<20.5||(k>21.5&&k<28.5))":io.has(t)?"if(k>30.5)color=carved(plan,tex,tint,R,illum,dist);else ":nr(t)?"if(k<20.5||(k>21.5&&k<28.5))":""}${t==="leshan"||t==="luoyang"?"if(abs(k-16.)>.5)":""}color=illuminate(color,wp,N,tint,k,plan,tex.x);
  ${t==="zhengzhou"?"if(plan>2.5&&plan<3.5)color*=mix(vec3(.53,.58,.704),vec3(1.),uDay);":""}
  gl_FragColor=vec4(aerial(color,dir,dist),1.);
 }`})}const Nv=Object.freeze(Object.defineProperty({__proto__:null,air:Ao,detailSample:Xc,images:Gg,lighting:Hg,skyDome:Vg,walls:Wg},Symbol.toStringTag,{value:"Module"}));export{r1 as $,gv as A,we as B,Bt as C,Ic as D,on as E,Kt as F,Vr as G,mv as H,Zg as I,vv as J,Ze as K,bv as L,$g as M,xv as N,iv as O,ov as P,pr as Q,sv as R,wv as S,dv as T,Av as U,F as V,Mv as W,Sv as X,Tv as Y,vo as Z,tv as _,Ee as a,n1 as a0,Ke as a1,Ao as a2,Xc as a3,tf as a4,Ec as a5,ev as a6,Uc as a7,ti as a8,ei as a9,Lv as aA,Pv as aB,Dv as aC,yg as aD,jg as aE,J0 as aF,Xe as aG,Un as aH,Hg as aI,Cv as aJ,Wg as aK,Iv as aL,Vg as aM,pv as aN,Qg as aO,Jg as aP,Nv as aQ,Ug as aa,Ss as ab,Nl as ac,ef as ad,va as ae,Qr as af,Yn as ag,It as ah,Fc as ai,kc as aj,s1 as ak,tn as al,Nc as am,hf as an,ze as ao,Rn as ap,uf as aq,Kg as ar,Qh as as,nf as at,gr as au,Ms as av,ne as aw,bg as ax,Rv as ay,Uv as az,jt as b,go as c,Ye as d,qg as e,Yg as f,De as g,Li as h,nv as i,hv as j,H1 as k,G1 as l,lv as m,cv as n,nn as o,uv as p,an as q,bo as r,Be as s,fv as t,Eo as u,Ev as v,av as w,rv as x,yv as y,_v as z};
