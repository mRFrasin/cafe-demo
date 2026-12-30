(()=>{var Zd=0,Rh=1,Jd=2;var Ma=1,Zl=2,li=3,Ni=0,en=1,Ze=2,Li=0,Bs=1,Ih=2,Ph=3,Lh=4,Kd=5,ts=100,Qd=101,jd=102,tf=103,ef=104,nf=200,sf=201,rf=202,of=203,Ac=204,Cc=205,af=206,cf=207,lf=208,hf=209,uf=210,df=211,ff=212,pf=213,mf=214,Rc=0,Ic=1,Pc=2,Hs=3,Lc=4,Dc=5,Uc=6,Nc=7,ku=0,gf=1,_f=2,Di=0,xf=1,vf=2,yf=3,Jl=4,Mf=5,bf=6,Sf=7;var Vu=300,Gs=301,Ws=302,Fc=303,Oc=304,ba=306,Cr=1e3,is=1001,Bc=1002,wn=1003,wf=1004;var ho=1005;var Jn=1006,Za=1007;var ss=1008;var fi=1009,Hu=1010,Gu=1011,Rr=1012,Kl=1013,rs=1014,Kn=1015,kr=1016,Ql=1017,jl=1018,Xs=1020,Wu=35902,Xu=1021,qu=1022,Hn=1023,Yu=1024,$u=1025,zs=1026,qs=1027,th=1028,eh=1029,Zu=1030,nh=1031;var ih=1033,Oo=33776,Bo=33777,zo=33778,ko=33779,zc=35840,kc=35841,Vc=35842,Hc=35843,Gc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,$c=37810,Zc=37811,Jc=37812,Kc=37813,Qc=37814,jc=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,Vo=36492,ol=36494,al=36495,Ju=36283,cl=36284,ll=36285,hl=36286;var Ho=2300,ul=2301,Ja=2302,Dh=2400,Uh=2401,Nh=2402;var Tf=3200,Ef=3201;var Ku=0,Af=1,Pi="",hn="srgb",Qs="srgb-linear",Sa="linear",xe="srgb";var ys=7680;var Fh=519,Cf=512,Rf=513,If=514,Qu=515,Pf=516,Lf=517,Df=518,Uf=519,Oh=35044;var Bh="300 es",ui=2e3,Go=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,Sr=Math.PI/180,Ir=180/Math.PI;function hs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]).toLowerCase()}function ze(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function Nf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Ff(n,t,e){return n!==t?(e-n)/(t-n):0}function wr(n,t,e){return(1-e)*n+e*t}function Of(n,t,e,i){return wr(n,t,1-Math.exp(-e*i))}function Bf(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function zf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Vf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Hf(n,t){return n+Math.random()*(t-n)}function Gf(n){return n*(.5-Math.random())}function Wf(n){n!==void 0&&(zh=n);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xf(n){return n*Sr}function qf(n){return n*Ir}function Yf(n){return(n&n-1)===0&&n!==0}function $f(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ju={DEG2RAD:Sr,RAD2DEG:Ir,generateUUID:hs,clamp:ze,euclideanModulo:sh,mapLinear:Nf,inverseLerp:Ff,lerp:wr,damp:Of,pingpong:Bf,smoothstep:zf,smootherstep:kf,randInt:Vf,randFloat:Hf,randFloatSpread:Gf,seededRandom:Wf,degToRad:Xf,radToDeg:qf,isPowerOfTwo:Yf,ceilPowerOfTwo:$f,floorPowerOfTwo:Zf,setQuaternionFromProperEuler:Jf,normalize:cn,denormalize:Ns},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],E=s[1],b=s[4],v=s[7],k=s[2],C=s[5],I=s[8];return r[0]=o*_+a*E+c*k,r[3]=o*m+a*b+c*C,r[6]=o*p+a*v+c*I,r[1]=l*_+h*E+u*k,r[4]=l*m+h*b+u*C,r[7]=l*p+h*v+u*I,r[2]=d*_+f*E+g*k,r[5]=d*m+f*b+g*C,r[8]=d*p+f*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ka=new $t;function td(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){let n=Wo("canvas");return n.style.display="block",n}var kh={};function Mr(n){n in kh||(kh[n]=!0,console.warn(n))}function Qf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function jf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(n.r=di(n.r),n.g=di(n.g),n.b=di(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(n.r=ks(n.r),n.g=ks(n.g),n.b=ks(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?Sa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vh=[.64,.33,.3,.6,.15,.06],Hh=[.2126,.7152,.0722],Gh=[.3127,.329],Wh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Qs]:{primaries:Vh,whitePoint:Gh,transfer:Sa,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:Hh,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:Vh,whitePoint:Gh,transfer:xe,toXYZ:Wh,fromXYZ:Xh,luminanceCoefficients:Hh,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Ms,dl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ms===void 0&&(Ms=Wo("canvas")),Ms.width=t.width,Ms.height=t.height;let i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(di(e[i]/255)*255):e[i]=di(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,mn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=is,s=is,r=Jn,o=ss,a=Hn,c=fi,l=n.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=hs(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Vu;mn.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(f+1)/2,k=(p+1)/2,C=(h+d)/4,I=(u+_)/4,N=(g+m)/4;return b>v&&b>k?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=I/i):v>k?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=N/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=I/r,s=N/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends Fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qo=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let k=Math.sqrt(b),C=Math.atan2(k,p*E);m=Math.sin(m*C)/k,a=Math.sin(a*C)/k}let v=a*E;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let k=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=k,l*=k,h*=k,u*=k}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new O,qh=new Je,gn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),fo.subVectors(this.max,mr),bs.subVectors(t.a,mr),Ss.subVectors(t.b,mr),ws.subVectors(t.c,mr),Ti.subVectors(Ss,bs),Ei.subVectors(ws,Ss),Yi.subVectors(bs,ws);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Yi.z,Yi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Yi.z,0,-Yi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Yi.y,Yi.x,0];return!tc(e,bs,Ss,ws,fo)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,bs,Ss,ws,fo))?!1:(po.crossVectors(Ti,Ei),e=[po.x,po.y,po.z],tc(e,bs,Ss,ws,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new O,new O,new O,new O,new O,new O,new O,new O],zn=new O,uo=new gn,bs=new O,Ss=new O,ws=new O,Ti=new O,Ei=new O,Yi=new O,mr=new O,fo=new O,po=new O,$i=new O;function tc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$i.fromArray(n,r);let a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=i.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ip=new gn,gr=new O,ec=new O,os=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ip.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(ec)),this.expandByPoint(gr.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new O,nc=new O,mo=new O,Ai=new O,ic=new O,go=new O,sc=new O,Yo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nc.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=Ai.dot(this.direction),c=-Ai.dot(mo),l=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nc).addScaledVector(mo,d),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){ic.subVectors(e,t),go.subVectors(i,t),sc.crossVectors(ic,go);let o=this.direction.dot(sc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let c=a*this.direction.dot(go.crossVectors(Ai,go));if(c<0)return null;let l=a*this.direction.dot(ic.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(sc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(i,bn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(i,bn)),Ci.normalize(),_o.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=_o.x,s[8]=bn.x,s[1]=Ci.y,s[5]=_o.y,s[9]=bn.y,s[2]=Ci.z,s[6]=_o.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],b=i[7],v=i[11],k=i[15],C=s[0],I=s[4],N=s[8],w=s[12],y=s[1],P=s[5],Y=s[9],W=s[13],$=s[2],K=s[6],Z=s[10],dt=s[14],D=s[3],pt=s[7],Mt=s[11],lt=s[15];return r[0]=o*C+a*y+c*$+l*D,r[4]=o*I+a*P+c*K+l*pt,r[8]=o*N+a*Y+c*Z+l*Mt,r[12]=o*w+a*W+c*dt+l*lt,r[1]=h*C+u*y+d*$+f*D,r[5]=h*I+u*P+d*K+f*pt,r[9]=h*N+u*Y+d*Z+f*Mt,r[13]=h*w+u*W+d*dt+f*lt,r[2]=g*C+_*y+m*$+p*D,r[6]=g*I+_*P+m*K+p*pt,r[10]=g*N+_*Y+m*Z+p*Mt,r[14]=g*w+_*W+m*dt+p*lt,r[3]=E*C+b*y+v*$+k*D,r[7]=E*I+b*P+v*K+k*pt,r[11]=E*N+b*Y+v*Z+k*Mt,r[15]=E*w+b*W+v*dt+k*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,k=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,C=e*E+i*b+s*v+r*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=E*I,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*I,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*I,t[4]=b*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*I,t[8]=v*I,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*I,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*I,t[12]=k*I,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*I,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,E=c*l,b=c*h,v=c*u,k=i.x,C=i.y,I=i.z;return s[0]=(1-(_+p))*k,s[1]=(f+v)*k,s[2]=(g-b)*k,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+p))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(g+b)*I,s[9]=(m-E)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),a=Ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ui){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===ui)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ui){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h,g,_;if(a===ui)g=(o+r)*u,_=-2*u;else if(a===Go)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new O,kn=new _e,sp=new O(0,0,0),rp=new O(1,1,1),Ci=new O,_o=new O,bn=new O,Yh=new _e,$h=new Je,Tn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,Zh=new O,Es=new Je,oi=new _e,xo=new O,_r=new O,ap=new O,cp=new Je,Jh=new O(1,0,0),Kh=new O(0,1,0),Qh=new O(0,0,1),jh={type:"added"},lp={type:"removed"},As={type:"childadded",child:null},rc={type:"childremoved",child:null},_n=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Tn,i=new Je,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new $t}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Qh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(_r,xo,this.up):oi.lookAt(xo,_r,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(oi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new O(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new O,ai=new O,oc=new O,ci=new O,Cs=new O,Rs=new O,tu=new O,ac=new O,cc=new O,lc=new O,hc=new Pe,uc=new Pe,dc=new Pe,es=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),ai.subVectors(i,e),oc.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(ai),c=Vn.dot(oc),l=ai.dot(ai),h=ai.dot(oc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,i),dc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),ai.subVectors(t,e),Vn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Vn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,i),Rs.subVectors(r,i),ac.subVectors(t,i);let c=Cs.dot(ac),l=Rs.dot(ac);if(c<=0&&l<=0)return e.copy(i);cc.subVectors(t,s);let h=Cs.dot(cc),u=Rs.dot(cc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Cs,o);lc.subVectors(t,r);let f=Cs.dot(lc),g=Rs.dot(lc);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Rs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return tu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(tu,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},vo={h:0,s:0,l:0};function fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=sh(t,1),e=ze(e,0,1),i=ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return he.fromWorkingColorSpace(tn.copy(this),t),Math.round(ze(tn.r*255,0,255))*65536+Math.round(ze(tn.g*255,0,255))*256+Math.round(ze(tn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(tn.copy(this),e);let i=tn.r,s=tn.g,r=tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=hn){he.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,i=tn.g,s=tn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(vo);let i=wr(Ri.h,vo.h,e),s=wr(Ri.s,vo.s,e),r=wr(Ri.l,vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Bt;Bt.NAMES=ed;var hp=0,Oi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=hs(),this.name="",this.blending=Bs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Cc&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$o=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new O,yo=new mt,De=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ns(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oh&&(t.usage=this.usage),t}};var Zo=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},up=0,Un=new _e,pc=new _n,Is=new O,Sn=new gn,xr=new gn,Xe=new O,Ae=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Sn.min,xr.min),Sn.expandByPoint(Xe),Xe.addVectors(Sn.max,xr.max),Sn.expandByPoint(Xe)):(Sn.expandByPoint(xr.min),Sn.expandByPoint(xr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(Is.fromBufferAttribute(t,l),Xe.add(Is)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new O,c[N]=new O;let l=new O,h=new O,u=new O,d=new mt,f=new mt,g=new mt,_=new O,m=new O;function p(N,w,y){l.fromBufferAttribute(i,N),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[N].add(_),a[w].add(_),a[y].add(_),c[N].add(m),c[w].add(m),c[y].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,w=E.length;N<w;++N){let y=E[N],P=y.start,Y=y.count;for(let W=P,$=P+Y;W<$;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let b=new O,v=new O,k=new O,C=new O;function I(N){k.fromBufferAttribute(s,N),C.copy(k);let w=a[N];b.copy(w),b.sub(k.multiplyScalar(k.dot(w))).normalize(),v.crossVectors(C,w);let P=v.dot(c[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,P)}for(let N=0,w=E.length;N<w;++N){let y=E[N],P=y.start,Y=y.count;for(let W=P,$=P+Y;W<$;W+=3)I(t.getX(W+0)),I(t.getX(W+1)),I(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new _e,Zi=new Yo,Mo=new os,nu=new O,bo=new O,So=new O,wo=new O,mc=new O,To=new O,iu=new O,Eo=new O,be=class extends _n{constructor(t=new Ae,e=new $o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(mc.fromBufferAttribute(u,t),o?To.addScaledVector(mc,h):To.addScaledVector(mc.sub(e),h))}e.add(To)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(Mo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Mo,nu)===null||Zi.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(eu),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,k=b;v<k;v+=3){let C=a.getX(v),I=a.getX(v+1),N=a.getX(v+2);s=Ao(this,p,t,i,l,h,u,C,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=Ao(this,o,t,i,l,h,u,E,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=E,k=b;v<k;v+=3){let C=v,I=v+1,N=v+2;s=Ao(this,p,t,i,l,h,u,C,I,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let E=m,b=m+1,v=m+2;s=Ao(this,o,t,i,l,h,u,E,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dp(n,t,e,i,s,r,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Eo);return l<e.near||l>e.far?null:{distance:l,point:Eo.clone(),object:n}}function Ao(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,bo),n.getVertexPosition(c,So),n.getVertexPosition(l,wo);let h=dp(n,t,e,i,bo,So,wo,iu);if(h){let u=new O;es.getBarycoord(iu,bo,So,wo,u),s&&(h.uv=es.getInterpolatedAttribute(s,a,c,l,u,new mt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,c,l,u,new mt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};es.getNormal(bo,So,wo,d.normal),h.face=d,h.barycoord=u}return h}var En=class n extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(_,m,p,E,b,v,k,C,I,N,w){let y=v/I,P=k/N,Y=v/2,W=k/2,$=C/2,K=I+1,Z=N+1,dt=0,D=0,pt=new O;for(let Mt=0;Mt<Z;Mt++){let lt=Mt*P-W;for(let Yt=0;Yt<K;Yt++){let ie=Yt*y-Y;pt[_]=ie*E,pt[m]=lt*b,pt[p]=$,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=C>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(Yt/I),u.push(1-Mt/N),dt+=1}}for(let Mt=0;Mt<N;Mt++)for(let lt=0;lt<I;lt++){let Yt=d+lt+K*Mt,ie=d+lt+K*(Mt+1),j=d+(lt+1)+K*(Mt+1),ht=d+(lt+1)+K*Mt;c.push(Yt,ie,ht),c.push(ie,j,ht),D+=6}a.addGroup(f,D,w),f+=D,d+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Ys(n[e]);for(let s in i)t[s]=i[s]}return t}function fp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var pp={clone:Ys,merge:ln},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ko=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new O,su=new mt,ru=new mt,un=class extends Ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Ls=1,ml=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new un(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let o=new un(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let a=new un(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let c=new un(Ps,Ls,t,e);c.layers=this.layers,this.add(c);let l=new un(Ps,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qo=class extends mn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Li});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=Jn),new ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},gc=new O,_p=new O,xp=new $t,hi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gc.subVectors(i,e).cross(_p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xp.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new os,Co=new O,Lr=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],E=s[13],b=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,m-f,v-p).normalize(),i[1].setComponents(c+r,d+l,m+f,v+p).normalize(),i[2].setComponents(c+o,d+h,m+g,v+E).normalize(),i[3].setComponents(c-o,d-h,m-g,v-E).normalize(),i[4].setComponents(c-a,d-u,m-_,v-b).normalize(),e===ui)i[5].setComponents(c+a,d+u,m+_,v+b).normalize();else if(e===Go)i[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var mi=class n extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let E=p*d-o;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let b=E+l*p,v=E+l*(p+1),k=E+1+l*(p+1),C=E+1+l*p;f.push(b,v,C),f.push(v,k,C)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Wp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xp=`vec3 transformedNormal = objectNormal;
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
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,um=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sg=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:yp,alphahash_pars_fragment:Mp,alphamap_fragment:bp,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Tp,aomap_fragment:Ep,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Dp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:kp,color_pars_vertex:Vp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Wp,defaultnormal_vertex:Xp,displacementmap_pars_vertex:qp,displacementmap_vertex:Yp,emissivemap_fragment:$p,emissivemap_pars_fragment:Zp,colorspace_fragment:Jp,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:jp,envmap_pars_fragment:tm,envmap_pars_vertex:em,envmap_physical_pars_fragment:dm,envmap_vertex:nm,fog_vertex:im,fog_pars_vertex:sm,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:am,lightmap_pars_fragment:cm,lights_lambert_fragment:lm,lights_lambert_pars_fragment:hm,lights_pars_begin:um,lights_toon_fragment:fm,lights_toon_pars_fragment:pm,lights_phong_fragment:mm,lights_phong_pars_fragment:gm,lights_physical_fragment:_m,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:Dm,morphnormal_vertex:Um,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:zm,normal_pars_vertex:km,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:$m,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:jm,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:eg,shadowmap_pars_vertex:ng,shadowmap_vertex:ig,shadowmask_pars_fragment:sg,skinbase_vertex:rg,skinning_pars_vertex:og,skinning_vertex:ag,skinnormal_vertex:cg,specularmap_fragment:lg,specularmap_pars_fragment:hg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:fg,transmission_pars_fragment:pg,uv_pars_fragment:mg,uv_pars_vertex:gg,uv_vertex:_g,worldpos_vertex:xg,background_vert:vg,background_frag:yg,backgroundCube_vert:Mg,backgroundCube_frag:bg,cube_vert:Sg,cube_frag:wg,depth_vert:Tg,depth_frag:Eg,distanceRGBA_vert:Ag,distanceRGBA_frag:Cg,equirect_vert:Rg,equirect_frag:Ig,linedashed_vert:Pg,linedashed_frag:Lg,meshbasic_vert:Dg,meshbasic_frag:Ug,meshlambert_vert:Ng,meshlambert_frag:Fg,meshmatcap_vert:Og,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:kg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Gg,meshphysical_frag:Wg,meshtoon_vert:Xg,meshtoon_frag:qg,points_vert:Yg,points_frag:$g,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:Qg},vt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Zn={basic:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ln([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ln([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ln([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ln([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ln([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ln([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ln([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ln([vt.lights,vt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Zn.physical={uniforms:ln([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Ro={r:0,b:0,g:0},Ki=new Tn,jg=new _e;function t0(n,t,e,i,s,r,o){let a=new Bt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?e:t).get(b)),b}function _(E){let b=!1,v=g(E);v===null?p(a,c):v&&v.isColor&&(p(v,1),b=!0);let k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===ba)?(h===void 0&&(h=new be(new En(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Ys(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(b.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Ki)),h.material.toneMapped=he.getTransfer(v.colorSpace)!==xe,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new be(new mi(2,2),new An({name:"BackgroundMaterial",uniforms:Ys(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,b){E.getRGB(Ro,nd(n)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m}}function e0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,P,Y,W,$){let K=!1,Z=u(W,Y,P);r!==Z&&(r=Z,l(r.object)),K=f(y,W,Y,$),K&&g(y,W,Y,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(y,P,Y,W),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,Y){let W=Y.wireframe===!0,$=i[y.id];$===void 0&&($={},i[y.id]=$);let K=$[P.id];K===void 0&&(K={},$[P.id]=K);let Z=K[W];return Z===void 0&&(Z=d(c()),K[W]=Z),Z}function d(y){let P=[],Y=[],W=[];for(let $=0;$<e;$++)P[$]=0,Y[$]=0,W[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:Y,attributeDivisors:W,object:y,attributes:{},index:null}}function f(y,P,Y,W){let $=r.attributes,K=P.attributes,Z=0,dt=Y.getAttributes();for(let D in dt)if(dt[D].location>=0){let Mt=$[D],lt=K[D];if(lt===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),Mt===void 0||Mt.attribute!==lt||lt&&Mt.data!==lt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==W}function g(y,P,Y,W){let $={},K=P.attributes,Z=0,dt=Y.getAttributes();for(let D in dt)if(dt[D].location>=0){let Mt=K[D];Mt===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Mt=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Mt=y.instanceColor));let lt={};lt.attribute=Mt,Mt&&Mt.data&&(lt.data=Mt.data),$[D]=lt,Z++}r.attributes=$,r.attributesNum=Z,r.index=W}function _(){let y=r.newAttributes;for(let P=0,Y=y.length;P<Y;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){let Y=r.newAttributes,W=r.enabledAttributes,$=r.attributeDivisors;Y[y]=1,W[y]===0&&(n.enableVertexAttribArray(y),W[y]=1),$[y]!==P&&(n.vertexAttribDivisor(y,P),$[y]=P)}function E(){let y=r.newAttributes,P=r.enabledAttributes;for(let Y=0,W=P.length;Y<W;Y++)P[Y]!==y[Y]&&(n.disableVertexAttribArray(Y),P[Y]=0)}function b(y,P,Y,W,$,K,Z){Z===!0?n.vertexAttribIPointer(y,P,Y,$,K):n.vertexAttribPointer(y,P,Y,W,$,K)}function v(y,P,Y,W){_();let $=W.attributes,K=Y.getAttributes(),Z=P.defaultAttributeValues;for(let dt in K){let D=K[dt];if(D.location>=0){let pt=$[dt];if(pt===void 0&&(dt==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),dt==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),pt!==void 0){let Mt=pt.normalized,lt=pt.itemSize,Yt=t.get(pt);if(Yt===void 0)continue;let ie=Yt.buffer,j=Yt.type,ht=Yt.bytesPerElement,yt=j===n.INT||j===n.UNSIGNED_INT||pt.gpuType===Kl;if(pt.isInterleavedBufferAttribute){let ut=pt.data,Dt=ut.stride,Lt=pt.offset;if(ut.isInstancedInterleavedBuffer){for(let bt=0;bt<D.locationSize;bt++)p(D.location+bt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let bt=0;bt<D.locationSize;bt++)m(D.location+bt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let bt=0;bt<D.locationSize;bt++)b(D.location+bt,lt/D.locationSize,j,Mt,Dt*ht,(Lt+lt/D.locationSize*bt)*ht,yt)}else{if(pt.isInstancedBufferAttribute){for(let ut=0;ut<D.locationSize;ut++)p(D.location+ut,pt.meshPerAttribute);y.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ut=0;ut<D.locationSize;ut++)m(D.location+ut);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let ut=0;ut<D.locationSize;ut++)b(D.location+ut,lt/D.locationSize,j,Mt,lt*ht,lt/D.locationSize*ut*ht,yt)}}else if(Z!==void 0){let Mt=Z[dt];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(D.location,Mt);break;case 3:n.vertexAttrib3fv(D.location,Mt);break;case 4:n.vertexAttrib4fv(D.location,Mt);break;default:n.vertexAttrib1fv(D.location,Mt)}}}}E()}function k(){N();for(let y in i){let P=i[y];for(let Y in P){let W=P[Y];for(let $ in W)h(W[$].object),delete W[$];delete P[Y]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let Y in P){let W=P[Y];for(let $ in W)h(W[$].object),delete W[$];delete P[Y]}delete i[y.id]}function I(y){for(let P in i){let Y=i[P];if(Y[y.id]===void 0)continue;let W=Y[y.id];for(let $ in W)h(W[$].object),delete W[$];delete Y[y.id]}}function N(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:w,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function n0(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Hn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==fi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Kn&&!N)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:k,maxSamples:C}}function s0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let E=r?0:i,b=E*4,v=p.clippingState||null;c.value=v,v=h(g,d,b,f);for(let k=0;k!==b;++k)v[k]=e[k];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function r0(n){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=Gs:a===Oc&&(o.mapping=Ws),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Oc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var jo=class extends Ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,ou=[.125,.215,.35,.446,.526,.582],ns=20,_c=new jo,au=new Bt,xc=null,vc=0,yc=0,Mc=!1,ji=(1+Math.sqrt(5))/2,Ds=1/ji,cu=[new O(-ji,Ds,0),new O(ji,Ds,0),new O(-Ds,0,ji),new O(Ds,0,ji),new O(0,ji,-Ds),new O(0,ji,Ds),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],$s=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,vc,yc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:kr,format:Hn,colorSpace:Qs,depthBuffer:!1},s=lu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,i,s){let a=new un(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(au),h.toneMapping=Di,h.autoClear=!1;let f=new $o({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new be(new En,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(au),_=!0);for(let p=0;p<6;p++){let E=p%3;E===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):E===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;Io(s,E*b,p>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Io(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,_c)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ns-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],E=0;for(let I=0;I<ns;++I){let N=I/_,w=Math.exp(-N*N/2);p.push(w),I===0?E+=w:I<m&&(E+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let v=this._sizeLods[s],k=3*v*(s>b-Fs?s-b+Fs:0),C=4*(this._cubeSize-v);Io(e,k,C,3*v,2*v),c.setRenderTarget(e),c.render(u,_c)}};function o0(n){let t=[],e=[],i=[],s=n,r=n-Fs+1+ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Fs?c=ou[o-n+Fs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let I=C%3*2/3-1,N=C>2?0:-1,w=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];E.set(w,_*g*C),b.set(d,m*g*C);let y=[C,C,C,C,C,C];v.set(y,p*g*C)}let k=new Ae;k.setAttribute("position",new De(E,_)),k.setAttribute("uv",new De(b,m)),k.setAttribute("faceIndex",new De(v,p)),t.push(k),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lu(n,t,e){let i=new pi(n,t,e);return i.texture.mapping=ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a0(n,t,e){let i=new Float32Array(ns),s=new O(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function hu(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rh(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function uu(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function rh(){return`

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
	`}function c0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fc||c===Oc,h=c===Gs||c===Ws;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new $s(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new $s(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function l0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let E=f.array;_=f.version;for(let b=0,v=E.length;b<v;b+=3){let k=E[b+0],C=E[b+1],I=E[b+2];d.push(k,C,C,I,I,k)}}else if(g!==void 0){let E=g.array;_=g.version;for(let b=0,v=E.length/3-1;b<v;b+=3){let k=b+0,C=b+1,I=b+2;d.push(k,C,C,I,I,k)}}else return;let m=new(td(d)?Jo:Zo)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function u0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function d0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function f0(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,k=1;v>t.maxTextureSize&&(k=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*k*4*u),I=new qo(C,v,k,u);I.type=Kn,I.needsUpdate=!0;let N=b*4;for(let y=0;y<u;y++){let P=m[y],Y=p[y],W=E[y],$=v*k*4*y;for(let K=0;K<P.count;K++){let Z=K*N;f===!0&&(s.fromBufferAttribute(P,K),C[$+Z+0]=s.x,C[$+Z+1]=s.y,C[$+Z+2]=s.z,C[$+Z+3]=0),g===!0&&(s.fromBufferAttribute(Y,K),C[$+Z+4]=s.x,C[$+Z+5]=s.y,C[$+Z+6]=s.z,C[$+Z+7]=0),_===!0&&(s.fromBufferAttribute(W,K),C[$+Z+8]=s.x,C[$+Z+9]=s.y,C[$+Z+10]=s.z,C[$+Z+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new mt(v,k)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function p0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ta=class extends mn{constructor(t,e,i,s,r,o,a,c,l,h=zs){if(h!==zs&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zs&&(i=rs),i===void 0&&h===qs&&(i=Xs),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=c!==void 0?c:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new mn,du=new ta(1,1),rd=new qo,od=new pl,ad=new Qo,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),_u=new Float32Array(4);function js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wa(n,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function m0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function g0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function v0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;_u.set(i),n.uniformMatrix2fv(this.addr,!1,_u),Ve(e,i)}}function y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;gu.set(i),n.uniformMatrix3fv(this.addr,!1,gu),Ve(e,i)}}function M0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;mu.set(i),n.uniformMatrix4fv(this.addr,!1,mu),Ve(e,i)}}function b0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function E0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function I0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(du.compareFunction=Qu,r=du):r=sd,e.setTexture2D(t||r,s)}function P0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||od,s)}function L0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ad,s)}function D0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rd,s)}function U0(n){switch(n){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return x0;case 35674:return v0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return b0;case 35667:case 35671:return S0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return E0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return I0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return D0}}function N0(n,t){n.uniform1fv(this.addr,t)}function F0(n,t){let e=js(t,this.size,2);n.uniform2fv(this.addr,e)}function O0(n,t){let e=js(t,this.size,3);n.uniform3fv(this.addr,e)}function B0(n,t){let e=js(t,this.size,4);n.uniform4fv(this.addr,e)}function z0(n,t){let e=js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function k0(n,t){let e=js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function V0(n,t){let e=js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function H0(n,t){n.uniform1iv(this.addr,t)}function G0(n,t){n.uniform2iv(this.addr,t)}function W0(n,t){n.uniform3iv(this.addr,t)}function X0(n,t){n.uniform4iv(this.addr,t)}function q0(n,t){n.uniform1uiv(this.addr,t)}function Y0(n,t){n.uniform2uiv(this.addr,t)}function $0(n,t){n.uniform3uiv(this.addr,t)}function Z0(n,t){n.uniform4uiv(this.addr,t)}function J0(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sd,r[o])}function K0(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||od,r[o])}function Q0(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ad,r[o])}function j0(n,t,e){let i=this.cache,s=t.length,r=wa(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rd,r[o])}function t_(n){switch(n){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return $0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return j0}}var _l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},xl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},bc=/(\w+)(\])?(\[|\.)?/g;function xu(n,t){n.seq.push(t),n.map[t.id]=t}function e_(n,t,e){let i=n.name,s=i.length;for(bc.lastIndex=0;;){let r=bc.exec(i),o=bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xu(e,l===void 0?new _l(a,n,t):new xl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vl(a),xu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var yu=new $t;function r_(n){he._getMatrix(yu,he.workingColorSpace,n);let t=`mat3( ${yu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Sa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s_(n.getShaderSource(t),o)}else return s}function o_(n,t){let e=r_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,t){let e;switch(t){case xf:e="Linear";break;case vf:e="Reinhard";break;case yf:e="Cineon";break;case Jl:e="ACESFilmic";break;case bf:e="AgX";break;case Sf:e="Neutral";break;case Mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new O;function c_(){he.getLuminanceCoefficients(Po);let n=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function h_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function br(n){return n!==""}function bu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Su(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(d_,p_)}var f_=new Map;function p_(n,t){let e=Qt[t];if(e===void 0){let i=f_.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(n){return n.replace(m_,g_)}function g_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function __(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ma?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function x_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function y_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function M_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function b_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=__(e),l=x_(e),h=v_(e),u=y_(e),d=M_(e),f=l_(e),g=h_(r),_=s.createProgram(),m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Di?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),c_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=yl(o),o=bu(o,e),o=Su(o,e),a=yl(a),a=bu(a,e),a=Su(a,e),o=wu(o),a=wu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=E+m+o,v=E+p+a,k=vu(s,s.VERTEX_SHADER,b),C=vu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,k),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(P){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(_).trim(),W=s.getShaderInfoLog(k).trim(),$=s.getShaderInfoLog(C).trim(),K=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,k,C);else{let dt=Mu(s,k,"vertex"),D=Mu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+dt+`
`+D)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||$==="")&&(Z=!1);Z&&(P.diagnostics={runnable:K,programLog:Y,vertexShader:{log:W,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(k),s.deleteShader(C),N=new Vs(s,_),w=u_(s,_)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,n_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=C,this}var S_=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bl(t),e.set(t,i)),i}},bl=class{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}};function w_(n,t,e,i,s,r,o){let a=new Pr,c=new Ml,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,Y,W){let $=Y.fog,K=W.geometry,Z=w.isMeshStandardMaterial?Y.environment:null,dt=(w.isMeshStandardMaterial?e:t).get(w.envMap||Z),D=dt&&dt.mapping===ba?dt.image.height:null,pt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,lt=Mt!==void 0?Mt.length:0,Yt=0;K.morphAttributes.position!==void 0&&(Yt=1),K.morphAttributes.normal!==void 0&&(Yt=2),K.morphAttributes.color!==void 0&&(Yt=3);let ie,j,ht,yt;if(pt){let Ft=Zn[pt];ie=Ft.vertexShader,j=Ft.fragmentShader}else ie=w.vertexShader,j=w.fragmentShader,c.update(w),ht=c.getVertexShaderID(w),yt=c.getFragmentShaderID(w);let ut=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Lt=W.isInstancedMesh===!0,bt=W.isBatchedMesh===!0,ee=!!w.map,st=!!w.matcap,ft=!!dt,A=!!w.aoMap,_t=!!w.lightMap,at=!!w.bumpMap,Tt=!!w.normalMap,gt=!!w.displacementMap,Ht=!!w.emissiveMap,St=!!w.metalnessMap,T=!!w.roughnessMap,x=w.anisotropy>0,X=w.clearcoat>0,Q=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,Ut=w.transmission>0,xt=x&&!!w.anisotropyMap,Et=X&&!!w.clearcoatMap,ne=X&&!!w.clearcoatNormalMap,it=X&&!!w.clearcoatRoughnessMap,Rt=rt&&!!w.iridescenceMap,zt=rt&&!!w.iridescenceThicknessMap,kt=tt&&!!w.sheenColorMap,It=tt&&!!w.sheenRoughnessMap,re=!!w.specularMap,L=!!w.specularColorMap,q=!!w.specularIntensityMap,S=Ut&&!!w.transmissionMap,F=Ut&&!!w.thicknessMap,R=!!w.gradientMap,B=!!w.alphaMap,J=w.alphaTest>0,ot=!!w.alphaHash,Pt=!!w.extensions,Ot=Di;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let qt={shaderID:pt,shaderType:w.type,shaderName:w.name,vertexShader:ie,fragmentShader:j,defines:w.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:bt,batchingColor:bt&&W._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&W.instanceColor!==null,instancingMorph:Lt&&W.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Qs,alphaToCoverage:!!w.alphaToCoverage,map:ee,matcap:st,envMap:ft,envMapMode:ft&&dt.mapping,envMapCubeUVHeight:D,aoMap:A,lightMap:_t,bumpMap:at,normalMap:Tt,displacementMap:d&&gt,emissiveMap:Ht,normalMapObjectSpace:Tt&&w.normalMapType===Af,normalMapTangentSpace:Tt&&w.normalMapType===Ku,metalnessMap:St,roughnessMap:T,anisotropy:x,anisotropyMap:xt,clearcoat:X,clearcoatMap:Et,clearcoatNormalMap:ne,clearcoatRoughnessMap:it,dispersion:Q,iridescence:rt,iridescenceMap:Rt,iridescenceThicknessMap:zt,sheen:tt,sheenColorMap:kt,sheenRoughnessMap:It,specularMap:re,specularColorMap:L,specularIntensityMap:q,transmission:Ut,transmissionMap:S,thicknessMap:F,gradientMap:R,opaque:w.transparent===!1&&w.blending===Bs&&w.alphaToCoverage===!1,alphaMap:B,alphaTest:J,alphaHash:ot,combine:w.combine,mapUv:ee&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:_t&&_(w.lightMap.channel),bumpMapUv:at&&_(w.bumpMap.channel),normalMapUv:Tt&&_(w.normalMap.channel),displacementMapUv:gt&&_(w.displacementMap.channel),emissiveMapUv:Ht&&_(w.emissiveMap.channel),metalnessMapUv:St&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:xt&&_(w.anisotropyMap.channel),clearcoatMapUv:Et&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ne&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&_(w.sheenRoughnessMap.channel),specularMapUv:re&&_(w.specularMap.channel),specularColorMapUv:L&&_(w.specularColorMap.channel),specularIntensityMapUv:q&&_(w.specularIntensityMap.channel),transmissionMapUv:S&&_(w.transmissionMap.channel),thicknessMapUv:F&&_(w.thicknessMap.channel),alphaMapUv:B&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Tt||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(ee||B),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:W.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Yt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:ee&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ze,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function p(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(E(y,w),b(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function E(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let y=g[w.type],P;if(y){let Y=Zn[y];P=pp.clone(Y.uniforms)}else P=w.uniforms;return P}function k(w,y){let P;for(let Y=0,W=h.length;Y<W;Y++){let $=h[Y];if($.cacheKey===y){P=$,++P.usedTimes;break}}return P===void 0&&(P=new b_(n,y,w,r),h.push(P)),P}function C(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:k,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:N}}function T_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function E_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Eu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Au(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||E_),i.length>1&&i.sort(d||Eu),s.length>1&&s.sort(d||Eu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function A_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Au,n.set(i,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function R_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var I_=0;function P_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function L_(n){let t=new C_,e=R_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new _e,o=new _e;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,b=0,v=0,k=0,C=0,I=0;l.sort(P_);for(let w=0,y=l.length;w<y;w++){let P=l[w],Y=P.color,W=P.intensity,$=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=Y.r*W,u+=Y.g*W,d+=Y.b*W;else if(P.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(P.sh.coefficients[Z],W);I++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let dt=P.shadow,D=e.get(P);D.shadowIntensity=dt.intensity,D.shadowBias=dt.bias,D.shadowNormalBias=dt.normalBias,D.shadowRadius=dt.radius,D.shadowMapSize=dt.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=P.shadow.matrix,E++}i.directional[f]=Z,f++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(Y).multiplyScalar(W),Z.distance=$,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[_]=Z;let dt=P.shadow;if(P.map&&(i.spotLightMap[k]=P.map,k++,dt.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[_]=dt.matrix,P.castShadow){let D=e.get(P);D.shadowIntensity=dt.intensity,D.shadowBias=dt.bias,D.shadowNormalBias=dt.normalBias,D.shadowRadius=dt.radius,D.shadowMapSize=dt.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=K,v++}_++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(Y).multiplyScalar(W),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Z,m++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let dt=P.shadow,D=e.get(P);D.shadowIntensity=dt.intensity,D.shadowBias=dt.bias,D.shadowNormalBias=dt.normalBias,D.shadowRadius=dt.radius,D.shadowMapSize=dt.mapSize,D.shadowCameraNear=dt.camera.near,D.shadowCameraFar=dt.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=Z,g++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(W),Z.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[p]=Z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==E||N.numPointShadows!==b||N.numSpotShadows!==v||N.numSpotMaps!==k||N.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+k-C,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=E,N.numPointShadows=b,N.numSpotShadows=v,N.numSpotMaps=k,N.numLightProbes=I,i.version=I_++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let b=l[p];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Cu(n){let t=new L_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cu(n),t.set(s,[a])):r>=o.length?(a=new Cu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sl=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(n,t,e){let i=new Lr,s=new mt,r=new mt,o=new Pe,a=new Sl({depthPacking:Ef}),c=new wl,l={},h=e.maxTextureSize,u={[Ni]:en,[en]:Ni,[Ze]:Ze},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let p=this.type;this.render=function(C,I,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Li),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let W=p!==li&&this.type===li,$=p===li&&this.type!==li;for(let K=0,Z=C.length;K<Z;K++){let dt=C[K],D=dt.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let pt=D.getFrameExtents();if(s.multiply(pt),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,D.mapSize.y=r.y)),D.map===null||W===!0||$===!0){let lt=this.type!==li?{minFilter:wn,magFilter:wn}:{};D.map!==null&&D.map.dispose(),D.map=new pi(s.x,s.y,lt),D.map.texture.name=dt.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let Mt=D.getViewportCount();for(let lt=0;lt<Mt;lt++){let Yt=D.getViewport(lt);o.set(r.x*Yt.x,r.y*Yt.y,r.x*Yt.z,r.y*Yt.w),Y.viewport(o),D.updateMatrices(dt,lt),i=D.getFrustum(),v(I,N,D.camera,dt,this.type)}D.isPointLightShadow!==!0&&this.type===li&&E(D,N),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,y,P)};function E(C,I){let N=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new pi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(I,null,N,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(I,null,N,f,_,null)}function b(C,I,N,w){let y=null,P=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)y=P;else if(y=N.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Y=y.uuid,W=I.uuid,$=l[Y];$===void 0&&($={},l[Y]=$);let K=$[W];K===void 0&&(K=y.clone(),$[W]=K,I.addEventListener("dispose",k)),y=K}if(y.visible=I.visible,y.wireframe=I.wireframe,w===li?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=n.properties.get(y);Y.light=N}return y}function v(C,I,N,w,y){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===li)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let W=t.update(C),$=C.material;if(Array.isArray($)){let K=W.groups;for(let Z=0,dt=K.length;Z<dt;Z++){let D=K[Z],pt=$[D.materialIndex];if(pt&&pt.visible){let Mt=b(C,pt,w,y);C.onBeforeShadow(n,C,I,N,W,Mt,D),n.renderBufferDirect(N,null,W,Mt,C,D),C.onAfterShadow(n,C,I,N,W,Mt,D)}}}else if($.visible){let K=b(C,$,w,y);C.onBeforeShadow(n,C,I,N,W,K,null),n.renderBufferDirect(N,null,W,K,C,null),C.onAfterShadow(n,C,I,N,W,K,null)}}let Y=C.children;for(let W=0,$=Y.length;W<$;W++)v(Y[W],I,N,w,y)}function k(C){C.target.removeEventListener("dispose",k);for(let N in l){let w=l[N],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var O_={[Rc]:Ic,[Pc]:Uc,[Lc]:Nc,[Hs]:Dc,[Ic]:Rc,[Uc]:Pc,[Nc]:Lc,[Dc]:Hs};function B_(n,t){function e(){let S=!1,F=new Pe,R=null,B=new Pe(0,0,0,0);return{setMask:function(J){R!==J&&!S&&(n.colorMask(J,J,J,J),R=J)},setLocked:function(J){S=J},setClear:function(J,ot,Pt,Ot,qt){qt===!0&&(J*=Ot,ot*=Ot,Pt*=Ot),F.set(J,ot,Pt,Ot),B.equals(F)===!1&&(n.clearColor(J,ot,Pt,Ot),B.copy(F))},reset:function(){S=!1,R=null,B.set(-1,0,0,0)}}}function i(){let S=!1,F=!1,R=null,B=null,J=null;return{setReversed:function(ot){if(F!==ot){let Pt=t.get("EXT_clip_control");F?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let Ot=J;J=null,this.setClear(Ot)}F=ot},getReversed:function(){return F},setTest:function(ot){ot?ut(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(ot){R!==ot&&!S&&(n.depthMask(ot),R=ot)},setFunc:function(ot){if(F&&(ot=O_[ot]),B!==ot){switch(ot){case Rc:n.depthFunc(n.NEVER);break;case Ic:n.depthFunc(n.ALWAYS);break;case Pc:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}B=ot}},setLocked:function(ot){S=ot},setClear:function(ot){J!==ot&&(F&&(ot=1-ot),n.clearDepth(ot),J=ot)},reset:function(){S=!1,R=null,B=null,J=null,F=!1}}}function s(){let S=!1,F=null,R=null,B=null,J=null,ot=null,Pt=null,Ot=null,qt=null;return{setTest:function(Ft){S||(Ft?ut(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Ft){F!==Ft&&!S&&(n.stencilMask(Ft),F=Ft)},setFunc:function(Ft,Xt,oe){(R!==Ft||B!==Xt||J!==oe)&&(n.stencilFunc(Ft,Xt,oe),R=Ft,B=Xt,J=oe)},setOp:function(Ft,Xt,oe){(ot!==Ft||Pt!==Xt||Ot!==oe)&&(n.stencilOp(Ft,Xt,oe),ot=Ft,Pt=Xt,Ot=oe)},setLocked:function(Ft){S=Ft},setClear:function(Ft){qt!==Ft&&(n.clearStencil(Ft),qt=Ft)},reset:function(){S=!1,F=null,R=null,B=null,J=null,ot=null,Pt=null,Ot=null,qt=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,v=null,k=null,C=null,I=new Bt(0,0,0),N=0,w=!1,y=null,P=null,Y=null,W=null,$=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,dt=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(D)[1]),Z=dt>=1):D.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Z=dt>=2);let pt=null,Mt={},lt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),ie=new Pe().fromArray(lt),j=new Pe().fromArray(Yt);function ht(S,F,R,B){let J=new Uint8Array(4),ot=n.createTexture();n.bindTexture(S,ot),n.texParameteri(S,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(S,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<R;Pt++)S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,B,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(F+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return ot}let yt={};yt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Hs),at(!1),Tt(Rh),ut(n.CULL_FACE),A(Li);function ut(S){h[S]!==!0&&(n.enable(S),h[S]=!0)}function Dt(S){h[S]!==!1&&(n.disable(S),h[S]=!1)}function Lt(S,F){return u[S]!==F?(n.bindFramebuffer(S,F),u[S]=F,S===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=F),S===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=F),!0):!1}function bt(S,F){let R=f,B=!1;if(S){R=d.get(F),R===void 0&&(R=[],d.set(F,R));let J=S.textures;if(R.length!==J.length||R[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,Pt=J.length;ot<Pt;ot++)R[ot]=n.COLOR_ATTACHMENT0+ot;R.length=J.length,B=!0}}else R[0]!==n.BACK&&(R[0]=n.BACK,B=!0);B&&n.drawBuffers(R)}function ee(S){return g!==S?(n.useProgram(S),g=S,!0):!1}let st={[ts]:n.FUNC_ADD,[Qd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};st[tf]=n.MIN,st[ef]=n.MAX;let ft={[nf]:n.ZERO,[sf]:n.ONE,[rf]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[af]:n.DST_ALPHA,[of]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[hf]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[pf]:n.CONSTANT_ALPHA,[mf]:n.ONE_MINUS_CONSTANT_ALPHA};function A(S,F,R,B,J,ot,Pt,Ot,qt,Ft){if(S===Li){_===!0&&(Dt(n.BLEND),_=!1);return}if(_===!1&&(ut(n.BLEND),_=!0),S!==Kd){if(S!==m||Ft!==w){if((p!==ts||v!==ts)&&(n.blendEquation(n.FUNC_ADD),p=ts,v=ts),Ft)switch(S){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}E=null,b=null,k=null,C=null,I.set(0,0,0),N=0,m=S,w=Ft}return}J=J||F,ot=ot||R,Pt=Pt||B,(F!==p||J!==v)&&(n.blendEquationSeparate(st[F],st[J]),p=F,v=J),(R!==E||B!==b||ot!==k||Pt!==C)&&(n.blendFuncSeparate(ft[R],ft[B],ft[ot],ft[Pt]),E=R,b=B,k=ot,C=Pt),(Ot.equals(I)===!1||qt!==N)&&(n.blendColor(Ot.r,Ot.g,Ot.b,qt),I.copy(Ot),N=qt),m=S,w=!1}function _t(S,F){S.side===Ze?Dt(n.CULL_FACE):ut(n.CULL_FACE);let R=S.side===en;F&&(R=!R),at(R),S.blending===Bs&&S.transparent===!1?A(Li):A(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),o.setFunc(S.depthFunc),o.setTest(S.depthTest),o.setMask(S.depthWrite),r.setMask(S.colorWrite);let B=S.stencilWrite;a.setTest(B),B&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Ht(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(S){y!==S&&(S?n.frontFace(n.CW):n.frontFace(n.CCW),y=S)}function Tt(S){S!==Zd?(ut(n.CULL_FACE),S!==P&&(S===Rh?n.cullFace(n.BACK):S===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),P=S}function gt(S){S!==Y&&(Z&&n.lineWidth(S),Y=S)}function Ht(S,F,R){S?(ut(n.POLYGON_OFFSET_FILL),(W!==F||$!==R)&&(n.polygonOffset(F,R),W=F,$=R)):Dt(n.POLYGON_OFFSET_FILL)}function St(S){S?ut(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function T(S){S===void 0&&(S=n.TEXTURE0+K-1),pt!==S&&(n.activeTexture(S),pt=S)}function x(S,F,R){R===void 0&&(pt===null?R=n.TEXTURE0+K-1:R=pt);let B=Mt[R];B===void 0&&(B={type:void 0,texture:void 0},Mt[R]=B),(B.type!==S||B.texture!==F)&&(pt!==R&&(n.activeTexture(R),pt=R),n.bindTexture(S,F||yt[S]),B.type=S,B.texture=F)}function X(){let S=Mt[pt];S!==void 0&&S.type!==void 0&&(n.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ut(){try{n.texSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Rt(){try{n.texImage2D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function kt(S){ie.equals(S)===!1&&(n.scissor(S.x,S.y,S.z,S.w),ie.copy(S))}function It(S){j.equals(S)===!1&&(n.viewport(S.x,S.y,S.z,S.w),j.copy(S))}function re(S,F){let R=l.get(F);R===void 0&&(R=new WeakMap,l.set(F,R));let B=R.get(S);B===void 0&&(B=n.getUniformBlockIndex(F,S.name),R.set(S,B))}function L(S,F){let B=l.get(F).get(S);c.get(F)!==B&&(n.uniformBlockBinding(F,B,S.__bindingPointIndex),c.set(F,B))}function q(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pt=null,Mt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,b=null,v=null,k=null,C=null,I=new Bt(0,0,0),N=0,w=!1,y=null,P=null,Y=null,W=null,$=null,ie.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Dt,bindFramebuffer:Lt,drawBuffers:bt,useProgram:ee,setBlending:A,setMaterial:_t,setFlipSided:at,setCullFace:Tt,setLineWidth:gt,setPolygonOffset:Ht,setScissorTest:St,activeTexture:T,bindTexture:x,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Rt,texImage3D:zt,updateUBOMapping:re,uniformBlockBinding:L,texStorage2D:ne,texStorage3D:it,texSubImage2D:tt,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:kt,viewport:It,reset:q}}function Ru(n,t,e,i){let s=z_(i);switch(e){case Xu:return n*t;case Yu:return n*t;case $u:return n*t*2;case th:return n*t/s.components*s.byteLength;case eh:return n*t/s.components*s.byteLength;case Zu:return n*t*2/s.components*s.byteLength;case nh:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case ih:return n*t*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case Hc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Vc:return Math.max(n,8)*Math.max(t,8)/2;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vo:case ol:case al:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ju:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ll:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z_(n){switch(n){case fi:case Hu:return{byteLength:1,components:1};case Rr:case Gu:case kr:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case rs:case Kl:case Kn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function k_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):Wo("canvas")}function _(T,x,X){let Q=1,rt=St(T);if((rt.width>X||rt.height>X)&&(Q=X/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let tt=Math.floor(Q*rt.width),Ut=Math.floor(Q*rt.height);u===void 0&&(u=g(tt,Ut));let xt=x?g(tt,Ut):u;return xt.width=tt,xt.height=Ut,xt.getContext("2d").drawImage(T,0,0,tt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Ut+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,X,Q,rt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let tt=x;if(x===n.RED&&(X===n.FLOAT&&(tt=n.R32F),X===n.HALF_FLOAT&&(tt=n.R16F),X===n.UNSIGNED_BYTE&&(tt=n.R8)),x===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.R8UI),X===n.UNSIGNED_SHORT&&(tt=n.R16UI),X===n.UNSIGNED_INT&&(tt=n.R32UI),X===n.BYTE&&(tt=n.R8I),X===n.SHORT&&(tt=n.R16I),X===n.INT&&(tt=n.R32I)),x===n.RG&&(X===n.FLOAT&&(tt=n.RG32F),X===n.HALF_FLOAT&&(tt=n.RG16F),X===n.UNSIGNED_BYTE&&(tt=n.RG8)),x===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RG8UI),X===n.UNSIGNED_SHORT&&(tt=n.RG16UI),X===n.UNSIGNED_INT&&(tt=n.RG32UI),X===n.BYTE&&(tt=n.RG8I),X===n.SHORT&&(tt=n.RG16I),X===n.INT&&(tt=n.RG32I)),x===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),X===n.UNSIGNED_INT&&(tt=n.RGB32UI),X===n.BYTE&&(tt=n.RGB8I),X===n.SHORT&&(tt=n.RGB16I),X===n.INT&&(tt=n.RGB32I)),x===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),X===n.UNSIGNED_INT&&(tt=n.RGBA32UI),X===n.BYTE&&(tt=n.RGBA8I),X===n.SHORT&&(tt=n.RGBA16I),X===n.INT&&(tt=n.RGBA32I)),x===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),x===n.RGBA){let Ut=rt?Sa:he.getTransfer(Q);X===n.FLOAT&&(tt=n.RGBA32F),X===n.HALF_FLOAT&&(tt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(tt=Ut===xe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(T,x){let X;return T?x===null||x===rs||x===Xs?X=n.DEPTH24_STENCIL8:x===Kn?X=n.DEPTH32F_STENCIL8:x===Rr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rs||x===Xs?X=n.DEPTH_COMPONENT24:x===Kn?X=n.DEPTH_COMPONENT32F:x===Rr&&(X=n.DEPTH_COMPONENT16),X}function k(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==wn&&T.minFilter!==Jn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function C(T){let x=T.target;x.removeEventListener("dispose",C),N(x),x.isVideoTexture&&h.delete(x)}function I(T){let x=T.target;x.removeEventListener("dispose",I),y(x)}function N(T){let x=i.get(T);if(x.__webglInit===void 0)return;let X=T.source,Q=d.get(X);if(Q){let rt=Q[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(T),Object.keys(Q).length===0&&d.delete(X)}i.remove(T)}function w(T){let x=i.get(T);n.deleteTexture(x.__webglTexture);let X=T.source,Q=d.get(X);delete Q[x.__cacheKey],o.memory.textures--}function y(T){let x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let rt=0;rt<x.__webglFramebuffer[Q].length;rt++)n.deleteFramebuffer(x.__webglFramebuffer[Q][rt]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let X=T.textures;for(let Q=0,rt=X.length;Q<rt;Q++){let tt=i.get(X[Q]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(T)}let P=0;function Y(){P=0}function W(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function $(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function K(T,x){let X=i.get(T);if(T.isVideoTexture&&gt(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,T,x);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+x)}function Z(T,x){let X=i.get(T);if(T.version>0&&X.__version!==T.version){j(X,T,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+x)}function dt(T,x){let X=i.get(T);if(T.version>0&&X.__version!==T.version){j(X,T,x);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+x)}function D(T,x){let X=i.get(T);if(T.version>0&&X.__version!==T.version){ht(X,T,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+x)}let pt={[Cr]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[Bc]:n.MIRRORED_REPEAT},Mt={[wn]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[ho]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},lt={[Cf]:n.NEVER,[Uf]:n.ALWAYS,[Rf]:n.LESS,[Qu]:n.LEQUAL,[If]:n.EQUAL,[Df]:n.GEQUAL,[Pf]:n.GREATER,[Lf]:n.NOTEQUAL};function Yt(T,x){if(x.type===Kn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Jn||x.magFilter===Za||x.magFilter===ho||x.magFilter===ss||x.minFilter===Jn||x.minFilter===Za||x.minFilter===ho||x.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,pt[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,pt[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,pt[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Mt[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Mt[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===wn||x.minFilter!==ho&&x.minFilter!==ss||x.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ie(T,x){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",C));let Q=x.source,rt=d.get(Q);rt===void 0&&(rt={},d.set(Q,rt));let tt=$(x);if(tt!==T.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[tt].usedTimes++;let Ut=rt[T.__cacheKey];Ut!==void 0&&(rt[T.__cacheKey].usedTimes--,Ut.usedTimes===0&&w(x)),T.__cacheKey=tt,T.__webglTexture=rt[tt].texture}return X}function j(T,x,X){let Q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=n.TEXTURE_3D);let rt=ie(T,x),tt=x.source;e.bindTexture(Q,T.__webglTexture,n.TEXTURE0+X);let Ut=i.get(tt);if(tt.version!==Ut.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);let xt=he.getPrimaries(he.workingColorSpace),Et=x.colorSpace===Pi?null:he.getPrimaries(x.colorSpace),ne=x.colorSpace===Pi||xt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let it=_(x.image,!1,s.maxTextureSize);it=Ht(x,it);let Rt=r.convert(x.format,x.colorSpace),zt=r.convert(x.type),kt=b(x.internalFormat,Rt,zt,x.colorSpace,x.isVideoTexture);Yt(Q,x);let It,re=x.mipmaps,L=x.isVideoTexture!==!0,q=Ut.__version===void 0||rt===!0,S=tt.dataReady,F=k(x,it);if(x.isDepthTexture)kt=v(x.format===qs,x.type),q&&(L?e.texStorage2D(n.TEXTURE_2D,1,kt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,kt,it.width,it.height,0,Rt,zt,null));else if(x.isDataTexture)if(re.length>0){L&&q&&e.texStorage2D(n.TEXTURE_2D,F,kt,re[0].width,re[0].height);for(let R=0,B=re.length;R<B;R++)It=re[R],L?S&&e.texSubImage2D(n.TEXTURE_2D,R,0,0,It.width,It.height,Rt,zt,It.data):e.texImage2D(n.TEXTURE_2D,R,kt,It.width,It.height,0,Rt,zt,It.data);x.generateMipmaps=!1}else L?(q&&e.texStorage2D(n.TEXTURE_2D,F,kt,it.width,it.height),S&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Rt,zt,it.data)):e.texImage2D(n.TEXTURE_2D,0,kt,it.width,it.height,0,Rt,zt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,F,kt,re[0].width,re[0].height,it.depth);for(let R=0,B=re.length;R<B;R++)if(It=re[R],x.format!==Hn)if(Rt!==null)if(L){if(S)if(x.layerUpdates.size>0){let J=Ru(It.width,It.height,x.format,x.type);for(let ot of x.layerUpdates){let Pt=It.data.subarray(ot*J/It.data.BYTES_PER_ELEMENT,(ot+1)*J/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,ot,It.width,It.height,1,Rt,Pt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,It.width,It.height,it.depth,Rt,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,R,kt,It.width,It.height,it.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?S&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,R,0,0,0,It.width,It.height,it.depth,Rt,zt,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,R,kt,It.width,It.height,it.depth,0,Rt,zt,It.data)}else{L&&q&&e.texStorage2D(n.TEXTURE_2D,F,kt,re[0].width,re[0].height);for(let R=0,B=re.length;R<B;R++)It=re[R],x.format!==Hn?Rt!==null?L?S&&e.compressedTexSubImage2D(n.TEXTURE_2D,R,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(n.TEXTURE_2D,R,kt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?S&&e.texSubImage2D(n.TEXTURE_2D,R,0,0,It.width,It.height,Rt,zt,It.data):e.texImage2D(n.TEXTURE_2D,R,kt,It.width,It.height,0,Rt,zt,It.data)}else if(x.isDataArrayTexture)if(L){if(q&&e.texStorage3D(n.TEXTURE_2D_ARRAY,F,kt,it.width,it.height,it.depth),S)if(x.layerUpdates.size>0){let R=Ru(it.width,it.height,x.format,x.type);for(let B of x.layerUpdates){let J=it.data.subarray(B*R/it.data.BYTES_PER_ELEMENT,(B+1)*R/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,B,it.width,it.height,1,Rt,zt,J)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Rt,zt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,it.width,it.height,it.depth,0,Rt,zt,it.data);else if(x.isData3DTexture)L?(q&&e.texStorage3D(n.TEXTURE_3D,F,kt,it.width,it.height,it.depth),S&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Rt,zt,it.data)):e.texImage3D(n.TEXTURE_3D,0,kt,it.width,it.height,it.depth,0,Rt,zt,it.data);else if(x.isFramebufferTexture){if(q)if(L)e.texStorage2D(n.TEXTURE_2D,F,kt,it.width,it.height);else{let R=it.width,B=it.height;for(let J=0;J<F;J++)e.texImage2D(n.TEXTURE_2D,J,kt,R,B,0,Rt,zt,null),R>>=1,B>>=1}}else if(re.length>0){if(L&&q){let R=St(re[0]);e.texStorage2D(n.TEXTURE_2D,F,kt,R.width,R.height)}for(let R=0,B=re.length;R<B;R++)It=re[R],L?S&&e.texSubImage2D(n.TEXTURE_2D,R,0,0,Rt,zt,It):e.texImage2D(n.TEXTURE_2D,R,kt,Rt,zt,It);x.generateMipmaps=!1}else if(L){if(q){let R=St(it);e.texStorage2D(n.TEXTURE_2D,F,kt,R.width,R.height)}S&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,zt,it)}else e.texImage2D(n.TEXTURE_2D,0,kt,Rt,zt,it);m(x)&&p(Q),Ut.__version=tt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ht(T,x,X){if(x.image.length!==6)return;let Q=ie(T,x),rt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+X);let tt=i.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(n.TEXTURE0+X);let Ut=he.getPrimaries(he.workingColorSpace),xt=x.colorSpace===Pi?null:he.getPrimaries(x.colorSpace),Et=x.colorSpace===Pi||Ut===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ne=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,Rt=[];for(let B=0;B<6;B++)!ne&&!it?Rt[B]=_(x.image[B],!0,s.maxCubemapSize):Rt[B]=it?x.image[B].image:x.image[B],Rt[B]=Ht(x,Rt[B]);let zt=Rt[0],kt=r.convert(x.format,x.colorSpace),It=r.convert(x.type),re=b(x.internalFormat,kt,It,x.colorSpace),L=x.isVideoTexture!==!0,q=tt.__version===void 0||Q===!0,S=rt.dataReady,F=k(x,zt);Yt(n.TEXTURE_CUBE_MAP,x);let R;if(ne){L&&q&&e.texStorage2D(n.TEXTURE_CUBE_MAP,F,re,zt.width,zt.height);for(let B=0;B<6;B++){R=Rt[B].mipmaps;for(let J=0;J<R.length;J++){let ot=R[J];x.format!==Hn?kt!==null?L?S&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,ot.width,ot.height,kt,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,re,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?S&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,ot.width,ot.height,kt,It,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,re,ot.width,ot.height,0,kt,It,ot.data)}}}else{if(R=x.mipmaps,L&&q){R.length>0&&F++;let B=St(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,F,re,B.width,B.height)}for(let B=0;B<6;B++)if(it){L?S&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Rt[B].width,Rt[B].height,kt,It,Rt[B].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,re,Rt[B].width,Rt[B].height,0,kt,It,Rt[B].data);for(let J=0;J<R.length;J++){let Pt=R[J].image[B].image;L?S&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,Pt.width,Pt.height,kt,It,Pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,re,Pt.width,Pt.height,0,kt,It,Pt.data)}}else{L?S&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,kt,It,Rt[B]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,re,kt,It,Rt[B]);for(let J=0;J<R.length;J++){let ot=R[J];L?S&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,kt,It,ot.image[B]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,re,kt,It,ot.image[B])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),tt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function yt(T,x,X,Q,rt,tt){let Ut=r.convert(X.format,X.colorSpace),xt=r.convert(X.type),Et=b(X.internalFormat,Ut,xt,X.colorSpace),ne=i.get(x),it=i.get(X);if(it.__renderTarget=x,!ne.__hasExternalTextures){let Rt=Math.max(1,x.width>>tt),zt=Math.max(1,x.height>>tt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Et,Rt,zt,x.depth,0,Ut,xt,null):e.texImage2D(rt,tt,Et,Rt,zt,0,Ut,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,rt,it.__webglTexture,0,at(x)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,rt,it.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(T,x,X){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){let Q=x.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=v(x.stencilBuffer,rt),Ut=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=at(x);Tt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,tt,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,tt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,tt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,T)}else{let Q=x.textures;for(let rt=0;rt<Q.length;rt++){let tt=Q[rt],Ut=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),Et=b(tt.internalFormat,Ut,xt,tt.colorSpace),ne=at(x);X&&Tt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Et,x.width,x.height):Tt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,Et,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Et,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(x.depthTexture);Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);let rt=Q.__webglTexture,tt=at(x);if(x.depthTexture.format===zs)Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(x.depthTexture.format===qs)Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(T){let x=i.get(T),X=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){let rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=Q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Dt(x.__webglFramebuffer,T)}else if(X){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=n.createRenderbuffer(),ut(x.__webglDepthbuffer[Q],T,!1);else{let rt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=x.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ut(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(T,x,X){let Q=i.get(T);x!==void 0&&yt(Q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Lt(T)}function ee(T){let x=T.texture,X=i.get(T),Q=i.get(x);T.addEventListener("dispose",I);let rt=T.textures,tt=T.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=x.version,o.memory.textures++),tt){X.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[xt]=[];for(let Et=0;Et<x.mipmaps.length;Et++)X.__webglFramebuffer[xt][Et]=n.createFramebuffer()}else X.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let xt=0;xt<x.mipmaps.length;xt++)X.__webglFramebuffer[xt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let xt=0,Et=rt.length;xt<Et;xt++){let ne=i.get(rt[xt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Tt(T)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Et=rt[xt];X.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);let ne=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),Rt=b(Et.internalFormat,ne,it,Et.colorSpace,T.isXRRenderTarget===!0),zt=at(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,Rt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,x);for(let xt=0;xt<6;xt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Et=0;Et<x.mipmaps.length;Et++)yt(X.__webglFramebuffer[xt][Et],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else yt(X.__webglFramebuffer[xt],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,Et=rt.length;xt<Et;xt++){let ne=rt[xt],it=i.get(ne);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Yt(n.TEXTURE_2D,ne),yt(X.__webglFramebuffer,T,ne,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(ne)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Q.__webglTexture),Yt(xt,x),x.mipmaps&&x.mipmaps.length>0)for(let Et=0;Et<x.mipmaps.length;Et++)yt(X.__webglFramebuffer[Et],T,x,n.COLOR_ATTACHMENT0,xt,Et);else yt(X.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,xt,0);m(x)&&p(xt),e.unbindTexture()}T.depthBuffer&&Lt(T)}function st(T){let x=T.textures;for(let X=0,Q=x.length;X<Q;X++){let rt=x[X];if(m(rt)){let tt=E(T),Ut=i.get(rt).__webglTexture;e.bindTexture(tt,Ut),p(tt),e.unbindTexture()}}}let ft=[],A=[];function _t(T){if(T.samples>0){if(Tt(T)===!1){let x=T.textures,X=T.width,Q=T.height,rt=n.COLOR_BUFFER_BIT,tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(T),xt=x.length>1;if(xt)for(let Et=0;Et<x.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Et=0;Et<x.length;Et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Et]);let ne=i.get(x[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,rt,n.NEAREST),c===!0&&(ft.length=0,A.length=0,ft.push(n.COLOR_ATTACHMENT0+Et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ft.push(tt),A.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<x.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Et]);let ne=i.get(x[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function at(T){return Math.min(s.maxSamples,T.samples)}function Tt(T){let x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Ht(T,x){let X=T.colorSpace,Q=T.format,rt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||X!==Qs&&X!==Pi&&(he.getTransfer(X)===xe?(Q!==Hn||rt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function St(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=Z,this.setTexture3D=dt,this.setTextureCube=D,this.rebindTextures=bt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Tt}function V_(n,t){function e(i,s=Pi){let r,o=he.getTransfer(s);if(i===fi)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Kl)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Hn)return n.RGBA;if(i===Yu)return n.LUMINANCE;if(i===$u)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===eh)return n.RED_INTEGER;if(i===Zu)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===Oo||i===Bo||i===zo||i===ko)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===kc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Wc)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===qc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc||i===Qc||i===jc||i===tl||i===el||i===nl||i===il||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===ol||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vo)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ju||i===cl||i===ll||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tl=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},H_={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Al=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new El,m=e.getContextAttributes(),p=null,E=null,b=[],v=[],k=new mt,C=null,I=new un;I.viewport=new Pe;let N=new un;N.viewport=new Pe;let w=[I,N],y=new Tl,P=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ht=b[j];return ht===void 0&&(ht=new Tr,b[j]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(j){let ht=b[j];return ht===void 0&&(ht=new Tr,b[j]=ht),ht.getGripSpace()},this.getHand=function(j){let ht=b[j];return ht===void 0&&(ht=new Tr,b[j]=ht),ht.getHandSpace()};function W(j){let ht=v.indexOf(j.inputSource);if(ht===-1)return;let yt=b[ht];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",K);for(let j=0;j<b.length;j++){let ht=v[j];ht!==null&&(v[j]=null,b[j].disconnect(ht))}P=null,Y=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,E=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",$),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new pi(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,yt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?qs:zs,yt=m.stencil?Xs:rs);let Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new pi(d.textureWidth,d.textureHeight,{format:Hn,type:fi,depthTexture:new ta(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(j){for(let ht=0;ht<j.removed.length;ht++){let yt=j.removed[ht],ut=v.indexOf(yt);ut>=0&&(v[ut]=null,b[ut].disconnect(yt))}for(let ht=0;ht<j.added.length;ht++){let yt=j.added[ht],ut=v.indexOf(yt);if(ut===-1){for(let Lt=0;Lt<b.length;Lt++)if(Lt>=v.length){v.push(yt),ut=Lt;break}else if(v[Lt]===null){v[Lt]=yt,ut=Lt;break}if(ut===-1)break}let Dt=b[ut];Dt&&Dt.connect(yt)}}let Z=new O,dt=new O;function D(j,ht,yt){Z.setFromMatrixPosition(ht.matrixWorld),dt.setFromMatrixPosition(yt.matrixWorld);let ut=Z.distanceTo(dt),Dt=ht.projectionMatrix.elements,Lt=yt.projectionMatrix.elements,bt=Dt[14]/(Dt[10]-1),ee=Dt[14]/(Dt[10]+1),st=(Dt[9]+1)/Dt[5],ft=(Dt[9]-1)/Dt[5],A=(Dt[8]-1)/Dt[0],_t=(Lt[8]+1)/Lt[0],at=bt*A,Tt=bt*_t,gt=ut/(-A+_t),Ht=gt*-A;if(ht.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Dt[10]===-1)j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let St=bt+gt,T=ee+gt,x=at-Ht,X=Tt+(ut-Ht),Q=st*ee/T*St,rt=ft*ee/T*St;j.projectionMatrix.makePerspective(x,X,Q,rt,St,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,ht){ht===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ht.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ht=j.near,yt=j.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=N.near=I.near=ht,y.far=N.far=I.far=yt,(P!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,Y=y.far),I.layers.mask=j.layers.mask|2,N.layers.mask=j.layers.mask|4,y.layers.mask=I.layers.mask|N.layers.mask;let ut=j.parent,Dt=y.cameras;pt(y,ut);for(let Lt=0;Lt<Dt.length;Lt++)pt(Dt[Lt],ut);Dt.length===2?D(y,I,N):y.projectionMatrix.copy(I.projectionMatrix),Mt(j,y,ut)};function Mt(j,ht,yt){yt===null?j.matrix.copy(ht.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ht.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ht.projectionMatrix),j.projectionMatrixInverse.copy(ht.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ir*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let lt=null;function Yt(j,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ut=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Lt=0;Lt<yt.length;Lt++){let bt=yt[Lt],ee=null;if(f!==null)ee=f.getViewport(bt);else{let ft=u.getViewSubImage(d,bt);ee=ft.viewport,Lt===0&&(t.setRenderTargetTextures(E,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(E))}let st=w[Lt];st===void 0&&(st=new un,st.layers.enable(Lt),st.viewport=new Pe,w[Lt]=st),st.matrix.fromArray(bt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(bt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ee.x,ee.y,ee.width,ee.height),Lt===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(st)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Lt=u.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let yt=0;yt<b.length;yt++){let ut=v[yt],Dt=b[yt];ut!==null&&Dt!==void 0&&Dt.update(ut,ht,l||o)}lt&&lt(j,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let ie=new id;ie.setAnimationLoop(Yt),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}},Qi=new Tn,X_=new _e;function q_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,nd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),b=E.envMap,v=E.envMapRotation;b&&(m.envMap.value=b,Qi.copy(v),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Qi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Y_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){let v=b.program;i.uniformBlockBinding(E,v)}function l(E,b){let v=s[E.id];v===void 0&&(g(E),v=h(E),s[E.id]=v,E.addEventListener("dispose",m));let k=b.program;i.updateUBOMapping(E,k);let C=t.render.frame;r[E.id]!==C&&(d(E),r[E.id]=C)}function h(E){let b=u();E.__bindingPointIndex=b;let v=n.createBuffer(),k=E.__size,C=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,k,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let b=s[E.id],v=E.uniforms,k=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,I=v.length;C<I;C++){let N=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,y=N.length;w<y;w++){let P=N[w];if(f(P,C,w,k)===!0){let Y=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],$=0;for(let K=0;K<W.length;K++){let Z=W[K],dt=_(Z);typeof Z=="number"||typeof Z=="boolean"?(P.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,Y+$,P.__data)):Z.isMatrix3?(P.__data[0]=Z.elements[0],P.__data[1]=Z.elements[1],P.__data[2]=Z.elements[2],P.__data[3]=0,P.__data[4]=Z.elements[3],P.__data[5]=Z.elements[4],P.__data[6]=Z.elements[5],P.__data[7]=0,P.__data[8]=Z.elements[6],P.__data[9]=Z.elements[7],P.__data[10]=Z.elements[8],P.__data[11]=0):(Z.toArray(P.__data,$),$+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(E,b,v,k){let C=E.value,I=b+"_"+v;if(k[I]===void 0)return typeof C=="number"||typeof C=="boolean"?k[I]=C:k[I]=C.clone(),!0;{let N=k[I];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return k[I]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(E){let b=E.uniforms,v=0,k=16;for(let I=0,N=b.length;I<N;I++){let w=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,P=w.length;y<P;y++){let Y=w[y],W=Array.isArray(Y.value)?Y.value:[Y.value];for(let $=0,K=W.length;$<K;$++){let Z=W[$],dt=_(Z),D=v%k,pt=D%dt.boundary,Mt=D+pt;v+=pt,Mt!==0&&k-Mt<dt.storage&&(v+=k-Mt),Y.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=dt.storage}}}let C=v%k;return C>0&&(v+=k-C),E.__size=v,E.__cache={},this}function _(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){let b=E.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ea=class{constructor(t={}){let{canvas:e=Kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Di,this.toneMappingExposure=1;let v=this,k=!1,C=0,I=0,N=null,w=-1,y=null,P=new Pe,Y=new Pe,W=null,$=new Bt(0),K=0,Z=e.width,dt=e.height,D=1,pt=null,Mt=null,lt=new Pe(0,0,Z,dt),Yt=new Pe(0,0,Z,dt),ie=!1,j=new Lr,ht=!1,yt=!1,ut=new _e,Dt=new _e,Lt=new O,bt=new Pe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ft(){return N===null?D:1}let A=i;function _t(M,V){return e.getContext(M,V)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",ot,!1),A===null){let V="webgl2";if(A=_t(V,M),A===null)throw _t(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let at,Tt,gt,Ht,St,T,x,X,Q,rt,tt,Ut,xt,Et,ne,it,Rt,zt,kt,It,re,L,q,S;function F(){at=new l0(A),at.init(),L=new V_(A,at),Tt=new i0(A,at,t,L),gt=new B_(A,at),Tt.reverseDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),Ht=new d0(A),St=new T_,T=new k_(A,at,gt,St,Tt,L,Ht),x=new r0(v),X=new c0(v),Q=new vp(A),q=new e0(A,Q),rt=new h0(A,Q,Ht,q),tt=new p0(A,rt,Q,Ht),kt=new f0(A,Tt,T),it=new s0(St),Ut=new w_(v,x,X,at,Tt,q,it),xt=new q_(v,St),Et=new A_,ne=new D_(at),zt=new t0(v,x,X,gt,tt,f,c),Rt=new F_(v,tt,Tt),S=new Y_(A,Ht,Tt,gt),It=new n0(A,at,Ht),re=new u0(A,at,Ht),Ht.programs=Ut.programs,v.capabilities=Tt,v.extensions=at,v.properties=St,v.renderLists=Et,v.shadowMap=Rt,v.state=gt,v.info=Ht}F();let R=new Al(v,A);this.xr=R,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(M){M!==void 0&&(D=M,this.setSize(Z,dt,!1))},this.getSize=function(M){return M.set(Z,dt)},this.setSize=function(M,V,z=!0){if(R.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,dt=V,e.width=Math.floor(M*D),e.height=Math.floor(V*D),z===!0&&(e.style.width=M+"px",e.style.height=V+"px"),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(Z*D,dt*D).floor()},this.setDrawingBufferSize=function(M,V,z){Z=M,dt=V,D=z,e.width=Math.floor(M*z),e.height=Math.floor(V*z),this.setViewport(0,0,M,V)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(lt)},this.setViewport=function(M,V,z,H){M.isVector4?lt.set(M.x,M.y,M.z,M.w):lt.set(M,V,z,H),gt.viewport(P.copy(lt).multiplyScalar(D).round())},this.getScissor=function(M){return M.copy(Yt)},this.setScissor=function(M,V,z,H){M.isVector4?Yt.set(M.x,M.y,M.z,M.w):Yt.set(M,V,z,H),gt.scissor(Y.copy(Yt).multiplyScalar(D).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){gt.setScissorTest(ie=M)},this.setOpaqueSort=function(M){pt=M},this.setTransparentSort=function(M){Mt=M},this.getClearColor=function(M){return M.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(M=!0,V=!0,z=!0){let H=0;if(M){let U=!1;if(N!==null){let nt=N.texture.format;U=nt===ih||nt===nh||nt===eh}if(U){let nt=N.texture.type,et=nt===fi||nt===rs||nt===Rr||nt===Xs||nt===Ql||nt===jl,ct=zt.getClearColor(),At=zt.getClearAlpha(),Gt=ct.r,Wt=ct.g,Ct=ct.b;et?(g[0]=Gt,g[1]=Wt,g[2]=Ct,g[3]=At,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Gt,_[1]=Wt,_[2]=Ct,_[3]=At,A.clearBufferiv(A.COLOR,0,_))}else H|=A.COLOR_BUFFER_BIT}V&&(H|=A.DEPTH_BUFFER_BIT),z&&(H|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Et.dispose(),ne.dispose(),St.dispose(),x.dispose(),X.dispose(),tt.dispose(),q.dispose(),S.dispose(),Ut.dispose(),R.dispose(),R.removeEventListener("sessionstart",Zt),R.removeEventListener("sessionend",Ye),ve.stop()};function B(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let M=Ht.autoReset,V=Rt.enabled,z=Rt.autoUpdate,H=Rt.needsUpdate,U=Rt.type;F(),Ht.autoReset=M,Rt.enabled=V,Rt.autoUpdate=z,Rt.needsUpdate=H,Rt.type=U}function ot(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Pt(M){let V=M.target;V.removeEventListener("dispose",Pt),Ot(V)}function Ot(M){qt(M),St.remove(M)}function qt(M){let V=St.get(M).programs;V!==void 0&&(V.forEach(function(z){Ut.releaseProgram(z)}),M.isShaderMaterial&&Ut.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,z,H,U,nt){V===null&&(V=ee);let et=U.isMesh&&U.matrixWorld.determinant()<0,ct=ei(M,V,z,H,U);gt.setMaterial(H,et);let At=z.index,Gt=1;if(H.wireframe===!0){if(At=rt.getWireframeAttribute(z),At===void 0)return;Gt=2}let Wt=z.drawRange,Ct=z.attributes.position,se=Wt.start*Gt,pe=(Wt.start+Wt.count)*Gt;nt!==null&&(se=Math.max(se,nt.start*Gt),pe=Math.min(pe,(nt.start+nt.count)*Gt)),At!==null?(se=Math.max(se,0),pe=Math.min(pe,At.count)):Ct!=null&&(se=Math.max(se,0),pe=Math.min(pe,Ct.count));let ye=pe-se;if(ye<0||ye===1/0)return;q.setup(U,H,ct,z,At);let $e,ce=It;if(At!==null&&($e=Q.get(At),ce=re,ce.setIndex($e)),U.isMesh)H.wireframe===!0?(gt.setLineWidth(H.wireframeLinewidth*ft()),ce.setMode(A.LINES)):ce.setMode(A.TRIANGLES);else if(U.isLine){let Nt=H.linewidth;Nt===void 0&&(Nt=1),gt.setLineWidth(Nt*ft()),U.isLineSegments?ce.setMode(A.LINES):U.isLineLoop?ce.setMode(A.LINE_LOOP):ce.setMode(A.LINE_STRIP)}else U.isPoints?ce.setMode(A.POINTS):U.isSprite&&ce.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ce.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ce.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Nt=U._multiDrawStarts,ii=U._multiDrawCounts,me=U._multiDrawCount,Bn=At?Q.get(At).bytesPerElement:1,vs=St.get(H).currentProgram.getUniforms();for(let Mn=0;Mn<me;Mn++)vs.setValue(A,"_gl_DrawID",Mn),ce.render(Nt[Mn]/Bn,ii[Mn])}else if(U.isInstancedMesh)ce.renderInstances(se,ye,U.count);else if(z.isInstancedBufferGeometry){let Nt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ii=Math.min(z.instanceCount,Nt);ce.renderInstances(se,ye,ii)}else ce.render(se,ye)};function Ft(M,V,z){M.transparent===!0&&M.side===Ze&&M.forceSinglePass===!1?(M.side=en,M.needsUpdate=!0,We(M,V,z),M.side=Ni,M.needsUpdate=!0,We(M,V,z),M.side=Ze):We(M,V,z)}this.compile=function(M,V,z=null){z===null&&(z=M),p=ne.get(z),p.init(V),b.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),M!==z&&M.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let nt=U.material;if(nt)if(Array.isArray(nt))for(let et=0;et<nt.length;et++){let ct=nt[et];Ft(ct,z,U),H.add(ct)}else Ft(nt,z,U),H.add(nt)}),b.pop(),p=null,H},this.compileAsync=function(M,V,z=null){let H=this.compile(M,V,z);return new Promise(U=>{function nt(){if(H.forEach(function(et){St.get(et).currentProgram.isReady()&&H.delete(et)}),H.size===0){U(M);return}setTimeout(nt,10)}at.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Xt=null;function oe(M){Xt&&Xt(M)}function Zt(){ve.stop()}function Ye(){ve.start()}let ve=new id;ve.setAnimationLoop(oe),typeof self!="undefined"&&ve.setContext(self),this.setAnimationLoop=function(M){Xt=M,R.setAnimationLoop(M),M===null?ve.stop():ve.start()},R.addEventListener("sessionstart",Zt),R.addEventListener("sessionend",Ye),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),R.enabled===!0&&R.isPresenting===!0&&(R.cameraAutoUpdate===!0&&R.updateCamera(V),V=R.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,V,N),p=ne.get(M,b.length),p.init(V),b.push(p),Dt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),j.setFromProjectionMatrix(Dt),yt=this.localClippingEnabled,ht=it.init(this.clippingPlanes,yt),m=Et.get(M,E.length),m.init(),E.push(m),R.enabled===!0&&R.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&Te(nt,V,-1/0,v.sortObjects)}Te(M,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(pt,Mt),st=R.enabled===!1||R.isPresenting===!1||R.hasDepthSensing()===!1,st&&zt.addToRenderList(m,M),this.info.render.frame++,ht===!0&&it.beginShadows();let z=p.state.shadowsArray;Rt.render(z,M,V),ht===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,U=m.transmissive;if(p.setupLights(),V.isArrayCamera){let nt=V.cameras;if(U.length>0)for(let et=0,ct=nt.length;et<ct;et++){let At=nt[et];Kt(H,U,M,At)}st&&zt.render(M);for(let et=0,ct=nt.length;et<ct;et++){let At=nt[et];Ne(m,M,At,At.viewport)}}else U.length>0&&Kt(H,U,M,V),st&&zt.render(M),Ne(m,M,V);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),M.isScene===!0&&M.onAfterRender(v,M,V),q.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ht===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Te(M,V,z,H){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){H&&bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Dt);let et=tt.update(M),ct=M.material;ct.visible&&m.push(M,et,ct,z,bt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){let et=tt.update(M),ct=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),bt.copy(M.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),bt.copy(et.boundingSphere.center)),bt.applyMatrix4(M.matrixWorld).applyMatrix4(Dt)),Array.isArray(ct)){let At=et.groups;for(let Gt=0,Wt=At.length;Gt<Wt;Gt++){let Ct=At[Gt],se=ct[Ct.materialIndex];se&&se.visible&&m.push(M,et,se,z,bt.z,Ct)}}else ct.visible&&m.push(M,et,ct,z,bt.z,null)}}let nt=M.children;for(let et=0,ct=nt.length;et<ct;et++)Te(nt[et],V,z,H)}function Ne(M,V,z,H){let U=M.opaque,nt=M.transmissive,et=M.transparent;p.setupLightsView(z),ht===!0&&it.setGlobalState(v.clippingPlanes,z),H&&gt.viewport(P.copy(H)),U.length>0&&le(U,V,z),nt.length>0&&le(nt,V,z),et.length>0&&le(et,V,z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Kt(M,V,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new pi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?kr:fi,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let nt=p.state.transmissionRenderTarget[H.id],et=H.viewport||P;nt.setSize(et.z,et.w);let ct=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor($),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),st&&zt.render(z);let At=v.toneMapping;v.toneMapping=Di;let Gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ht===!0&&it.setGlobalState(v.clippingPlanes,H),le(M,z,H),T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ct=0,se=V.length;Ct<se;Ct++){let pe=V[Ct],ye=pe.object,$e=pe.geometry,ce=pe.material,Nt=pe.group;if(ce.side===Ze&&ye.layers.test(H.layers)){let ii=ce.side;ce.side=en,ce.needsUpdate=!0,Fe(ye,z,H,$e,ce,Nt),ce.side=ii,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt))}v.setRenderTarget(ct),v.setClearColor($,K),Gt!==void 0&&(H.viewport=Gt),v.toneMapping=At}function le(M,V,z){let H=V.isScene===!0?V.overrideMaterial:null;for(let U=0,nt=M.length;U<nt;U++){let et=M[U],ct=et.object,At=et.geometry,Gt=H===null?et.material:H,Wt=et.group;ct.layers.test(z.layers)&&Fe(ct,V,z,At,Gt,Wt)}}function Fe(M,V,z,H,U,nt){M.onBeforeRender(v,V,z,H,U,nt),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(v,V,z,H,M,nt),U.transparent===!0&&U.side===Ze&&U.forceSinglePass===!1?(U.side=en,U.needsUpdate=!0,v.renderBufferDirect(z,V,H,U,M,nt),U.side=Ni,U.needsUpdate=!0,v.renderBufferDirect(z,V,H,U,M,nt),U.side=Ze):v.renderBufferDirect(z,V,H,U,M,nt),M.onAfterRender(v,V,z,H,U,nt)}function We(M,V,z){V.isScene!==!0&&(V=ee);let H=St.get(M),U=p.state.lights,nt=p.state.shadowsArray,et=U.state.version,ct=Ut.getParameters(M,U.state,nt,V,z),At=Ut.getProgramCacheKey(ct),Gt=H.programs;H.environment=M.isMeshStandardMaterial?V.environment:null,H.fog=V.fog,H.envMap=(M.isMeshStandardMaterial?X:x).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,Gt===void 0&&(M.addEventListener("dispose",Pt),Gt=new Map,H.programs=Gt);let Wt=Gt.get(At);if(Wt!==void 0){if(H.currentProgram===Wt&&H.lightsStateVersion===et)return bi(M,ct),Wt}else ct.uniforms=Ut.getUniforms(M),M.onBeforeCompile(ct,v),Wt=Ut.acquireProgram(ct,At),Gt.set(At,Wt),H.uniforms=ct.uniforms;let Ct=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=it.uniform),bi(M,ct),H.needsLights=ni(M),H.lightsStateVersion=et,H.needsLights&&(Ct.ambientLightColor.value=U.state.ambient,Ct.lightProbe.value=U.state.probe,Ct.directionalLights.value=U.state.directional,Ct.directionalLightShadows.value=U.state.directionalShadow,Ct.spotLights.value=U.state.spot,Ct.spotLightShadows.value=U.state.spotShadow,Ct.rectAreaLights.value=U.state.rectArea,Ct.ltc_1.value=U.state.rectAreaLTC1,Ct.ltc_2.value=U.state.rectAreaLTC2,Ct.pointLights.value=U.state.point,Ct.pointLightShadows.value=U.state.pointShadow,Ct.hemisphereLights.value=U.state.hemi,Ct.directionalShadowMap.value=U.state.directionalShadowMap,Ct.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ct.spotShadowMap.value=U.state.spotShadowMap,Ct.spotLightMatrix.value=U.state.spotLightMatrix,Ct.spotLightMap.value=U.state.spotLightMap,Ct.pointShadowMap.value=U.state.pointShadowMap,Ct.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Wt,H.uniformsList=null,Wt}function Ln(M){if(M.uniformsList===null){let V=M.currentProgram.getUniforms();M.uniformsList=Vs.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function bi(M,V){let z=St.get(M);z.outputColorSpace=V.outputColorSpace,z.batching=V.batching,z.batchingColor=V.batchingColor,z.instancing=V.instancing,z.instancingColor=V.instancingColor,z.instancingMorph=V.instancingMorph,z.skinning=V.skinning,z.morphTargets=V.morphTargets,z.morphNormals=V.morphNormals,z.morphColors=V.morphColors,z.morphTargetsCount=V.morphTargetsCount,z.numClippingPlanes=V.numClippingPlanes,z.numIntersection=V.numClipIntersection,z.vertexAlphas=V.vertexAlphas,z.vertexTangents=V.vertexTangents,z.toneMapping=V.toneMapping}function ei(M,V,z,H,U){V.isScene!==!0&&(V=ee),T.resetTextureUnits();let nt=V.fog,et=H.isMeshStandardMaterial?V.environment:null,ct=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Qs,At=(H.isMeshStandardMaterial?X:x).get(H.envMap||et),Gt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Wt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!z.morphAttributes.position,se=!!z.morphAttributes.normal,pe=!!z.morphAttributes.color,ye=Di;H.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ye=v.toneMapping);let $e=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=$e!==void 0?$e.length:0,Nt=St.get(H),ii=p.state.lights;if(ht===!0&&(yt===!0||M!==y)){let Dn=M===y&&H.id===w;it.setState(H,M,Dn)}let me=!1;H.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ii.state.version||Nt.outputColorSpace!==ct||U.isBatchedMesh&&Nt.batching===!1||!U.isBatchedMesh&&Nt.batching===!0||U.isBatchedMesh&&Nt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Nt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Nt.instancing===!1||!U.isInstancedMesh&&Nt.instancing===!0||U.isSkinnedMesh&&Nt.skinning===!1||!U.isSkinnedMesh&&Nt.skinning===!0||U.isInstancedMesh&&Nt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Nt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Nt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Nt.instancingMorph===!1&&U.morphTexture!==null||Nt.envMap!==At||H.fog===!0&&Nt.fog!==nt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Wt||Nt.morphTargets!==Ct||Nt.morphNormals!==se||Nt.morphColors!==pe||Nt.toneMapping!==ye||Nt.morphTargetsCount!==ce)&&(me=!0):(me=!0,Nt.__version=H.version);let Bn=Nt.currentProgram;me===!0&&(Bn=We(H,V,U));let vs=!1,Mn=!1,fr=!1,Me=Bn.getUniforms(),$n=Nt.uniforms;if(gt.useProgram(Bn.program)&&(vs=!0,Mn=!0,fr=!0),H.id!==w&&(w=H.id,Mn=!0),vs||y!==M){gt.buffers.depth.getReversed()?(ut.copy(M.projectionMatrix),jf(ut),tp(ut),Me.setValue(A,"projectionMatrix",ut)):Me.setValue(A,"projectionMatrix",M.projectionMatrix),Me.setValue(A,"viewMatrix",M.matrixWorldInverse);let Si=Me.map.cameraPosition;Si!==void 0&&Si.setValue(A,Lt.setFromMatrixPosition(M.matrixWorld)),Tt.logarithmicDepthBuffer&&Me.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Mn=!0,fr=!0)}if(U.isSkinnedMesh){Me.setOptional(A,U,"bindMatrix"),Me.setOptional(A,U,"bindMatrixInverse");let Dn=U.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Me.setValue(A,"boneTexture",Dn.boneTexture,T))}U.isBatchedMesh&&(Me.setOptional(A,U,"batchingTexture"),Me.setValue(A,"batchingTexture",U._matricesTexture,T),Me.setOptional(A,U,"batchingIdTexture"),Me.setValue(A,"batchingIdTexture",U._indirectTexture,T),Me.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null&&Me.setValue(A,"batchingColorTexture",U._colorsTexture,T));let pr=z.morphAttributes;if((pr.position!==void 0||pr.normal!==void 0||pr.color!==void 0)&&kt.update(U,z,Bn),(Mn||Nt.receiveShadow!==U.receiveShadow)&&(Nt.receiveShadow=U.receiveShadow,Me.setValue(A,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&($n.envMap.value=At,$n.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&V.environment!==null&&($n.envMapIntensity.value=V.environmentIntensity),Mn&&(Me.setValue(A,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&ae($n,fr),nt&&H.fog===!0&&xt.refreshFogUniforms($n,nt),xt.refreshMaterialUniforms($n,H,D,dt,p.state.transmissionRenderTarget[M.id]),Vs.upload(A,Ln(Nt),$n,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vs.upload(A,Ln(Nt),$n,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(A,"center",U.center),Me.setValue(A,"modelViewMatrix",U.modelViewMatrix),Me.setValue(A,"normalMatrix",U.normalMatrix),Me.setValue(A,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Dn=H.uniformsGroups;for(let Si=0,wi=Dn.length;Si<wi;Si++){let Ch=Dn[Si];S.update(Ch,Bn),S.bind(Ch,Bn)}}return Bn}function ae(M,V){M.ambientLightColor.needsUpdate=V,M.lightProbe.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function ni(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,V,z){St.get(M.texture).__webglTexture=V,St.get(M.depthTexture).__webglTexture=z;let H=St.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,V){let z=St.get(M);z.__webglFramebuffer=V,z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,z=0){N=M,C=V,I=z;let H=!0,U=null,nt=!1,et=!1;if(M){let At=St.get(M);if(At.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(A.FRAMEBUFFER,null),H=!1;else if(At.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(At.__hasExternalTextures)T.rebindTextures(M,St.get(M.texture).__webglTexture,St.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ct=M.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&St.has(Ct)&&(M.width!==Ct.image.width||M.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let Gt=M.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(et=!0);let Wt=St.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?U=Wt[V][z]:U=Wt[V],nt=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?U=St.get(M).__webglMultisampledFramebuffer:Array.isArray(Wt)?U=Wt[z]:U=Wt,P.copy(M.viewport),Y.copy(M.scissor),W=M.scissorTest}else P.copy(lt).multiplyScalar(D).floor(),Y.copy(Yt).multiplyScalar(D).floor(),W=ie;if(gt.bindFramebuffer(A.FRAMEBUFFER,U)&&H&&gt.drawBuffers(M,U),gt.viewport(P),gt.scissor(Y),gt.setScissorTest(W),nt){let At=St.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,z)}else if(et){let At=St.get(M.texture),Gt=V||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.__webglTexture,z||0,Gt)}w=-1},this.readRenderTargetPixels=function(M,V,z,H,U,nt,et){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&et!==void 0&&(ct=ct[et]),ct){gt.bindFramebuffer(A.FRAMEBUFFER,ct);try{let At=M.texture,Gt=At.format,Wt=At.type;if(!Tt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-H&&z>=0&&z<=M.height-U&&A.readPixels(V,z,H,U,L.convert(Gt),L.convert(Wt),nt)}finally{let At=N!==null?St.get(N).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,V,z,H,U,nt,et){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&et!==void 0&&(ct=ct[et]),ct){let At=M.texture,Gt=At.format,Wt=At.type;if(!Tt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=M.width-H&&z>=0&&z<=M.height-U){gt.bindFramebuffer(A.FRAMEBUFFER,ct);let Ct=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.bufferData(A.PIXEL_PACK_BUFFER,nt.byteLength,A.STREAM_READ),A.readPixels(V,z,H,U,L.convert(Gt),L.convert(Wt),0);let se=N!==null?St.get(N).__webglFramebuffer:null;gt.bindFramebuffer(A.FRAMEBUFFER,se);let pe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Qf(A,pe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ct),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,nt),A.deleteBuffer(Ct),A.deleteSync(pe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,V=null,z=0){M.isTexture!==!0&&(Mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1]);let H=Math.pow(2,-z),U=Math.floor(M.image.width*H),nt=Math.floor(M.image.height*H),et=V!==null?V.x:0,ct=V!==null?V.y:0;T.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,et,ct,U,nt),gt.unbindTexture()},this.copyTextureToTexture=function(M,V,z=null,H=null,U=0){M.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],V=arguments[2],U=arguments[3]||0,z=null);let nt,et,ct,At,Gt,Wt,Ct,se,pe,ye=M.isCompressedTexture?M.mipmaps[U]:M.image;z!==null?(nt=z.max.x-z.min.x,et=z.max.y-z.min.y,ct=z.isBox3?z.max.z-z.min.z:1,At=z.min.x,Gt=z.min.y,Wt=z.isBox3?z.min.z:0):(nt=ye.width,et=ye.height,ct=ye.depth||1,At=0,Gt=0,Wt=0),H!==null?(Ct=H.x,se=H.y,pe=H.z):(Ct=0,se=0,pe=0);let $e=L.convert(V.format),ce=L.convert(V.type),Nt;V.isData3DTexture?(T.setTexture3D(V,0),Nt=A.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(T.setTexture2DArray(V,0),Nt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(V,0),Nt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);let ii=A.getParameter(A.UNPACK_ROW_LENGTH),me=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Bn=A.getParameter(A.UNPACK_SKIP_PIXELS),vs=A.getParameter(A.UNPACK_SKIP_ROWS),Mn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ye.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ye.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,At),A.pixelStorei(A.UNPACK_SKIP_ROWS,Gt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Wt);let fr=M.isDataArrayTexture||M.isData3DTexture,Me=V.isDataArrayTexture||V.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let $n=St.get(M),pr=St.get(V),Dn=St.get($n.__renderTarget),Si=St.get(pr.__renderTarget);gt.bindFramebuffer(A.READ_FRAMEBUFFER,Dn.__webglFramebuffer),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let wi=0;wi<ct;wi++)fr&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(M).__webglTexture,U,Wt+wi),M.isDepthTexture?(Me&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(V).__webglTexture,U,pe+wi),A.blitFramebuffer(At,Gt,nt,et,Ct,se,nt,et,A.DEPTH_BUFFER_BIT,A.NEAREST)):Me?A.copyTexSubImage3D(Nt,U,Ct,se,pe+wi,At,Gt,nt,et):A.copyTexSubImage2D(Nt,U,Ct,se,pe+wi,At,Gt,nt,et);gt.bindFramebuffer(A.READ_FRAMEBUFFER,null),gt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Me?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(Nt,U,Ct,se,pe,nt,et,ct,$e,ce,ye.data):V.isCompressedArrayTexture?A.compressedTexSubImage3D(Nt,U,Ct,se,pe,nt,et,ct,$e,ye.data):A.texSubImage3D(Nt,U,Ct,se,pe,nt,et,ct,$e,ce,ye):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,U,Ct,se,nt,et,$e,ce,ye.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,U,Ct,se,ye.width,ye.height,$e,ye.data):A.texSubImage2D(A.TEXTURE_2D,U,Ct,se,nt,et,$e,ce,ye);A.pixelStorei(A.UNPACK_ROW_LENGTH,ii),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,me),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Bn),A.pixelStorei(A.UNPACK_SKIP_ROWS,vs),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Mn),U===0&&V.generateMipmaps&&A.generateMipmap(Nt),gt.unbindTexture()},this.copyTextureToTexture3D=function(M,V,z=null,H=null,U=0){return M.isTexture!==!0&&(Mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,M=arguments[2],V=arguments[3],U=arguments[4]||0),Mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,V,z,H,U)},this.initRenderTarget=function(M){St.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){C=0,I=0,N=null,gt.reset(),q.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Zs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cl=class extends mn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=wn,h=wn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new _e,Iu=new _e,Lo=[],Pu=new gn,$_=new _e,vr=new be,yr=new os,na=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Pu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),yr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Iu.multiplyMatrices(i,Us),vr.matrixWorld=Iu,vr.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let c=Lo[o];c.instanceId=r,c.object=this,e.push(c)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(s*this.count),s,this.count,th,Kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ia=class extends mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,c=new _e;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ze(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends Nn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends Ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Do=new O,Sc=new oh,wc=new oh,Tc=new oh,Nr=class extends Nn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),l=Do);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Sc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),wc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),Tc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),wc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Tc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Sc.calc(c),wc.calc(c),Tc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Z_(n,t){let e=1-n;return e*e*t}function J_(n,t){return 2*(1-n)*n*t}function K_(n,t){return n*n*t}function Er(n,t,e,i){return Z_(n,t)+J_(n,e)+K_(n,i)}function Q_(n,t){let e=1-n;return e*e*e*t}function j_(n,t){let e=1-n;return 3*e*e*n*t}function tx(n,t){return 3*(1-n)*n*n*t}function ex(n,t){return n*n*n*t}function Ar(n,t,e,i,s){return Q_(n,t)+j_(n,e)+tx(n,i)+ex(n,s)}var sa=class extends Nn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends Nn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(t,s.x,r.x,o.x,a.x),Ar(t,s.y,r.y,o.y,a.y),Ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Nn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Nn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Nn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Nn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Lu(a,c.x,l.x,h.x,u.x),Lu(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},la=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Nr,CubicBezierCurve:sa,CubicBezierCurve3:Il,EllipseCurve:Ur,LineCurve:ra,LineCurve3:Pl,QuadraticBezierCurve:oa,QuadraticBezierCurve3:aa,SplineCurve:ca}),Ll=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new la[s.type]().fromJSON(s))}return this}},Cn=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ra(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new oa(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new sa(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ca(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Ur(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Js=class n extends Ae{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new O,d=new mt,f=new O,g=new O,_=new O,m=0,p=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,p=t[E+1].y-t[E].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let E=0;E<=e;E++){let b=i+E*h*s,v=Math.sin(b),k=Math.cos(b);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*k,o.push(u.x,u.y,u.z),d.x=E/e,d.y=C/(t.length-1),a.push(d.x,d.y);let I=c[3*C+0]*v,N=c[3*C+1],w=c[3*C+0]*k;l.push(I,N,w)}}for(let E=0;E<e;E++)for(let b=0;b<t.length-1;b++){let v=b+E*t.length,k=v,C=v+t.length,I=v+t.length+1,N=v+1;r.push(k,C,N),r.push(I,N,C)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ha=class n extends Js{constructor(t=1,e=1,i=4,s=8){let r=new Cn;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},ua=class n extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bi=class n extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;E(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function E(){let v=new O,k=new O,C=0,I=(e-t)/i;for(let N=0;N<=r;N++){let w=[],y=N/r,P=y*(e-t)+t;for(let Y=0;Y<=s;Y++){let W=Y/s,$=W*c+a,K=Math.sin($),Z=Math.cos($);k.x=P*K,k.y=-y*i+m,k.z=P*Z,u.push(k.x,k.y,k.z),v.set(K,I,Z).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-y),w.push(g++)}_.push(w)}for(let N=0;N<s;N++)for(let w=0;w<r;w++){let y=_[w][N],P=_[w+1][N],Y=_[w+1][N+1],W=_[w][N+1];(t>0||w!==0)&&(h.push(y,P,W),C+=3),(e>0||w!==r-1)&&(h.push(P,Y,W),C+=3)}l.addGroup(p,C,0),p+=C}function b(v){let k=g,C=new mt,I=new O,N=0,w=v===!0?t:e,y=v===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let P=g;for(let Y=0;Y<=s;Y++){let $=Y/s*c+a,K=Math.cos($),Z=Math.sin($);I.x=w*Z,I.y=m*y,I.z=w*K,u.push(I.x,I.y,I.z),d.push(0,y,0),C.x=K*.5+.5,C.y=Z*.5*y+.5,f.push(C.x,C.y),g++}for(let Y=0;Y<s;Y++){let W=k+Y,$=P+Y;v===!0?h.push($,$+1,W):h.push($+1,$,W),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Le=class extends Cn{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Cn().fromJSON(s))}return this}},nx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(i&&(r=ax(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Fr(r,o,e,a,c,f,0),o}};function cd(n,t,e,i,s){let r,o;if(s===xx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Du(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Du(r,n[r],n[r+1],o);return o&&Ta(o,o.next)&&(Br(o),o=o.next),o}function as(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ta(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Br(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&dx(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?sx(n,i,s,r):ix(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Br(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=rx(as(n),t,e),Fr(n,t,e,i,s,r,2)):o===2&&ox(n,t,e,i,s,r):Fr(as(n),t,e,i,s,r,1);break}}}function ix(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Os(s,a,r,c,o,l,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Dl(f,g,t,e,i),E=Dl(_,m,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=E;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Os(a,h,c,u,l,d,b.x,b.y)&&Ce(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Os(a,h,c,u,l,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Os(a,h,c,u,l,d,b.x,b.y)&&Ce(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=E;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Os(a,h,c,u,l,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ta(s,r)&&ld(s,i,i.next,r)&&Or(s,r)&&Or(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Br(i),Br(i.next),i=n=r),i=i.next}while(i!==n);return as(i)}function ox(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mx(o,a)){let c=hd(o,a);o=as(o,o.next),c=as(c,c.next),Fr(o,t,e,i,s,r,0),Fr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ax(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=cd(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(px(l));for(s.sort(cx),r=0;r<s.length;r++)e=lx(s[r],e);return e}function cx(n,t){return n.x-t.x}function lx(n,t){let e=hx(n,t);if(!e)return t;let i=hd(e,n);return as(i,i.next),as(e,e.next)}function hx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Os(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Or(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ux(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function ux(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function dx(n,t,e,i){let s=n;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fx(s)}function fx(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Dl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function px(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Os(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function mx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gx(n,t)&&(Or(n,t)&&Or(t,n)&&_x(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Ta(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ta(n,t){return n.x===t.x&&n.y===t.y}function ld(n,t,e,i){let s=No(Ce(n,t,e)),r=No(Ce(n,t,i)),o=No(Ce(e,i,n)),a=No(Ce(e,i,t));return!!(s!==r&&o!==a||s===0&&Uo(n,e,t)||r===0&&Uo(n,i,t)||o===0&&Uo(e,n,i)||a===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function No(n){return n>0?1:n<0?-1:0}function gx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Or(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function _x(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function hd(n,t){let e=new Ul(n.i,n.x,n.y),i=new Ul(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Du(n,t,e,i){let s=new Ul(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ul(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Uu(t),Nu(i,t);let o=t.length;e.forEach(Uu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nu(i,e[c]);let a=nx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Uu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var da=class n extends Ae{constructor(t=new Le([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:vx,b,v=!1,k,C,I,N;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,k=p.computeFrenetFrames(h,!1),C=new O,I=new O,N=new O),d||(m=0,f=0,g=0,_=0);let w=a.extractPoints(l),y=w.shape,P=w.holes;if(!Ui.isClockWise(y)){y=y.reverse();for(let st=0,ft=P.length;st<ft;st++){let A=P[st];Ui.isClockWise(A)&&(P[st]=A.reverse())}}let W=Ui.triangulateShape(y,P),$=y;for(let st=0,ft=P.length;st<ft;st++){let A=P[st];y=y.concat(A)}function K(st,ft,A){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ft,A)}let Z=y.length,dt=W.length;function D(st,ft,A){let _t,at,Tt,gt=st.x-ft.x,Ht=st.y-ft.y,St=A.x-st.x,T=A.y-st.y,x=gt*gt+Ht*Ht,X=gt*T-Ht*St;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(x),rt=Math.sqrt(St*St+T*T),tt=ft.x-Ht/Q,Ut=ft.y+gt/Q,xt=A.x-T/rt,Et=A.y+St/rt,ne=((xt-tt)*T-(Et-Ut)*St)/(gt*T-Ht*St);_t=tt+gt*ne-st.x,at=Ut+Ht*ne-st.y;let it=_t*_t+at*at;if(it<=2)return new mt(_t,at);Tt=Math.sqrt(it/2)}else{let Q=!1;gt>Number.EPSILON?St>Number.EPSILON&&(Q=!0):gt<-Number.EPSILON?St<-Number.EPSILON&&(Q=!0):Math.sign(Ht)===Math.sign(T)&&(Q=!0),Q?(_t=-Ht,at=gt,Tt=Math.sqrt(x)):(_t=gt,at=Ht,Tt=Math.sqrt(x/2))}return new mt(_t/Tt,at/Tt)}let pt=[];for(let st=0,ft=$.length,A=ft-1,_t=st+1;st<ft;st++,A++,_t++)A===ft&&(A=0),_t===ft&&(_t=0),pt[st]=D($[st],$[A],$[_t]);let Mt=[],lt,Yt=pt.concat();for(let st=0,ft=P.length;st<ft;st++){let A=P[st];lt=[];for(let _t=0,at=A.length,Tt=at-1,gt=_t+1;_t<at;_t++,Tt++,gt++)Tt===at&&(Tt=0),gt===at&&(gt=0),lt[_t]=D(A[_t],A[Tt],A[gt]);Mt.push(lt),Yt=Yt.concat(lt)}for(let st=0;st<m;st++){let ft=st/m,A=f*Math.cos(ft*Math.PI/2),_t=g*Math.sin(ft*Math.PI/2)+_;for(let at=0,Tt=$.length;at<Tt;at++){let gt=K($[at],pt[at],_t);ut(gt.x,gt.y,-A)}for(let at=0,Tt=P.length;at<Tt;at++){let gt=P[at];lt=Mt[at];for(let Ht=0,St=gt.length;Ht<St;Ht++){let T=K(gt[Ht],lt[Ht],_t);ut(T.x,T.y,-A)}}}let ie=g+_;for(let st=0;st<Z;st++){let ft=d?K(y[st],Yt[st],ie):y[st];v?(I.copy(k.normals[0]).multiplyScalar(ft.x),C.copy(k.binormals[0]).multiplyScalar(ft.y),N.copy(b[0]).add(I).add(C),ut(N.x,N.y,N.z)):ut(ft.x,ft.y,0)}for(let st=1;st<=h;st++)for(let ft=0;ft<Z;ft++){let A=d?K(y[ft],Yt[ft],ie):y[ft];v?(I.copy(k.normals[st]).multiplyScalar(A.x),C.copy(k.binormals[st]).multiplyScalar(A.y),N.copy(b[st]).add(I).add(C),ut(N.x,N.y,N.z)):ut(A.x,A.y,u/h*st)}for(let st=m-1;st>=0;st--){let ft=st/m,A=f*Math.cos(ft*Math.PI/2),_t=g*Math.sin(ft*Math.PI/2)+_;for(let at=0,Tt=$.length;at<Tt;at++){let gt=K($[at],pt[at],_t);ut(gt.x,gt.y,u+A)}for(let at=0,Tt=P.length;at<Tt;at++){let gt=P[at];lt=Mt[at];for(let Ht=0,St=gt.length;Ht<St;Ht++){let T=K(gt[Ht],lt[Ht],_t);v?ut(T.x,T.y+b[h-1].y,b[h-1].x+A):ut(T.x,T.y,u+A)}}}j(),ht();function j(){let st=s.length/3;if(d){let ft=0,A=Z*ft;for(let _t=0;_t<dt;_t++){let at=W[_t];Dt(at[2]+A,at[1]+A,at[0]+A)}ft=h+m*2,A=Z*ft;for(let _t=0;_t<dt;_t++){let at=W[_t];Dt(at[0]+A,at[1]+A,at[2]+A)}}else{for(let ft=0;ft<dt;ft++){let A=W[ft];Dt(A[2],A[1],A[0])}for(let ft=0;ft<dt;ft++){let A=W[ft];Dt(A[0]+Z*h,A[1]+Z*h,A[2]+Z*h)}}i.addGroup(st,s.length/3-st,0)}function ht(){let st=s.length/3,ft=0;yt($,ft),ft+=$.length;for(let A=0,_t=P.length;A<_t;A++){let at=P[A];yt(at,ft),ft+=at.length}i.addGroup(st,s.length/3-st,1)}function yt(st,ft){let A=st.length;for(;--A>=0;){let _t=A,at=A-1;at<0&&(at=st.length-1);for(let Tt=0,gt=h+m*2;Tt<gt;Tt++){let Ht=Z*Tt,St=Z*(Tt+1),T=ft+_t+Ht,x=ft+at+Ht,X=ft+at+St,Q=ft+_t+St;Lt(T,x,X,Q)}}}function ut(st,ft,A){c.push(st),c.push(ft),c.push(A)}function Dt(st,ft,A){bt(st),bt(ft),bt(A);let _t=s.length/3,at=E.generateTopUV(i,s,_t-3,_t-2,_t-1);ee(at[0]),ee(at[1]),ee(at[2])}function Lt(st,ft,A,_t){bt(st),bt(ft),bt(_t),bt(ft),bt(A),bt(_t);let at=s.length/3,Tt=E.generateSideWallUV(i,s,at-6,at-3,at-2,at-1);ee(Tt[0]),ee(Tt[1]),ee(Tt[3]),ee(Tt[1]),ee(Tt[2]),ee(Tt[3])}function bt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function ee(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new la[s.type]().fromJSON(s)),new n(i,t.options)}},vx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-u),new mt(d,1-g),new mt(_,1-p)]:[new mt(a,1-c),new mt(h,1-u),new mt(f,1-g),new mt(m,1-p)]}};function yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class n extends Ae{constructor(t=new Le([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];Ui.isClockWise(E)===!0&&(g[m]=E.reverse())}let _=Ui.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=_.length;m<p;m++){let E=_[m],b=E[0]+u,v=E[1]+u,k=E[2]+u;i.push(b,v,k),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Mx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Mx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var pa=class n extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let E=[],b=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let k=0;k<=e;k++){let C=k/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-b),E.push(l++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){let b=h[p][E+1],v=h[p][E],k=h[p+1][E],C=h[p+1][E+1];(p!==0||o>0)&&f.push(b,v,C),(p!==i-1||c<Math.PI)&&f.push(v,k,C)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class n extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,E=(s+1)*f+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ga=class n extends Ae{constructor(t=new aa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new mt,h=new O,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),E(),p()}function m(b){h=t.getPointAt(b/e,h);let v=o.normals[b],k=o.binormals[b];for(let C=0;C<=s;C++){let I=C/s*Math.PI*2,N=Math.sin(I),w=-Math.cos(I);c.x=w*v.x+N*k.x,c.y=w*v.y+N*k.y,c.z=w*v.z+N*k.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let k=(s+1)*(b-1)+(v-1),C=(s+1)*b+(v-1),I=(s+1)*b+v,N=(s+1)*(b-1)+v;g.push(k,C,N),g.push(C,I,N)}}function E(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _a=class extends Oi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var gi=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zr=class extends gi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Fo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function bx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends Ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=t,a=2*e-i;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=t,c=2*i-e;break;case Nh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,E=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let k=0;k!==a;++k)r[k]=p*o[h+k]+E*o[l+k]+b*o[c+k]+v*o[u+k];return r}},Fl=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ol=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ho:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&bx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ul;var cs=class extends Gn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ho;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Gn{};Bl.prototype.ValueTypeName="color";var zl=class extends Gn{};zl.prototype.ValueTypeName="number";var kl=class extends Ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Je.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Gn{InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Gn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ho;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Gn{};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Sx=new Hl,Gl=class{constructor(t){this.manager=t!==void 0?t:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wl=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Ec=new _e,Fu=new O,Ou=new O,Xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ql=class extends Xl{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ah="\\[\\]\\.:\\/",wx=new RegExp("["+ah+"]","g"),ch="[^"+ah+"]",Tx="[^"+ah.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",ch),Ax=/(WCOD+)?/.source.replace("WCOD",Tx),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Ix=new RegExp("^"+Ex+Ax+Cx+Rx+"$"),Px=["material","materials","bones","map"],Yl=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(t){let e=Ix.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Px.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Yl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var Bu=new _e,ya=class{constructor(t,e,i=0,s=1/0){this.ray=new Yo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,i=[]){return $l(t,this,i,e),i.sort(zu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)$l(t[s],this,i,e);return i.sort(zu),i}};function zu(n,t){return n.distance-t.distance}function $l(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)$l(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function us(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ae,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=ud(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=ud(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ud(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new De(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var jt=Math.PI*2,zi=(n,t)=>new mt(n,t),Re=(n=0,t=0,e=0)=>new O(n,t,e),dn="Sofia Sans Extra Condensed";function Vr(n,t){let e=new Zs,i=(a,c,l,h,u,d,f="#ffffff",g=.5)=>{let _=new be(new mi(a,c),new An({side:Ze,transparent:!0,depthWrite:!1,uniforms:{c:{value:new Bt(f).multiplyScalar(d)},s:{value:g}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float s;void main(){vec2 d=min(u,1.-u)*2.;float a=smoothstep(0.,s,d.x)*smoothstep(0.,s,d.y);gl_FragColor=vec4(c,a);}"}));_.position.set(l,h,u),_.lookAt(0,0,0),e.add(_)},s=(a,c,l)=>e.add(new be(new pa(60,48,32),new An({side:en,uniforms:{a:{value:new Bt(a)},b:{value:new Bt(c)},c:{value:new Bt(l)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,c;void main(){gl_FragColor=vec4(p.y<0.?mix(b,a,-p.y):mix(b,c,p.y),1.);}"})));t?(s("#0b0f15","#28303a","#4b5661"),i(44,22,-8,32,26,6.5,"#fff6e8",.8),i(9,46,-36,4,12,6,"#e3ecff",.8),i(7,42,36,-2,10,5.2,"#ffe9cc",.8),i(38,30,10,12,42,3,"#ffffff",1),i(40,7,0,-34,14,2,"#a9c0ff",.8),i(30,26,8,20,-34,4.6,"#fff6e8",.8),i(9,44,-30,-4,-24,4.4,"#e3ecff",.8),i(50,5,0,-7,40,.02,"#05070a",.4),i(5,50,-14,0,38,.02,"#05070a",.5)):(s("#5a636d","#8d98a3","#c3ccd3"),i(30,18,-8,28,20,3.4,"#ffffff",.6),i(9,44,-36,4,12,3.6,"#eaf2ff",.7),i(6,40,36,0,14,3.2,"#fff1dc",.7),i(40,6,0,-32,18,1.8,"#ffffff",.8),i(20,20,12,8,42,1.5,"#ffffff",.9),i(24,30,10,14,-36,3.2,"#ffffff",.7),i(14,30,-28,-8,-30,3,"#eaf2ff",.7),i(52,14,0,6,-44,.01,"#000000",.3),i(12,60,22,0,30,.02,"#0a0d12",.3),i(60,9,0,-14,38,.02,"#0a0d12",.3));let r=new $s(n),o=r.fromScene(e,.008).texture;return r.dispose(),o}var tr=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d",{willReadFrequently:!1})]},_i=(n,t={})=>{let e=new ia(n);return e.anisotropy=8,Object.assign(e,t),e};function Hr(n,t){let[e,i]=tr(n),s=i.createImageData(n,n);for(let r=0,o=0;r<n;r++)for(let a=0;a<n;a++,o+=4){let c=t(a/n,r/n);s.data[o]=c[0],s.data[o+1]=c[1],s.data[o+2]=c[2],s.data[o+3]=255}return i.putImageData(s,0,0),e}var Ea=(n,t)=>[128+n*127,128+t*127,127+128*Math.sqrt(Math.max(0,1-n*n-t*t))],hh=(n,t)=>(n.wrapS=n.wrapT=Cr,n.repeat.set(t,t),n),Lx=n=>hh(_i(Hr(n,(t,e)=>{let i=t*5%1;return Ea((i-.5)*.36+Math.sin(e*900+t*40)*.016,0)})),.085),Dx=n=>hh(_i(Hr(n,(t,e)=>{let s=null;for(let l=Math.floor(e*8)-1;l<=Math.floor(e*8)+1;l++)for(let h=Math.floor(t*8)-1;h<=Math.floor(t*8)+1;h++){let u=t*8-h-.5,d=e*8-l-.5,f=Math.hypot(u,d);f<.74&&(s=[u,d,f])}if(!s)return Ea(0,0);let[r,o,a]=s,c=Math.sin(a*90)*.1;return Ea(r*.08+r/(a+.01)*c*.8,-(o*.08+o/(a+.01)*c*.8))})),.085),dd=n=>{let t=_i(Hr(256,(e,i)=>{let s=e-.5,r=.5-i,o=Math.hypot(s,r)||1,a=n==="sun"?[-r/o,s/o]:[s/o,r/o];return[128+a[0]*127,128+a[1]*127,255]}));return t.repeat.set(1/44,1/44),t.offset.set(.5,.5),t},Ux=n=>{let t=i=>{let s=Math.sin(i*91.7)*4375.85;return s-Math.floor(s)},e=_i(Hr(1024,(i,s)=>{let r=i-.5,o=.5-s,a=Math.floor(n==="sun"?(Math.atan2(o,r)/jt+.5)*1400:Math.hypot(r,o)*1500);return[255,150+t(a)*80,255]}));return e.repeat.set(1/44,1/44),e.offset.set(.5,.5),e};function Nx(n){let[t,e]=tr(n);e.fillStyle="#808080",e.fillRect(0,0,n,n);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<n*14;a++){let c=1+s()*n/130;e.fillStyle=`rgba(${s()<.5?"20,20,20":"235,235,235"},${.05+s()*.1})`;let l=s()*n,h=s()*n;for(let u of[0,n,-n])e.beginPath(),e.ellipse(l+u,h,c*1.5,c,s()*3,0,7),e.fill()}let r=e.getImageData(0,0,n,n).data,o=(a,c)=>r[((c+n)%n*n+(a+n)%n)*4];return hh(_i(Hr(n,(a,c)=>{let l=Math.round(a*n),h=Math.round(c*n);return Ea((o(l-1,h)-o(l+1,h))/95,(o(l,h+1)-o(l,h-1))/95)})),1)}function fd(n){let t=n?256:512,e=a=>new gi({metalness:1,side:Ze,...a}),i=a=>new zr({metalness:1,side:Ze,...a}),s={anisotropy:.75,anisotropyMap:dd("ring")},r={anisotropy:.85,anisotropyMap:dd("sun")},o={roughnessMap:Ux("ring")};return{steel:e({color:"#dfe2e4",roughness:.1}),satin:e({color:"#b9bec3",roughness:.3}),circ:i({color:"#c2c6ca",roughness:.42,...s,...o}),brass:i({color:"#d8a24a",roughness:.4,...s,...o}),brassP:e({color:"#e0ad58",roughness:.16}),gold:e({color:"#e9b469",roughness:.14}),bridge:e({color:"#c3c6ca",roughness:.33,metalness:.8,normalMap:Lx(t)}),plate:e({color:"#a7acb4",roughness:.36,metalness:.8,normalMap:Dx(t)}),dial:i({color:"#ffffff",metalness:.55,roughness:.46,...r}),sub:i({color:"#ffffff",metalness:.5,roughness:.45,...s}),blue:e({color:"#2347c4",roughness:.24,metalness:.9}),ruby:i({color:"#d1063a",metalness:0,roughness:.05,clearcoat:1,emissive:"#6b0018",emissiveIntensity:.55}),spring:e({color:"#aeb6c4",roughness:.22}),dark:e({color:"#16181c",roughness:.6,metalness:.3}),rubber:e({color:"#15171a",roughness:.72,metalness:0}),leather:e({color:"#6a3318",roughness:.62,metalness:0,normalMap:Nx(t),normalScale:zi(.7,.7)}),lining:e({color:"#b98d62",roughness:.85,metalness:0}),thread:e({color:"#e8d9bd",roughness:.8,metalness:0}),glass:new zr({color:"#ffffff",roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.5,depthWrite:!1})}}var fe=(n,t,e=.04,i=1,s=20)=>new da(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:i,curveSegments:s}),Gr=n=>{let t=new Le;return t.absarc(0,0,n,0,jt),t},Ue=(n,t,e,i)=>{let s=new Cn;return s.absarc(t,e,i,0,jt,!0),n.holes.push(s),n},fn=(n,t,e=28,i=n)=>new Bi(n,i,t,e).rotateX(Math.PI/2),Wn=(n,t,e=128,i=14)=>new ma(n,t,i,e),ge=(n,t=128,e)=>(e?new Js(n.map(i=>zi(...i)),t):us(n.slice(1).map((i,s)=>new Js([zi(...n[s]),zi(...i)],t)))).rotateX(Math.PI/2);function pd(n,t,e=0,i=0){let s=Math.cos(t),r=Math.sin(t),o=h=>zi(h.x*s-h.y*r+e,h.x*r+h.y*s+i),a=n.extractPoints(28),c=a.shape.filter((h,u,d)=>h.distanceTo(d[(u+1)%d.length])>.004),l=new Le(c.map(o));return l.holes=a.holes.map(h=>new Cn(h.map(o))),l}function Fn(n,t,e,i,s){let r=n*t/2,o=jt/n,a=[],c=[[-.5,r-1.25*t],[-.3,r-1.15*t],[-.25,r-.5*t],[-.22,r+.1*t],[-.15,r+.65*t],[-.05,r+.97*t],[.05,r+.97*t],[.15,r+.65*t],[.22,r+.1*t],[.25,r-.5*t],[.3,r-1.15*t]];for(let d=0;d<n;d++)for(let[f,g]of c)a.push(zi(Math.cos((d+f)*o)*g,Math.sin((d+f)*o)*g));let l=new Le(a);if(!e)return l;let h=r-1.25*t-s,u=.24;for(let d=0;d<e;d++){let f=d/e*jt,g=f+jt/e,_=new Cn,m=u/i*1.5,p=u/h;_.absarc(0,0,h,f+p,g-p,!1),_.absarc(0,0,i,g-m,f+m,!0),_.closePath(),l.holes.push(_)}return l}function Aa(n,t,e,i,s=40){let r=[];for(let a of[-1,1]){let c=[],l=[];for(let u=0;u<=s;u++){let d=u/s,f=e+(n-e)*d,g=Math.max(.012,t(d));if(c.push(0,f,i*Math.min(1,.35+g*1.4),a*g,f,0),u<s){let _=u*2;a>0?l.push(_,_+1,_+2,_+1,_+3,_+2):l.push(_,_+2,_+1,_+1,_+2,_+3)}}let h=new Ae;h.setAttribute("position",new Jt(c,3)),h.setAttribute("uv",new Jt(new Float32Array(c.length/3*2),2)),h.setIndex(l),h.computeVertexNormals(),r.push(h)}let o=new Le;for(let a=0;a<=s;a++){let c=a/s;o[a?"lineTo":"moveTo"](-Math.max(.012,t(c)),e+(n-e)*c)}for(let a=s;a>=0;a--){let c=a/s;o.lineTo(Math.max(.012,t(c)),e+(n-e)*c)}return r.push(new fa(o)),us(r)}function uh(n,t){let e=new Ae,i=new Float32Array(n*24),s=new Float32Array(n*24),r=[];for(let o=0;o<n-1;o++)for(let a=0;a<4;a++){let c=o*8+a*2,l=c+8;r.push(c,c+1,l,c+1,l+1,l)}return e.setAttribute("position",new De(i,3)),e.setAttribute("normal",new De(s,3)),e.setAttribute("uv",new De(new Float32Array(n*16),2)),e.setIndex(r),{g:e,set(o,a){let c=0;for(let l=0;l<n;l++){let[h,u]=o(l/(n-1)),d=Math.cos(u),f=Math.sin(u),g=[h+t,a[0]],_=[h+t,a[1]],m=[h-t,a[1]],p=[h-t,a[0]];for(let[E,b,v,k]of[[g,_,1,0],[_,m,0,1],[m,p,-1,0],[p,g,0,-1]])for(let C of[E,b])i[c]=d*C[0],i[c+1]=f*C[0],i[c+2]=C[1],s[c]=d*v,s[c+1]=f*v,s[c+2]=k,c+=3}e.attributes.position.needsUpdate=e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()}}}function er(n,t,e,i="#c98f35",s=40){let[r,o]=tr(Math.round(n*s),Math.round(t*s));o.scale(s,s),o.translate(n/2,t/2),o.fillStyle=o.strokeStyle="#fff",o.textAlign="center",o.textBaseline="middle",e(o);let a=new be(new mi(n,t),new gi({color:i,alphaMap:_i(r),transparent:!0,metalness:.9,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:Ze}));return a.userData.flat=!0,a}var Se={barrel:[3.6,6.2],center:[0,0],third:[3.874,-4.383],fourth:[0,-7],escape:[-4,-8.2],balance:[-7.6,-4.15]},Ca=-8.7;function md(n){let t=fd(n),e=n?88:180,i=[],s={},r=(L,q,S=0,F=0,R=0)=>{let B=new be(L,q);return B.position.set(S,F,R),B.castShadow=B.receiveShadow=!0,B};function o(L,q,S,F,R,B={}){let J=new de,ot={id:L,g:J,at:Re(...q),ax:Re(...S),o:F,lay:R,back:!1,pcs:[],v:0,extra:0,...B};return i.push(ot),s[L]=ot,ot}function a(L,q,S,F,R=1,B=L.g){let J=new de;J.add(...[].concat(F)),B.add(J);let ot={name:q,g:J,x:Re(...S),n:R};return L.pcs.push(ot),ot}let c=L=>{let q=new Le;return q.absarc(0,0,.78,L?Math.PI+.15:.15,L?jt-.15:Math.PI-.15),q},l=us([fe(c(0),.24,.06,3,16),fe(c(1),.24,.06,3,16)].map(L=>L.translate(0,0,.1)).concat([fn(.74,.24).toNonIndexed()])),h=Wn(.92,.05,40,8),u=[];for(let L=0;L<7;L++)u.push(Wn(.33,.05,16,6).translate(0,0,-.25-L*.15));u.push(fn(.33,1.25,16).translate(0,0,-.65));let d=us(u.map(L=>L.toNonIndexed()));function f(L,q,S,F=.6,R=1){let B=new de;return B.position.set(L,q,S),B.rotation.set(Math.PI,0,F),B.scale.setScalar(R),B.add(r(l,t.blue),r(d,t.steel,0,0,-.1)),B}let g=(L,q,S,F=1)=>{let R=r(h,t.steel,L,q,S);return R.scale.setScalar(F),R},_=ge([[.13,.06],[.2,.14],[.42,.17],[.54,.12],[.56,.04],[.56,-.16],[.13,-.16]],40),m=ge([[.56,-.16],[.56,.15],[.62,.19],[.74,.19],[.8,.12],[.8,-.16]],40);function p(L,q,S,F=1){let R=new de;return R.position.set(L,q,S),R.scale.setScalar(F),R.rotation.x=Math.PI,R.add(r(_,t.ruby),r(m,t.gold)),R}let E=(L,q,S,F=.34)=>r(ge([[0,q],[.085,q],[.1,q+F*.7],[L*.7,q+F],[L,q+F+.08],[L,S-F-.08],[L*.7,S-F],[.1,S-F*.7],[.085,S],[0,S]],24),t.steel);function b(L,q,S,F){let R=o(L,[0,0,0],[0,q*26,0],.02,F,{layRz:Math.PI/2}),B=n?44:80,J=20,ot=new Float32Array((B+1)*J*3),Pt=[],Ot=[],qt=[],Ft=q<0,Xt=z=>(16.3-2.6*Math.min(1,z/50))*(Ft&&z>S-9?Math.sqrt(Math.max(.07,1-((z-S+9)/9)**2)):1),oe=z=>3.3-1.4*Math.min(1,z/40),Zt=new Ae;for(let z=0;z<=B;z++)for(let H=0;H<J;H++){let U=z/B*S,nt=H/J*jt;if(Pt.push(Math.cos(nt)*8/13,U/13),z<B){let et=z*J+H,ct=z*J+(H+1)%J,At=Math.sin(nt+Math.PI/J)>-.25?Ot:qt;q>0?At.push(et,et+J,ct,ct,et+J,ct+J):At.push(et,ct,et+J,ct,ct+J,et+J)}}for(let z of[0,B])for(let H=1;H<J-1;H++)Ot.push(z*J,z*J+H,z*J+H+1);Zt.setAttribute("position",new De(ot,3)),Zt.setAttribute("uv",new Jt(Pt,2)),Zt.setIndex(Ot.concat(qt)),Zt.addGroup(0,Ot.length,0),Zt.addGroup(Ot.length,qt.length,1);let Ye=r(Zt,[t.leather,t.lining]),ve=Math.floor((S-8)/2.6),Te=new na(new ha(.17,1.25,3,6),t.thread,ve*2),Ne=[[Ye,Te]],Kt=[];Te.castShadow=!1;let le=z=>Math.sign(z)*Math.abs(z)**.42,Fe=new _e,We=new Je,Ln=Re(1),bi=z=>{let H=Math.min(B-1e-4,Math.max(0,z/S*B)),U=Math.floor(H),nt=H-U,et=Kt[U],ct=Kt[U+1];return[et[0]+(ct[0]-et[0])*nt,et[1]+(ct[1]-et[1])*nt,et[2]+(ct[2]-et[2])*nt]},ei=(z,H,U)=>(z.userData.r=[H,U],z),ae=[];if(R.bend=0,R.bendTo=0,R.shape=z=>{let H=20.1,U=-5.15,nt=0;for(let et=0;et<=B;et++){let ct=et/B*S;nt=-(ct<15?.36*Math.sin(Math.PI*ct/15):0)*(1-z)-z*(ct/S)**.9*2.7,Kt[et]=[H,U,nt];let At=Xt(ct)/2,Gt=oe(ct)/2,Wt=Math.cos(nt),Ct=Math.sin(nt);for(let se=0;se<J;se++){let pe=se/J*jt,ye=le(Math.cos(pe))*At,$e=le(Math.sin(pe))*Gt*(1-.12*Math.abs(Math.cos(pe))),ce=(et*J+se)*3;ot[ce]=ye,ot[ce+1]=q*(H-Ct*$e),ot[ce+2]=U+Wt*$e}H+=Wt*S/B,U+=Ct*S/B}Zt.attributes.position.needsUpdate=!0,Zt.computeVertexNormals(),Zt.computeBoundingSphere();for(let et=0;et<ve*2;et++){let ct=5+(et>>1)*2.6,[At,Gt,Wt]=bi(ct),Ct=oe(ct)/2*.97;Fe.makeRotationFromQuaternion(We.setFromAxisAngle(Ln,q*Wt)),Fe.setPosition((et%2?1:-1)*(Xt(ct)/2-1.5),q*(At-Math.sin(Wt)*Ct),Gt+Math.cos(Wt)*Ct),Te.setMatrixAt(et,Fe)}Te.instanceMatrix.needsUpdate=!0,Te.computeBoundingSphere();for(let et of ae){let[ct,At]=et.userData.r,[Gt,Wt,Ct]=bi(ct);et.position.set(0,q*(Gt-Math.sin(Ct)*At),Wt+Math.cos(Ct)*At),et.rotation.x=q*Ct}},Ft)for(let z=0;z<7;z++){let H=r(v(.85),t.dark);H.castShadow=!1,ae.push(ei(H,S-40+z*5,1)),Ne[0].push(H)}a(R,Ft?"\u0428\u043A\u0456\u0440\u0430, \u0434\u043E\u0432\u0433\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430":"\u0428\u043A\u0456\u0440\u0430, \u043A\u043E\u0440\u043E\u0442\u043A\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430",[0,0,0],Ne[0]);let ni=(z,H,U)=>{let nt=new Le,et=z/2,ct=H/2;return nt.moveTo(-et+U,-ct),nt.lineTo(et-U,-ct),nt.quadraticCurveTo(et,-ct,et,-ct+U),nt.lineTo(et,ct-U),nt.quadraticCurveTo(et,ct,et-U,ct),nt.lineTo(-et+U,ct),nt.quadraticCurveTo(-et,ct,-et,ct-U),nt.lineTo(-et,-ct+U),nt.quadraticCurveTo(-et,-ct,-et+U,-ct),nt},M=(z,H,U,nt,et)=>{let ct=ni(U,nt,.9);return ct.holes.push(new Cn(ni(z,H,.6).getPoints(6))),fe(ct,et,.15,2,8).translate(0,0,-et/2).rotateX(Math.PI/2)};if(!Ft){let z=ni(19.5,10,3);z.holes.push(new Cn(ni(15.4,6.6,1.2).getPoints(8)));let H=new de;H.add(r(fe(z,.9,.4,5,14),t.steel,0,0,-.6),r(fe(ni(1.5,9.4,.6),.5,.25,3),t.steel,0,q*.6,.55)),ae.push(ei(H,S-1.5,.1)),a(R,"\u041F\u0440\u044F\u0436\u043A\u0430 \u0437 \u044F\u0437\u0438\u0447\u043A\u043E\u043C",[0,q*13,3],H,2);let U=r(M(14.6,3.4,17,5.2,4),t.leather),nt=r(M(14.6,3.4,17,5.2,4),t.leather);ae.push(ei(U,S-11,.9),ei(nt,S-24,.9)),a(R,"\u0414\u0432\u0456 \u043F\u0435\u0442\u0435\u043B\u044C\u043A\u0438",[0,0,12],[U,nt],2)}let V=new de;V.add(r(fn(.75,14.6),t.steel),r(fn(.42,18.2),t.steel));for(let z of[-1,1])V.add(r(fn(.95,.5),t.steel,0,0,z*6.9));return V.rotation.y=Math.PI/2,V.position.set(0,q*21.9,-5.2),a(R,"\u041F\u0440\u0443\u0436\u0438\u043D\u043D\u0430 \u0448\u043F\u0438\u043B\u044C\u043A\u0430",[0,-q*11,0],V),R.shape(0),R}function v(L){return new ua(L,20)}b("strapA",1,58,[[-88,14],[-2,84]]),b("strapB",-1,82,[[-70,0],[0,106]]);let k=o("bezel",[0,0,0],[0,0,60],.1,[[-41,0]]);a(k,"\u0421\u0430\u043F\u0444\u0456\u0440\u043E\u0432\u0435 \u0441\u043A\u043B\u043E",[0,0,15],r(ge([[0,4.7],[5,4.6],[10,4.28],[13.4,3.75],[14.5,3.5],[14.72,3.3],[14.72,2.5],[14.2,2.5],[10,3.3],[0,3.6]],e,!0),t.glass)),a(k,"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447 \u0441\u043A\u043B\u0430",[0,0,7.5],r(Wn(14.82,.17,e,10),t.rubber,0,0,2.7)),a(k,"\u0411\u0435\u0437\u0435\u043B\u044C",[0,0,0],[r(ge([[14.95,1.5],[14.9,2.9],[15.05,3.45],[15.3,3.62],[15.7,3.6],[16.5,3.2],[17.9,2.35],[18.35,1.95],[18.4,1.62],[15,1.5]],e),t.steel)]),a(k,"\u0412\u043D\u0443\u0442\u0440\u0456\u0448\u043D\u0454 \u043A\u0456\u043B\u044C\u0446\u0435",[0,0,-7],r(ge([[14.9,2.6],[14.25,1.25],[14.9,1.2],[14.9,2.6]],e),t.satin));let C=o("case",[0,0,0],[0,0,-52],.5,[[41,0]]);{let L=new Le;L.moveTo(13,.9),L.lineTo(18,.9),L.bezierCurveTo(22,.5,24.6,-3,25,-7.4),L.quadraticCurveTo(24.6,-8.3,23.6,-7.9),L.bezierCurveTo(22.6,-6,20.5,-5.8,18,-5.8),L.lineTo(13,-5.8),Ue(L,21.9,-5.2+.9,.45);let q=fe(L,2.7,.3,5,40);q.applyMatrix4(new _e().makeBasis(Re(0,1,0),Re(0,0,1),Re(1,0,0)));let S=[r(ge([[15.1,-7.4],[15.1,1.2],[15.4,1.5],[18.1,1.5],[18.75,1.15],[19.1,.5]],e),t.steel),r(ge([[19.1,.5],[19.1,-5.2]],e),t.satin),r(ge([[19.1,-5.2],[18.7,-6.3],[17.4,-7.6],[15.1,-7.6]],e),t.steel)];for(let R of[0,Math.PI])for(let B of[8.4,-11.1]){let J=new de;J.rotation.z=R,J.add(r(q,[t.satin,t.steel],B)),S.push(J)}let F=r(fn(1.15,1.1),t.steel,19.3,0,-3);F.rotation.y=Math.PI/2,S.push(F),a(C,"\u041A\u043E\u0440\u043F\u0443\u0441 \u0456\u0437 \u0432\u0443\u0448\u043A\u0430\u043C\u0438",[0,0,0],S),a(C,"\u041A\u0456\u043B\u044C\u0446\u0435 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443",[0,0,11],r(ge([[14.75,-.4],[15.05,-.4],[15.05,-3.4],[14.75,-3.4],[14.75,-.4]],e),t.satin))}let I=o("crown",[19.9,0,-3],[17,0,-52],.42,[[70,-24],[-24,-66]]);{let L=new Le,q=32;for(let B=0;B<q*6;B++){let J=B/(q*6)*jt,ot=2.52+.13*Math.cos(J*q)**3;L[B?"lineTo":"moveTo"](Math.cos(J)*ot,Math.sin(J)*ot)}let S=B=>(B.rotation.y=Math.PI/2,B),F=er(3,3,B=>{B.font=`800 2.6px "${dn}"`,B.fillText("\u0425",0,.15)},"#5b636c",60);F.position.x=2.86,F.rotation.y=Math.PI/2,I.in=new de,I.g.add(I.in),a(I,"\u0413\u043E\u043B\u043E\u0432\u043A\u0430",[9,0,0],[S(r(fe(L,2,.3,4),t.steel,.45)),S(r(fn(2.1,.3),t.satin,2.7)),F],1,I.in),a(I,"\u0413\u0443\u043C\u043E\u0432\u0456 \u043A\u0456\u043B\u044C\u0446\u044F",[4.5,0,0],[S(r(Wn(1.2,.2,40),t.rubber,.2)),S(r(Wn(1.2,.2,40),t.rubber,-.3))],2,I.in),a(I,"\u0417\u0430\u0432\u043E\u0434\u043D\u0438\u0439 \u0432\u0430\u043B",[0,0,0],[S(r(ge([[0,1],[.62,1],[.62,-2.6],[.5,-2.7],[.5,-3.1],[.62,-3.2],[.62,-5],[.4,-5.2],[.4,-9.6],[0,-9.8]],28),t.steel)),r(new En(3,.78,.78),t.steel,-6.9)],1,I.in);let R=Fn(14,.16);a(I,"\u041A\u0443\u043B\u0430\u0447\u043A\u043E\u0432\u0430 \u043C\u0443\u0444\u0442\u0430",[-6,0,0],[S(r(fe(Ue(R,0,0,.55),.5,.05),t.satin,-7.6)),S(r(ge([[.6,-7.6],[.95,-7.6],[.95,-6.2],[1.15,-6.1],[1.15,-5.6],[.6,-5.6],[.6,-7.6]],28),t.steel))],1,I.in)}let N=o("back",[0,0,0],[0,0,-72],.12,[[78,22],[24,-66]],{back:!0});{let L=[];for(let S=0;S<6;S++){let F=S/6*jt,R=r(new En(1.5,2.4,.5),t.dark,Math.cos(F)*15.9,Math.sin(F)*15.9,-8.2);R.rotation.z=F,L.push(R)}let q=er(34,34,S=>{let F="\u0425\u0406\u0414 \xB7 \u041C\u0410\u0419\u0421\u0422\u0415\u0420\u041D\u042F \u0413\u041E\u0414\u0418\u041D\u041D\u0418\u041A\u0406\u0412 \xB7 \u041A\u0410\u041B\u0406\u0411\u0420 1 \xB7 18 000 \u041F\u0406\u0412\u041A\u041E\u041B\u0418\u0412\u0410\u041D\u042C \u041D\u0410 \u0413\u041E\u0414\u0418\u041D\u0423 \xB7 ";S.font=`600 1.25px "${dn}"`;for(let R=0;R<F.length;R++)S.save(),S.rotate(R/F.length*jt),S.fillText(F[R],0,-14.25),S.restore()},"#3e464f",n?26:44);q.rotation.y=Math.PI,q.position.z=-8.45,a(N,"\u0421\u043A\u043B\u044F\u043D\u0430 \u043A\u0440\u0438\u0448\u043A\u0430",[0,0,-9],[r(ge([[12.7,-8.42],[13,-8.44],[15.7,-8.36],[17.1,-7.75],[17.1,-7.5],[12.7,-7.6]],e),t.steel),...L,q]),a(N,"\u0421\u043A\u043B\u043E",[0,0,-17],r(fn(12.75,.5,e),t.glass,0,0,-8.05)),a(N,"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447",[0,0,0],r(Wn(16.2,.22,e),t.rubber,0,0,-7.35))}let w=(L,q)=>ge([[.32,0],[L,0],[L,q*.7],[L*.86,q],[.32,q],[.32,0]],48),y=(L,q)=>S=>S<.5?L+(q-L)*(S*2)**1.7:q*(1-((S-.5)*2)**1.55),P=o("hour",[0,0,0],[0,0,38],.24,[[-47,30]]),Y=o("minute",[0,0,0],[0,0,43],.2,[[-40,28]]),W=o("second",[0,-7,0],[0,0,48],.16,[[-33.5,32]]);P.in=new de,Y.in=new de,W.in=new de,P.g.add(P.in),Y.g.add(Y.in),W.g.add(W.in),a(P,"\u0413\u043E\u0434\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,4],[r(Aa(8.1,y(.24,.95),.7,.2),t.blue,0,0,1.55)],1,P.in),a(P,"\u0412\u0442\u0443\u043B\u043A\u0430",[0,0,0],r(w(1.05,.3),t.blue,0,0,1.5),1,P.in),a(Y,"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,0],[r(Aa(12.9,y(.18,.66),.6,.17),t.blue,0,0,1.96),r(w(.85,.26),t.blue,0,0,1.92)],1,Y.in),a(Y,"\u041A\u043E\u0432\u043F\u0430\u0447\u043E\u043A",[0,0,4],r(ge([[0,.42],[.2,.4],[.4,.28],[.44,0],[0,0]],32,!0),t.steel,0,0,2.16),1,Y.in),a(W,"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,0],[r(Aa(3.15,L=>.1-.07*L,-1.1,.07),t.blue,0,0,1.3),r(fn(.36,.16),t.blue,0,0,1.36)],1,W.in),a(W,"\u0422\u0440\u0443\u0431\u043E\u0447\u043A\u0430",[0,0,-2.5],r(ge([[.08,0],[.16,0],[.16,-.7],[.08,-.7],[.08,0]],24),t.brassP,0,0,1.3),1,W.in);let $=o("dial",[0,0,0],[0,0,27],.32,[[0,31]]);{let L=n?1024:2048,q="#11151c",[S,F]=tr(L),R=L/30;F.fillStyle="#e9e8e3",F.fillRect(0,0,L,L),F.translate(L/2,L/2),F.scale(R,R),F.fillStyle=F.strokeStyle=q,F.textAlign="center",F.textBaseline="middle";let B=(Kt,le)=>{F.lineWidth=le,F.beginPath(),F.arc(0,0,Kt,0,jt),F.stroke()},J=(Kt,le,Fe,We)=>{for(let Ln=0;Ln<Kt;Ln++)F.save(),F.rotate(Ln/Kt*jt),F.fillRect(-We/2,-le,We,Fe),F.restore()};B(13.55,.045),B(13.05,.045),J(60,13.55,.5,.06),J(300,13.55,.2,.025);for(let Kt=1;Kt<=12;Kt++){if(Kt===6)continue;let le=Kt/12*jt;F.font=`500 3.9px "${dn}"`,F.fillText(Kt,Math.sin(le)*10.7,-Math.cos(le)*10.7+.18)}F.font=`800 2.2px "${dn}"`,F.fillText("\u0425\u0456\u0434",0,-5.2),F.font=`500 .62px "${dn}"`,F.letterSpacing=".02px",F.fillText("14 \u041A\u0410\u041C\u0415\u041D\u0406\u0412",0,13.95);let ot=_i(S,{colorSpace:hn,anisotropy:16});ot.repeat.set(1/30,1/30),ot.offset.set(.5,.5);let Pt=t.dial.clone();Pt.map=ot;let Ot=Gr(14.35);Ue(Ot,0,0,.75),Ue(Ot,0,-7,3.72);let qt=fe(Ot,.3,.05,2,n?70:140),Ft=[];for(let Kt=0;Kt<12;Kt++){let le=Kt/12*jt,Fe=r(new En(.24,.56,.18),t.steel,Math.sin(le)*13.3,Math.cos(le)*13.3,1.2);Fe.rotation.z=-le,Ft.push(Fe)}a($,"\u0426\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",[0,0,0],[r(qt,[Pt,t.steel],0,0,.8)]),a($,"12 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u0438\u0445 \u043C\u0456\u0442\u043E\u043A",[0,0,5],Ft,12);let Xt=n?512:1024,[oe,Zt]=tr(Xt),Ye=Xt/8;Zt.fillStyle="#dedcd5",Zt.fillRect(0,0,Xt,Xt),Zt.translate(Xt/2,Xt/2),Zt.scale(Ye,Ye),Zt.fillStyle=Zt.strokeStyle=q,Zt.textAlign="center",Zt.textBaseline="middle";for(let[Kt,le]of[[3.4,.035],[3.05,.035]])Zt.lineWidth=le,Zt.beginPath(),Zt.arc(0,0,Kt,0,jt),Zt.stroke();for(let Kt=0;Kt<60;Kt++)Zt.save(),Zt.rotate(Kt/60*jt),Zt.fillRect(-(Kt%5?.018:.045),-3.4,Kt%5?.036:.09,.35),Zt.restore();for(let Kt of[15,30,45,60]){let le=Kt/60*jt;Zt.font=`500 1.05px "${dn}"`,Zt.fillText(Kt,Math.sin(le)*2.38,-Math.cos(le)*2.38+.06)}let ve=_i(oe,{colorSpace:hn,anisotropy:16});ve.repeat.set(1/8,1/8),ve.offset.set(.5,.5);let Te=t.sub.clone();Te.map=ve;let Ne=Gr(3.7);Ue(Ne,0,0,.24),a($,"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0438\u0439 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",[0,0,-5],[r(fe(Ne,.1,.02,1,90),[Te,t.steel],0,-7,.84),r(Wn(3.7,.07,110,10),t.steel,0,-7,1.12)],2),a($,"\u0414\u0432\u0456 \u043D\u0456\u0436\u043A\u0438",[0,0,-11],[r(fn(.38,1.5,20),t.brassP,11.4,7.2,.1),r(fn(.38,1.5,20),t.brassP,-11.4,-7.2,.1)],2)}let K=o("motion",[0,0,0],[0,0,18],.38,[[-21.5,32]]);K.a=new de,K.b=new de,K.hw=new de,K.b.position.set(-2.34,1.222,0),K.g.add(K.a,K.b,K.hw),a(K,"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0438\u0439 \u0442\u0440\u0438\u0431",[0,0,-4],[r(fe(Ue(Fn(12,.11),0,0,.28),.32,.02),t.steel,0,0,-.08),r(ge([[.28,.2],[.42,.2],[.42,1.95],[.28,1.95],[.28,.2]],28),t.steel)],1,K.a),a(K,"\u0412\u0435\u043A\u0441\u0435\u043B\u044C\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,0],[r(fe(Fn(36,.11),.14,.02),t.brass,0,0,-.02),r(fe(Fn(10,.1056),.38,.02),t.steel,0,0,.14)],1,K.b),a(K,"\u0413\u043E\u0434\u0438\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,5],[r(fe(Ue(Fn(40,.1056),0,0,.46),.14,.02),t.brass,0,0,.34),r(ge([[.46,.4],[.68,.4],[.68,1.5],[.46,1.5],[.46,.4]],28),t.brassP)],1,K.hw);let Z=o("plate",[0,0,0],[0,0,6],.9,[[0,-2]],{back:!0});{let L=Gr(14.6);for(let R of[[9.6,-9.2],[-11.8,5.4],[11.9,-4.4]])Ue(L,...R,.8);Ue(L,0,0,.7),Ue(L,-13.2,.3,.42),Ue(L,11.4,7.2,.42),Ue(L,-11.4,-7.2,.42),Ue(L,-9.6,9.3,.5),Ue(L,4.4,-12.9,.5);let q=fe(L,.8,.14,3,e),S=[[Se.barrel,5.9],[Se.balance,5.1]].map(([R,B])=>r(Wn(B,.06,120,8),t.steel,...R,-1.09)),F=er(9,3,R=>{R.font=`600 1.5px "${dn}"`,R.fillText("\u2116 0001",0,0)},"#c98f35",60);F.rotation.y=Math.PI,F.position.set(-6.4,9.4,-1.1),a(Z,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430",[0,0,0],[r(q,[t.plate,t.steel],0,0,-.95),...S,F]),a(Z,"\u041F\u2019\u044F\u0442\u044C \u043A\u0430\u043C\u0435\u043D\u0456\u0432",[0,0,-7],[Se.third,Se.fourth,Se.escape,Se.balance].map(R=>p(...R,-1,.8)).concat(p(0,0,-1,.95)),5),a(Z,"\u0428\u0442\u0438\u0444\u0442\u0438 \u043C\u043E\u0441\u0442\u0456\u0432",[0,0,-12],[[-9.6,9.3],[9.6,9.5],[-12.6,-1.5],[6.5,-11.6]].map(R=>r(ge([[0,-2.6],[.3,-2.55],[.42,-2.3],[.42,-.6],[0,-.6]],20),t.steel,...R,0)),4)}let dt=(L,q,S,F,R,B,J,ot,Pt,Ot,qt,Ft=-7)=>{let Xt=o(L,[...Se[L],0],[0,0,Ft],q,S,{back:!0});Xt.in=new de,Xt.g.add(Xt.in);let oe=F*R/2;return a(Xt,"\u041B\u0430\u0442\u0443\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,Pt<Ot[2]?-4:4],[r(fe(Fn(F,R,B,J,ot),.2,.035,2),[t.brass,t.brassP],0,0,Pt),r(ge([[.22,-.12],[J*.72,-.12],[J*.8,0],[J*.8,.3],[.22,.3]],40),t.brassP,0,0,Pt),r(Wn(oe-1.25*R-ot/2,.02,110,6),t.brassP,0,0,Pt-.035)],1,Xt.in),a(Xt,`\u0422\u0440\u0438\u0431 \u043D\u0430 ${Ot[0]} \u0437\u0443\u0431\u0446\u0456\u0432`,[0,0,0],[r(fe(Fn(Ot[0],Ot[1]),Ot[3],.03,2),t.steel,0,0,Ot[2]),E(.24,qt[0],qt[1])],1,Xt.in),Xt},D=dt("center",.74,[[22.5,31]],80,.13,5,1.1,.5,-3.1,[12,.15,-2.6,1.2],[-4.6,.3]),pt=dt("third",.76,[[34,31]],75,.11,5,.95,.42,-2.1,[10,.13,-3.3,1.1],[-4.35,-.8]),Mt=dt("fourth",.78,[[44,31]],80,.095,4,.9,.4,-2.65,[10,.11,-2.3,.7],[-4.35,1.2]),lt=o("barrel",[...Se.barrel,0],[0,0,-5],.84,[[15.5,-31]],{back:!0});lt.in=new de,lt.g.add(lt.in);let Yt=Ue(Fn(84,.15),0,0,.8),ie=uh(n?420:900,.045),j=r(ie.g,t.spring),ht=L=>q=>{let S=q<.15?1.3+2*q/.15:3.3+1.82*(q-.15)/.85,F=q<.86?1.2+1.9*q/.86:3.1+2.02*(q-.86)/.14;return[S+(F-S)*L,q*(6.5+3*L)*jt]};ie.set(ht(.25),[-2.85,-1.75]),lt.wind=lt.windTo=.25,a(lt,"\u0411\u0430\u0440\u0430\u0431\u0430\u043D",[0,0,5],[r(fe(Yt,.24,.04,2),[t.brass,t.brassP],0,0,-1.62),r(ge([[5.22,-1.6],[5.22,-3.02],[5.5,-3.02],[5.56,-2.94],[5.56,-1.6]],e),t.brassP)],1,lt.in),a(lt,"\u0417\u0430\u0432\u043E\u0434\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u0430",[0,0,0],j,1,lt.in),a(lt,"\u0412\u0430\u043B \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",[0,0,-4],[r(ge([[0,-3.9],[.55,-3.9],[.62,-3.8],[.62,-3.1],[1.12,-3],[1.12,-1.7],[.62,-1.6],[.62,-1.1],[.4,-.9],[0,-.9]],40),t.steel),r(new En(.95,.95,1.7),t.steel,0,0,-4.4),r(new En(.3,.24,.5),t.steel,1.2,0,-2.3)],1,lt.in);{let L=Ue(Gr(5.2),0,0,.66),q=er(10.4,10.4,S=>{S.font=`700 .8px "${dn}"`;let F="\u0417\u0410\u0412\u041E\u0414\u041D\u0410 \u041F\u0420\u0423\u0416\u0418\u041D\u0410 \xB7 40 \u0413\u041E\u0414\u0418\u041D \u0425\u041E\u0414\u0423 \xB7 ";for(let R=0;R<F.length;R++)S.save(),S.rotate(R/F.length*jt),S.fillText(F[R],0,-4.2),S.restore()},"#5a3a0c",n?40:70);q.rotation.y=Math.PI,q.position.z=-3.17,a(lt,"\u041A\u0440\u0438\u0448\u043A\u0430",[0,0,-8],[r(fe(L,.1,.03,2,80),[t.brass,t.brassP],0,0,-3.1),q],1,lt.in)}let yt=o("escape",[...Se.escape,0],[0,0,-12],.68,[[-25,-25]],{back:!0});yt.in=new de,yt.g.add(yt.in);{let L=[];for(let S=0;S<15;S++){let F=S/15*jt,R=(B,J)=>L.push(zi(Math.cos(F+B)*J,Math.sin(F+B)*J));R(0,1.6),R(.06,1.68),R(.12,1.95),R(.2,2.24),R(.285,2.17),R(.24,2),R(.18,1.8),R(.15,1.6)}let q=new Le(L);for(let S=0;S<4;S++){let F=new Cn,R=S/4*jt;F.absarc(0,0,1.36,R+.12,R+jt/4-.12),F.absarc(0,0,.5,R+jt/4-.32,R+.32,!0),F.closePath(),q.holes.push(F)}a(yt,"\u0410\u043D\u043A\u0435\u0440\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,1.7],r(fe(q,.18,.035,2),[t.circ,t.steel],0,0,-1.76),1,yt.in),a(yt,"\u0422\u0440\u0438\u0431 \u043D\u0430 8 \u0437\u0443\u0431\u0446\u0456\u0432",[0,0,0],[r(fe(Fn(8,.095),1.1,.02),t.steel,0,0,-3),E(.15,-4.35,-.8,.28)],1,yt.in)}let ut=Math.atan2(Se.balance[1]-Se.escape[1],Se.balance[0]-Se.escape[0]),Dt=[Se.escape[0]+Math.cos(ut)*2.95,Se.escape[1]+Math.sin(ut)*2.95],Lt=o("fork",[...Dt,0],[0,0,-12],.64,[[-25,-33.5]],{back:!0,side:1});Lt.in=new de,Lt.g.add(Lt.in);{let L=new Le;L.moveTo(-1.05,1.75),L.bezierCurveTo(-.3,1.5,.1,.8,.35,.2),L.lineTo(1.75,.13),L.lineTo(2.2,.42),L.lineTo(2.3,.3),L.lineTo(2.05,0),L.lineTo(2.3,-.3),L.lineTo(2.2,-.42),L.lineTo(1.75,-.13),L.lineTo(.35,-.2),L.bezierCurveTo(.1,-.8,-.3,-1.5,-1.05,-1.75),L.lineTo(-1.2,-1.4),L.bezierCurveTo(-.75,-1,-.45,-.5,-.4,0),L.bezierCurveTo(-.45,.5,-.75,1,-1.2,1.4),L.closePath(),a(Lt,"\u0412\u0438\u043B\u043A\u0430",[0,0,0],r(fe(L,.18,.04,2,24),[t.satin,t.steel],0,0,-1.76),1,Lt.in);for(let q of[1,-1]){let S=r(new En(.75,.24,.28),t.ruby,-1.25,q*1.5,-1.68);S.rotation.z=q*.5,a(Lt,q>0?"\u0412\u0445\u0456\u0434\u043D\u0430 \u043F\u0430\u043B\u0435\u0442\u0430":"\u0412\u0438\u0445\u0456\u0434\u043D\u0430 \u043F\u0430\u043B\u0435\u0442\u0430",[-.5,q*.7,-.3],S,1,Lt.in)}a(Lt,"\u0412\u0456\u0441\u044C \u0432\u0438\u043B\u043A\u0438",[0,0,-2.2],E(.14,-3,-.8,.26),1,Lt.in)}let bt=o("bridge",[0,0,0],[0,0,-20],.58,[[-9,-43]],{back:!0});{let L=new Le;L.absarc(0,0,14.2,-.15,Math.PI-.08),L.bezierCurveTo(-6,2.2,-3.2,-2.4,0,-2.4),L.bezierCurveTo(3.2,-2.4,6,-1.2,14.2*Math.cos(-.15),14.2*Math.sin(-.15)),Ue(L,0,0,.74);let q=[[-11.6,4,.4],[-4.6,11.6,1.9],[12,1.6,1.1],[10.4,8.2,2.6]],S=er(12,5,B=>{B.font=`800 2.5px "${dn}"`,B.fillText("\u0425\u0406\u0414",0,-.8),B.font=`600 .92px "${dn}"`,B.fillText("\u041A\u0410\u041B\u0406\u0411\u0420 1 \xB7 14 \u041A\u0410\u041C\u0415\u041D\u0406\u0412",0,1.1)},"#b57c24",80);S.rotation.y=Math.PI,S.position.set(-6.1,6.2,-4.64),a(bt,"\u041C\u0456\u0441\u0442 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",[0,0,0],[r(fe(L,.74,.15,4,40),[t.bridge,t.steel],0,0,-4.48),...q.map(B=>g(B[0],B[1],-4.62)),S]),a(bt,"\u041A\u0430\u043C\u0456\u043D\u044C",[0,0,5],p(0,0,-4.62)),bt.rat=new de,bt.rat.position.set(...Se.barrel,0),bt.g.add(bt.rat),a(bt,"\u0425\u0440\u0430\u043F\u043E\u0432\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,-6],[r(fe(Fn(56,.13),.3,.06,3),[t.circ,t.steel],0,0,-5.12),r(Wn(2.3,.04,90,8),t.dark,0,0,-5.19)],1,bt.rat),a(bt,"\u0413\u0432\u0438\u043D\u0442 \u0445\u0440\u0430\u043F\u043E\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",[0,0,-11],f(0,0,-5.36,.3,1.5),1,bt.rat),bt.cw=new de,bt.cw.position.set(8.79,6.6,0),bt.g.add(bt.cw),a(bt,"\u041A\u043E\u0440\u043E\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,-5],[r(fe(Fn(24,.13),.3,.06,3),[t.circ,t.steel],0,0,-5.12),f(0,0,-5.34,2,.9)],2,bt.cw);let F=new Le;F.absarc(0,0,.75,.5,jt-.4,!1),F.lineTo(2.1,-.12),F.lineTo(2.15,.1),F.closePath();let R=new de;R.position.set(-1.6,9.6,0),R.rotation.z=-.9,bt.click=R,bt.g.add(R),a(bt,"\u0421\u043E\u0431\u0430\u0447\u043A\u0430",[0,0,-8],[r(fe(F,.26,.05,2),[t.circ,t.steel],0,0,-5.08),f(0,0,-5.28,1,.6)],2,R),a(bt,"\u0427\u043E\u0442\u0438\u0440\u0438 \u0433\u0432\u0438\u043D\u0442\u0438",[0,0,-9],q.map(B=>f(B[0],B[1],-4.66,B[2])),4)}function ee(L,q,S,F,R,B,J,ot){let Pt=[L.at.x,L.at.y],Ot=[Math.cos(q)*12.6,Math.sin(q)*12.6],qt=Ot[0]-Pt[0],Ft=Ot[1]-Pt[1],Xt=Math.hypot(qt,Ft),oe=new Le,Zt=Math.atan2(Ft,qt);if(oe.moveTo(0,-S),oe.absarc(0,0,S,-Math.PI/2,Math.PI/2,!0),oe.bezierCurveTo(Xt*.35,S*.7,Xt*.5,F,Xt*.78,F),oe.lineTo(Xt,F),oe.absarc(Xt,0,F,Math.PI/2,-Math.PI/2,!0),oe.lineTo(Xt*.78,-F),oe.bezierCurveTo(Xt*.5,-F,Xt*.35,-S*.7,0,-S),Ue(oe,0,0,.72),a(L,ot?"\u041C\u0456\u0441\u0442 \u0431\u0430\u043B\u0430\u043D\u0441\u0443":"\u041C\u0456\u0441\u0442",[0,0,0],[r(fe(pd(oe,Zt),B,.16,4,32),[t.bridge,t.steel],0,0,R),r(fn(F*.74,J,40),t.satin,qt,Ft,R+B+J/2-.1),g(qt,Ft,R-.17)]),a(L,"\u0413\u0432\u0438\u043D\u0442",[0,0,-5],f(qt,Ft,R-.21,q)),!ot)a(L,"\u041A\u0430\u043C\u0456\u043D\u044C \u0432 \u043E\u043F\u0440\u0430\u0432\u0456",[0,0,-3],p(0,0,R-.1));else{a(L,"\u041A\u0430\u043C\u0456\u043D\u044C \u0456\u0437 \u043E\u0442\u0432\u043E\u0440\u043E\u043C",[0,0,-2.6],p(0,0,R-.1,1.12)),a(L,"\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C",[0,0,-4.4],r(ge([[0,-.42],[.3,-.38],[.44,-.24],[.44,-.12],[0,-.12]],32,!0),t.ruby,0,0,R-.1));let Ye=new de;for(let Ne of[1,-1]){let Kt=new Nr([[-.1,.16],[.25,.42],[.62,.38],[.74,.12],[.5,.02],[.22,.1]].map(le=>Re(le[0],le[1]*Ne,0)));Ye.add(r(new ga(Kt,40,.05,8),t.gold))}Ye.position.z=R-.56,a(L,"\u041F\u0440\u043E\u0442\u0438\u0443\u0434\u0430\u0440\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u043A\u0430",[0,0,-6.4],Ye);let ve=new Le;ve.absarc(0,0,1.3,.16,jt-.16),ve.lineTo(3.4,-.1),ve.lineTo(3.7,0),ve.lineTo(3.4,.1),ve.closePath(),Ue(ve,0,0,.98);let Te=new de;Te.rotation.z=Zt+1.25,Te.add(r(fe(ve,.12,.03,2,40),[t.circ,t.steel],0,0,R-.34),r(fn(.09,1.4,10),t.brassP,2.55,0,R+.4)),L.reg=Te,L.g.add(Te),a(L,"\u0413\u0440\u0430\u0434\u0443\u0441\u043D\u0438\u043A",[0,0,-1.4],Te.children.slice(),1,Te)}}let st=o("cock3",[...Se.third,0],[0,0,-20],.54,[[33,-37]],{back:!0}),ft=o("cock4",[...Se.fourth,0],[0,0,-20],.52,[[45,-38]],{back:!0}),A=o("cock5",[...Se.escape,0],[0,0,-20],.5,[[55,-37]],{back:!0});ee(st,-.36,1.25,1.75,-4.35,.65,2.6),ee(ft,-1.18,1.2,1.6,-4.35,.65,2.6),ee(A,-2.06,1.1,1.5,-4.35,.65,2.6);let _t=o("balance",[...Se.balance,0],[0,0,-31],.48,[[-37,-31]],{back:!0,kick:0});_t.in=new de,_t.g.add(_t.in);let at=new Le;at.moveTo(-3.9,-.28),at.bezierCurveTo(-2,-.28,-1.2,-.9,0,-.95),at.bezierCurveTo(1.2,-.9,2,-.28,3.9,-.28),at.lineTo(3.9,.28),at.bezierCurveTo(2,.28,1.2,.9,0,.95),at.bezierCurveTo(-1.2,.9,-2,.28,-3.9,.28),Ue(at,0,0,.24);let Tt=[];for(let L=0;L<14;L++){let q=(L+.5)/14*jt,S=r(gt(),t.gold,Math.cos(q)*4.42,Math.sin(q)*4.42,-5.17);S.rotation.z=q-Math.PI/2,Tt.push(S)}function gt(){return gt.g||(gt.g=us([new Bi(.26,.26,.3,20).translate(0,.2,0),new Bi(.13,.13,.3,12),new Bi(.2,.26,.06,20).translate(0,.38,0)]))}a(_t,"\u041E\u0431\u0456\u0434 \u0456 14 \u0433\u0432\u0438\u043D\u0442\u0438\u043A\u0456\u0432",[0,0,0],[r(ge([[3.72,-5.44],[3.78,-5.5],[4.24,-5.5],[4.3,-5.44],[4.3,-4.9],[4.24,-4.84],[3.78,-4.84],[3.72,-4.9],[3.72,-5.44]],e),t.gold),r(fe(at,.2,.05,2,24),[t.brass,t.gold],0,0,-5.27),...Tt],15,_t.in);let Ht=n?480:900,St=uh(Ht,.024),T=r(St.g,t.blue),x=L=>q=>[.62+2.05*q,q*11*jt+L*(1-q)];T.castShadow=!1,St.set(x(0),[-6.02,-5.7]),a(_t,"\u0412\u043E\u043B\u043E\u0441\u043E\u043A",[0,0,-4],[T,r(new En(.3,.22,.5),t.steel,2.72,0,-5.9)]),a(_t,"\u041A\u043E\u043B\u043E\u0434\u043A\u0430 \u0432\u043E\u043B\u043E\u0441\u043A\u0430",[0,0,-2],r(ge([[.2,-6.05],[.55,-6.05],[.6,-5.98],[.6,-5.7],[.55,-5.62],[.2,-5.62]],32),t.brassP),1,_t.in),a(_t,"\u0412\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",[0,0,3],r(ge([[0,-7.1],[.07,-7.1],[.09,-6.8],[.2,-6.6],[.24,-5.5],[.75,-5.45],[.75,-5],[.3,-4.9],[.24,-2.2],[.09,-2],[.07,-1.7],[0,-1.7]],36),t.steel),1,_t.in),a(_t,"\u0420\u043E\u043B\u0438\u043A \u0437 \u0456\u043C\u043F\u0443\u043B\u044C\u0441\u043D\u0438\u043C \u043A\u0430\u043C\u0435\u043D\u0435\u043C",[0,0,7],[r(ge([[.26,-2.75],[1,-2.75],[1.05,-2.7],[1.05,-2.5],[.26,-2.45]],48),t.steel),r(fn(.13,.9,14),t.ruby,.76,0,-2.2)],2,_t.in);let X=o("balcock",[...Se.balance,0],[0,0,-41],.46,[[-51,-34]],{back:!0});ee(X,2.78,1.35,1.9,-7.2,.7,5.2,!0);let Q=new gn;for(let L of i)L.g.updateMatrixWorld(!0),Q.setFromObject(L.g,!0),L.box=Q.clone(),L.c=Q.getCenter(Re()),L.r=Q.getSize(Re()).length()/2,L.rest=L.back?Ca+Q.max.z:Ca-Q.min.z,L.id.startsWith("strap")&&(L.rest=0);let rt=(L,q,S,F)=>q+Math.PI+Math.PI/F-(L-q)*S/F,tt=(L,q)=>Math.atan2(Se[q][1]-Se[L][1],Se[q][0]-Se[L][0]),Ut=tt("center","barrel"),xt=tt("center","third"),Et=tt("third","fourth"),ne=tt("fourth","escape"),it={M:t,parts:i,by:s,amp:1,on(){},count:i.reduce((L,q)=>L+q.pcs.reduce((S,F)=>S+F.n,0),0)},Rt=0,zt=0,kt=0,It=0;it.click=L=>{It+=jt/56*L,lt.windTo=Math.min(1,lt.windTo+L*.035)},it.act=L=>{let q=s[L];return L==="balance"||L==="balcock"?(_t.kick=1,"beat"):L==="fork"?(q.side*=-1,"tick"):L==="barrel"?lt.windTo>.97?(lt.windTo=0,"unwind"):(it.click(4),"wind"):L==="crown"?(q.extra+=.9,it.click(3),"wind"):L==="bridge"?(it.click(3),"wind"):L.startsWith("strap")?(q.bendTo=q.bendTo?0:1,"soft"):q.in||L==="motion"?(q.v+=L==="escape"?14:L==="second"?16:9,"spin"):""},it.run=(L,q,S,F)=>{var bi,ei;let R=Math.min(1,q*8);it.amp+=((S?1:0)-it.amp)*Math.min(1,q*1.6),S&&(Rt=L);for(let ae of i)ae.v&&(ae.extra+=ae.v*q,ae.v*=Math.exp(-q*.9),Math.abs(ae.v)<.02&&(ae.v=0));let B=Rt*5,J=B-Math.floor(B),ot=(Math.floor(B)+Math.min(1,J*5)**2*(3-2*Math.min(1,J*5)))/5,Pt=-ot/3600*jt,Ot=rt(Pt,xt,80,10),qt=rt(Ot,Et,75,10),Ft=rt(qt,ne,80,8);D.in.rotation.z=Pt+D.extra,pt.in.rotation.z=Ot+pt.extra,Mt.in.rotation.z=qt+Mt.extra,yt.in.rotation.z=Ft+yt.extra,lt.in.rotation.z=rt(Pt,Ut,12,84),_t.kick*=Math.exp(-q*.28),_t.kick<.01&&(_t.kick=0);let Xt=Math.max(it.amp,_t.kick),oe=Math.sin(L*2.5*jt)*2.5*Xt;(Xt>.004||_t.sw)&&(_t.in.rotation.z=oe,_t.g.visible&&St.set(x(oe),[-6.02,-5.7]),_t.sw=Xt>.004),it.sw=oe,it.amp>.05&&(zt=Math.floor(B)%2?1:-1);let Zt=it.amp>.05?zt:Lt.side;Lt.k=((bi=Lt.k)!=null?bi:Zt)+(Zt-((ei=Lt.k)!=null?ei:Zt))*Math.min(1,q*40),Lt.in.rotation.z=ut+Lt.k*.13,kt+=(It-kt)*R,bt.rat.rotation.z=-kt,bt.cw.rotation.z=kt*56/24,bt.click.rotation.z=-.9+.1*Math.abs(Math.sin(kt*28)),I.turn=(I.turn||0)+(I.extra-(I.turn||0))*R,I.in.rotation.x=I.turn,Math.abs(lt.windTo-lt.wind)>.002&&(lt.wind+=(lt.windTo-lt.wind)*Math.min(1,q*5),ie.set(ht(lt.wind),[-2.85,-1.75]));for(let ae of[s.strapA,s.strapB])Math.abs(ae.bendTo-ae.bend)>.001&&(ae.bend+=(ae.bendTo-ae.bend)*Math.min(1,q*4),Math.abs(ae.bendTo-ae.bend)<.002&&(ae.bend=ae.bendTo),ae.shape(ae.bend));let Ye=F.getSeconds()+F.getMilliseconds()/1e3,ve=F.getMinutes()+Ye/60,Te=F.getHours()%12+ve/60,Ne=-ve/60*jt,Kt=-Te/12*jt,le=1-it.flat,Fe=ae=>(ae%=jt,(ae<-Math.PI?ae+jt:ae)*le),We=(ae,ni)=>ae.in.rotation.z=Fe(ni)*(1-(ae.w||0))+ae.extra;We(P,Kt),We(Y,Ne),We(W,-Math.floor(Ye*5)/300*jt);let Ln=K.extra;K.a.rotation.z=Ne-Ln,K.hw.rotation.z=Kt-Ln/12,K.b.rotation.z=-(Ne-Ln)/3+.06},it.flat=0;let re=new Set([T,j]);for(let L of i){if(L.solid=[],L.loose=[],L.id.startsWith("strap"))continue;let q=new Map;L.g.updateMatrixWorld(!0);for(let S of L.pcs)S.g.traverse(F=>{if(!F.isMesh||F.isInstancedMesh||re.has(F)||F.userData.flat||F.material===t.glass)return;let R=S.g.parent,B=F.geometry,J=Array.isArray(F.material),ot=B.index?B.index.count:B.attributes.position.count,Pt=R.matrixWorld.clone().invert().multiply(F.matrixWorld);L.loose.push(F),q.has(R)||q.set(R,new Map);let Ot=q.get(R);for(let qt of J?B.groups:[{start:0,count:ot,materialIndex:0}]){let Ft=J?F.material[qt.materialIndex]:F.material;Ot.has(Ft)||Ot.set(Ft,[]),Ot.get(Ft).push([B,qt.start,Math.min(qt.count,ot-qt.start),Pt])}});for(let[S,F]of q)for(let[R,B]of F){let J=[],ot=[],Pt=[],Ot=[],qt=Re(),Ft=new $t;for(let[Zt,Ye,ve,Te]of B){let Ne=Zt.attributes,Kt=new Map;Ft.getNormalMatrix(Te);for(let le=Ye;le<Ye+ve;le++){let Fe=Zt.index?Zt.index.getX(le):le,We=Kt.get(Fe);We===void 0&&(We=J.length/3,Kt.set(Fe,We),qt.fromBufferAttribute(Ne.position,Fe).applyMatrix4(Te),J.push(qt.x,qt.y,qt.z),qt.fromBufferAttribute(Ne.normal,Fe).applyMatrix3(Ft).normalize(),ot.push(qt.x,qt.y,qt.z),Ne.uv?Pt.push(Ne.uv.getX(Fe),Ne.uv.getY(Fe)):Pt.push(0,0)),Ot.push(We)}}let Xt=new Ae;Xt.setAttribute("position",new Jt(J,3)),Xt.setAttribute("normal",new Jt(ot,3)),Xt.setAttribute("uv",new Jt(Pt,2)),Xt.setIndex(Ot);let oe=r(Xt,R);oe.raycast=()=>{},S.add(oe),L.solid.push(oe)}}return it.solid=(L,q)=>{if(L.solid.length){for(let S of L.solid)S.visible=q;for(let S of L.loose)S.visible=!q}},it.open=(L,q)=>{for(let S of L.pcs)S.g.position.copy(S.x).multiplyScalar(q)},it}function gd(n){let t=new de,e=n?40:64,i=new gi({color:"#d5d9dc",metalness:1,roughness:.18,side:Ze}),s=new gi({color:"#c3c7ca",metalness:1,roughness:.26,side:Ze}),r=u=>{let d=new Le;return d.absarc(0,0,10,u?Math.PI+.15:.15,u?jt-.15:Math.PI-.15),d};for(let u of[0,1]){let d=new be(fe(r(u),2.6,.7,7,110),i);d.position.z=1.6,t.add(d)}t.add(new be(ge([[0,1.6],[9.9,1.6],[9.9,-.4],[9.2,-1],[4.6,-1],[4.6,-3],[0,-3]],180),i));let o=13,a=[],c=[];for(let u=0;u<=e*o;u++){let d=u/e*jt,f=-3-u/e*1.35,g=Math.min(1,(e*o-u)/e);for(let[_,m]of[[4.1,.67],[4.1+g,.06],[4.1+g,-.06],[4.1,-.67]])a.push(Math.cos(d)*_,Math.sin(d)*_,f+m)}for(let u=0;u<e*o;u++)for(let d=0;d<3;d++){let f=u*4+d;c.push(f,f+1,f+4,f+1,f+5,f+4)}let l=new Ae;l.setAttribute("position",new Jt(a,3)),l.setIndex(c),l.computeVertexNormals(),t.add(new be(l,s));let h=new be(ge([[0,-3],[4.1,-3],[4.1,-20.6],[3,-21.6],[0,-21.6]],80),s);return t.add(h),t.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!0)}),{g:t,m:i,th:s}}var Qn={strapA:{n:"\u0420\u0435\u043C\u0456\u043D\u0435\u0446\u044C \u0456\u0437 \u043F\u0440\u044F\u0436\u043A\u043E\u044E",t:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430, \u0442\u0430, \u0449\u043E \u0432\u0456\u0434 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u043E\u0457. \u041F\u0440\u044F\u0436\u043A\u0430 \u0431\u0435\u0440\u0435 \u043D\u0430 \u0441\u0435\u0431\u0435 \u0432\u0435\u0441\u044C \u0440\u0438\u0432\u043E\u043A, \u043A\u043E\u043B\u0438 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0437\u0430 \u0449\u043E\u0441\u044C \u0447\u0456\u043F\u043B\u044F\u0454\u0442\u044C\u0441\u044F.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","58 \u043C\u043C"],["\u0411\u0456\u043B\u044F \u0432\u0443\u0448\u043E\u043A","16 \u043C\u043C"]],b:"\u041D\u0430\u0439\u0447\u0430\u0441\u0442\u0456\u0448\u0435 \u0433\u0443\u0431\u0438\u0442\u044C\u0441\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u043D\u0430 \u0448\u043F\u0438\u043B\u044C\u043A\u0430. \u0412\u043E\u043D\u0430 \u043A\u043E\u0448\u0442\u0443\u0454 \u043A\u043E\u043F\u0456\u0439\u043A\u0438, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043F\u0430\u0434\u0430\u0454 \u043D\u0430 \u043F\u043B\u0438\u0442\u043A\u0443.",w:"strap",a:"\u0417\u0456\u0433\u043D\u0443\u0442\u0438 \u043F\u043E \u0440\u0443\u0446\u0456"},strapB:{n:"\u0420\u0435\u043C\u0456\u043D\u0435\u0446\u044C \u0456\u0437 \u043E\u0442\u0432\u043E\u0440\u0430\u043C\u0438",t:"\u0414\u043E\u0432\u0433\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430: \u0441\u0456\u043C \u043E\u0442\u0432\u043E\u0440\u0456\u0432 \u0447\u0435\u0440\u0435\u0437 \u043F\u2019\u044F\u0442\u044C \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0456\u0432. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435 \u0457\u0457, \u0456 \u0432\u0438\u0434\u043D\u043E \u0448\u043F\u0438\u043B\u044C\u043A\u0443, \u043D\u0430 \u044F\u043A\u0456\u0439 \u0443\u0441\u0435 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","82 \u043C\u043C"],["\u041E\u0442\u0432\u043E\u0440\u0456\u0432","7"]],b:"\u0428\u043A\u0456\u0440\u0430 \u0442\u0440\u0456\u0441\u043A\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0430\u043C, \u0434\u0435 \u0457\u0457 \u0449\u043E\u0434\u043D\u044F \u043F\u0435\u0440\u0435\u0433\u0438\u043D\u0430\u0454 \u043F\u0440\u044F\u0436\u043A\u0430. \u041F\u0440\u0438\u0448\u0438\u0442\u0438 \u043B\u0430\u0442\u043A\u0443 \u043D\u0435 \u043C\u043E\u0436\u043D\u0430, \u043B\u0438\u0448\u0435 \u0437\u0430\u043C\u0456\u043D\u0438\u0442\u0438.",w:"strap",a:"\u0417\u0456\u0433\u043D\u0443\u0442\u0438 \u043F\u043E \u0440\u0443\u0446\u0456"},bezel:{n:"\u0411\u0435\u0437\u0435\u043B\u044C \u0437\u0456 \u0441\u043A\u043B\u043E\u043C",t:"\u0421\u043A\u043B\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u0443 \u043A\u0456\u043B\u044C\u0446\u0456 \u0431\u0435\u0437 \u043A\u043B\u0435\u044E, \u0439\u043E\u0433\u043E \u0442\u0440\u0438\u043C\u0430\u0454 \u0442\u043E\u043D\u043A\u0438\u0439 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447. \u0422\u043E\u043C\u0443 \u0432\u043E\u043D\u043E \u0432\u0438\u0439\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0442\u0438\u0441\u043A\u0430\u043D\u043D\u044F\u043C, \u0430 \u043D\u0435 \u0437\u0443\u0431\u0438\u043B\u043E\u043C.",f:[["\u0421\u043A\u043B\u043E","\u0441\u0430\u043F\u0444\u0456\u0440"],["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","36,8 \u043C\u043C"]],b:"\u0421\u0430\u043F\u0444\u0456\u0440 \u043D\u0435 \u0434\u0440\u044F\u043F\u0430\u0454\u0442\u044C\u0441\u044F, \u0437\u0430\u0442\u0435 \u043A\u043E\u043B\u0435\u0442\u044C\u0441\u044F \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443 \u043E\u0431 \u043A\u0443\u0442. \u041E\u0441\u043A\u043E\u043B\u043A\u0438 \u043F\u0430\u0434\u0430\u044E\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0438.",w:"glass",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},case:{n:"\u041A\u043E\u0440\u043F\u0443\u0441",t:"\u0411\u043E\u043A\u0438 \u043C\u0430\u0442\u043E\u0432\u0456, \u0433\u0440\u0430\u043D\u0456 \u0434\u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0456. \u041C\u0435\u0436\u0430 \u043C\u0456\u0436 \u043D\u0438\u043C\u0438 \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0433\u043E\u0441\u0442\u0440\u043E\u044E: \u044F\u043A\u0449\u043E \u0457\u0457 \u0437\u0430\u043C\u0438\u043B\u0438\u043B\u0438, \u043A\u043E\u0440\u043F\u0443\u0441 \u0443\u0436\u0435 \u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043B\u0438.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","38,2 \u043C\u043C"],["\u041C\u0430\u0442\u0435\u0440\u0456\u0430\u043B","\u0441\u0442\u0430\u043B\u044C 316L"]],b:"\u041A\u043E\u0436\u043D\u0435 \u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u2019\u0457\u0434\u0430\u0454 \u043C\u0435\u0442\u0430\u043B. \u041F\u0456\u0441\u043B\u044F \u0442\u0440\u0435\u0442\u044C\u043E\u0433\u043E \u0432\u0443\u0448\u043A\u0430 \u0441\u0442\u0430\u044E\u0442\u044C \u0442\u043E\u043D\u0448\u0438\u043C\u0438, \u0456 \u0446\u0435 \u043D\u0430\u0437\u0430\u0432\u0436\u0434\u0438.",w:"polish",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},crown:{n:"\u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u0442\u0430 \u0432\u0430\u043B",t:"\u0404\u0434\u0438\u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u044C \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443, \u044F\u043A\u043E\u0457 \u0432\u0438 \u0442\u043E\u0440\u043A\u0430\u0454\u0442\u0435\u0441\u044F \u0441\u0430\u043C\u0456. \u0412\u0430\u043B \u0456\u0434\u0435 \u043A\u0440\u0456\u0437\u044C \u043A\u043E\u0440\u043F\u0443\u0441, \u0442\u043E\u0436 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0442\u0438 \u0434\u043E\u0432\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u043E\u0442\u0432\u0456\u0440, \u0443 \u044F\u043A\u043E\u043C\u0443 \u0432\u0441\u0435 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","5,3 \u043C\u043C"],["\u0413\u0443\u043C\u043E\u0432\u0438\u0445 \u043A\u0456\u043B\u0435\u0446\u044C","2"]],b:"\u0413\u0443\u043C\u0430 \u0442\u0432\u0435\u0440\u0434\u043D\u0435 \u0437\u0430 \u0442\u0440\u0438-\u0447\u043E\u0442\u0438\u0440\u0438 \u0440\u043E\u043A\u0438. \u0414\u0430\u043B\u0456 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0431\u043E\u0457\u0442\u044C\u0441\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u043C\u0438\u0442\u0442\u044F \u0440\u0443\u043A.",w:"seal",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},back:{n:"\u0417\u0430\u0434\u043D\u044F \u043A\u0440\u0438\u0448\u043A\u0430",t:"\u0428\u0456\u0441\u0442\u044C \u043F\u0430\u0437\u0456\u0432 \u043F\u0456\u0434 \u043A\u043B\u044E\u0447 \u0456 \u0441\u043A\u043B\u043E, \u043A\u0440\u0456\u0437\u044C \u044F\u043A\u0435 \u0432\u0438\u0434\u043D\u043E \u0431\u0430\u043B\u0430\u043D\u0441. \u042F\u043A\u0449\u043E \u043F\u0430\u0437\u0438 \u0437\u0434\u0435\u0440\u0442\u0456, \u0445\u0442\u043E\u0441\u044C \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0432 \u0457\u0457 \u0432\u0438\u043A\u0440\u0443\u0442\u043A\u043E\u044E.",f:[["\u0420\u0456\u0437\u044C\u0431\u0430","34 \u043C\u043C"],["\u041F\u0430\u0437\u0456\u0432","6"]],b:"\u041A\u0440\u0438\u0448\u043A\u0443 \u043F\u0435\u0440\u0435\u0442\u044F\u0433\u0443\u044E\u0442\u044C, \u0456 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447 \u0432\u0438\u0434\u0430\u0432\u043B\u044E\u0454 \u043D\u0430\u0437\u043E\u0432\u043D\u0456. \u0412\u0438\u0433\u043B\u044F\u0434\u0430\u0454 \u0437\u0430\u043A\u0440\u0438\u0442\u043E\u044E, \u0430\u043B\u0435 \u0432\u043E\u0434\u0443 \u0432\u0436\u0435 \u043F\u0443\u0441\u043A\u0430\u0454.",w:"seal",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},hour:{n:"\u0413\u043E\u0434\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0414\u0432\u0456 \u0433\u0440\u0430\u043D\u0456 \u0437 \u0440\u0435\u0431\u0440\u043E\u043C \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456: \u043E\u0434\u043D\u0430 \u0437\u0430\u0432\u0436\u0434\u0438 \u0441\u0432\u0456\u0442\u043B\u0430, \u0434\u0440\u0443\u0433\u0430 \u0442\u0435\u043C\u043D\u0430. \u0422\u0430\u043A \u0447\u0430\u0441 \u0432\u0438\u0434\u043D\u043E \u0439 \u0443 \u0441\u0443\u0442\u0456\u043D\u043A\u0430\u0445. \u0421\u0438\u043D\u0456\u0439 \u043A\u043E\u043B\u0456\u0440 \u0434\u0430\u0432 \u043D\u0430\u0433\u0440\u0456\u0432, \u0444\u0430\u0440\u0431\u0438 \u0442\u0443\u0442 \u043D\u0435\u043C\u0430\u0454.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","8,1 \u043C\u043C"],["\u041E\u0431\u0435\u0440\u0442","12 \u0433\u043E\u0434\u0438\u043D"]],b:"\u0421\u0456\u0434\u0430\u0454 \u043D\u0430 \u0432\u0442\u0443\u043B\u043A\u0443 \u0431\u0435\u0437 \u0433\u0432\u0438\u043D\u0442\u0430. \u041F\u0456\u0441\u043B\u044F \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0437\u043D\u0456\u043C\u0430\u043D\u044C \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u043B\u0430\u0431\u043A\u043E \u0439 \u043F\u043E\u0447\u0438\u043D\u0430\u0454 \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0442\u0438.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},minute:{n:"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0407\u0457 \u043A\u0456\u043D\u0447\u0438\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u0437\u0430 \u0433\u043E\u0434\u0438\u043D\u0443 \u0432\u0456\u0441\u0456\u043C \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u0456\u0432 \u0456 \u043C\u0430\u0454 \u0436\u043E\u0434\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u0430\u0447\u0435\u043F\u0438\u0442\u0438.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","12,9 \u043C\u043C"],["\u041E\u0431\u0435\u0440\u0442","1 \u0433\u043E\u0434\u0438\u043D\u0430"]],b:"\u041F\u043E\u0433\u043D\u0443\u0442\u0430 \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u0443 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0430, \u0432\u043E\u043D\u0430 \u0447\u0456\u043F\u043B\u044F\u0454 \u0433\u043E\u0434\u0438\u043D\u043D\u0443. \u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0441\u0442\u0430\u0454 \u0449\u043E\u0433\u043E\u0434\u0438\u043D\u0438 \u043D\u0430 \u0442\u043E\u043C\u0443 \u0441\u0430\u043C\u043E\u043C\u0443 \u043C\u0456\u0441\u0446\u0456.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},second:{n:"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0406\u0434\u0435 \u0434\u0440\u0456\u0431\u043D\u0438\u043C\u0438 \u043A\u0440\u043E\u043A\u0430\u043C\u0438, \u043F\u2019\u044F\u0442\u044C \u043D\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443. \u0421\u0438\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430 \u043E\u0441\u0456 \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430, \u0431\u0435\u0437 \u0436\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u043D\u0438\u043A\u0430.",f:[["\u0412\u0430\u0433\u0430","\u2248 4 \u043C\u0433"],["\u041A\u0440\u043E\u043A\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443","300"]],b:"\u041F\u0435\u0440\u0448\u0430, \u0449\u043E \u0432\u0456\u0434\u043B\u0456\u0442\u0430\u0454 \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443. \u041F\u043E\u0442\u0456\u043C \u0457\u0457 \u0437\u043D\u0430\u0445\u043E\u0434\u044F\u0442\u044C \u043F\u0456\u0434 \u0441\u043A\u043B\u043E\u043C \u0431\u0456\u043B\u044F \u0448\u0456\u0441\u0442\u043A\u0438.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},dial:{n:"\u0426\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",t:"\u041F\u0440\u043E\u043C\u0435\u043D\u0456 \u0432\u0456\u0434 \u0446\u0435\u043D\u0442\u0440\u0430 \u043F\u0440\u043E\u0448\u043B\u0456\u0444\u043E\u0432\u0430\u043D\u043E \u0449\u0456\u0442\u043A\u043E\u044E, \u0442\u043E\u043C\u0443 \u0432\u0456\u0434\u0431\u043B\u0438\u0441\u043A \u0431\u0456\u0433\u0430\u0454 \u0437\u0430 \u0441\u0432\u0456\u0442\u043B\u043E\u043C. \u0426\u0438\u0444\u0440\u0438 \u043D\u0430\u0434\u0440\u0443\u043A\u043E\u0432\u0430\u043D\u043E, \u0430 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u043C\u0456\u0442\u043E\u043A \u043D\u0430\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0437\u0432\u0435\u0440\u0445\u0443.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","28,7 \u043C\u043C"],["\u0422\u043E\u0432\u0449\u0438\u043D\u0430","0,4 \u043C\u043C"]],b:"\u0411\u043E\u0457\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0456\u0432 \u0456 \u0432\u043E\u043B\u043E\u0433\u0438. \u041F\u043B\u044F\u043C\u0438 \u043F\u0456\u0434 \u043B\u0430\u043A\u043E\u043C \u043D\u0435 \u0432\u0438\u0432\u0435\u0441\u0442\u0438, \u0442\u043E\u043C\u0443 \u0440\u0435\u0441\u0442\u0430\u0432\u0440\u0443\u0432\u0430\u0442\u0438 \u043F\u0440\u043E\u043F\u043E\u043D\u0443\u0454\u043C\u043E \u043B\u0438\u0448\u0435 \u0432 \u043A\u0440\u0430\u0439\u043D\u044C\u043E\u043C\u0443 \u0440\u0430\u0437\u0456.",w:"dial",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},motion:{n:"\u0421\u0442\u0440\u0456\u043B\u043A\u043E\u0432\u0438\u0439 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C",t:"\u0422\u0440\u0438 \u043A\u043E\u043B\u0435\u0441\u0430 \u043F\u0456\u0434 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442\u043E\u043C \u0434\u0456\u043B\u044F\u0442\u044C \u0440\u0443\u0445 \u043D\u0430 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C: \u043F\u043E\u043A\u0438 \u0445\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0440\u043E\u0431\u0438\u0442\u044C \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u043E\u0431\u0435\u0440\u0442\u0456\u0432, \u0433\u043E\u0434\u0438\u043D\u043D\u0430 \u0432\u0441\u0442\u0438\u0433\u0430\u0454 \u043E\u0434\u0438\u043D.",f:[["\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430","1 : 12"],["\u041A\u043E\u043B\u0456\u0441","3"]],b:"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0438\u0439 \u0442\u0440\u0438\u0431 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0435\u0440\u0442\u044F\u043C. \u041E\u0441\u043B\u0430\u0431, \u0456 \u0441\u0442\u0440\u0456\u043B\u043A\u0438 \u0432\u0456\u0434\u0441\u0442\u0430\u044E\u0442\u044C, \u0445\u043E\u0447\u0430 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C \u0456\u0434\u0435 \u0442\u043E\u0447\u043D\u043E.",w:"service",a:"\u041F\u0435\u0440\u0435\u0432\u0435\u0441\u0442\u0438 \u0447\u0430\u0441"},plate:{n:"\u041F\u043B\u0430\u0442\u0438\u043D\u0430",t:"\u041F\u0456\u0434\u043B\u043E\u0433\u0430 \u0432\u0441\u044C\u043E\u0433\u043E \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443. \u041B\u0443\u0441\u043E\u0447\u043A\u0438 \u0437\u0432\u0443\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u043B\u0430\u0436\u0435\u043C: \u043D\u0430 \u043D\u0438\u0445 \u043E\u0441\u0456\u0434\u0430\u0454 \u043F\u0438\u043B, \u0449\u043E \u0456\u043D\u0430\u043A\u0448\u0435 \u043F\u043E\u0442\u0440\u0430\u043F\u0438\u0432 \u0431\u0438 \u0443 \u0432\u0456\u0441\u044C.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","29,2 \u043C\u043C"],["\u041A\u0430\u043C\u0435\u043D\u0456\u0432","5"]],b:"\u0421\u0430\u043C\u0430 \u043C\u0430\u0439\u0436\u0435 \u0432\u0456\u0447\u043D\u0430. \u041F\u0441\u0443\u044E\u0442\u044C \u0457\u0457 \u0437\u0456\u0440\u0432\u0430\u043D\u0456 \u0440\u0456\u0437\u044C\u0431\u0438 \u0432\u0456\u0434 \u0447\u0443\u0436\u0438\u0445 \u0432\u0438\u043A\u0440\u0443\u0442\u043E\u043A.",w:"service",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},barrel:{n:"\u0411\u0430\u0440\u0430\u0431\u0430\u043D \u0456\u0437 \u043F\u0440\u0443\u0436\u0438\u043D\u043E\u044E",t:"\u0423\u0441\u044F \u0435\u043D\u0435\u0440\u0433\u0456\u044F \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A\u0430 \u043B\u0435\u0436\u0438\u0442\u044C \u0442\u0443\u0442. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435 \u0431\u0430\u0440\u0430\u0431\u0430\u043D \u0456 \u043D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u0432\u0435\u0441\u0442\u0438\xBB: \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \u0441\u0442\u044F\u0433\u043D\u0435\u0442\u044C\u0441\u044F \u0434\u043E \u0432\u0430\u043B\u0430, \u0430 \u043F\u043E\u0442\u0456\u043C \u0441\u043E\u0440\u043E\u043A \u0433\u043E\u0434\u0438\u043D \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0442\u0438\u043C\u0435 \u0457\u0457 \u043D\u0430\u0437\u0430\u0434.",f:[["\u0417\u0430\u043F\u0430\u0441 \u0445\u043E\u0434\u0443","40 \u0433\u043E\u0434\u0438\u043D"],["\u0417\u0443\u0431\u0446\u0456\u0432","84"]],b:"\u041F\u0440\u0443\u0436\u0438\u043D\u0430 \u043B\u0443\u0441\u043A\u0430\u0454 \u043E\u0434\u0440\u0430\u0437\u0443 \u0432\u0441\u044F. \u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F \u0431\u0435\u0437 \u043A\u0456\u043D\u0446\u044F, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043C\u043E\u0432\u0447\u0438\u0442\u044C.",w:"spring",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},center:{n:"\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u0420\u043E\u0431\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u043E\u0431\u0435\u0440\u0442 \u0437\u0430 \u0433\u043E\u0434\u0438\u043D\u0443 \u0456 \u043D\u0435\u0441\u0435 \u043D\u0430 \u0441\u043E\u0431\u0456 \u0445\u0432\u0438\u043B\u0438\u043D\u043D\u0443 \u0441\u0442\u0440\u0456\u043B\u043A\u0443. \u041D\u0430\u0439\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435 \u043A\u043E\u043B\u0435\u0441\u043E \u0439 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0435 \u043D\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u0435.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","80"],["\u041E\u0431\u0435\u0440\u0442","1 \u0433\u043E\u0434\u0438\u043D\u0430"]],b:"\u0421\u0443\u0445\u0435 \u043C\u0430\u0441\u0442\u0438\u043B\u043E \u0441\u0442\u0438\u0440\u0430\u0454 \u0446\u0430\u043F\u0444\u0443 \u0434\u043E \u043A\u043E\u043D\u0443\u0441\u0430. \u0417\u0437\u043E\u0432\u043D\u0456 \u043D\u0435\u043F\u043E\u043C\u0456\u0442\u043D\u043E, \u043F\u0456\u0434 \u043C\u0456\u043A\u0440\u043E\u0441\u043A\u043E\u043F\u043E\u043C \u0432\u0438\u0434\u043D\u043E \u043E\u0434\u0440\u0430\u0437\u0443.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},third:{n:"\u041F\u0440\u043E\u043C\u0456\u0436\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0443\u0454, \u043B\u0438\u0448\u0435 \u043C\u0456\u043D\u044F\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435 \u0439 \u0441\u0438\u043B\u044C\u043D\u0435 \u043D\u0430 \u0448\u0432\u0438\u0434\u043A\u0435 \u0439 \u043B\u0435\u0433\u043A\u0435. \u0421\u0456\u043C \u0437 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u043E\u044E \u0445\u0432\u0438\u043B\u0438\u043D \u043D\u0430 \u043E\u0431\u0435\u0440\u0442.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","75"],["\u041E\u0431\u0435\u0440\u0442","7,5 \u0445\u0432\u0438\u043B\u0438\u043D\u0438"]],b:"\u041E\u0434\u043D\u0430 \u043F\u0438\u043B\u0438\u043D\u043A\u0430 \u043C\u0456\u0436 \u0437\u0443\u0431\u0446\u044F\u043C\u0438 \u0437\u0443\u043F\u0438\u043D\u044F\u0454 \u0432\u0435\u0441\u044C \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C, \u043F\u043E\u043A\u0438 \u043D\u0435 \u0441\u0442\u0440\u0443\u0441\u043D\u0435\u0448.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},fourth:{n:"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u0420\u0456\u0432\u043D\u043E \u043E\u0431\u0435\u0440\u0442 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443, \u0442\u043E\u043C\u0443 \u043D\u0430 \u0439\u043E\u0433\u043E \u0432\u0456\u0441\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430\u0434\u0456\u0442\u043E \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u0443 \u0441\u0442\u0440\u0456\u043B\u043A\u0443.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","80"],["\u041E\u0431\u0435\u0440\u0442","60 \u0441\u0435\u043A\u0443\u043D\u0434"]],b:"\u0413\u043D\u0435\u0442\u044C\u0441\u044F \u0439\u043E\u0433\u043E \u0434\u043E\u0432\u0433\u0430 \u0432\u0456\u0441\u044C, \u044F\u043A\u0449\u043E \u0441\u0442\u0440\u0456\u043B\u043A\u0443 \u0437\u043D\u0456\u043C\u0430\u043B\u0438 \u0431\u0435\u0437 \u0432\u0430\u0436\u0435\u043B\u0456\u0432.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},escape:{n:"\u0410\u043D\u043A\u0435\u0440\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u041F\u2019\u044F\u0442\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u0441\u043A\u043E\u0448\u0435\u043D\u0438\u0445 \u0437\u0443\u0431\u0446\u0456\u0432. \u041A\u043E\u0436\u0435\u043D \u0442\u0438\u0441\u043D\u0435 \u043D\u0430 \u0440\u0443\u0431\u0456\u043D, \u0448\u0442\u043E\u0432\u0445\u0430\u0454 \u0432\u0438\u043B\u043A\u0443 \u0439 \u0437\u0430\u0432\u043C\u0438\u0440\u0430\u0454, \u0456 \u0442\u0430\u043A \u043F\u2019\u044F\u0442\u044C \u0440\u0430\u0437\u0456\u0432 \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","4,5 \u043C\u043C"],["\u0417\u0443\u0431\u0446\u0456\u0432","15"]],b:"\u041D\u0430 \u043A\u0456\u043D\u0447\u0438\u043A\u0438 \u0437\u0443\u0431\u0446\u0456\u0432 \u043A\u043B\u0430\u0434\u0443\u0442\u044C \u043C\u0430\u0441\u0442\u0438\u043B\u043E \u0433\u043E\u043B\u043A\u043E\u044E. \u041A\u0440\u0430\u043F\u043B\u044F \u0437\u0430\u0432\u0431\u0456\u043B\u044C\u0448\u043A\u0438 \u0437 \u043F\u0438\u043B\u043E\u043A: \u0431\u0456\u043B\u044C\u0448\u0435 \u0432\u0436\u0435 \u0448\u043A\u043E\u0434\u0438\u0442\u044C.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},fork:{n:"\u0410\u043D\u043A\u0435\u0440\u043D\u0430 \u0432\u0438\u043B\u043A\u0430",t:"\u0417\u0432\u0456\u0434\u0441\u0438 \u0431\u0435\u0440\u0443\u0442\u044C\u0441\u044F \xAB\u0446\u043E\u043A\xBB \u0456 \xAB\u0442\u0430\u043A\xBB: \u0434\u0432\u0430 \u0440\u0443\u0431\u0456\u043D\u0438 \u043F\u043E \u0447\u0435\u0440\u0437\u0456 \u043B\u043E\u0432\u043B\u044F\u0442\u044C \u0437\u0443\u0431 \u043A\u043E\u043B\u0435\u0441\u0430. \u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F, \u0456 \u0432\u043E\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0435\u0442\u044C\u0441\u044F.",f:[["\u0420\u0443\u0431\u0456\u043D\u0456\u0432","2"],["\u0425\u0456\u0434","15\xB0"]],b:"\u041F\u0430\u043B\u0435\u0442\u0438 \u0442\u0440\u0438\u043C\u0430\u0454 \u0448\u0435\u043B\u0430\u043A, \u0441\u043C\u043E\u043B\u0430. \u0412\u0456\u0434 \u0441\u043F\u0438\u0440\u0442\u0443 \u0432\u043E\u043D\u0430 \u0440\u043E\u0437\u0447\u0438\u043D\u044F\u0454\u0442\u044C\u0441\u044F, \u0442\u043E\u0436 \u0432\u0438\u043B\u043A\u0443 \u043C\u0438\u044E\u0442\u044C \u043E\u043A\u0440\u0435\u043C\u043E.",w:"service",a:"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u0438"},bridge:{n:"\u041C\u0456\u0441\u0442 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",t:"\u041D\u0430\u043A\u0440\u0438\u0432\u0430\u0454 \u0431\u0430\u0440\u0430\u0431\u0430\u043D \u0456 \u0442\u0440\u0438\u043C\u0430\u0454 \u0437\u0430\u0432\u043E\u0434\u043D\u0456 \u043A\u043E\u043B\u0435\u0441\u0430. \u0421\u043C\u0443\u0433\u0438 \u043F\u0440\u043E\u0440\u0456\u0437\u0430\u043D\u043E \u043F\u0456\u0441\u043B\u044F \u0442\u043E\u0433\u043E, \u044F\u043A \u0437\u043D\u044F\u043B\u0438 \u0444\u0430\u0441\u043A\u0443, \u0442\u043E\u043C\u0443 \u043A\u0440\u0430\u0439 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u0440\u0456\u0432\u043D\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E.",f:[["\u0413\u0432\u0438\u043D\u0442\u0456\u0432","4"],["\u0421\u043C\u0443\u0433\u0430","2,4 \u043C\u043C"]],b:"\u041A\u043B\u0430\u0446\u0430\u043D\u043D\u044F \u0437\u0430\u0432\u043E\u0434\u0443 \u0440\u043E\u0431\u0438\u0442\u044C \u0441\u043E\u0431\u0430\u0447\u043A\u0430. \u041A\u043E\u043B\u0438 \u0457\u0457 \u043F\u0440\u0443\u0436\u0438\u043D\u043A\u0430 \u0441\u043B\u0430\u0431\u043D\u0435, \u0437\u0430\u0432\u043E\u0434 \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0437\u0430\u0434.",w:"spring",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},cock3:{n:"\u041C\u0456\u0441\u0442 \u043F\u0440\u043E\u043C\u0456\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u041E\u0434\u0438\u043D \u0433\u0432\u0438\u043D\u0442, \u043E\u0434\u0438\u043D \u043A\u0430\u043C\u0456\u043D\u044C. \u041E\u043A\u0440\u0435\u043C\u0438\u0439 \u043C\u0456\u0441\u0442 \u043D\u0430 \u043A\u043E\u0436\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E \u0434\u043E\u0440\u043E\u0436\u0447\u0438\u0439, \u0437\u0430\u0442\u0435 \u043C\u0430\u0439\u0441\u0442\u0435\u0440 \u0437\u043D\u0456\u043C\u0430\u0454 \u043B\u0438\u0448\u0435 \u0442\u0435, \u0449\u043E \u0442\u0440\u0435\u0431\u0430.",f:[["\u0422\u043E\u0432\u0449\u0438\u043D\u0430","1 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041A\u0430\u043C\u0456\u043D\u044C \u0442\u0440\u0456\u0441\u043A\u0430\u0454\u0442\u044C\u0441\u044F, \u044F\u043A\u0449\u043E \u043C\u0456\u0441\u0442 \u043F\u0440\u0438\u0442\u044F\u0433\u043D\u0443\u043B\u0438, \u043D\u0435 \u0432\u043B\u0443\u0447\u0438\u0432\u0448\u0438 \u0432\u0456\u0441\u0441\u044E \u0432 \u043E\u0442\u0432\u0456\u0440.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},cock4:{n:"\u041C\u0456\u0441\u0442 \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u0420\u0443\u0431\u0456\u043D \u0442\u0443\u0442 \u043F\u0440\u0430\u0446\u044E\u0454 \u043F\u0456\u0434\u0448\u0438\u043F\u043D\u0438\u043A\u043E\u043C: \u0432\u0456\u043D \u0442\u0432\u0435\u0440\u0434\u0456\u0448\u0438\u0439 \u0437\u0430 \u0441\u0442\u0430\u043B\u044C \u0456 \u043C\u0430\u0439\u0436\u0435 \u043D\u0435 \u0441\u0442\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F.",f:[["\u041E\u0442\u0432\u0456\u0440 \u0443 \u043A\u0430\u043C\u0435\u043D\u0456","0,17 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041C\u0430\u0441\u043B\u043E \u0437\u0431\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u0447\u0430\u0448\u0435\u0447\u0446\u0456 \u043A\u0430\u043C\u0435\u043D\u044F. \u0412\u0438\u0441\u043E\u0445\u043B\u043E, \u0456 \u0432\u0456\u0441\u044C \u043F\u043E\u0447\u0438\u043D\u0430\u0454 \u0439\u043E\u0433\u043E \u043F\u0438\u043B\u044F\u0442\u0438.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},cock5:{n:"\u041C\u0456\u0441\u0442 \u0430\u043D\u043A\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u041D\u0430\u0439\u043C\u0435\u043D\u0448\u0438\u0439 \u0456\u0437 \u043C\u043E\u0441\u0442\u0456\u0432. \u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0456\u0434 \u043D\u0438\u043C \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F \u0448\u0432\u0438\u0434\u0448\u0435 \u0437\u0430 \u0432\u0441\u0456 \u0456\u043D\u0448\u0456: \u0434\u0435\u0441\u044F\u0442\u044C \u043E\u0431\u0435\u0440\u0442\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","7 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041F\u0435\u0440\u0435\u043A\u0456\u0441 \u043D\u0430 \u0441\u043E\u0442\u0443 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0430, \u0456 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043B\u0435\u0436\u0430\u0447\u0438 \u0439\u0434\u0435, \u0430 \u043D\u0430 \u0440\u0443\u0446\u0456 \u0441\u0442\u0430\u0454.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},balance:{n:"\u0411\u0430\u043B\u0430\u043D\u0441",t:"\u0421\u0435\u0440\u0446\u0435. \u0428\u0442\u043E\u0432\u0445\u043D\u0456\u0442\u044C \u0439\u043E\u0433\u043E \u0439 \u0434\u0438\u0432\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u043B\u043E\u0441\u043E\u043A: \u043E\u0434\u0438\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u0432\u0438\u0442\u043A\u0456\u0432 \u0434\u0438\u0445\u0430\u044E\u0442\u044C \u0456 \u043F\u043E\u0432\u0435\u0440\u0442\u0430\u044E\u0442\u044C \u043A\u043E\u043B\u0435\u0441\u043E \u043D\u0430\u0437\u0430\u0434. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435, \u0449\u043E\u0431 \u0434\u0456\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u0440\u0443\u0431\u0456\u043D\u043E\u0432\u043E\u0433\u043E \u043A\u0430\u043C\u0435\u043D\u044F \u0432\u043D\u0438\u0437\u0443.",f:[["\u041A\u043E\u043B\u0438\u0432\u0430\u043D\u044C \u0437\u0430 \u0434\u043E\u0431\u0443","216 000"],["\u0412\u043E\u043B\u043E\u0441\u043E\u043A","0,05 \u043C\u043C"]],b:"\u0412\u0456\u0441\u044C \u0442\u043E\u043D\u0448\u0430 \u0437\u0430 \u0432\u043E\u043B\u043E\u0441\u0438\u043D\u0443. \u041F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F \u043D\u0430 \u043F\u0456\u0434\u043B\u043E\u0433\u0443 \u0437\u0430\u0437\u0432\u0438\u0447\u0430\u0439 \u043B\u0430\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0430\u043C\u0435 \u0432\u043E\u043D\u0430.",w:"axis",a:"\u0428\u0442\u043E\u0432\u0445\u043D\u0443\u0442\u0438"},balcock:{n:"\u041C\u0456\u0441\u0442 \u0431\u0430\u043B\u0430\u043D\u0441\u0443",t:"\u0417\u043E\u043B\u043E\u0442\u0430 \u043B\u0456\u0440\u043A\u0430 \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u043F\u0440\u0443\u0436\u0438\u043D\u0438\u0442\u044C \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443, \u0456 \u0432\u0456\u0441\u044C \u043B\u0438\u0448\u0430\u0454\u0442\u044C\u0441\u044F \u0446\u0456\u043B\u0430. \u0412\u0430\u0436\u0456\u043B\u0435\u0446\u044C \u043F\u043E\u0440\u0443\u0447 \u0440\u043E\u0431\u0438\u0442\u044C \u0432\u043E\u043B\u043E\u0441\u043E\u043A \u043A\u043E\u0440\u043E\u0442\u0448\u0438\u043C \u0430\u0431\u043E \u0434\u043E\u0432\u0448\u0438\u043C: \u0442\u0430\u043A \u0440\u0435\u0433\u0443\u043B\u044E\u044E\u0442\u044C \u0445\u0456\u0434.",f:[["\u041A\u0430\u043C\u0435\u043D\u0456\u0432","2"],["\u041F\u043E\u043F\u0440\u0430\u0432\u043A\u0430","\xB1 60 \u0441 \u043D\u0430 \u0434\u043E\u0431\u0443"]],b:"\u041B\u0456\u0440\u043A\u0443 \u043B\u0435\u0433\u043A\u043E \u0437\u0433\u0443\u0431\u0438\u0442\u0438: \u0432\u043E\u043D\u0430 \u0442\u0440\u0438 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0438 \u0437\u0430\u0432\u0431\u0456\u043B\u044C\u0448\u043A\u0438 \u0439 \u0432\u0456\u0434\u0441\u043A\u0430\u043A\u0443\u0454 \u0434\u0430\u043B\u0435\u043A\u043E.",w:"reg",a:"\u0428\u0442\u043E\u0432\u0445\u043D\u0443\u0442\u0438 \u0431\u0430\u043B\u0430\u043D\u0441"}},Xn=Object.keys(Qn);var Ra=[{id:"service",n:"\u041F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F",d:"\u0420\u043E\u0437\u0431\u0438\u0440\u0430\u043D\u043D\u044F, \u043C\u0438\u0442\u0442\u044F, \u0437\u043C\u0430\u0449\u0435\u043D\u043D\u044F, \u0440\u0435\u0433\u0443\u043B\u044E\u0432\u0430\u043D\u043D\u044F",p:[2400,2900,4800,1200],t:[7,8,14,4]},{id:"reg",n:"\u0420\u0435\u0433\u0443\u043B\u044E\u0432\u0430\u043D\u043D\u044F \u0445\u043E\u0434\u0443",d:"\u0412\u0445\u043E\u0434\u0438\u0442\u044C \u0443 \u043F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F",p:[500,600,800,0],t:[2,2,3,0]},{id:"demag",n:"\u0420\u043E\u0437\u043C\u0430\u0433\u043D\u0456\u0447\u0443\u0432\u0430\u043D\u043D\u044F",d:"\u0420\u043E\u0431\u0438\u043C\u043E \u043F\u0440\u0438 \u0432\u0430\u0441",p:[300,300,300,0],t:[0,0,0,0]},{id:"axis",n:"\u041D\u043E\u0432\u0430 \u0432\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",d:"\u041F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F \u0430\u0431\u043E \u0443\u0434\u0430\u0440\u0443",p:[1600,1800,2200,0],t:[5,5,7,0]},{id:"spring",n:"\u041D\u043E\u0432\u0430 \u0437\u0430\u0432\u043E\u0434\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u0430",d:"\u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0441\u0442\u043E\u0457\u0442\u044C",p:[900,1100,1300,0],t:[4,4,5,0]},{id:"jewel",n:"\u041D\u043E\u0432\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C",d:"\u041E\u0434\u0438\u043D \u0440\u0443\u0431\u0456\u043D \u0437 \u043E\u043F\u0440\u0430\u0432\u043E\u044E",p:[800,800,950,0],t:[4,4,5,0]},{id:"batt",n:"\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430",d:"\u0420\u0430\u0437\u043E\u043C \u0456\u0437 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u043E\u044E \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456\u0432",p:[0,0,0,200],t:[0,0,0,0]},{id:"glass",n:"\u041D\u043E\u0432\u0435 \u0441\u043A\u043B\u043E",d:"\u0421\u0430\u043F\u0444\u0456\u0440\u043E\u0432\u0435, \u0437\u0430 \u0440\u043E\u0437\u043C\u0456\u0440\u043E\u043C \u0431\u0435\u0437\u0435\u043B\u044F",p:[1100,1100,1300,1100],t:[3,3,3,3]},{id:"seal",n:"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456",d:"\u0417\u0430\u043C\u0456\u043D\u0430 \u0439 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0430 \u0442\u0438\u0441\u043A\u043E\u043C",p:[600,600,800,600],t:[2,2,2,2]},{id:"dial",n:"\u0414\u043E\u0433\u043B\u044F\u0434 \u0437\u0430 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442\u043E\u043C",d:"\u0411\u0435\u0437 \u043F\u0435\u0440\u0435\u0444\u0430\u0440\u0431\u043E\u0432\u0443\u0432\u0430\u043D\u043D\u044F",p:[700,700,900,700],t:[3,3,4,3]},{id:"polish",n:"\u041F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043A\u043E\u0440\u043F\u0443\u0441\u0443",d:"\u0417\u0431\u0435\u0440\u0456\u0433\u0430\u0454\u043C\u043E \u0433\u0440\u0430\u043D\u0456, \u0441\u043F\u0435\u0440\u0448\u0443 \u043F\u043E\u043A\u0430\u0437\u0443\u0454\u043C\u043E \u043F\u0440\u043E\u0431\u0443",p:[1200,1200,1500,1200],t:[3,3,3,3]},{id:"strap",n:"\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043C\u0456\u043D\u0435\u0446\u044C",d:"\u0428\u043A\u0456\u0440\u0430, \u0448\u043F\u0438\u043B\u044C\u043A\u0438 \u0432\u0445\u043E\u0434\u044F\u0442\u044C \u0443 \u0446\u0456\u043D\u0443",p:[850,850,850,850],t:[0,0,0,0]}],xn=new Set(["service"]);var Vt=n=>document.querySelector(n);var ds=[{n:"\u0421\u043F\u0440\u0430\u0432\u043D\u0438\u0439",rate:4,amp:290,be:.2,noise:.5,vol:1,t:"\u0406\u0434\u0435 \u0440\u0456\u0432\u043D\u043E",p:"\u041B\u0456\u043D\u0456\u044F \u043C\u0430\u0439\u0436\u0435 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430, \u0434\u0432\u0456 \u0434\u043E\u0440\u0456\u0436\u043A\u0438 \u0437\u043B\u0438\u0432\u0430\u044E\u0442\u044C\u0441\u044F. \u0422\u0430\u043A\u0438\u0439 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043C\u043E\u0436\u043D\u0430 \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u043E\u0441\u0438\u0442\u0438.",c:"\u041D\u0456\u0447\u043E\u0433\u043E \u0440\u043E\u0431\u0438\u0442\u0438 \u043D\u0435 \u0442\u0440\u0435\u0431\u0430.",w:[]},{n:"\u041F\u043E\u0441\u043F\u0456\u0448\u0430\u0454",rate:95,amp:272,be:.4,noise:.8,vol:1,t:"\u041D\u0430\u043C\u0430\u0433\u043D\u0456\u0447\u0435\u043D\u0438\u0439",p:"\u0412\u0438\u0442\u043A\u0438 \u0432\u043E\u043B\u043E\u0441\u043A\u0430 \u0437\u043B\u0438\u043F\u0430\u044E\u0442\u044C\u0441\u044F, \u0431\u0430\u043B\u0430\u043D\u0441 \u043A\u043E\u043B\u0438\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0448\u0432\u0438\u0434\u0448\u0435. \u041B\u0456\u043D\u0456\u044F \u043A\u0440\u0443\u0442\u043E \u0439\u0434\u0435 \u0432\u0433\u043E\u0440\u0443.",c:"\u0420\u043E\u0437\u043C\u0430\u0433\u043D\u0456\u0447\u0443\u0432\u0430\u043D\u043D\u044F: 300 \u0433\u0440\u043D, \u043F\u043E\u043A\u0438 \u0432\u0438 \u0447\u0435\u043A\u0430\u0454\u0442\u0435.",w:["demag"],d:"balance"},{n:"\u0412\u0456\u0434\u0441\u0442\u0430\u0454",rate:-48,amp:188,be:.9,noise:5,vol:.5,t:"\u0417\u0430\u0441\u043E\u0445\u043B\u043E \u043C\u0430\u0441\u0442\u0438\u043B\u043E",p:"\u0423\u0434\u0430\u0440 \u0441\u043B\u0430\u0431\u043A\u0438\u0439, \u043A\u0440\u0430\u043F\u043A\u0438 \u0440\u043E\u0437\u0441\u0438\u043F\u0430\u044E\u0442\u044C\u0441\u044F, \u0430\u043C\u043F\u043B\u0456\u0442\u0443\u0434\u0430 \u0432\u043F\u0430\u043B\u0430 \u043D\u0438\u0436\u0447\u0435 200\xB0. \u0414\u0435\u0442\u0430\u043B\u0456 \u0432\u0436\u0435 \u0442\u0440\u0443\u0442\u044C\u0441\u044F \u043D\u0430\u0441\u0443\u0445\u043E.",c:"\u041F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F: \u0432\u0456\u0434 2 400 \u0433\u0440\u043D, 7 \u0434\u043D\u0456\u0432.",w:["service"],d:"escape"},{n:"\u041A\u0443\u043B\u044C\u0433\u0430\u0454 \u043F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F",rate:-14,amp:236,be:5.2,noise:1.6,vol:.85,t:"\u041F\u043E\u0433\u043D\u0443\u0442\u0430 \u0432\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",p:"\u0414\u0432\u0456 \u0434\u043E\u0440\u0456\u0436\u043A\u0438 \u0440\u043E\u0437\u0456\u0439\u0448\u043B\u0438\u0441\u044F: \xAB\u0446\u043E\u043A\xBB \u0456 \xAB\u0442\u0430\u043A\xBB \u0440\u0456\u0437\u043D\u043E\u0457 \u0434\u043E\u0432\u0436\u0438\u043D\u0438. \u0412\u0438 \u0446\u0435 \u043F\u043E\u0447\u0443\u0454\u0442\u0435.",c:"\u0417\u0430\u043C\u0456\u043D\u0430 \u043E\u0441\u0456: 1 600 \u0433\u0440\u043D, 5 \u0434\u043D\u0456\u0432.",w:["axis"],d:"balance"},{n:"\u0406\u0434\u0435 \u0440\u0438\u0432\u043A\u0430\u043C\u0438",rate:20,amp:214,be:1.8,noise:9,wave:26,vol:.7,t:"\u0411\u0443\u043B\u0430 \u0432\u043E\u0434\u0430",p:"\u0425\u0456\u0434 \u0433\u0443\u043B\u044F\u0454 \u0445\u0432\u0438\u043B\u0435\u044E: \u0434\u0435\u0441\u044C \u0443 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0456 \u0456\u0440\u0436\u0430 \u0430\u0431\u043E \u0431\u0440\u0443\u0434, \u0456 \u043A\u043E\u043B\u0435\u0441\u043E \u0449\u043E\u043E\u0431\u0435\u0440\u0442\u0443 \u0441\u043F\u043E\u0442\u0438\u043A\u0430\u0454\u0442\u044C\u0441\u044F.",c:"\u0427\u0438\u0449\u0435\u043D\u043D\u044F \u0439 \u043D\u043E\u0432\u0456 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456: \u0432\u0456\u0434 3 000 \u0433\u0440\u043D.",w:["service","seal"],d:"crown"}],nr=0,Ia=0,ki=Vt("#trace"),vn=ki.getContext("2d"),dh=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)-.5};ds.forEach((n,t)=>{let e=document.createElement("button");e.type="button",e.setAttribute("role","radio"),e.textContent=n.n,e.onclick=()=>ph(t),Vt(".cases").append(e)});Vt(".cases").addEventListener("keydown",n=>{let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[n.key];t&&(n.preventDefault(),ph((nr+t+ds.length)%ds.length),Vt(".cases").children[nr].focus())});function ph(n){nr=n;let t=ds[n];[...Vt(".cases").children].forEach((e,i)=>{e.setAttribute("aria-checked",i===n),e.tabIndex=i===n?0:-1}),Vt("#r1").textContent=(t.rate>0?"+":"\u2212")+Math.abs(t.rate)+" \u0441",Vt("#r2").textContent=t.amp+"\xB0",Vt("#r3").textContent=String(t.be).replace(".",",")+" \u043C\u0441",Vt("#vt").textContent=t.t,Vt("#vp").textContent=t.p,Vt("#vc").textContent=t.c,Vt("#take").hidden=Vt("#blame").hidden=!t.d,Vt("#blame").dataset.open=t.d||"",La()}function La(){let n=Math.min(devicePixelRatio||1,2),t=ki.clientWidth,e=ki.clientHeight;if(!t)return;(ki.width!==Math.round(t*n)||ki.height!==Math.round(e*n))&&(ki.width=Math.round(t*n),ki.height=Math.round(e*n)),vn.setTransform(n,0,0,n,0,0),vn.clearRect(0,0,t,e),vn.strokeStyle="rgba(16,21,29,.13)",vn.lineWidth=1,vn.beginPath();for(let c=e%32/2;c<e;c+=32)vn.moveTo(0,c),vn.lineTo(t,c);let i=4,s=Ia*i%80;for(let c=t-s;c>-80;c-=80)vn.moveTo(c,0),vn.lineTo(c,e);vn.stroke();let r=ds[nr],o=Math.ceil(t/i),a=Math.floor(Ia);for(let c=0;c<=o;c++){let l=a-c,h=t-14-(Ia-l)*i,u=e/2-l*r.rate*.0125*(r.rate>50?1.2:1)+(l%2?1:-1)*r.be*6.5+dh(l)*r.noise*5+(r.wave?Math.sin(l/19)*r.wave:0);u=(u%e+e)%e,vn.fillStyle=l%2?"#1b3cb8":"#c8073a",vn.beginPath(),vn.arc(h,u,c?2.1:5,0,7),vn.fill()}}var pn,Pa=0,Wr=0,Da=!1,fh;function xi(n,t,e){[[0,.45,3400],[.006,.3,5200],[.0135,1,e?2900:2500]].forEach(([i,s,r])=>{let o=pn.createBufferSource(),a=pn.createBiquadFilter(),c=pn.createGain();o.buffer=fh,a.type="bandpass",a.frequency.value=r,a.Q.value=5,c.gain.setValueAtTime(t*s*1.6,n+i),c.gain.exponentialRampToValueAtTime(5e-4,n+i+.045),o.connect(a).connect(c).connect(pn.destination),o.start(n+i),o.stop(n+i+.06)})}function Fx(){if(!Da)return;let n=ds[nr];for(;Pa<pn.currentTime+.25;){let t=n.be>3?.034:n.be*.002;xi(Math.max(pn.currentTime,Pa+(Wr%2?t:-t)+dh(Wr)*n.noise*.0022),n.vol*(1+dh(Wr+9)*n.noise*.07),Wr%2),Pa+=.2,Wr++}}function Ua(n){n&&vd(),Da=n,Vt("#play").textContent=n?"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A":"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A",Vt("#play").setAttribute("aria-pressed",n)}var _d=!1,xd=n=>_d=n;function vd(){if(!pn){pn=new(window.AudioContext||window.webkitAudioContext),fh=pn.createBuffer(1,pn.sampleRate*.08,pn.sampleRate);let n=fh.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}return pn.resume(),Pa=pn.currentTime+.05,pn}Vt("#play").onclick=()=>Ua(!Da);setInterval(Fx,60);var yd=["\u041C\u0435\u0445\u0430\u043D\u0456\u0447\u043D\u0438\u0439","\u0417 \u0430\u0432\u0442\u043E\u043F\u0456\u0434\u0437\u0430\u0432\u043E\u0434\u043E\u043C","\u0425\u0440\u043E\u043D\u043E\u0433\u0440\u0430\u0444","\u041A\u0432\u0430\u0440\u0446\u043E\u0432\u0438\u0439"],Rn=0,Xr=n=>n.toLocaleString("uk-UA").replace(/\s/g,"\xA0")+"\xA0\u0433\u0440\u043D";Vt(".kinds>div").innerHTML=yd.map((n,t)=>`<label><input type="radio" name="kind" value="${t}" ${t?"":"checked"}><span>${n}</span></label>`).join("");Vt(".kinds").onchange=n=>{Rn=+n.target.value,ir()};var Md=n=>n.getDay()>1&&!(n.getMonth()===0&&n.getDate()===1),qr=[];for(let n=new Date,t=0;qr.length<6&&t<20;t++)n=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),Md(n)&&qr.push(n);Vt(".days").innerHTML=qr.map((n,t)=>`<label><input type="radio" name="day" value="${t}" ${t?"":"checked"}><span>${n.toLocaleDateString("uk-UA",{weekday:"short"})}<b>${n.getDate()}</b>${n.toLocaleDateString("uk-UA",{month:"short"}).replace(".","")}</span></label>`).join("");Vt(".days").onchange=Na;function ir(){Vt(".works>div").innerHTML=Ra.filter(n=>n.p[Rn]).map(n=>{let t=n.id==="reg"&&xn.has("service");return`<label><input type="checkbox" value="${n.id}" ${xn.has(n.id)||t?"checked":""} ${t?"disabled":""}><span><b>${n.n}</b><small>${n.d}</small></span><em>${t?"\u0432\u0445\u043E\u0434\u0438\u0442\u044C":Xr(n.p[Rn])}</em></label>`}).join(""),Na()}Vt(".works").onchange=n=>{let t=n.target.value;n.target.checked?xn.add(t):xn.delete(t),ir(),Vt(`.works input[value="${t}"]`).focus({preventScroll:!0})};function Na(){let n=Ra.filter(s=>s.p[Rn]&&xn.has(s.id)&&!(s.id==="reg"&&xn.has("service"))),t=n.reduce((s,r)=>s+r.p[Rn],0),e=Math.max(0,...n.map(s=>s.t[Rn])),i=new Date(qr[+Vt(".days input:checked").value]);for(i.setDate(i.getDate()+e);!Md(i);)i.setDate(i.getDate()+1);Vt("#tw").textContent=Vt("#model").value.trim()||yd[Rn]+" \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A",Vt("#tl").replaceChildren(...(n.length?n:[{n:"\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",p:[0,0,0,0]}]).map(s=>{let r=document.createElement("li");return r.innerHTML=`<span>${s.n}</span><span>${s.p[Rn]?Xr(s.p[Rn]):"\u0431\u0435\u0437\u043A\u043E\u0448\u0442\u043E\u0432\u043D\u043E"}</span>`,r})),Vt("#ts").textContent=Xr(t),Vt("#td").textContent=i.toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),Vt("#ticket").classList.remove("done"),Vt("#print").hidden=!0,Vt("#tn").textContent="\u0447\u0435\u0440\u043D\u0435\u0442\u043A\u0430",Vt("#tc").textContent="\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0444\u043E\u0440\u043C\u0443, \u0456 \u0442\u0443\u0442 \u0437\u2019\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043D\u043E\u043C\u0435\u0440.",Vt("#err").textContent=""}Vt("#model").oninput=Vt("#name").oninput=Na;Vt("#calc").onsubmit=n=>{n.preventDefault();let t=Vt("#name").value.trim();if(!t){Vt("#err").textContent="\u041D\u0430\u043F\u0438\u0448\u0456\u0442\u044C \u0456\u043C\u2019\u044F, \u0449\u043E\u0431 \u043F\u0456\u0434\u043F\u0438\u0441\u0430\u0442\u0438 \u043A\u0432\u0438\u0442\u0430\u043D\u0446\u0456\u044E.",Vt("#name").focus();return}Na();let e=qr[+Vt(".days input:checked").value];Vt("#tn").textContent="\u2116 "+(1e3+Math.floor(Math.random()*9e3)),Vt("#tc").textContent=`${t}, \u0447\u0435\u043A\u0430\u0454\u043C\u043E \u0432\u0430\u0441 ${e.toLocaleDateString("uk-UA",{day:"numeric",month:"long"})} \u0437 10:00 \u0434\u043E 19:00. \u0426\u0435 \u043A\u043E\u043D\u0446\u0435\u043F\u0442, \u0437\u0430\u044F\u0432\u043A\u0443 \u043D\u0456\u043A\u0443\u0434\u0438 \u043D\u0435 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.`,Vt("#ticket").classList.add("done"),Vt("#print").hidden=!1,innerWidth<860&&Vt("#ticket").scrollIntoView({block:"center"})};Vt("#print").onclick=()=>print();Vt("#take").onclick=()=>{xn.clear(),ds[nr].w.forEach(n=>xn.add(n)),Rn===3&&(Rn=0,Vt(".kinds input").checked=!0),ir(),Vt("#vartist").scrollIntoView()};ir();ph(0);var mh=(n,t,e)=>{let i=ki.getBoundingClientRect();i.bottom>0&&i.top<t?(e||(Ia+=n*5),La()):Da&&(i.bottom<-t||i.top>t*2)&&Ua(!1)},bd=n=>{let t=Ra.find(e=>e.id===n);return t&&t.p[Rn]?{...t,k:Rn}:null};function vi(n){if(_d||!n)return;vd();let t=pn.currentTime+.01;if(n==="tick")xi(t,.9,Math.random()<.5);else if(n==="lamp")xi(t,.5,0),xi(t+.05,.25,1);else if(n==="beat")for(let e=0;e<26;e++)xi(t+e*.2,.85*Math.exp(-e*.09),e%2);else if(n==="wind")for(let e=0;e<4;e++)xi(t+e*.07+e*e*.006,.55+e*.08,e%2);else if(n==="unwind")for(let e=0;e<30;e++)xi(t+e*.024+e*e*4e-4,.45*Math.exp(-e*.05),e%2);else if(n==="spin"){let e=.03,i=0;for(let s=0;s<26;s++)xi(t+i,.16*Math.exp(-s*.07),s%2),i+=e,e*=1.09}else n==="soft"&&xi(t,.12,0)}var wt=n=>document.querySelector(n),co=n=>[...document.querySelectorAll(n)],lo=document.documentElement,He=matchMedia("(prefers-reduced-motion: reduce)").matches||!1,{lerp:Ke,clamp:Be,smootherstep:qn}=ju,bh=n=>String(n).padStart(2,"0"),Sh=[],Sd=-1;co("h1>span").forEach(n=>{let t=n.textContent;n.textContent="";for(let e of t){let i=document.createElement("i");i.textContent=e===" "?"\xA0":e,n.append(i),e!==" "&&Sh.push(i)}});function Ox(n){let t=Math.floor(n/1e3);if(t===Sd)return;Sd=t;let e=t%Sh.length;Sh.forEach((i,s)=>i.className=s===e?"on":Math.abs(s-e)===1?"near":"")}wt("#spec").innerHTML=Xn.map((n,t)=>`<li><button data-open="${n}"><img src="img/${n}.webp" alt="" width="240" height="240" loading="lazy"><span>${Qn[n].n}</span><i>${bh(t+1)}</i></button></li>`).join("");wt("#strip").innerHTML='<button role="option" data-id=""><b>\u0412\u0435\u0441\u044C</b></button>'+Xn.map((n,t)=>`<button role="option" data-id="${n}" aria-label="${Qn[n].n}"><img src="img/${n}.webp" alt="" width="120" height="120" loading="lazy"></button>`).join("");var G={on:!1,id:"",ex:0,exTo:0,zoom:1,zoomTo:1,q:new Je,qTo:null,vx:0,vy:0,idle:!0,t:0,iso:0,from:null},_s=wt("#view"),Fd=wt("#page"),te=null,ms=null,Xi=!0,Bx={n:"\u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A",t:"\u041F\u043E\u0442\u044F\u0433\u043D\u0456\u0442\u044C \u043F\u043E\u0432\u0437\u0443\u043D\u043E\u043A, \u0456 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C \u0440\u043E\u0437\u0456\u0439\u0434\u0435\u0442\u044C\u0441\u044F \u0432\u0437\u0434\u043E\u0432\u0436 \u043E\u0441\u0456. \u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0431\u0443\u0434\u044C-\u0447\u043E\u0433\u043E, \u0449\u043E\u0431 \u0443\u0437\u044F\u0442\u0438 \u0446\u0435 \u043E\u043A\u0440\u0435\u043C\u043E.",b:""},Qe=(n,t,e=0)=>new Je().setFromEuler(new Tn(n,t,e)),zx=()=>innerHeight>innerWidth;function hr(n,t){let e=te&&te.by[n],i=zx();if(!n)return t>.3?i?Qe(-1.12,.34,0):Qe(-.36,.92,0):Qe(-.42,-.5,.1);if(!e)return Qe(0,0);let s=e.back?Math.PI:0;return t>.3&&!n.startsWith("strap")&&n!=="crown"?i?Qe(-1.05,s+.35):Qe(-.42,s+.95):n.startsWith("strap")?Qe(-.95,n==="strapA"?.5:-.5,.35):n==="crown"?t>.3?i?Qe(.3,-.45,-1.15):Qe(.35,-.25):Qe(.35,.75):["hour","minute","second"].includes(n)?Qe(-.7,-.45,.5):Qe(-.62,s+.5)}function kx(n){let t=wt("#roll"),e=document.createElement("span");e.textContent=n;let i=t.lastElementChild;t.append(e),i&&!He?(i.className="out",e.className="in",i.addEventListener("animationend",()=>i.remove(),{once:!0}),setTimeout(()=>i.remove(),600)):i&&i.remove()}function Eh(){let n=G.id,t=Qn[n]||Bx,e=Xn.indexOf(n),i=te&&te.by[n];kx(bh(n?e+1:Xn.length)),wt("#vn").textContent=t.n,wt("#vd").textContent=t.t,wt("#vb").textContent=t.b,wt("#txt").scrollTop=0;let s=n?t.f:[["\u0412\u0443\u0437\u043B\u0456\u0432",Xn.length],["\u0414\u0435\u0442\u0430\u043B\u0435\u0439",te?te.count:"\u2014"]];wt("#vf").replaceChildren(...s.map(([o,a])=>{let c=document.createElement("div"),l=document.createElement("dt"),h=document.createElement("dd");return l.textContent=o,h.textContent=a,c.append(l,h),c})),wt("#act").hidden=!Xi||!!n&&!t.a,wt("#act").textContent=n?t.a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438";let r=i&&i.pcs.length<2;wt(".cal").classList.toggle("off",!!r||!Xi),wt("#ex").disabled=!!r||!Xi,wt("#back span").textContent=n&&G.from==="whole"?"\u0414\u043E \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A\u0430":"\u0414\u043E \u0441\u0430\u0439\u0442\u0443",Od(),co("#strip button").forEach(o=>{let a=o.dataset.id===n;if(o.setAttribute("aria-selected",a),a){let c=wt("#strip");c.scrollTo({left:o.offsetLeft-c.clientWidth/2+o.clientWidth/2,behavior:He?"auto":"smooth"})}}),Xi||(wt("#stage").innerHTML=`<img src="img/${n||"whole"}.webp" alt="${t.n}">`),Hx(),_s.classList.toggle("whole",!n),ka=wt(".card").getBoundingClientRect().top}function Od(){let n=Qn[G.id],t=n&&bd(n.w),e=wt("#add");if(e.hidden=!t,t){let i=xn.has(n.w);e.textContent=i?`${t.n}: \u0443 \u0440\u043E\u0437\u0440\u0430\u0445\u0443\u043D\u043A\u0443`:`${t.n}, ${Xr(t.p[t.k])}`,e.setAttribute("aria-pressed",i)}}wt("#add").onclick=()=>{let n=Qn[G.id].w;xn.has(n)?xn.delete(n):xn.add(n),ir(),Od(),vi("tick")};var or=null;function qi(n,t={}){var r,o;let e=!G.on,i=G.id,s=t.dir||1;if(e?(or=document.activeElement,xs(null),G.on=!0,G.idle=!0,_s.hidden=!1,Ua(!1),Fd.inert=!0,lo.classList.add("viewing"),t.pop||history.pushState({v:n},"","#detal"+(n?"="+n:"")),G.from=n?"site":"whole",vi("lamp"),requestAnimationFrame(()=>_s.classList.add("in"))):t.pop||history.replaceState({v:n},"","#detal"+(n?"="+n:"")),!e&&!n&&(G.from="whole"),G.id=n,G.zoomTo=1,G.vx=G.vy=0,te){if(e||!n||!i?(G.qTo=hr(n,0),e&&G.q.copy(n?G.qTo:hr("",0))):(G.q.copy(hr(n,0)),G.qTo=null),n&&i&&i!==n){let a=te.by[i],c=te.by[n];a.slTo=-s,c.w=1,c.sl=s,c.slTo=0,c.e=0}else if(n){let a=te.by[n];a.sl=a.slTo=0,e&&!Gx()&&(a.w=.6)}}Ya(n?0:(o=t.ex)!=null?o:e?1:(r=G.exWhole)!=null?r:1,!0),n||(G.exWhole=G.exTo),Eh(),e&&wt("#stage").focus({preventScroll:!0}),Vx()}function Bd(n){var t,e;G.on&&(G.on=!1,G.t0=performance.now(),lo.classList.remove("viewing"),_s.classList.remove("in"),Fd.inert=!1,setTimeout(()=>{G.on||(_s.hidden=!0)},He?0:350),G.exTo=0,vi("lamp"),n||(((t=history.state)==null?void 0:t.v)!==void 0?history.back():history.replaceState(null,"",location.pathname+location.search)),(e=or==null?void 0:or.focus)==null||e.call(or,{preventScroll:!0}),wt("#tags").replaceChildren(),wt("#wires").replaceChildren(),yn=null)}addEventListener("popstate",()=>{let n=/^#detal(?:=(\w+))?$/.exec(location.hash);n?qi(Qn[n[1]]?n[1]:"",{pop:!0}):Bd(!0)});function Va(n){let t=Xn.length,e=Xn.indexOf(G.id);qi(Xn[e<0?n>0?0:t-1:(e+n+t)%t],{dir:n}),vi("tick")}function Ya(n,t){let e=G.exTo;G.exTo=n,wt("#ex").value=n*100,wt(".cal").style.setProperty("--v",n),wt("#cl").classList.toggle("on",n<.05),wt("#cr").classList.toggle("on",n>.95),G.id||(G.exWhole=n),te&&e>.3!=n>.3&&!(t&&G.id)&&(G.qTo=hr(G.id,n))}var Vx=()=>{wt("#hint").textContent=matchMedia("(pointer:coarse)").matches?"\u041A\u0440\u0443\u0442\u0456\u0442\u044C \u0456 \u043D\u0430\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435":"\u041A\u0440\u0443\u0442\u0456\u0442\u044C \u043C\u0438\u0448\u0435\u044E, \u043D\u0430\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u0456\u0449\u0430\u0442\u043A\u043E\u043C",wt("#hint").className="on"};wt("#ex").oninput=n=>Ya(n.target.value/100);wt("#cl").onclick=n=>{n.preventDefault(),Ya(0),vi("tick")};wt("#cr").onclick=n=>{n.preventDefault(),Ya(1),vi("tick")};wt("#prev").onclick=()=>Va(-1);wt("#next").onclick=()=>Va(1);wt("#zin").onclick=()=>so(1.35);wt("#zout").onclick=()=>so(1/1.35);var so=n=>G.zoomTo=Be(G.zoomTo*n,.55,5);wt("#back").onclick=()=>G.id&&G.from==="whole"?qi(""):Bd();wt("#mute").onclick=()=>{let n=wt("#mute").getAttribute("aria-pressed")==="true";wt("#mute").setAttribute("aria-pressed",!n),xd(n),vi("tick")};var cr=0,Ah=()=>{if(!te)return;let n=te.act(G.id||"crown");n?vi(n):cr=1};wt("#act").onclick=Ah;wt("#strip").onclick=n=>{let t=n.target.closest("button");t&&t.dataset.id!==G.id&&qi(t.dataset.id,{dir:Xn.indexOf(t.dataset.id)>Xn.indexOf(G.id)?1:-1})};document.addEventListener("click",n=>{let t=n.target.closest("[data-open]");t&&qi(t.dataset.open)});addEventListener("keydown",n=>{if(!G.on)return;if(n.key==="Escape"){n.preventDefault(),wt("#back").click();return}if(n.key==="Tab"){let e=[..._s.querySelectorAll('button,input,[tabindex="0"]')].filter(r=>!r.disabled&&r.offsetParent),i=e[0],s=e[e.length-1];n.shiftKey&&document.activeElement===i?(n.preventDefault(),s.focus()):!n.shiftKey&&document.activeElement===s&&(n.preventDefault(),i.focus());return}if(n.target.id==="ex")return;let t={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]}[n.key];t&&(n.target.id==="stage"||n.target===document.body)?(n.preventDefault(),zd(t[0],t[1]),G.vx=t[0]*.25,G.vy=t[1]*.25,G.idle=!1):n.key==="+"||n.key==="="?so(1.25):n.key==="-"?so(.8):n.key==="PageDown"?Va(1):n.key==="PageUp"?Va(-1):(n.key===" "||n.key==="Enter")&&n.target.id==="stage"&&(n.preventDefault(),Ah())});var yn=null;function Hx(){wt("#tags").replaceChildren(),wt("#wires").replaceChildren(),yn=null}var zd=(n,t)=>{G.qTo=null,G.q.premultiply(Qe(t,n)),G.q.normalize()},we,Ie=innerWidth||1,ue=innerHeight||1,qe=!1,ro=1,on,an,In,yi,lr,to,Ha=!1,eo=!1,kd=0,wd=!1,Vi=1,Td={},ar=(n,t)=>{Td[n]!==t&&(Td[n]=t,lo.style.setProperty(n,t))};for(let n of["scroll","pointerdown","pointermove","keydown","input"])addEventListener(n,()=>kd=performance.now(),{passive:!0,capture:!0});var Yn=Math.min(innerWidth,innerHeight)<600||(navigator.deviceMemory||8)<=3,Ed=co("main>section"),Vd=co(".see"),no=co("#rozbyrannia li"),wh="";function ur(){Ie=innerWidth||1,ue=wt("#gl").clientHeight||innerHeight||1;let n=qe;qe=ue>Ie,G.on&&n!==qe&&(G.qTo=hr(G.id,G.exTo));let t=Math.min(devicePixelRatio||1,Yn?1.5:1.75)*ro,e=[Ie,ue,t].join();e!==wh&&(wh=e,we&&(we.setPixelRatio(t),we.setSize(Ie,ue,!1),Ha=!1),La(),G.on&&yn&&(yn=null))}function Gx(){return Vd.some(n=>{let t=n.getBoundingClientRect();return n.id!=="voronennia"&&t.bottom>ue*.4&&t.top<ue*.6})}var Qr=[[20,"#c9d0d5","\u041F\u043E\u043B\u0456\u0440\u043E\u0432\u0430\u043D\u0430 \u0441\u0442\u0430\u043B\u044C"],[195,"#c9d0d5","\u0429\u0435 \u0441\u0456\u0440\u0430. \u0413\u0440\u0456\u0439\u0442\u0435 \u0434\u0430\u043B\u0456"],[225,"#e6d08a","\u0421\u043E\u043B\u043E\u043C\u2019\u044F\u043D\u0438\u0439. \u0422\u0430\u043A \u0433\u0430\u0440\u0442\u0443\u044E\u0442\u044C \u0440\u0456\u0437\u0446\u0456"],[250,"#c98a35","\u0411\u0440\u043E\u043D\u0437\u043E\u0432\u0438\u0439"],[268,"#8c4438","\u0427\u0435\u0440\u0432\u043E\u043D\u043E-\u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u0438\u0439"],[283,"#5d2a78","\u041F\u0443\u0440\u043F\u0443\u0440\u043E\u0432\u0438\u0439. \u0423\u0436\u0435 \u0431\u043B\u0438\u0437\u044C\u043A\u043E"],[296,"#1f35ad","\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435"],[309,"#1d49c4","\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435"],[325,"#4d86cf","\u0411\u043B\u0430\u043A\u0438\u0442\u043D\u0438\u0439. \u041F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438"],[350,"#a3b6bf","\u0421\u0456\u0440\u0438\u0439. \u041A\u043E\u043B\u0456\u0440 \u0437\u0433\u043E\u0440\u0456\u0432"]].map(([n,t,e])=>({t:n,c:new Bt(t),n:e})),jn=new Bt(Qr[0].c),Pn=wt("#burn"),Ge=20,oo=!1,jr=!1;function Ga(n){let t=0;for(;t<Qr.length-2&&n>Qr[t+1].t;)t++;let e=Qr[t],i=Qr[t+1];return jn.lerpColors(e.c,i.c,Be((n-e.t)/(i.t-e.t),0,1)),n>=291&&n<=314?"\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435":n<195&&n>40?"\u0429\u0435 \u0441\u0456\u0440\u0430. \u0413\u0440\u0456\u0439\u0442\u0435 \u0434\u0430\u043B\u0456":e.n}function dr(n){n&&Ge>=350||(oo&&!n&&Ge>60&&(jr=Ge>=291&&Ge<=314,wt("#tone").textContent=jr?"\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0438\u043D\u0456\u0439. \u0421\u0442\u0440\u0456\u043B\u043A\u0438 \u0432\u043D\u0438\u0437\u0443 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438 \u0442\u0435\u043F\u0435\u0440 \u0446\u044C\u043E\u0433\u043E \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u043E\u0440\u0443.":Ge<291?Ga(Ge)+". \u041C\u043E\u0436\u043D\u0430 \u0433\u0440\u0456\u0442\u0438 \u0434\u0430\u043B\u0456.":"\u041F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438. \u0426\u0435\u0439 \u043A\u043E\u043B\u0456\u0440 \u0443\u0436\u0435 \u043D\u0435 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438, \u043B\u0438\u0448\u0435 \u0441\u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u0442\u0438.",wt("#again").hidden=Ge<291,te&&te.M.blue.color.copy(Ge>210?jn:new Bt("#2347c4")).multiplyScalar(jr?.9:1.1)),oo=n,Pn.textContent=n?"\u0413\u0440\u0456\u0454\u0442\u044C\u0441\u044F":Ge<291?"\u0422\u0440\u0438\u043C\u0430\u0439\u0442\u0435, \u0449\u043E\u0431 \u0433\u0440\u0456\u0442\u0438":jr?"\u0413\u043E\u0442\u043E\u0432\u043E":"\u041F\u0435\u0440\u0435\u0433\u0440\u0456\u0442\u043E",Pn.disabled=!n&&Ge>=291)}function Hd(n){if(!oo)return Ga(Ge);Ge=Math.min(352,Ge+n*(Ge<190?105:26));let t=Ga(Ge);wt("#deg").textContent=Math.round(Ge)+" \xB0C",wt("#tone").textContent!==t&&(wt("#tone").textContent=t),Ge>=351&&dr(!1)}Pn.addEventListener("pointerdown",n=>{var t;n.preventDefault(),(t=Pn.setPointerCapture)==null||t.call(Pn,n.pointerId),Pn.focus(),dr(!0)});for(let n of["pointerup","pointercancel","lostpointercapture","blur"])Pn.addEventListener(n,()=>oo&&dr(!1));Pn.addEventListener("keydown",n=>{(n.key===" "||n.key==="Enter")&&!n.repeat&&(n.preventDefault(),dr(!0))});Pn.addEventListener("keyup",n=>{(n.key===" "||n.key==="Enter")&&dr(!1)});Pn.addEventListener("contextmenu",n=>n.preventDefault());wt("#again").onclick=()=>{Ge=20,jr=!1,wt("#again").hidden=!0,dr(!1),Pn.disabled=!1,wt("#tone").textContent="\u041F\u043E\u043B\u0456\u0440\u043E\u0432\u0430\u043D\u0430 \u0441\u0442\u0430\u043B\u044C",wt("#deg").textContent="20 \xB0C",Ga(20),Pn.focus()};var Ad=new ya,Yr=[],fs=0,Wa=0,Xa=0,On=null,Gd=0,Wd=0,Fa=0,Oa=0,qa=0;function Cd(n,t){Ad.setFromCamera({x:n/Ie*2-1,y:1-t/ue*2},an),Yr.length=0;for(let r of te.parts)r.g.visible&&Ad.intersectObject(r.g,!0,Yr);Yr.sort((r,o)=>r.distance-o.distance);let e=Yr.find(r=>r.object.material!==te.M.glass&&!r.object.userData.flat)||Yr[0];if(!e)return null;let i=e.object,s=null;for(;i&&!i.userData.part;)i.userData.pc&&(s=i.userData.pc),i=i.parent;return i&&{p:i.userData.part,pc:s}}function $a(n,t,e){if(!te)return null;let i=Cd(n,t);if(!i&&e)for(let s=0;s<8&&!i;s++)i=Cd(n+Math.cos(s*.785)*16,t+Math.sin(s*.785)*16);return i}var $r=wt("#tip");function xs(n,t,e){var i;$r.textContent=n?G.on&&G.id?((i=n.pc)==null?void 0:i.name)||"":Qn[n.p.id].n:"",$r.className=$r.textContent?"on":"",$r.style.translate=`${Math.min(t+18,Ie-$r.offsetWidth-10)}px ${e+20}px`}for(let n of["scroll","blur"])addEventListener(n,()=>xs(null),{passive:!0});document.documentElement.addEventListener("pointerleave",()=>xs(null));var Xd=n=>{var t,e;return((e=(t=n.target).closest)==null?void 0:e.call(t,".see"))&&!n.target.closest("a,button,input,.heat")};addEventListener("pointerdown",n=>{G.on||!Xd(n)||n.button||(On={x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()})});addEventListener("pointermove",n=>{if(Gd=n.clientX/Ie*2-1,Wd=n.clientY/ue*2-1,!G.on&&(On&&(Xa=(n.clientX-On.x)*.008,fs+=Xa,Wa=Be(Wa+(n.clientY-On.y)*.004,-.6,.6),On.x=n.clientX,On.y=n.clientY),n.pointerType==="mouse"&&performance.now()-qa>70)){qa=performance.now();let t=!On&&Xd(n)&&Wi!=="voronennia"?$a(n.clientX,n.clientY):null;xs(t,n.clientX,n.clientY),lo.style.cursor=t?"pointer":""}});addEventListener("pointerup",n=>{if(!On)return;let t=On;if(On=null,G.on||Wi==="voronennia"||Math.hypot(n.clientX-t.x0,n.clientY-t.y0)>9||performance.now()-t.t>600)return;let e=$a(n.clientX,n.clientY,n.pointerType!=="mouse");e&&(xs(null),qi(e.p.id))});addEventListener("pointercancel",()=>On=null);var ti=wt("#stage"),Mi=new Map,io=0,ao=0,qd=0,Rd=0;ti.addEventListener("pointerdown",n=>{ti.setPointerCapture(n.pointerId),Mi.set(n.pointerId,[n.clientX,n.clientY]),G.idle=!1,G.vx=G.vy=0,Mi.size===1?(ao=0,qd=performance.now()):ao=99,io=0,wt("#hint").className="",ti.classList.add("grab"),xs(null)});ti.addEventListener("pointermove",n=>{let t=Mi.get(n.pointerId);if(!t){if(te&&n.pointerType==="mouse"&&performance.now()-qa>70){qa=performance.now();let s=$a(n.clientX,n.clientY);xs(yn&&G.id?null:s,n.clientX,n.clientY),ti.style.cursor=s&&!G.id?"pointer":""}return}let e=n.clientX-t[0],i=n.clientY-t[1];if(Mi.set(n.pointerId,[n.clientX,n.clientY]),Mi.size===1){if(ao+=Math.hypot(e,i),ao>5){let s=5.2/Math.min(Ie,ue)/Math.sqrt(G.zoom);zd(e*s,i*s),G.vx=G.vx*.4+e*s*.6,G.vy=G.vy*.4+i*s*.6,G.at=performance.now()}}else{let[s,r]=[...Mi.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);io&&(G.zoomTo=G.zoom=Be(G.zoom*o/io,.55,5)),io=o}});var Yd=n=>{if(Mi.delete(n.pointerId)&&(io=0,ti.classList.remove("grab"),performance.now()-G.at>70&&(G.vx=G.vy=0),n.type==="pointerup"&&!Mi.size&&ao<9&&performance.now()-qd<500&&te)){let t=$a(n.clientX,n.clientY,n.pointerType!=="mouse"),e=performance.now();t&&!G.id?(qi(t.p.id),G.from="whole",Eh()):t?Ah():e-Rd<350&&(G.zoomTo=1,G.qTo=hr(G.id,G.exTo)),Rd=e}};ti.addEventListener("pointerup",Yd);ti.addEventListener("pointercancel",Yd);ti.addEventListener("wheel",n=>{n.preventDefault(),so(Math.exp(-Be(n.deltaY,-120,120)*.0022)),G.idle=!1,wt("#hint").className=""},{passive:!1});ti.addEventListener("contextmenu",n=>n.preventDefault());var rn=Re(),sr=Re(),nn=Re(),Hi=new Je,rr=new Je,gh=new Je,Wx=Qe(0,Math.PI);function Xx(n,t){let e=wt("#tags"),i=wt("#wires"),s=n&&G.ex>.55&&n.pcs.length>1&&Math.abs(n.sl)<.02&&n.w>.98&&G.zoom<2.2;if(_s.classList.toggle("tagged",!!s),!s){yn&&(e.replaceChildren(),i.replaceChildren(),yn=null);return}yn||(e.replaceChildren(...n.pcs.map(u=>{let d=document.createElement("span");return d.textContent=u.name,d})),i.innerHTML=n.pcs.map(()=>"<path/>").join(""),yn={el:[...e.children],ln:[...i.children]},yn.w=yn.el.map(u=>u.offsetWidth));let r=n.pcs.map((u,d)=>(rn.copy(u.c).applyMatrix4(u.g.matrixWorld).project(an),{i:d,x:(rn.x+1)/2*Ie,y:(1-rn.y)/2*ue})),o=(t[0]+t[2])/2,a=Ie<860?24:32,c=Ie<860?10:24;r.sort((u,d)=>u.x-d.x);let l=r.slice(0,r.length>>1),h=r.slice(r.length>>1);for(let[u,d]of[[l,-1],[h,1]]){u.sort((_,m)=>_.y-m.y);let f=t[1];for(let _ of u)_.ty=Math.max(f,Be(_.y,t[1],t[3])),f=_.ty+a;let g=t[3];for(let _=u.length-1;_>=0;_--)u[_].ty=Math.min(u[_].ty,g),g=u[_].ty-a;for(let _ of u){let m=yn.w[_.i],p=d<0?t[0]+c:t[2]-c-m,E=d<0?p+m+6:p-6;yn.el[_.i].style.translate=`${p}px ${_.ty-a/2}px`,yn.ln[_.i].setAttribute("d",`M${E} ${_.ty}H${E-d*14}L${_.x} ${_.y}`)}}}var _h=[[118,0,0,-3,-.42,-.5,0,0,190,-.42,-.5],[165,0,0,2,-.4,.3,.25,0,290,-.75,.3],[210,0,0,10,-.42,.62,1,0,440,-1,.35],[240,0,0,-20,-.3,-2.45,1,0,430,-2.1,.3],[126,-4,-1,-24,-.34,-2.5,1,0,225,-2.35,.25],[366,0,0,0,-.16,0,1,1,640,-.1,0],[122,0,0,-3,-.42,-.5,0,0,190,-.42,-.5]];function qx(n){let t=Be(Math.floor(n),0,_h.length-2),e=qn(n-t,0,1),i=_h[t],s=_h[t+1],r=i.map((o,a)=>Ke(o,s[a],e));return qe?{d:r[8]*Ke(1,Math.max(.9,.63*ue/(ue-300)),Be(n,0,1)),f:[r[1]*(1-r[7]),r[2]+r[7]*15,r[3]],x:r[9],y:r[10],e:r[6],u:r[7]}:{d:r[0],f:[r[1],r[2],r[3]],x:r[4],y:r[5],e:r[6],u:r[7]}}var $d=0;function Yx(){let n=qe?innerHeight:ue*.7;for(let t=0;t<no.length;t++){let e=no[t].getBoundingClientRect();if(e.bottom>n||t===no.length-1)return $d=t,t+Be((n-e.top)/e.height/.55,0,1)}return 0}var Ba={steel:new Bt("#c9d0d5"),fin:new Bt("#0d1635"),night:new Bt("#0d1117")},xh=new Bt("#c9d0d5"),Zr=new Bt,za=n=>.2126*n.r+.7152*n.g+.0722*n.b,$x={case:1,back:1.3,crown:1,bezel:-1.3,hour:-1,minute:-1,second:-1,dial:-1.1,motion:-1},ka=420,Wi="hero",gs=0,Jr=0,vh=0,Kr=0,ps=!1,Gi=1,Id=null,Pd="",yh=()=>Be((Ie/ue-.5)/.3,0,1),sn={p:Re(),q:new Je,d:118,e:0,u:0,ox:.17,oy:0},Zx=new Set(["motion","plate","barrel","center","third","fourth","escape","fork","bridge","cock3","cock4","cock5","balance","balcock"]);function Th(n){var h;if(eo)return;if(requestAnimationFrame(Th),Yn){if(n-gs<11)return;let u=n-kd>1500&&G.t===(G.on?1:0)&&!G.qTo&&Math.abs(G.ex-G.exTo)<.002&&!oo&&!cr;if(u&&(wd=!wd))return;u&&(Jr=0)}let t=Math.min(.06,(n-gs)/1e3);gs=n;let e=new Date;if(!G.on){let u=Ed.find(g=>{let _=g.getBoundingClientRect();return _.top<=30&&_.bottom>30})||Ed[0],d=u.id,f=wt(".top");f.style.color=d==="diahnostyka"||d==="fin"?"#fff":d==="voronennia"?za(jn)>.2?"#10151d":"#fff":"#10151d",d!==Pd&&(Pd=d,f.classList.toggle("solid",!["hero","rozbyrannia","voronennia","fin"].includes(d)),f.style.setProperty("--hb",d==="diahnostyka"?"#0d1635":d==="rozbyrannia"?"#c9d0d5":"#f1f0ea")),!He&&d==="hero"&&Ox(n),mh(t,ue,He)}let i=Vd.map(u=>{let d=u.getBoundingClientRect();return[u.id,Math.min(d.bottom,ue)-Math.max(d.top,0)]}).sort((u,d)=>d[1]-u[1])[0];if(G.t+=((G.on?1:0)-G.t)*(He?1:1-Math.exp(-t*5.5)),Math.abs(G.t-(G.on?1:0))<.002&&(G.t=G.on?1:0),!G.on&&G.t===0&&i[1]<=0)return;i[1]>0&&(Wi=i[0]),++vh>40&&t>(Yn?.023:.034)?++Jr>30&&ro>.6&&(ro*=.82,Jr=0,ur()):Jr=Math.max(0,Jr-.5),Fa+=(Gd-Fa)*.05,Oa+=(Wd-Oa)*.05,On||(fs+=Xa,Xa*=.93,fs+=(Math.round(fs/(Math.PI*2))*Math.PI*2-fs)*.012,Wa*=.985);let s=qn(G.t,0,1),r=Wi==="voronennia"&&!G.on&&G.t<.02;ms.g.visible=r;let o,a,c;if(r){Hd(t);for(let d of te.parts)d.g.visible=!1;ms.m.color.copy(jn).multiplyScalar(1.1),za(jn)<.12&&ms.m.color.lerp(new Bt("#4a72ff"),.35),ms.th.color.copy(jn).lerp(Ba.steel,.25);let u=za(jn);Zr.copy(jn).multiplyScalar(u>.2?1:.42),xh.copy(Zr),ar("--fg",u>.2?"#10151d":"#fff"),ar("--bt",u>.2?"#fff":"#10151d"),ms.g.rotation.set(-.62+Oa*.1,.72+Fa*.16+fs,He?.5:n*6e-5+Ge*.004),c=qe?128+34*yh():92,o=qe?0:.235,a=qe?.24+.05*yh():0,yi.visible=!1,Ld(!1,t),Ud(26),Yn&&(In.shadow.intensity=1,we.shadowMap.needsUpdate=!0)}else{let u=Wi==="fin",d=u?0:Wi==="hero"?Be(scrollY/ue,0,1)*.3:Wi==="rozbyrannia"?Math.max(.3,Yx()):0;Kr=Math.abs(d-Kr)>1.6||He?d:Kr+(d-Kr)*Math.min(1,t*6),ar("--hide",Be(scrollY/ue*3-1,0,1).toFixed(2));let f=Kr,g=qx(f),_=1-Be(f*1.6,0,1),m=qe?yh():0;no.forEach((D,pt)=>D.classList.toggle("on",Wi==="rozbyrannia"&&!G.on&&$d===pt));let p=1-g.u;sn.q.setFromEuler(new Tn(g.x+Oa*.06*p+Wa*(_||.4*p),g.y+Fa*.1*p+fs*p,(qe?.1:.16)*_)),sn.p.set(...g.f).multiplyScalar(-1).applyQuaternion(sn.q),sn.d=g.d,sn.e=g.e,sn.u=g.u,sn.ox=qe?0:u?.2:Ke(.17,Ke(.16,.145,g.u),Be(f,0,1)),sn.oy=qe?u?.02:Ke(.02-.1*m,90/ue,Be(f*2,0,1)):0,G.zoom+=(G.zoomTo-G.zoom)*Math.min(1,t*9),G.ex+=(G.exTo-G.ex)*(He?1:Math.min(1,t*4.2)),G.qTo?(G.q.slerp(G.qTo,He?1:1-Math.exp(-t*4)),G.q.angleTo(G.qTo)<.004&&(G.qTo=null)):Mi.size||(Math.abs(G.vx)+Math.abs(G.vy)>4e-4?(G.q.premultiply(Qe(G.vy,G.vx)),G.vx*=.95,G.vy*=.95):G.idle&&G.on&&!He&&G.q.premultiply(Qe(0,G.ex>.3?t*.07*Math.cos((G.sw=(G.sw||0)+t)*.7):t*.12)));let E=!qe,b=ue<520,v=ka-66,k=G.on?G.id:"",C=G.id?(h=G.exWhole)!=null?h:0:G.ex;G.on&&vh%12===0&&(ka=wt(".card").getBoundingClientRect().top),G.iso+=((k?1:0)-G.iso)*(He?1:1-Math.exp(-t*5)),Math.abs(G.iso-(k?1:0))<.003&&(G.iso=k?1:0);let I=(D,pt)=>Math.max(D*ue/(.4617*v),pt*ue/(.4617*Ie)),N=(E?Ke(128,288,C)*(b?1.06:1)*Math.max(1,1.5*ue/Ie):Ke(I(58,48),I(128,54),C))/(G.id?1:G.zoom);c=Ke(sn.d,Ke(N,(E?92*(b?.95:1.02)*Math.max(1,1.45*ue/Ie):I(24,29))/(G.id?G.zoom:1),qn(G.iso,0,1)),s);let w=E?Ie>=1100?.15:.2:0,y=E?b?.045:.035:.5-(ka+58)/2/ue;o=Ke(sn.ox,w,s),a=Ke(sn.oy,y,s),Hi.copy(sn.q).slerp(G.id?sn.q:G.q,s),sr.set(0,0,Ke(-3,3,C)).multiplyScalar(-1).applyQuaternion(Hi),sr.lerp(sn.p,1-s);let P=Ke(sn.e,C,s),Y=sn.u*(1-s);te.flat=Math.max(Y,0);let W=G.id?te.by[G.id]:null,$=Math.max(0,1-Math.abs(f-4))**.7*(1-s),K=P<.13&&!Y&&Re(0,0,1).applyQuaternion(Hi).z>.22;for(let D of te.parts){let pt=Be(P*1.8-D.o*.8,0,1),Mt=qn(pt,0,1),lt=qn(Be(Y*1.5-(1-D.o)*.5,0,1),0,1),Yt=qe?D.lay[1]||[D.lay[0][1],-D.lay[0][0]]:D.lay[0];if(rn.copy(D.ax).multiplyScalar(Mt).add(D.at),qe&&D.layRz){let ut=D.id==="strapA"?-1:1,Dt=qn(Be((P-.3)/.6,0,1),0,1)*(1-lt);rn.x+=46*ut*Dt,rn.y+=44*ut*Dt}if($&&lt<1&&(rn.y+=($x[D.id]||0)*80*$*(1-lt)),rr.identity(),lt>0){D.box.getCenter(nn);let ut=qe&&D.layRz,Dt=Yt[0]+(ut?nn.y:D.back?nn.x:-nn.x),Lt=Yt[1]-(ut?nn.x:nn.y);rn.lerp(nn.set(Dt,Lt,D.rest),lt),rn.z+=Math.sin(Math.PI*lt)*14,D.back&&rr.slerp(Wx,lt),D.layRz&&rr.multiply(Qe(0,0,D.layRz*lt*(qe?1:0)))}rn.applyQuaternion(Hi).add(sr),rr.premultiply(Hi);let ie=1,j=k===D.id;!D.slTo&&!j?D.w+=(0-D.w)*(He?1:1-Math.exp(-t*6)):j&&(D.w+=(1-D.w)*(He?1:1-Math.exp(-t*5.5))),D.w<.004&&(D.w=0),D.w>.996&&(D.w=1),D.sl!==D.slTo&&(D.sl+=(D.slTo-D.sl)*(He?1:1-Math.exp(-t*7)),Math.abs(D.sl-D.slTo)<.004&&(D.sl=D.slTo,D.slTo&&(D.w=D.sl=D.slTo=0))),D.e=j?G.ex:D.e*(1-Math.min(1,t*7)),D.e<.003&&!G.exTo&&(D.e=0),D.e!==D.ed&&(te.open(D,qn(D.e,0,1)),!D.e!=!D.ed&&te.solid(D,!D.e),D.ed=D.e);let ht=qn(D.w,0,1),yt=!0;if(G.iso>0&&!ht){nn.copy(rn).sub(sr),W&&nn.sub(W.wp||Re());let ut=nn.length()||1;rn.addScaledVector(nn.divideScalar(ut),G.iso**2*130),rn.z+=G.iso**2*-40,yt=G.iso<.82}if(ht||(D.wp=nn.copy(rn).sub(sr).clone()),ht){let ut=16/Ke(D.r,D.r2,qn(D.e,0,1)),Dt=D.sl*(E?70:46);ie=Ke(1,ut,ht),gh.copy(D.slTo&&!j&&D.vq||G.q),j&&(D.vq=G.q.clone()),nn.copy(D.c).lerp(D.c2,qn(D.e,0,1)).multiplyScalar(-ut).applyQuaternion(gh),nn.x+=Dt,rn.lerp(nn,ht),rr.slerp(gh,ht)}K&&Zx.has(D.id)&&!ht&&(yt=!1),D.g.visible=yt,D.g.position.copy(rn),D.g.quaternion.copy(rr),D.g.scale.setScalar(ie)}te.run(e.getHours()%6*3600+e.getMinutes()*60+e.getSeconds()+e.getMilliseconds()/1e3,t,!He&&P<.12&&!G.id,e);let Z=Math.max(P*(1-Y),u?1:0,s*1.5),dt=Re(0,0,1).applyQuaternion(Hi).z;if(yi.visible=Z<.3&&dt>.25,yi.visible&&(yi.material.opacity=.42*Be(1-Z*3.4,0,1)*Be((dt-.25)*3,0,1),yi.quaternion.copy(Hi),yi.position.copy(nn.set(0,0,Ca).applyQuaternion(Hi)).add(sr)),Yn){let D=P<.3||Y>.3||G.iso>.5?1:0;Vi+=(D-Vi)*Math.min(1,t*6),Vi<.01&&(Vi=0),Vi>.99&&(Vi=1),In.shadow.intensity=Vi,Vi&&(vh&1||!Ha)&&(we.shadowMap.needsUpdate=!0,Ha=!0)}Ud(Ke(Y>.05?112:Ke(48,78,P),G.id?24:80,s)),Zr.copy(u?Ba.fin:Ba.steel),Math.abs(s)>.001&&Zr.lerp(Ba.night,s),xh.copy(Zr),Ld(G.on||u,t),ar("--fg","#10151d")}let l="#"+xh.getHexString();if(l!==Id&&(Id=l,ar("--bg",l)),an.position.set(0,0,c),an.near=Math.max(1,c-170),an.far=c+260,an.aspect=Ie/ue,an.setViewOffset(Ie,ue,-o*Ie,a*ue,Ie,ue),an.updateProjectionMatrix(),an.updateMatrixWorld(),we.render(on,an),G.on&&G.t>.9){let u=wt(".card").getBoundingClientRect();Xx(te.by[G.id],qe?[0,78,Ie,u.top-26]:[u.right+10,ue<520?60:86,Ie-(Ie>=860?74:56),ue-(ue<520?78:130)])}}function Ld(n,t){n!==ps?(Gi-=t*9,Gi<=.15&&(ps=n,on.environment=n?to:lr)):Gi=Math.min(1,Gi+t*3.2),He&&n!==ps&&(ps=n,on.environment=n?to:lr,Gi=1),cr>0&&(cr=He?0:Math.max(0,cr-t/2.6),on.environmentRotation.y=(1-qn(1-cr,0,1))*Math.PI*2),on.environmentIntensity=Gi*(ps?1.25:1),In.intensity=Gi*(ps?1.7:1.25),ar("--lamp",G.on?Gi.toFixed(2):0)}var Dd=0;function Ud(n){if(In.position.set(-34,62,88),Math.abs(Dd-n)>.6){Dd=n;let t=In.shadow.camera;t.left=t.bottom=-n,t.right=t.top=n,t.near=1,t.far=330,t.updateProjectionMatrix(),In.shadow.normalBias=n>60?.09:.045}}function Mh(){if(!Xi)return;eo=!0,we=te=null,Xi=!1,document.body.classList.add("nogl"),ur();let n=(t,e)=>{let i=new Image;i.src=`img/${t}.webp`,i.alt="",e.append(i)};n("whole",wt("#hero")),no.forEach(t=>{let e=t.querySelector("[data-open]");n(e?e.dataset.open:"whole",t.firstElementChild),t.classList.add("on")}),addEventListener("resize",ur),G.on&&Eh(),requestAnimationFrame(function t(e){requestAnimationFrame(t);let i=Math.min(.06,(e-gs)/1e3);mh(i,ue,He),Hd(i);let s=za(jn),r=wt("#voronennia").style;r.background="#"+jn.getHexString(),r.color=s>.2?"#10151d":"#fff",gs=e})}async function Jx(){await Promise.race([Promise.all([document.fonts.load(`500 40px "${dn}"`,"12"),document.fonts.load(`800 40px "${dn}"`,"\u0425\u0456\u0434"),document.fonts.load(`600 40px "${dn}"`,"\u041A\u0430\u043B\u0456\u0431\u0440")]),new Promise(l=>setTimeout(l,3e3))]);try{we=new ea({canvas:wt("#gl"),antialias:!0,alpha:!0,powerPreference:Yn?"default":"high-performance",preserveDrawingBuffer:!1})}catch{Mh(),Nd();return}we.toneMapping=Jl,we.toneMappingExposure=1.06,we.shadowMap.enabled=!0,we.shadowMap.type=Yn?Ma:Zl,we.shadowMap.autoUpdate=!Yn,on=new Zs,an=new un(26,1,5,900),lr=Vr(we,!1),to=Vr(we,!0),on.environment=lr;let n=0,t,e=we.domElement;e.addEventListener("webglcontextlost",l=>{if(l.preventDefault(),!!Xi){if(eo=!0,++n>2)return Mh();t=setTimeout(Mh,5e3)}}),e.addEventListener("webglcontextrestored",()=>{Xi&&(clearTimeout(t),lr=Vr(we,!1),to=Vr(we,!0),on.environment=ps?to:lr,ro=Math.max(.6,ro*.82),wh="",ur(),Ha=!1,eo=!1,gs=performance.now(),requestAnimationFrame(Th))});let i=()=>new Promise(l=>setTimeout(l));await i(),te=md(Yn),await i(),ms=gd(Yn),on.add(ms.g);let s=new gn,r=Re();for(let l of te.parts){on.add(l.g),l.g.userData.part=l,Object.assign(l,{w:0,sl:0,slTo:0,e:0,ed:0});let h=new gn;l.g.position.set(0,0,0),l.g.updateMatrixWorld(!0);for(let u of l.pcs){u.g.userData.pc=u,s.setFromObject(u.g,!0),u.c=s.getCenter(Re());let d=u.g.worldToLocal(u.c.clone());h.union(s.clone().translate(u.x)),u.c=d}l.r2=Math.max(l.r,h.getSize(r).length()/2),l.c2=h.getCenter(Re()),te.solid(l,!0)}In=new va("#fff",1.2),In.castShadow=!0;let o=Yn?1024:2048;In.shadow.mapSize.set(o,o),In.shadow.bias=-5e-4,In.shadow.radius=5,on.add(In,In.target),yi=new be(new mi(1600,1600),new _a({opacity:.4,color:"#0a1424"})),yi.receiveShadow=!0,on.add(yi),wt("#cnt").textContent=`\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 ${te.count} ${te.count%10===1&&te.count%100!==11?"\u0434\u0435\u0442\u0430\u043B\u044C":te.count%10>1&&te.count%10<5&&(te.count%100<10||te.count%100>20)?"\u0434\u0435\u0442\u0430\u043B\u0456":"\u0434\u0435\u0442\u0430\u043B\u0435\u0439"}, \u0456 \u043A\u043E\u0436\u043D\u0443 \u043C\u043E\u0436\u043D\u0430 \u0432\u0437\u044F\u0442\u0438 \u0432 \u0440\u0443\u043A\u0438.`,addEventListener("resize",ur),ur(),Nd(),await i(),an.updateProjectionMatrix();try{await we.compileAsync(on,an)}catch{}let a=new Set;on.traverse(l=>{for(let h of[].concat(l.material||[]))for(let u in h)h[u]&&h[u].isTexture&&h[u].image&&a.add(h[u])});for(let l of a)we.initTexture(l);if(eo)return;let c=[];on.traverse(l=>{l.isMesh&&l.frustumCulled&&(c.push(l),l.frustumCulled=!1)}),an.position.z=200,an.updateMatrixWorld(),we.shadowMap.needsUpdate=!0,we.setScissorTest(!0),we.setScissor(0,0,2,2),we.render(on,an),we.setScissorTest(!1);for(let l of c)l.frustumCulled=!0;await i(),requestAnimationFrame(l=>{gs=l,Th(l),lo.classList.add("ready")})}function Nd(){let n=/^#detal(?:=(\w+))?$/.exec(location.hash);n&&(history.replaceState(null,"",location.pathname+location.search),qi(Qn[n[1]]?n[1]:""))}Jx();})();
