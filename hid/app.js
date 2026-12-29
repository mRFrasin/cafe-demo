(()=>{var kd=0,vh=1,Vd=2;var Iu=1,Vl=2,ai=3,Ui=0,$e=1,He=2,Pi=0,Ds=1,yh=2,Mh=3,bh=4,Hd=5,Ji=100,Gd=101,Wd=102,Xd=103,qd=104,Yd=200,$d=201,Zd=202,Jd=203,vc=204,yc=205,Kd=206,Qd=207,jd=208,tf=209,ef=210,nf=211,sf=212,rf=213,of=214,Mc=0,bc=1,Sc=2,Os=3,wc=4,Tc=5,Ec=6,Ac=7,Pu=0,af=1,cf=2,Li=0,lf=1,hf=2,uf=3,Hl=4,df=5,ff=6,pf=7;var Lu=300,Bs=301,zs=302,Cc=303,Rc=304,ua=306,vr=1e3,ji=1001,Ic=1002,yn=1003,mf=1004;var to=1005;var Zn=1006,Va=1007;var ts=1008;var ui=1009,Du=1010,Uu=1011,yr=1012,Gl=1013,es=1014,Jn=1015,Pr=1016,Wl=1017,Xl=1018,ks=1020,Nu=35902,Fu=1021,Ou=1022,On=1023,Bu=1024,zu=1025,Us=1026,Vs=1027,ql=1028,Yl=1029,ku=1030,$l=1031;var Zl=1033,Ao=33776,Co=33777,Ro=33778,Io=33779,Pc=35840,Lc=35841,Dc=35842,Uc=35843,Nc=36196,Fc=37492,Oc=37496,Bc=37808,zc=37809,kc=37810,Vc=37811,Hc=37812,Gc=37813,Wc=37814,Xc=37815,qc=37816,Yc=37817,$c=37818,Zc=37819,Jc=37820,Kc=37821,Po=36492,Qc=36494,jc=36495,Vu=36283,tl=36284,el=36285,nl=36286;var Lo=2300,il=2301,Ha=2302,Sh=2400,wh=2401,Th=2402;var gf=3200,_f=3201;var Hu=0,xf=1,Ii="",sn="srgb",Ys="srgb-linear",da="linear",_e="srgb";var ms=7680;var Eh=519,vf=512,yf=513,Mf=514,Gu=515,bf=516,Sf=517,wf=518,Tf=519,Ah=35044;var Ch="300 es",li=2e3,Do=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=1234567,pr=Math.PI/180,Mr=180/Math.PI;function os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Jl(n,t){return(n%t+t)%t}function Ef(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Af(n,t,e){return n!==t?(e-n)/(t-n):0}function mr(n,t,e){return(1-e)*n+e*t}function Cf(n,t,e,i){return mr(n,t,1-Math.exp(-e*i))}function Rf(n,t=1){return t-Math.abs(Jl(n,t*2)-t)}function If(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Pf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Df(n,t){return n+Math.random()*(t-n)}function Uf(n){return n*(.5-Math.random())}function Nf(n){n!==void 0&&(Rh=n);let t=Rh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ff(n){return n*pr}function Of(n){return n*Mr}function Bf(n){return(n&n-1)===0&&n!==0}function zf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vf(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Is(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function en(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wu={DEG2RAD:pr,RAD2DEG:Mr,generateUUID:os,clamp:Ne,euclideanModulo:Jl,mapLinear:Ef,inverseLerp:Af,lerp:mr,damp:Cf,pingpong:Rf,smoothstep:If,smootherstep:Pf,randInt:Lf,randFloat:Df,randFloatSpread:Uf,seededRandom:Nf,degToRad:Ff,radToDeg:Of,isPowerOfTwo:Bf,ceilPowerOfTwo:zf,floorPowerOfTwo:kf,setQuaternionFromProperEuler:Vf,normalize:en,denormalize:Is},pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],T=s[1],b=s[4],v=s[7],O=s[2],C=s[5],R=s[8];return r[0]=o*_+a*T+c*O,r[3]=o*m+a*b+c*C,r[6]=o*p+a*v+c*R,r[1]=l*_+h*T+u*O,r[4]=l*m+h*b+u*C,r[7]=l*p+h*v+u*R,r[2]=d*_+f*T+g*O,r[5]=d*m+f*b+g*C,r[8]=d*p+f*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new Yt;function Xu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){let n=Uo("canvas");return n.style.display="block",n}var Ih={};function dr(n){n in Ih||(Ih[n]=!0,console.warn(n))}function Gf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Wf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=hi(n.r),n.g=hi(n.g),n.b=hi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?da:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ph=[.64,.33,.3,.6,.15,.06],Lh=[.2126,.7152,.0722],Dh=[.3127,.329],Uh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Ys]:{primaries:Ph,whitePoint:Dh,transfer:da,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Lh,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Ph,whitePoint:Dh,transfer:_e,toXYZ:Uh,fromXYZ:Nh,luminanceCoefficients:Lh,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});var gs,sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=Uo("canvas")),gs.width=t.width,gs.height=t.height;let i=gs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hi(e[i]/255)*255):e[i]=hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qf=0,No=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,un=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ji,s=ji,r=Zn,o=ts,a=On,c=ui,l=n.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=os(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Lu;un.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(f+1)/2,O=(p+1)/2,C=(h+d)/4,R=(u+_)/4,N=(g+m)/4;return b>v&&b>O?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=C/i,r=R/i):v>O?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=N/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=R/r,s=N/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends Ni{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new No(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let O=Math.sqrt(b),C=Math.atan2(O,p*T);m=Math.sin(m*C)/O,a=Math.sin(a*C)/O}let v=a*T;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let O=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=O,l*=O,h*=O,u*=O}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new F,Fh=new Ge,dn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),no.subVectors(this.max,or),_s.subVectors(t.a,or),xs.subVectors(t.b,or),vs.subVectors(t.c,or),wi.subVectors(xs,_s),Ti.subVectors(vs,xs),Gi.subVectors(_s,vs);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Gi.y,Gi.x,0];return!qa(e,_s,xs,vs,no)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,_s,xs,vs,no))?!1:(io.crossVectors(wi,Ti),e=[io.x,io.y,io.z],qa(e,_s,xs,vs,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new F,new F,new F,new F,new F,new F,new F,new F],Un=new F,eo=new dn,_s=new F,xs=new F,vs=new F,wi=new F,Ti=new F,Gi=new F,or=new F,no=new F,io=new F,Wi=new F;function qa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Wi.fromArray(n,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $f=new dn,ar=new F,Ya=new F,ns=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$f.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Ya)),this.expandByPoint(ar.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new F,$a=new F,so=new F,Ei=new F,Za=new F,ro=new F,Ja=new F,Oo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){$a.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=Ei.dot(this.direction),c=-Ei.dot(so),l=Ei.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(so,d),f}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let i=ii.dot(this.direction),s=ii.dot(ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,i,s,r){Za.subVectors(e,t),ro.subVectors(i,t),Ja.crossVectors(Za,ro);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);let c=a*this.direction.dot(ro.crossVectors(Ei,ro));if(c<0)return null;let l=a*this.direction.dot(Za.cross(Ei));if(l<0||c+l>o)return null;let h=-a*Ei.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,i){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ai.crossVectors(i,xn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ai.crossVectors(i,xn)),Ai.normalize(),oo.crossVectors(xn,Ai),s[0]=Ai.x,s[4]=oo.x,s[8]=xn.x,s[1]=Ai.y,s[5]=oo.y,s[9]=xn.y,s[2]=Ai.z,s[6]=oo.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],T=i[3],b=i[7],v=i[11],O=i[15],C=s[0],R=s[4],N=s[8],S=s[12],y=s[1],I=s[5],Y=s[9],G=s[13],$=s[2],j=s[6],Z=s[10],V=s[14],J=s[3],gt=s[7],xt=s[11],ut=s[15];return r[0]=o*C+a*y+c*$+l*J,r[4]=o*R+a*I+c*j+l*gt,r[8]=o*N+a*Y+c*Z+l*xt,r[12]=o*S+a*G+c*V+l*ut,r[1]=h*C+u*y+d*$+f*J,r[5]=h*R+u*I+d*j+f*gt,r[9]=h*N+u*Y+d*Z+f*xt,r[13]=h*S+u*G+d*V+f*ut,r[2]=g*C+_*y+m*$+p*J,r[6]=g*R+_*I+m*j+p*gt,r[10]=g*N+_*Y+m*Z+p*xt,r[14]=g*S+_*G+m*V+p*ut,r[3]=T*C+b*y+v*$+O*J,r[7]=T*R+b*I+v*j+O*gt,r[11]=T*N+b*Y+v*Z+O*xt,r[15]=T*S+b*G+v*V+O*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*f-i*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],T=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,O=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,C=e*T+i*b+s*v+r*O;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=T*R,t[1]=(_*d*r-u*m*r-_*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*f-i*c*f)*R,t[4]=b*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*i*f+e*_*f+h*i*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*R,t[12]=O*R,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,T=c*l,b=c*h,v=c*u,O=i.x,C=i.y,R=i.z;return s[0]=(1-(_+p))*O,s[1]=(f+v)*O,s[2]=(g-b)*O,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(d+p))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+b)*R,s[9]=(m-T)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),a=ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=li){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===li)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Do)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=li){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,f=(i+s)*h,g,_;if(a===li)g=(o+r)*u,_=-2*u;else if(a===Do)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new F,Nn=new pe,Zf=new F(0,0,0),Jf=new F(1,1,1),Ai=new F,oo=new F,xn=new F,Oh=new pe,Bh=new Ge,Mn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,zh=new F,Ms=new Ge,si=new pe,ao=new F,cr=new F,Qf=new F,jf=new Ge,kh=new F(1,0,0),Vh=new F(0,1,0),Hh=new F(0,0,1),Gh={type:"added"},tp={type:"removed"},bs={type:"childadded",child:null},Ka={type:"childremoved",child:null},fn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Mn,i=new Ge,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Yt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ao.copy(t):ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(cr,ao,this.up):si.lookAt(ao,cr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(si),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new F(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new F,ri=new F,Qa=new F,oi=new F,Ss=new F,ws=new F,Wh=new F,ja=new F,tc=new F,ec=new F,nc=new Ee,ic=new Ee,sc=new Ee,Ki=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),ri.subVectors(i,e),Qa.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(ri),c=Fn.dot(Qa),l=ri.dot(ri),h=ri.dot(Qa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(nc,r.x),o.addScaledVector(ic,r.y),o.addScaledVector(sc,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ri.subVectors(t,e),Fn.cross(ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Fn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,i),ws.subVectors(r,i),ja.subVectors(t,i);let c=Ss.dot(ja),l=ws.dot(ja);if(c<=0&&l<=0)return e.copy(i);tc.subVectors(t,s);let h=Ss.dot(tc),u=ws.dot(tc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Ss,o);ec.subVectors(t,r);let f=Ss.dot(ec),g=ws.dot(ec);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ws,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Wh,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},co={h:0,s:0,l:0};function rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Jl(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=rc(o,r,t+1/3),this.g=rc(o,r,t),this.b=rc(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=qu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return oe.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ne(Ye.r*255,0,255))*65536+Math.round(Ne(Ye.g*255,0,255))*256+Math.round(Ne(Ye.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=sn){oe.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(co);let i=mr(Ci.h,co.h,e),s=mr(Ci.s,co.s,e),r=mr(Ci.l,co.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new zt;zt.NAMES=qu;var ep=0,Fi=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=os(),this.name="",this.blending=Ds,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bo=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new F,lo=new pt,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ah,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Is(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=en(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),i=en(i,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ah&&(t.usage=this.usage),t}};var zo=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ko=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}},np=0,Cn=new pe,oc=new fn,Ts=new F,vn=new dn,lr=new dn,Ve=new F,Te=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xu(t)?ko:zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(vn.min,lr.min),vn.expandByPoint(Ve),Ve.addVectors(vn.max,lr.max),vn.expandByPoint(Ve)):(vn.expandByPoint(lr.min),vn.expandByPoint(lr.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(t,l),Ve.add(Ts)),s=Math.max(s,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<i.count;N++)a[N]=new F,c[N]=new F;let l=new F,h=new F,u=new F,d=new pt,f=new pt,g=new pt,_=new F,m=new F;function p(N,S,y){l.fromBufferAttribute(i,N),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[N].add(_),a[S].add(_),a[y].add(_),c[N].add(m),c[S].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,S=T.length;N<S;++N){let y=T[N],I=y.start,Y=y.count;for(let G=I,$=I+Y;G<$;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new F,v=new F,O=new F,C=new F;function R(N){O.fromBufferAttribute(s,N),C.copy(O);let S=a[N];b.copy(S),b.sub(O.multiplyScalar(O.dot(S))).normalize(),v.crossVectors(C,S);let I=v.dot(c[N])<0?-1:1;o.setXYZW(N,b.x,b.y,b.z,I)}for(let N=0,S=T.length;N<S;++N){let y=T[N],I=y.start,Y=y.count;for(let G=I,$=I+Y;G<$;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xh=new pe,Xi=new Oo,ho=new ns,qh=new F,uo=new F,fo=new F,po=new F,ac=new F,mo=new F,Yh=new F,go=new F,Me=class extends fn{constructor(t=new Te,e=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ac.fromBufferAttribute(u,t),o?mo.addScaledVector(ac,h):mo.addScaledVector(ac.sub(e),h))}e.add(mo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ho.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ho,qh)===null||Xi.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Xh),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,O=b;v<O;v+=3){let C=a.getX(v),R=a.getX(v+1),N=a.getX(v+2);s=_o(this,p,t,i,l,h,u,C,R,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let T=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=_o(this,o,t,i,l,h,u,T,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=T,O=b;v<O;v+=3){let C=v,R=v+1,N=v+2;s=_o(this,p,t,i,l,h,u,C,R,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let T=m,b=m+1,v=m+2;s=_o(this,o,t,i,l,h,u,T,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ip(n,t,e,i,s,r,o,a){let c;if(t.side===$e?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;go.copy(a),go.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:n}}function _o(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,uo),n.getVertexPosition(c,fo),n.getVertexPosition(l,po);let h=ip(n,t,e,i,uo,fo,po,Yh);if(h){let u=new F;Ki.getBarycoord(Yh,uo,fo,po,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ki.getNormal(uo,fo,po,d.normal),h.face=d,h.barycoord=u}return h}var bn=class n extends Te{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(_,m,p,T,b,v,O,C,R,N,S){let y=v/R,I=O/N,Y=v/2,G=O/2,$=C/2,j=R+1,Z=N+1,V=0,J=0,gt=new F;for(let xt=0;xt<Z;xt++){let ut=xt*I-G;for(let Xt=0;Xt<j;Xt++){let $t=Xt*y-Y;gt[_]=$t*T,gt[m]=ut*b,gt[p]=$,l.push(gt.x,gt.y,gt.z),gt[_]=0,gt[m]=0,gt[p]=C>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(Xt/R),u.push(1-xt/N),V+=1}}for(let xt=0;xt<N;xt++)for(let ut=0;ut<R;ut++){let Xt=d+ut+j*xt,$t=d+ut+j*(xt+1),et=d+(ut+1)+j*(xt+1),ht=d+(ut+1)+j*xt;c.push(Xt,$t,ht),c.push($t,et,ht),J+=6}a.addGroup(f,J,S),f+=J,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function sp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var rp={clone:Hs,merge:nn},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Vo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new F,$h=new pt,Zh=new pt,rn=class extends Vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Zh),e.subVectors(Zh,$h)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,al=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new rn(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new rn(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new rn(Es,As,t,e);a.layers=this.layers,this.add(a);let c=new rn(Es,As,t,e);c.layers=this.layers,this.add(c);let l=new rn(Es,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Do)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ho=class extends un{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ho(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Pi});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Zn),new al(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},cc=new F,cp=new F,lp=new Yt,ci=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cc.subVectors(i,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(cc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new ns,xo=new F,Sr=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],T=s[13],b=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,m-f,v-p).normalize(),i[1].setComponents(c+r,d+l,m+f,v+p).normalize(),i[2].setComponents(c+o,d+h,m+g,v+T).normalize(),i[3].setComponents(c-o,d-h,m-g,v-T).normalize(),i[4].setComponents(c-a,d-u,m-_,v-b).normalize(),e===li)i[5].setComponents(c+a,d+u,m+_,v+b).normalize();else if(e===Do)i[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $u(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hp(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var fi=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let T=p*d-o;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let b=T+l*p,v=T+l*(p+1),O=T+1+l*(p+1),C=T+1+l*p;f.push(b,v,C),f.push(v,O,C)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vp=`#ifdef USE_BATCHING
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
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,lm=`struct PhysicalMaterial {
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ym=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zm=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ug=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,xg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:_p,aomap_pars_fragment:xp,batching_pars_vertex:vp,batching_vertex:yp,begin_vertex:Mp,beginnormal_vertex:bp,bsdfs:Sp,iridescence_fragment:wp,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Rp,color_fragment:Ip,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Dp,common:Up,cube_uv_reflection_fragment:Np,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:Bp,emissivemap_fragment:zp,emissivemap_pars_fragment:kp,colorspace_fragment:Vp,colorspace_pars_fragment:Hp,envmap_fragment:Gp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Jp,fog_pars_fragment:Kp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:jp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:om,lights_phong_pars_fragment:am,lights_physical_fragment:cm,lights_physical_pars_fragment:lm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:fm,logdepthbuf_pars_fragment:pm,logdepthbuf_pars_vertex:mm,logdepthbuf_vertex:gm,map_fragment:_m,map_pars_fragment:xm,map_particle_fragment:vm,map_particle_pars_fragment:ym,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Sm,morphcolor_vertex:wm,morphnormal_vertex:Tm,morphtarget_pars_vertex:Em,morphtarget_vertex:Am,normal_fragment_begin:Cm,normal_fragment_maps:Rm,normal_pars_fragment:Im,normal_pars_vertex:Pm,normal_vertex:Lm,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Om,opaque_fragment:Bm,packing:zm,premultiplied_alpha_fragment:km,project_vertex:Vm,dithering_fragment:Hm,dithering_pars_fragment:Gm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Xm,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Ym,shadowmap_vertex:$m,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:Km,skinning_vertex:Qm,skinnormal_vertex:jm,specularmap_fragment:tg,specularmap_pars_fragment:eg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:cg,worldpos_vertex:lg,background_vert:hg,background_frag:ug,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:_g,distanceRGBA_vert:xg,distanceRGBA_frag:vg,equirect_vert:yg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Eg,meshlambert_frag:Ag,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Gg},Mt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},$n={basic:{uniforms:nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:nn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:nn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:nn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:nn([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:nn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:nn([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:nn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:nn([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:nn([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:nn([Mt.lights,Mt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var vo={r:0,b:0,g:0},Yi=new Mn,Wg=new pe;function Xg(n,t,e,i,s,r,o){let a=new zt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function _(T){let b=!1,v=g(T);v===null?p(a,c):v&&v.isColor&&(p(v,1),b=!0);let O=n.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===ua)?(h===void 0&&(h=new Me(new bn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Hs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Yi.copy(b.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Yi)),h.material.toneMapped=oe.getTransfer(v.colorSpace)!==_e,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Me(new fi(2,2),new Sn({name:"BackgroundMaterial",uniforms:Hs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=oe.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,b){T.getRGB(vo,Yu(n)),i.buffers.color.setClear(vo.r,vo.g,vo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:_,addToRenderList:m}}function qg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,I,Y,G,$){let j=!1,Z=u(G,Y,I);r!==Z&&(r=Z,l(r.object)),j=f(y,G,Y,$),j&&g(y,G,Y,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(y,I,Y,G),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,I,Y){let G=Y.wireframe===!0,$=i[y.id];$===void 0&&($={},i[y.id]=$);let j=$[I.id];j===void 0&&(j={},$[I.id]=j);let Z=j[G];return Z===void 0&&(Z=d(c()),j[G]=Z),Z}function d(y){let I=[],Y=[],G=[];for(let $=0;$<e;$++)I[$]=0,Y[$]=0,G[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Y,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,I,Y,G){let $=r.attributes,j=I.attributes,Z=0,V=Y.getAttributes();for(let J in V)if(V[J].location>=0){let xt=$[J],ut=j[J];if(ut===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),xt===void 0||xt.attribute!==ut||ut&&xt.data!==ut.data)return!0;Z++}return r.attributesNum!==Z||r.index!==G}function g(y,I,Y,G){let $={},j=I.attributes,Z=0,V=Y.getAttributes();for(let J in V)if(V[J].location>=0){let xt=j[J];xt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(xt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(xt=y.instanceColor));let ut={};ut.attribute=xt,xt&&xt.data&&(ut.data=xt.data),$[J]=ut,Z++}r.attributes=$,r.attributesNum=Z,r.index=G}function _(){let y=r.newAttributes;for(let I=0,Y=y.length;I<Y;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){let Y=r.newAttributes,G=r.enabledAttributes,$=r.attributeDivisors;Y[y]=1,G[y]===0&&(n.enableVertexAttribArray(y),G[y]=1),$[y]!==I&&(n.vertexAttribDivisor(y,I),$[y]=I)}function T(){let y=r.newAttributes,I=r.enabledAttributes;for(let Y=0,G=I.length;Y<G;Y++)I[Y]!==y[Y]&&(n.disableVertexAttribArray(Y),I[Y]=0)}function b(y,I,Y,G,$,j,Z){Z===!0?n.vertexAttribIPointer(y,I,Y,$,j):n.vertexAttribPointer(y,I,Y,G,$,j)}function v(y,I,Y,G){_();let $=G.attributes,j=Y.getAttributes(),Z=I.defaultAttributeValues;for(let V in j){let J=j[V];if(J.location>=0){let gt=$[V];if(gt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),gt!==void 0){let xt=gt.normalized,ut=gt.itemSize,Xt=t.get(gt);if(Xt===void 0)continue;let $t=Xt.buffer,et=Xt.type,ht=Xt.bytesPerElement,_t=et===n.INT||et===n.UNSIGNED_INT||gt.gpuType===Gl;if(gt.isInterleavedBufferAttribute){let lt=gt.data,Ft=lt.stride,Nt=gt.offset;if(lt.isInstancedInterleavedBuffer){for(let bt=0;bt<J.locationSize;bt++)p(J.location+bt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let bt=0;bt<J.locationSize;bt++)m(J.location+bt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let bt=0;bt<J.locationSize;bt++)b(J.location+bt,ut/J.locationSize,et,xt,Ft*ht,(Nt+ut/J.locationSize*bt)*ht,_t)}else{if(gt.isInstancedBufferAttribute){for(let lt=0;lt<J.locationSize;lt++)p(J.location+lt,gt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let lt=0;lt<J.locationSize;lt++)m(J.location+lt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let lt=0;lt<J.locationSize;lt++)b(J.location+lt,ut/J.locationSize,et,xt,ut*ht,ut/J.locationSize*lt*ht,_t)}}else if(Z!==void 0){let xt=Z[V];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(J.location,xt);break;case 3:n.vertexAttrib3fv(J.location,xt);break;case 4:n.vertexAttrib4fv(J.location,xt);break;default:n.vertexAttrib1fv(J.location,xt)}}}}T()}function O(){N();for(let y in i){let I=i[y];for(let Y in I){let G=I[Y];for(let $ in G)h(G[$].object),delete G[$];delete I[Y]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let I=i[y.id];for(let Y in I){let G=I[Y];for(let $ in G)h(G[$].object),delete G[$];delete I[Y]}delete i[y.id]}function R(y){for(let I in i){let Y=i[I];if(Y[y.id]===void 0)continue;let G=Y[y.id];for(let $ in G)h(G[$].object),delete G[$];delete Y[y.id]}}function N(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function Yg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==On&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let N=R===Pr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!N)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:O,maxSamples:C}}function Zg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:i,b=T*4,v=p.clippingState||null;c.value=v,v=h(g,d,b,f);for(let O=0;O!==b;++O)v[O]=e[O];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(T,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Jg(n){let t=new WeakMap;function e(o,a){return a===Cc?o.mapping=Bs:a===Rc&&(o.mapping=zs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Rc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Go=class extends Vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ps=4,Jh=[.125,.215,.35,.446,.526,.582],Qi=20,lc=new Go,Kh=new zt,hc=null,uc=0,dc=0,fc=!1,Zi=(1+Math.sqrt(5))/2,Cs=1/Zi,Qh=[new F(-Zi,Cs,0),new F(Zi,Cs,0),new F(-Cs,0,Zi),new F(Cs,0,Zi),new F(0,Zi,-Cs),new F(0,Zi,Cs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Pr,format:On,colorSpace:Ys,depthBuffer:!1},s=jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=Qg(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,i,s){let a=new rn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kh),h.toneMapping=Li,h.autoClear=!1;let f=new Bo({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new Me(new bn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Kh),_=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):T===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;yo(s,T*b,p>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bs||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;yo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,lc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qh[(s-r-1)%Qh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let p=[],T=0;for(let R=0;R<Qi;++R){let N=R/_,S=Math.exp(-N*N/2);p.push(S),R===0?T+=S:R<m&&(T+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let v=this._sizeLods[s],O=3*v*(s>b-Ps?s-b+Ps:0),C=4*(this._cubeSize-v);yo(e,O,C,3*v,2*v),c.setRenderTarget(e),c.render(u,lc)}};function Kg(n){let t=[],e=[],i=[],s=n,r=n-Ps+1+Jh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Ps?c=Jh[o-n+Ps-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){let R=C%3*2/3-1,N=C>2?0:-1,S=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];T.set(S,_*g*C),b.set(d,m*g*C);let y=[C,C,C,C,C,C];v.set(y,p*g*C)}let O=new Te;O.setAttribute("position",new Re(T,_)),O.setAttribute("uv",new Re(b,m)),O.setAttribute("faceIndex",new Re(v,p)),t.push(O),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jh(n,t,e){let i=new di(n,t,e);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qg(n,t,e){let i=new Float32Array(Qi),s=new F(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function tu(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function eu(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function jg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Rc,h=c===Bs||c===zs;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Gs(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function t0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function e0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let T=f.array;_=f.version;for(let b=0,v=T.length;b<v;b+=3){let O=T[b+0],C=T[b+1],R=T[b+2];d.push(O,C,C,R,R,O)}}else if(g!==void 0){let T=g.array;_=g.version;for(let b=0,v=T.length/3-1;b<v;b+=3){let O=b+0,C=b+1,R=b+2;d.push(O,C,C,R,R,O)}}else return;let m=new(Xu(d)?ko:zo)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function n0(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*_[T];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function i0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s0(n,t,e){let i=new WeakMap,s=new Ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let C=new Float32Array(v*O*4*u),R=new Fo(C,v,O,u);R.type=Jn,R.needsUpdate=!0;let N=b*4;for(let y=0;y<u;y++){let I=m[y],Y=p[y],G=T[y],$=v*O*4*y;for(let j=0;j<I.count;j++){let Z=j*N;f===!0&&(s.fromBufferAttribute(I,j),C[$+Z+0]=s.x,C[$+Z+1]=s.y,C[$+Z+2]=s.z,C[$+Z+3]=0),g===!0&&(s.fromBufferAttribute(Y,j),C[$+Z+4]=s.x,C[$+Z+5]=s.y,C[$+Z+6]=s.z,C[$+Z+7]=0),_===!0&&(s.fromBufferAttribute(G,j),C[$+Z+8]=s.x,C[$+Z+9]=s.y,C[$+Z+10]=s.z,C[$+Z+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new pt(v,O)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function r0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Wo=class extends un{constructor(t,e,i,s,r,o,a,c,l,h=Us){if(h!==Us&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Us&&(i=es),i===void 0&&h===Vs&&(i=ks),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zu=new un,nu=new Wo(1,1),Ju=new Fo,Ku=new ol,Qu=new Ho,iu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function $s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=iu[s];if(r===void 0&&(r=new Float32Array(s),iu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Oe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fa(n,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function o0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),Oe(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),Oe(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),Oe(e,t)}}function h0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;au.set(i),n.uniformMatrix2fv(this.addr,!1,au),Oe(e,i)}}function u0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;ou.set(i),n.uniformMatrix3fv(this.addr,!1,ou),Oe(e,i)}}function d0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;ru.set(i),n.uniformMatrix4fv(this.addr,!1,ru),Oe(e,i)}}function f0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function p0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),Oe(e,t)}}function m0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),Oe(e,t)}}function g0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),Oe(e,t)}}function _0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),Oe(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),Oe(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),Oe(e,t)}}function M0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(nu.compareFunction=Gu,r=nu):r=Zu,e.setTexture2D(t||r,s)}function b0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ku,s)}function S0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Qu,s)}function w0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ju,s)}function T0(n){switch(n){case 5126:return o0;case 35664:return a0;case 35665:return c0;case 35666:return l0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return _0;case 36294:return x0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return w0}}function E0(n,t){n.uniform1fv(this.addr,t)}function A0(n,t){let e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function C0(n,t){let e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function R0(n,t){let e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function I0(n,t){let e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function P0(n,t){let e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function L0(n,t){let e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function D0(n,t){n.uniform1iv(this.addr,t)}function U0(n,t){n.uniform2iv(this.addr,t)}function N0(n,t){n.uniform3iv(this.addr,t)}function F0(n,t){n.uniform4iv(this.addr,t)}function O0(n,t){n.uniform1uiv(this.addr,t)}function B0(n,t){n.uniform2uiv(this.addr,t)}function z0(n,t){n.uniform3uiv(this.addr,t)}function k0(n,t){n.uniform4uiv(this.addr,t)}function V0(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zu,r[o])}function H0(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ku,r[o])}function G0(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qu,r[o])}function W0(n,t,e){let i=this.cache,s=t.length,r=fa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),Oe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function X0(n){switch(n){case 5126:return E0;case 35664:return A0;case 35665:return C0;case 35666:return R0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}var ll=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=T0(e.type)}},hl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X0(e.type)}},ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},pc=/(\w+)(\])?(\[|\.)?/g;function cu(n,t){n.seq.push(t),n.map[t.id]=t}function q0(n,t,e){let i=n.name,s=i.length;for(pc.lastIndex=0;;){let r=pc.exec(i),o=pc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cu(e,l===void 0?new ll(a,n,t):new hl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ul(a),cu(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function lu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y0=37297,$0=0;function Z0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var hu=new Yt;function J0(n){oe._getMatrix(hu,oe.workingColorSpace,n);let t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case da:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function uu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Z0(n.getShaderSource(t),o)}else return s}function K0(n,t){let e=J0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Q0(n,t){let e;switch(t){case lf:e="Linear";break;case hf:e="Reinhard";break;case uf:e="Cineon";break;case Hl:e="ACESFilmic";break;case ff:e="AgX";break;case pf:e="Neutral";break;case df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mo=new F;function j0(){oe.getLuminanceCoefficients(Mo);let n=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function e_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fr(n){return n!==""}function du(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(n){return n.replace(i_,r_)}var s_=new Map;function r_(n,t){let e=Jt[t];if(e===void 0){let i=s_.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(o_,a_)}function a_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function c_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function l_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case zs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===zs&&(t="ENVMAP_MODE_REFRACTION"),t}function u_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pu:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case cf:t="ENVMAP_BLENDING_ADD";break}return t}function d_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function f_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=c_(e),l=l_(e),h=h_(e),u=u_(e),d=d_(e),f=t_(e),g=e_(r),_=s.createProgram(),m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fr).join(`
`),p.length>0&&(p+=`
`)):(m=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),p=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Li?Q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,K0("linearToOutputTexel",e.outputColorSpace),j0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),o=dl(o),o=du(o,e),o=fu(o,e),a=dl(a),a=du(a,e),a=fu(a,e),o=pu(o),a=pu(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=T+m+o,v=T+p+a,O=lu(s,s.VERTEX_SHADER,b),C=lu(s,s.FRAGMENT_SHADER,v);s.attachShader(_,O),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(O).trim(),$=s.getShaderInfoLog(C).trim(),j=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,O,C);else{let V=uu(s,O,"vertex"),J=uu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+V+`
`+J)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||$==="")&&(Z=!1);Z&&(I.diagnostics={runnable:j,programLog:Y,vertexShader:{log:G,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(O),s.deleteShader(C),N=new Fs(s,_),S=n_(s,_)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Y0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=C,this}var p_=0,fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pl(t),e.set(t,i)),i}},pl=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(n,t,e,i,s,r,o){let a=new br,c=new fl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,I,Y,G){let $=Y.fog,j=G.geometry,Z=S.isMeshStandardMaterial?Y.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),J=V&&V.mapping===ua?V.image.height:null,gt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ut=xt!==void 0?xt.length:0,Xt=0;j.morphAttributes.position!==void 0&&(Xt=1),j.morphAttributes.normal!==void 0&&(Xt=2),j.morphAttributes.color!==void 0&&(Xt=3);let $t,et,ht,_t;if(gt){let Ut=$n[gt];$t=Ut.vertexShader,et=Ut.fragmentShader}else $t=S.vertexShader,et=S.fragmentShader,c.update(S),ht=c.getVertexShaderID(S),_t=c.getFragmentShaderID(S);let lt=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Nt=G.isInstancedMesh===!0,bt=G.isBatchedMesh===!0,jt=!!S.map,st=!!S.matcap,dt=!!V,A=!!S.aoMap,vt=!!S.lightMap,at=!!S.bumpMap,Tt=!!S.normalMap,mt=!!S.displacementMap,Wt=!!S.emissiveMap,St=!!S.metalnessMap,E=!!S.roughnessMap,x=S.anisotropy>0,X=S.clearcoat>0,tt=S.dispersion>0,rt=S.iridescence>0,nt=S.sheen>0,Dt=S.transmission>0,yt=x&&!!S.anisotropyMap,Et=X&&!!S.clearcoatMap,te=X&&!!S.clearcoatNormalMap,ot=X&&!!S.clearcoatRoughnessMap,Ct=rt&&!!S.iridescenceMap,kt=rt&&!!S.iridescenceThicknessMap,Vt=nt&&!!S.sheenColorMap,Rt=nt&&!!S.sheenRoughnessMap,D=!!S.specularMap,H=!!S.specularColorMap,K=!!S.specularIntensityMap,w=Dt&&!!S.transmissionMap,z=Dt&&!!S.thicknessMap,U=!!S.gradientMap,W=!!S.alphaMap,ct=S.alphaTest>0,ft=!!S.alphaHash,It=!!S.extensions,Zt=Li;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Zt=n.toneMapping);let se={shaderID:gt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:et,defines:S.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:bt,batchingColor:bt&&G._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&G.instanceColor!==null,instancingMorph:Nt&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:jt,matcap:st,envMap:dt,envMapMode:dt&&V.mapping,envMapCubeUVHeight:J,aoMap:A,lightMap:vt,bumpMap:at,normalMap:Tt,displacementMap:d&&mt,emissiveMap:Wt,normalMapObjectSpace:Tt&&S.normalMapType===xf,normalMapTangentSpace:Tt&&S.normalMapType===Hu,metalnessMap:St,roughnessMap:E,anisotropy:x,anisotropyMap:yt,clearcoat:X,clearcoatMap:Et,clearcoatNormalMap:te,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:rt,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:nt,sheenColorMap:Vt,sheenRoughnessMap:Rt,specularMap:D,specularColorMap:H,specularIntensityMap:K,transmission:Dt,transmissionMap:w,thicknessMap:z,gradientMap:U,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:W,alphaTest:ct,alphaHash:ft,combine:S.combine,mapUv:jt&&_(S.map.channel),aoMapUv:A&&_(S.aoMap.channel),lightMapUv:vt&&_(S.lightMap.channel),bumpMapUv:at&&_(S.bumpMap.channel),normalMapUv:Tt&&_(S.normalMap.channel),displacementMapUv:mt&&_(S.displacementMap.channel),emissiveMapUv:Wt&&_(S.emissiveMap.channel),metalnessMapUv:St&&_(S.metalnessMap.channel),roughnessMapUv:E&&_(S.roughnessMap.channel),anisotropyMapUv:yt&&_(S.anisotropyMap.channel),clearcoatMapUv:Et&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(S.sheenRoughnessMap.channel),specularMapUv:D&&_(S.specularMap.channel),specularColorMapUv:H&&_(S.specularColorMap.channel),specularIntensityMapUv:K&&_(S.specularIntensityMap.channel),transmissionMapUv:w&&_(S.transmissionMap.channel),thicknessMapUv:z&&_(S.thicknessMap.channel),alphaMapUv:W&&_(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Tt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!j.attributes.uv&&(jt||W),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:G.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:jt&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===He,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)y.push(I),y.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(T(y,S),b(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let y=g[S.type],I;if(y){let Y=$n[y];I=rp.clone(Y.uniforms)}else I=S.uniforms;return I}function O(S,y){let I;for(let Y=0,G=h.length;Y<G;Y++){let $=h[Y];if($.cacheKey===y){I=$,++I.usedTimes;break}}return I===void 0&&(I=new f_(n,y,S,r),h.push(I)),I}function C(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:N}}function g_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function gu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _u(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||__),i.length>1&&i.sort(d||gu),s.length>1&&s.sort(d||gu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function x_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _u,n.set(i,[o])):s>=r.length?(o=new _u,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function v_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new zt};break;case"SpotLight":e={position:new F,direction:new F,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M_=0;function b_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function S_(n){let t=new v_,e=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new pe,o=new pe;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,T=0,b=0,v=0,O=0,C=0,R=0;l.sort(b_);for(let S=0,y=l.length;S<y;S++){let I=l[S],Y=I.color,G=I.intensity,$=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Y.r*G,u+=Y.g*G,d+=Y.b*G;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(I.sh.coefficients[Z],G);R++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[f]=J,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=I.shadow.matrix,T++}i.directional[f]=Z,f++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(Y).multiplyScalar(G),Z.distance=$,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[_]=Z;let V=I.shadow;if(I.map&&(i.spotLightMap[O]=I.map,O++,V.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[_]=V.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=j,v++}_++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(Y).multiplyScalar(G),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=Z,m++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let V=I.shadow,J=e.get(I);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(G),Z.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[p]=Z,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==T||N.numPointShadows!==b||N.numSpotShadows!==v||N.numSpotMaps!==O||N.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+O-C,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,N.directionalLength=f,N.pointLength=g,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=T,N.numPointShadows=b,N.numSpotShadows=v,N.numSpotMaps=O,N.numLightProbes=R,i.version=M_++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let b=l[p];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function xu(n){let t=new S_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function w_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new xu(n),t.set(s,[a])):r>=o.length?(a=new xu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ml=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function A_(n,t,e){let i=new Sr,s=new pt,r=new pt,o=new Ee,a=new ml({depthPacking:_f}),c=new gl,l={},h=e.maxTextureSize,u={[Ui]:$e,[$e]:Ui,[He]:He},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(C,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Pi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let G=p!==ai&&this.type===ai,$=p===ai&&this.type!==ai;for(let j=0,Z=C.length;j<Z;j++){let V=C[j],J=V.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let gt=J.getFrameExtents();if(s.multiply(gt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/gt.x),s.x=r.x*gt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/gt.y),s.y=r.y*gt.y,J.mapSize.y=r.y)),J.map===null||G===!0||$===!0){let ut=this.type!==ai?{minFilter:yn,magFilter:yn}:{};J.map!==null&&J.map.dispose(),J.map=new di(s.x,s.y,ut),J.map.texture.name=V.name+".shadowMap",J.camera.updateProjectionMatrix()}n.setRenderTarget(J.map),n.clear();let xt=J.getViewportCount();for(let ut=0;ut<xt;ut++){let Xt=J.getViewport(ut);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),Y.viewport(o),J.updateMatrices(V,ut),i=J.getFrustum(),v(R,N,J.camera,V,this.type)}J.isPointLightShadow!==!0&&this.type===ai&&T(J,N),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,I)};function T(C,R){let N=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,N,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,N,f,_,null)}function b(C,R,N,S){let y=null,I=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=N.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=y.uuid,G=R.uuid,$=l[Y];$===void 0&&($={},l[Y]=$);let j=$[G];j===void 0&&(j=y.clone(),$[G]=j,R.addEventListener("dispose",O)),y=j}if(y.visible=R.visible,y.wireframe=R.wireframe,S===ai?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,N.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=n.properties.get(y);Y.light=N}return y}function v(C,R,N,S,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===ai)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let G=t.update(C),$=C.material;if(Array.isArray($)){let j=G.groups;for(let Z=0,V=j.length;Z<V;Z++){let J=j[Z],gt=$[J.materialIndex];if(gt&&gt.visible){let xt=b(C,gt,S,y);C.onBeforeShadow(n,C,R,N,G,xt,J),n.renderBufferDirect(N,null,G,xt,C,J),C.onAfterShadow(n,C,R,N,G,xt,J)}}}else if($.visible){let j=b(C,$,S,y);C.onBeforeShadow(n,C,R,N,G,j,null),n.renderBufferDirect(N,null,G,j,C,null),C.onAfterShadow(n,C,R,N,G,j,null)}}let Y=C.children;for(let G=0,$=Y.length;G<$;G++)v(Y[G],R,N,S,y)}function O(C){C.target.removeEventListener("dispose",O);for(let N in l){let S=l[N],y=C.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var C_={[Mc]:bc,[Sc]:Ec,[wc]:Ac,[Os]:Tc,[bc]:Mc,[Ec]:Sc,[Ac]:wc,[Tc]:Os};function R_(n,t){function e(){let w=!1,z=new Ee,U=null,W=new Ee(0,0,0,0);return{setMask:function(ct){U!==ct&&!w&&(n.colorMask(ct,ct,ct,ct),U=ct)},setLocked:function(ct){w=ct},setClear:function(ct,ft,It,Zt,se){se===!0&&(ct*=Zt,ft*=Zt,It*=Zt),z.set(ct,ft,It,Zt),W.equals(z)===!1&&(n.clearColor(ct,ft,It,Zt),W.copy(z))},reset:function(){w=!1,U=null,W.set(-1,0,0,0)}}}function i(){let w=!1,z=!1,U=null,W=null,ct=null;return{setReversed:function(ft){if(z!==ft){let It=t.get("EXT_clip_control");z?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);let Zt=ct;ct=null,this.setClear(Zt)}z=ft},getReversed:function(){return z},setTest:function(ft){ft?lt(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(ft){U!==ft&&!w&&(n.depthMask(ft),U=ft)},setFunc:function(ft){if(z&&(ft=C_[ft]),W!==ft){switch(ft){case Mc:n.depthFunc(n.NEVER);break;case bc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}W=ft}},setLocked:function(ft){w=ft},setClear:function(ft){ct!==ft&&(z&&(ft=1-ft),n.clearDepth(ft),ct=ft)},reset:function(){w=!1,U=null,W=null,ct=null,z=!1}}}function s(){let w=!1,z=null,U=null,W=null,ct=null,ft=null,It=null,Zt=null,se=null;return{setTest:function(Ut){w||(Ut?lt(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(Ut){z!==Ut&&!w&&(n.stencilMask(Ut),z=Ut)},setFunc:function(Ut,ae,qt){(U!==Ut||W!==ae||ct!==qt)&&(n.stencilFunc(Ut,ae,qt),U=Ut,W=ae,ct=qt)},setOp:function(Ut,ae,qt){(ft!==Ut||It!==ae||Zt!==qt)&&(n.stencilOp(Ut,ae,qt),ft=Ut,It=ae,Zt=qt)},setLocked:function(Ut){w=Ut},setClear:function(Ut){se!==Ut&&(n.clearStencil(Ut),se=Ut)},reset:function(){w=!1,z=null,U=null,W=null,ct=null,ft=null,It=null,Zt=null,se=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,v=null,O=null,C=null,R=new zt(0,0,0),N=0,S=!1,y=null,I=null,Y=null,G=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,V=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(J)[1]),Z=V>=1):J.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Z=V>=2);let gt=null,xt={},ut=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),$t=new Ee().fromArray(ut),et=new Ee().fromArray(Xt);function ht(w,z,U,W){let ct=new Uint8Array(4),ft=n.createTexture();n.bindTexture(w,ft),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<U;It++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(z,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(z+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return ft}let _t={};_t[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(Os),at(!1),Tt(vh),lt(n.CULL_FACE),A(Pi);function lt(w){h[w]!==!0&&(n.enable(w),h[w]=!0)}function Ft(w){h[w]!==!1&&(n.disable(w),h[w]=!1)}function Nt(w,z){return u[w]!==z?(n.bindFramebuffer(w,z),u[w]=z,w===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=z),w===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=z),!0):!1}function bt(w,z){let U=f,W=!1;if(w){U=d.get(z),U===void 0&&(U=[],d.set(z,U));let ct=w.textures;if(U.length!==ct.length||U[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,It=ct.length;ft<It;ft++)U[ft]=n.COLOR_ATTACHMENT0+ft;U.length=ct.length,W=!0}}else U[0]!==n.BACK&&(U[0]=n.BACK,W=!0);W&&n.drawBuffers(U)}function jt(w){return g!==w?(n.useProgram(w),g=w,!0):!1}let st={[Ji]:n.FUNC_ADD,[Gd]:n.FUNC_SUBTRACT,[Wd]:n.FUNC_REVERSE_SUBTRACT};st[Xd]=n.MIN,st[qd]=n.MAX;let dt={[Yd]:n.ZERO,[$d]:n.ONE,[Zd]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[ef]:n.SRC_ALPHA_SATURATE,[jd]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[Jd]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[tf]:n.ONE_MINUS_DST_COLOR,[Qd]:n.ONE_MINUS_DST_ALPHA,[nf]:n.CONSTANT_COLOR,[sf]:n.ONE_MINUS_CONSTANT_COLOR,[rf]:n.CONSTANT_ALPHA,[of]:n.ONE_MINUS_CONSTANT_ALPHA};function A(w,z,U,W,ct,ft,It,Zt,se,Ut){if(w===Pi){_===!0&&(Ft(n.BLEND),_=!1);return}if(_===!1&&(lt(n.BLEND),_=!0),w!==Hd){if(w!==m||Ut!==S){if((p!==Ji||v!==Ji)&&(n.blendEquation(n.FUNC_ADD),p=Ji,v=Ji),Ut)switch(w){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}T=null,b=null,O=null,C=null,R.set(0,0,0),N=0,m=w,S=Ut}return}ct=ct||z,ft=ft||U,It=It||W,(z!==p||ct!==v)&&(n.blendEquationSeparate(st[z],st[ct]),p=z,v=ct),(U!==T||W!==b||ft!==O||It!==C)&&(n.blendFuncSeparate(dt[U],dt[W],dt[ft],dt[It]),T=U,b=W,O=ft,C=It),(Zt.equals(R)===!1||se!==N)&&(n.blendColor(Zt.r,Zt.g,Zt.b,se),R.copy(Zt),N=se),m=w,S=!1}function vt(w,z){w.side===He?Ft(n.CULL_FACE):lt(n.CULL_FACE);let U=w.side===$e;z&&(U=!U),at(U),w.blending===Ds&&w.transparent===!1?A(Pi):A(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),r.setMask(w.colorWrite);let W=w.stencilWrite;a.setTest(W),W&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Wt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(w){y!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),y=w)}function Tt(w){w!==kd?(lt(n.CULL_FACE),w!==I&&(w===vh?n.cullFace(n.BACK):w===Vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),I=w}function mt(w){w!==Y&&(Z&&n.lineWidth(w),Y=w)}function Wt(w,z,U){w?(lt(n.POLYGON_OFFSET_FILL),(G!==z||$!==U)&&(n.polygonOffset(z,U),G=z,$=U)):Ft(n.POLYGON_OFFSET_FILL)}function St(w){w?lt(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function E(w){w===void 0&&(w=n.TEXTURE0+j-1),gt!==w&&(n.activeTexture(w),gt=w)}function x(w,z,U){U===void 0&&(gt===null?U=n.TEXTURE0+j-1:U=gt);let W=xt[U];W===void 0&&(W={type:void 0,texture:void 0},xt[U]=W),(W.type!==w||W.texture!==z)&&(gt!==U&&(n.activeTexture(U),gt=U),n.bindTexture(w,z||_t[w]),W.type=w,W.texture=z)}function X(){let w=xt[gt];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function Vt(w){$t.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),$t.copy(w))}function Rt(w){et.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),et.copy(w))}function D(w,z){let U=l.get(z);U===void 0&&(U=new WeakMap,l.set(z,U));let W=U.get(w);W===void 0&&(W=n.getUniformBlockIndex(z,w.name),U.set(w,W))}function H(w,z){let W=l.get(z).get(w);c.get(z)!==W&&(n.uniformBlockBinding(z,W,w.__bindingPointIndex),c.set(z,W))}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},gt=null,xt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,v=null,O=null,C=null,R=new zt(0,0,0),N=0,S=!1,y=null,I=null,Y=null,G=null,$=null,$t.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ft,bindFramebuffer:Nt,drawBuffers:bt,useProgram:jt,setBlending:A,setMaterial:vt,setFlipSided:at,setCullFace:Tt,setLineWidth:mt,setPolygonOffset:Wt,setScissorTest:St,activeTexture:E,bindTexture:x,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:Ct,texImage3D:kt,updateUBOMapping:D,uniformBlockBinding:H,texStorage2D:te,texStorage3D:ot,texSubImage2D:nt,texSubImage3D:Dt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Et,scissor:Vt,viewport:Rt,reset:K}}function vu(n,t,e,i){let s=I_(i);switch(e){case Fu:return n*t;case Bu:return n*t;case zu:return n*t*2;case ql:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case ku:return n*t*2/s.components*s.byteLength;case $l:return n*t*2/s.components*s.byteLength;case Ou:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case Zl:return n*t*4/s.components*s.byteLength;case Ao:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Uc:return Math.max(n,16)*Math.max(t,8)/4;case Pc:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Nc:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Po:case Qc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vu:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I_(n){switch(n){case ui:case Du:return{byteLength:1,components:1};case yr:case Uu:case Pr:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case es:case Gl:case Jn:return{byteLength:4,components:1};case Nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function P_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):Uo("canvas")}function _(E,x,X){let tt=1,rt=St(E);if((rt.width>X||rt.height>X)&&(tt=X/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let nt=Math.floor(tt*rt.width),Dt=Math.floor(tt*rt.height);u===void 0&&(u=g(nt,Dt));let yt=x?g(nt,Dt):u;return yt.width=nt,yt.height=Dt,yt.getContext("2d").drawImage(E,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+nt+"x"+Dt+")."),yt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,x,X,tt,rt=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let nt=x;if(x===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8)),x===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),x===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8)),x===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),x===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),x===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),x===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),x===n.RGBA){let Dt=rt?da:oe.getTransfer(tt);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=Dt===_e?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(E,x){let X;return E?x===null||x===es||x===ks?X=n.DEPTH24_STENCIL8:x===Jn?X=n.DEPTH32F_STENCIL8:x===yr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===es||x===ks?X=n.DEPTH_COMPONENT24:x===Jn?X=n.DEPTH_COMPONENT32F:x===yr&&(X=n.DEPTH_COMPONENT16),X}function O(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==yn&&E.minFilter!==Zn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function C(E){let x=E.target;x.removeEventListener("dispose",C),N(x),x.isVideoTexture&&h.delete(x)}function R(E){let x=E.target;x.removeEventListener("dispose",R),y(x)}function N(E){let x=i.get(E);if(x.__webglInit===void 0)return;let X=E.source,tt=d.get(X);if(tt){let rt=tt[x.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(E),Object.keys(tt).length===0&&d.delete(X)}i.remove(E)}function S(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let X=E.source,tt=d.get(X);delete tt[x.__cacheKey],o.memory.textures--}function y(E){let x=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let rt=0;rt<x.__webglFramebuffer[tt].length;rt++)n.deleteFramebuffer(x.__webglFramebuffer[tt][rt]);else n.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)n.deleteFramebuffer(x.__webglFramebuffer[tt]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let X=E.textures;for(let tt=0,rt=X.length;tt<rt;tt++){let nt=i.get(X[tt]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(X[tt])}i.remove(E)}let I=0;function Y(){I=0}function G(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function $(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function j(E,x){let X=i.get(E);if(E.isVideoTexture&&mt(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){let tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(X,E,x);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+x)}function Z(E,x){let X=i.get(E);if(E.version>0&&X.__version!==E.version){et(X,E,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+x)}function V(E,x){let X=i.get(E);if(E.version>0&&X.__version!==E.version){et(X,E,x);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+x)}function J(E,x){let X=i.get(E);if(E.version>0&&X.__version!==E.version){ht(X,E,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+x)}let gt={[vr]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[Ic]:n.MIRRORED_REPEAT},xt={[yn]:n.NEAREST,[mf]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Va]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},ut={[vf]:n.NEVER,[Tf]:n.ALWAYS,[yf]:n.LESS,[Gu]:n.LEQUAL,[Mf]:n.EQUAL,[wf]:n.GEQUAL,[bf]:n.GREATER,[Sf]:n.NOTEQUAL};function Xt(E,x){if(x.type===Jn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Zn||x.magFilter===Va||x.magFilter===to||x.magFilter===ts||x.minFilter===Zn||x.minFilter===Va||x.minFilter===to||x.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,gt[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,gt[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,gt[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,xt[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,xt[x.minFilter]),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yn||x.minFilter!==to&&x.minFilter!==ts||x.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function $t(E,x){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",C));let tt=x.source,rt=d.get(tt);rt===void 0&&(rt={},d.set(tt,rt));let nt=$(x);if(nt!==E.__cacheKey){rt[nt]===void 0&&(rt[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[nt].usedTimes++;let Dt=rt[E.__cacheKey];Dt!==void 0&&(rt[E.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(x)),E.__cacheKey=nt,E.__webglTexture=rt[nt].texture}return X}function et(E,x,X){let tt=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=n.TEXTURE_3D);let rt=$t(E,x),nt=x.source;e.bindTexture(tt,E.__webglTexture,n.TEXTURE0+X);let Dt=i.get(nt);if(nt.version!==Dt.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);let yt=oe.getPrimaries(oe.workingColorSpace),Et=x.colorSpace===Ii?null:oe.getPrimaries(x.colorSpace),te=x.colorSpace===Ii||yt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ot=_(x.image,!1,s.maxTextureSize);ot=Wt(x,ot);let Ct=r.convert(x.format,x.colorSpace),kt=r.convert(x.type),Vt=b(x.internalFormat,Ct,kt,x.colorSpace,x.isVideoTexture);Xt(tt,x);let Rt,D=x.mipmaps,H=x.isVideoTexture!==!0,K=Dt.__version===void 0||rt===!0,w=nt.dataReady,z=O(x,ot);if(x.isDepthTexture)Vt=v(x.format===Vs,x.type),K&&(H?e.texStorage2D(n.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,Ct,kt,null));else if(x.isDataTexture)if(D.length>0){H&&K&&e.texStorage2D(n.TEXTURE_2D,z,Vt,D[0].width,D[0].height);for(let U=0,W=D.length;U<W;U++)Rt=D[U],H?w&&e.texSubImage2D(n.TEXTURE_2D,U,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(n.TEXTURE_2D,U,Vt,Rt.width,Rt.height,0,Ct,kt,Rt.data);x.generateMipmaps=!1}else H?(K&&e.texStorage2D(n.TEXTURE_2D,z,Vt,ot.width,ot.height),w&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Ct,kt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,ot.width,ot.height,0,Ct,kt,ot.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){H&&K&&e.texStorage3D(n.TEXTURE_2D_ARRAY,z,Vt,D[0].width,D[0].height,ot.depth);for(let U=0,W=D.length;U<W;U++)if(Rt=D[U],x.format!==On)if(Ct!==null)if(H){if(w)if(x.layerUpdates.size>0){let ct=vu(Rt.width,Rt.height,x.format,x.type);for(let ft of x.layerUpdates){let It=Rt.data.subarray(ft*ct/Rt.data.BYTES_PER_ELEMENT,(ft+1)*ct/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,ft,Rt.width,Rt.height,1,Ct,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Rt.width,Rt.height,ot.depth,Ct,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,U,Vt,Rt.width,Rt.height,ot.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?w&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Rt.width,Rt.height,ot.depth,Ct,kt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,U,Vt,Rt.width,Rt.height,ot.depth,0,Ct,kt,Rt.data)}else{H&&K&&e.texStorage2D(n.TEXTURE_2D,z,Vt,D[0].width,D[0].height);for(let U=0,W=D.length;U<W;U++)Rt=D[U],x.format!==On?Ct!==null?H?w&&e.compressedTexSubImage2D(n.TEXTURE_2D,U,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,U,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?w&&e.texSubImage2D(n.TEXTURE_2D,U,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(n.TEXTURE_2D,U,Vt,Rt.width,Rt.height,0,Ct,kt,Rt.data)}else if(x.isDataArrayTexture)if(H){if(K&&e.texStorage3D(n.TEXTURE_2D_ARRAY,z,Vt,ot.width,ot.height,ot.depth),w)if(x.layerUpdates.size>0){let U=vu(ot.width,ot.height,x.format,x.type);for(let W of x.layerUpdates){let ct=ot.data.subarray(W*U/ot.data.BYTES_PER_ELEMENT,(W+1)*U/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,W,ot.width,ot.height,1,Ct,kt,ct)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ct,kt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,Ct,kt,ot.data);else if(x.isData3DTexture)H?(K&&e.texStorage3D(n.TEXTURE_3D,z,Vt,ot.width,ot.height,ot.depth),w&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ct,kt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,Ct,kt,ot.data);else if(x.isFramebufferTexture){if(K)if(H)e.texStorage2D(n.TEXTURE_2D,z,Vt,ot.width,ot.height);else{let U=ot.width,W=ot.height;for(let ct=0;ct<z;ct++)e.texImage2D(n.TEXTURE_2D,ct,Vt,U,W,0,Ct,kt,null),U>>=1,W>>=1}}else if(D.length>0){if(H&&K){let U=St(D[0]);e.texStorage2D(n.TEXTURE_2D,z,Vt,U.width,U.height)}for(let U=0,W=D.length;U<W;U++)Rt=D[U],H?w&&e.texSubImage2D(n.TEXTURE_2D,U,0,0,Ct,kt,Rt):e.texImage2D(n.TEXTURE_2D,U,Vt,Ct,kt,Rt);x.generateMipmaps=!1}else if(H){if(K){let U=St(ot);e.texStorage2D(n.TEXTURE_2D,z,Vt,U.width,U.height)}w&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,kt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Ct,kt,ot);m(x)&&p(tt),Dt.__version=nt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ht(E,x,X){if(x.image.length!==6)return;let tt=$t(E,x),rt=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+X);let nt=i.get(rt);if(rt.version!==nt.__version||tt===!0){e.activeTexture(n.TEXTURE0+X);let Dt=oe.getPrimaries(oe.workingColorSpace),yt=x.colorSpace===Ii?null:oe.getPrimaries(x.colorSpace),Et=x.colorSpace===Ii||Dt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let te=x.isCompressedTexture||x.image[0].isCompressedTexture,ot=x.image[0]&&x.image[0].isDataTexture,Ct=[];for(let W=0;W<6;W++)!te&&!ot?Ct[W]=_(x.image[W],!0,s.maxCubemapSize):Ct[W]=ot?x.image[W].image:x.image[W],Ct[W]=Wt(x,Ct[W]);let kt=Ct[0],Vt=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),D=b(x.internalFormat,Vt,Rt,x.colorSpace),H=x.isVideoTexture!==!0,K=nt.__version===void 0||tt===!0,w=rt.dataReady,z=O(x,kt);Xt(n.TEXTURE_CUBE_MAP,x);let U;if(te){H&&K&&e.texStorage2D(n.TEXTURE_CUBE_MAP,z,D,kt.width,kt.height);for(let W=0;W<6;W++){U=Ct[W].mipmaps;for(let ct=0;ct<U.length;ct++){let ft=U[ct];x.format!==On?Vt!==null?H?w&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,0,0,ft.width,ft.height,Vt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,D,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?w&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,0,0,ft.width,ft.height,Vt,Rt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct,D,ft.width,ft.height,0,Vt,Rt,ft.data)}}}else{if(U=x.mipmaps,H&&K){U.length>0&&z++;let W=St(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,z,D,W.width,W.height)}for(let W=0;W<6;W++)if(ot){H?w&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Ct[W].width,Ct[W].height,Vt,Rt,Ct[W].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,D,Ct[W].width,Ct[W].height,0,Vt,Rt,Ct[W].data);for(let ct=0;ct<U.length;ct++){let It=U[ct].image[W].image;H?w&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,0,0,It.width,It.height,Vt,Rt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,D,It.width,It.height,0,Vt,Rt,It.data)}}else{H?w&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Vt,Rt,Ct[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,D,Vt,Rt,Ct[W]);for(let ct=0;ct<U.length;ct++){let ft=U[ct];H?w&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,0,0,Vt,Rt,ft.image[W]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct+1,D,Vt,Rt,ft.image[W])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),nt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function _t(E,x,X,tt,rt,nt){let Dt=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),Et=b(X.internalFormat,Dt,yt,X.colorSpace),te=i.get(x),ot=i.get(X);if(ot.__renderTarget=x,!te.__hasExternalTextures){let Ct=Math.max(1,x.width>>nt),kt=Math.max(1,x.height>>nt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,nt,Et,Ct,kt,x.depth,0,Dt,yt,null):e.texImage2D(rt,nt,Et,Ct,kt,0,Dt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,rt,ot.__webglTexture,0,at(x)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,rt,ot.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(E,x,X){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer){let tt=x.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,nt=v(x.stencilBuffer,rt),Dt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=at(x);Tt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,nt,x.width,x.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,nt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,nt,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,E)}else{let tt=x.textures;for(let rt=0;rt<tt.length;rt++){let nt=tt[rt],Dt=r.convert(nt.format,nt.colorSpace),yt=r.convert(nt.type),Et=b(nt.internalFormat,Dt,yt,nt.colorSpace),te=at(x);X&&Tt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Et,x.width,x.height):Tt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Et,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Et,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(x.depthTexture);tt.__renderTarget=x,(!tt.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);let rt=tt.__webglTexture,nt=at(x);if(x.depthTexture.format===Us)Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(x.depthTexture.format===Vs)Tt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Nt(E){let x=i.get(E),X=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let rt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),x.__depthDisposeCallback=rt}x.__boundDepthTexture=tt}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ft(x.__webglFramebuffer,E)}else if(X){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=n.createRenderbuffer(),lt(x.__webglDepthbuffer[tt],E,!1);else{let rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=x.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),lt(x.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(E,x,X){let tt=i.get(E);x!==void 0&&_t(tt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Nt(E)}function jt(E){let x=E.texture,X=i.get(E),tt=i.get(x);E.addEventListener("dispose",R);let rt=E.textures,nt=E.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=x.version,o.memory.textures++),nt){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Et=0;Et<x.mipmaps.length;Et++)X.__webglFramebuffer[yt][Et]=n.createFramebuffer()}else X.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<x.mipmaps.length;yt++)X.__webglFramebuffer[yt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let yt=0,Et=rt.length;yt<Et;yt++){let te=i.get(rt[yt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&Tt(E)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let yt=0;yt<rt.length;yt++){let Et=rt[yt];X.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[yt]);let te=r.convert(Et.format,Et.colorSpace),ot=r.convert(Et.type),Ct=b(Et.internalFormat,te,ot,Et.colorSpace,E.isXRRenderTarget===!0),kt=at(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Ct,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,X.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,x);for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Et=0;Et<x.mipmaps.length;Et++)_t(X.__webglFramebuffer[yt][Et],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Et);else _t(X.__webglFramebuffer[yt],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let yt=0,Et=rt.length;yt<Et;yt++){let te=rt[yt],ot=i.get(te);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),Xt(n.TEXTURE_2D,te),_t(X.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,0),m(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(yt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,tt.__webglTexture),Xt(yt,x),x.mipmaps&&x.mipmaps.length>0)for(let Et=0;Et<x.mipmaps.length;Et++)_t(X.__webglFramebuffer[Et],E,x,n.COLOR_ATTACHMENT0,yt,Et);else _t(X.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,yt,0);m(x)&&p(yt),e.unbindTexture()}E.depthBuffer&&Nt(E)}function st(E){let x=E.textures;for(let X=0,tt=x.length;X<tt;X++){let rt=x[X];if(m(rt)){let nt=T(E),Dt=i.get(rt).__webglTexture;e.bindTexture(nt,Dt),p(nt),e.unbindTexture()}}}let dt=[],A=[];function vt(E){if(E.samples>0){if(Tt(E)===!1){let x=E.textures,X=E.width,tt=E.height,rt=n.COLOR_BUFFER_BIT,nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(E),yt=x.length>1;if(yt)for(let Et=0;Et<x.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<x.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);let te=i.get(x[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,X,tt,0,0,X,tt,rt,n.NEAREST),c===!0&&(dt.length=0,A.length=0,dt.push(n.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.resolveDepthBuffer===!1&&(dt.push(nt),A.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Et=0;Et<x.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);let te=i.get(x[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function at(E){return Math.min(s.maxSamples,E.samples)}function Tt(E){let x=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function mt(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Wt(E,x){let X=E.colorSpace,tt=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==Ys&&X!==Ii&&(oe.getTransfer(X)===_e?(tt!==On||rt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),x}function St(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=Y,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=bt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Tt}function L_(n,t){function e(i,s=Ii){let r,o=oe.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.BYTE;if(i===Uu)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===es)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Pr)return n.HALF_FLOAT;if(i===Fu)return n.ALPHA;if(i===Ou)return n.RGB;if(i===On)return n.RGBA;if(i===Bu)return n.LUMINANCE;if(i===zu)return n.LUMINANCE_ALPHA;if(i===Us)return n.DEPTH_COMPONENT;if(i===Vs)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===Ao||i===Co||i===Ro||i===Io)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Lc||i===Dc||i===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===Fc)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bc||i===zc||i===kc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kc)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===Qc||i===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vu||i===tl||i===el||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _l=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},D_={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Sn({vertexShader:U_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new xl,m=e.getContextAttributes(),p=null,T=null,b=[],v=[],O=new pt,C=null,R=new rn;R.viewport=new Ee;let N=new rn;N.viewport=new Ee;let S=[R,N],y=new _l,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=b[et];return ht===void 0&&(ht=new gr,b[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=b[et];return ht===void 0&&(ht=new gr,b[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=b[et];return ht===void 0&&(ht=new gr,b[et]=ht),ht.getHandSpace()};function G(et){let ht=v.indexOf(et.inputSource);if(ht===-1)return;let _t=b[ht];_t!==void 0&&(_t.update(et.inputSource,et.frame,l||o),_t.dispatchEvent({type:et.type,data:et.inputSource}))}function $(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let et=0;et<b.length;et++){let ht=v[et];ht!==null&&(v[et]=null,b[et].disconnect(ht))}I=null,Y=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,T=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new di(f.framebufferWidth,f.framebufferHeight,{format:On,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,_t=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Vs:Us,_t=m.stencil?ks:es);let Ft={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new di(d.textureWidth,d.textureHeight,{format:On,type:ui,depthTexture:new Wo(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(et){for(let ht=0;ht<et.removed.length;ht++){let _t=et.removed[ht],lt=v.indexOf(_t);lt>=0&&(v[lt]=null,b[lt].disconnect(_t))}for(let ht=0;ht<et.added.length;ht++){let _t=et.added[ht],lt=v.indexOf(_t);if(lt===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=v.length){v.push(_t),lt=Nt;break}else if(v[Nt]===null){v[Nt]=_t,lt=Nt;break}if(lt===-1)break}let Ft=b[lt];Ft&&Ft.connect(_t)}}let Z=new F,V=new F;function J(et,ht,_t){Z.setFromMatrixPosition(ht.matrixWorld),V.setFromMatrixPosition(_t.matrixWorld);let lt=Z.distanceTo(V),Ft=ht.projectionMatrix.elements,Nt=_t.projectionMatrix.elements,bt=Ft[14]/(Ft[10]-1),jt=Ft[14]/(Ft[10]+1),st=(Ft[9]+1)/Ft[5],dt=(Ft[9]-1)/Ft[5],A=(Ft[8]-1)/Ft[0],vt=(Nt[8]+1)/Nt[0],at=bt*A,Tt=bt*vt,mt=lt/(-A+vt),Wt=mt*-A;if(ht.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Wt),et.translateZ(mt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ft[10]===-1)et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let St=bt+mt,E=jt+mt,x=at-Wt,X=Tt+(lt-Wt),tt=st*jt/E*St,rt=dt*jt/E*St;et.projectionMatrix.makePerspective(x,X,tt,rt,St,E),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function gt(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ht=et.near,_t=et.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(_t=_.depthFar)),y.near=N.near=R.near=ht,y.far=N.far=R.far=_t,(I!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,Y=y.far),R.layers.mask=et.layers.mask|2,N.layers.mask=et.layers.mask|4,y.layers.mask=R.layers.mask|N.layers.mask;let lt=et.parent,Ft=y.cameras;gt(y,lt);for(let Nt=0;Nt<Ft.length;Nt++)gt(Ft[Nt],lt);Ft.length===2?J(y,R,N):y.projectionMatrix.copy(R.projectionMatrix),xt(et,y,lt)};function xt(et,ht,_t){_t===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(_t.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Mr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(et){c=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ut=null;function Xt(et,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let lt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let Nt=0;Nt<_t.length;Nt++){let bt=_t[Nt],jt=null;if(f!==null)jt=f.getViewport(bt);else{let dt=u.getViewSubImage(d,bt);jt=dt.viewport,Nt===0&&(t.setRenderTargetTextures(T,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(T))}let st=S[Nt];st===void 0&&(st=new rn,st.layers.enable(Nt),st.viewport=new Ee,S[Nt]=st),st.matrix.fromArray(bt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(bt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(jt.x,jt.y,jt.width,jt.height),Nt===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(st)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Nt=u.getDepthInformation(_t[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,s.renderState)}}for(let _t=0;_t<b.length;_t++){let lt=v[_t],Ft=b[_t];lt!==null&&Ft!==void 0&&Ft.update(lt,ht,l||o)}ut&&ut(et,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let $t=new $u;$t.setAnimationLoop(Xt),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}},$i=new Mn,F_=new pe;function O_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Yu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),b=T.envMap,v=T.envMapRotation;b&&(m.envMap.value=b,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler($i)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let v=b.program;i.uniformBlockBinding(T,v)}function l(T,b){let v=s[T.id];v===void 0&&(g(T),v=h(T),s[T.id]=v,T.addEventListener("dispose",m));let O=b.program;i.updateUBOMapping(T,O);let C=t.render.frame;r[T.id]!==C&&(d(T),r[T.id]=C)}function h(T){let b=u();T.__bindingPointIndex=b;let v=n.createBuffer(),O=T.__size,C=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,O,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let b=s[T.id],v=T.uniforms,O=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let C=0,R=v.length;C<R;C++){let N=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,y=N.length;S<y;S++){let I=N[S];if(f(I,C,S,O)===!0){let Y=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],$=0;for(let j=0;j<G.length;j++){let Z=G[j],V=_(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,Y+$,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,$),$+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(T,b,v,O){let C=T.value,R=b+"_"+v;if(O[R]===void 0)return typeof C=="number"||typeof C=="boolean"?O[R]=C:O[R]=C.clone(),!0;{let N=O[R];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return O[R]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(T){let b=T.uniforms,v=0,O=16;for(let R=0,N=b.length;R<N;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,I=S.length;y<I;y++){let Y=S[y],G=Array.isArray(Y.value)?Y.value:[Y.value];for(let $=0,j=G.length;$<j;$++){let Z=G[$],V=_(Z),J=v%O,gt=J%V.boundary,xt=J+gt;v+=gt,xt!==0&&O-xt<V.storage&&(v+=O-xt),Y.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=v,v+=V.storage}}}let C=v%O;return C>0&&(v+=O-C),T.__size=v,T.__cache={},this}function _(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Xo=class{constructor(t={}){let{canvas:e=Hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Li,this.toneMappingExposure=1;let v=this,O=!1,C=0,R=0,N=null,S=-1,y=null,I=new Ee,Y=new Ee,G=null,$=new zt(0),j=0,Z=e.width,V=e.height,J=1,gt=null,xt=null,ut=new Ee(0,0,Z,V),Xt=new Ee(0,0,Z,V),$t=!1,et=new Sr,ht=!1,_t=!1,lt=new pe,Ft=new pe,Nt=new F,bt=new Ee,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function dt(){return N===null?J:1}let A=i;function vt(M,P){return e.getContext(M,P)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ft,!1),A===null){let P="webgl2";if(A=vt(P,M),A===null)throw vt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let at,Tt,mt,Wt,St,E,x,X,tt,rt,nt,Dt,yt,Et,te,ot,Ct,kt,Vt,Rt,D,H,K,w;function z(){at=new t0(A),at.init(),H=new L_(A,at),Tt=new $g(A,at,t,H),mt=new R_(A,at),Tt.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Wt=new i0(A),St=new g_,E=new P_(A,at,mt,St,Tt,H,Wt),x=new Jg(v),X=new jg(v),tt=new hp(A),K=new qg(A,tt),rt=new e0(A,tt,Wt,K),nt=new r0(A,rt,tt,Wt),Vt=new s0(A,Tt,E),ot=new Zg(St),Dt=new m_(v,x,X,at,Tt,K,ot),yt=new O_(v,St),Et=new x_,te=new w_(at),kt=new Xg(v,x,X,mt,nt,f,c),Ct=new A_(v,nt,Tt),w=new B_(A,Wt,Tt,mt),Rt=new Yg(A,at,Wt),D=new n0(A,at,Wt),Wt.programs=Dt.programs,v.capabilities=Tt,v.extensions=at,v.properties=St,v.renderLists=Et,v.shadowMap=Ct,v.state=mt,v.info=Wt}z();let U=new vl(v,A);this.xr=U,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let M=at.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=at.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(M){M!==void 0&&(J=M,this.setSize(Z,V,!1))},this.getSize=function(M){return M.set(Z,V)},this.setSize=function(M,P,B=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,V=P,e.width=Math.floor(M*J),e.height=Math.floor(P*J),B===!0&&(e.style.width=M+"px",e.style.height=P+"px"),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Z*J,V*J).floor()},this.setDrawingBufferSize=function(M,P,B){Z=M,V=P,J=B,e.width=Math.floor(M*B),e.height=Math.floor(P*B),this.setViewport(0,0,M,P)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(ut)},this.setViewport=function(M,P,B,k){M.isVector4?ut.set(M.x,M.y,M.z,M.w):ut.set(M,P,B,k),mt.viewport(I.copy(ut).multiplyScalar(J).round())},this.getScissor=function(M){return M.copy(Xt)},this.setScissor=function(M,P,B,k){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,P,B,k),mt.scissor(Y.copy(Xt).multiplyScalar(J).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){mt.setScissorTest($t=M)},this.setOpaqueSort=function(M){gt=M},this.setTransparentSort=function(M){xt=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(M=!0,P=!0,B=!0){let k=0;if(M){let L=!1;if(N!==null){let Q=N.texture.format;L=Q===Zl||Q===$l||Q===Yl}if(L){let Q=N.texture.type,it=Q===ui||Q===es||Q===yr||Q===ks||Q===Wl||Q===Xl,At=kt.getClearColor(),Pt=kt.getClearAlpha(),Bt=At.r,Ht=At.g,Lt=At.b;it?(g[0]=Bt,g[1]=Ht,g[2]=Lt,g[3]=Pt,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Bt,_[1]=Ht,_[2]=Lt,_[3]=Pt,A.clearBufferiv(A.COLOR,0,_))}else k|=A.COLOR_BUFFER_BIT}P&&(k|=A.DEPTH_BUFFER_BIT),B&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Et.dispose(),te.dispose(),St.dispose(),x.dispose(),X.dispose(),nt.dispose(),K.dispose(),w.dispose(),Dt.dispose(),U.dispose(),U.removeEventListener("sessionstart",ln),U.removeEventListener("sessionend",Le),ve.stop()};function W(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let M=Wt.autoReset,P=Ct.enabled,B=Ct.autoUpdate,k=Ct.needsUpdate,L=Ct.type;z(),Wt.autoReset=M,Ct.enabled=P,Ct.autoUpdate=B,Ct.needsUpdate=k,Ct.type=L}function ft(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function It(M){let P=M.target;P.removeEventListener("dispose",It),Zt(P)}function Zt(M){se(M),St.remove(M)}function se(M){let P=St.get(M).programs;P!==void 0&&(P.forEach(function(B){Dt.releaseProgram(B)}),M.isShaderMaterial&&Dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,B,k,L,Q){P===null&&(P=jt);let it=L.isMesh&&L.matrixWorld.determinant()<0,At=re(M,P,B,k,L);mt.setMaterial(k,it);let Pt=B.index,Bt=1;if(k.wireframe===!0){if(Pt=rt.getWireframeAttribute(B),Pt===void 0)return;Bt=2}let Ht=B.drawRange,Lt=B.attributes.position,ne=Ht.start*Bt,me=(Ht.start+Ht.count)*Bt;Q!==null&&(ne=Math.max(ne,Q.start*Bt),me=Math.min(me,(Q.start+Q.count)*Bt)),Pt!==null?(ne=Math.max(ne,0),me=Math.min(me,Pt.count)):Lt!=null&&(ne=Math.max(ne,0),me=Math.min(me,Lt.count));let ge=me-ne;if(ge<0||ge===1/0)return;K.setup(L,k,At,B,Pt);let ke,ue=Rt;if(Pt!==null&&(ke=tt.get(Pt),ue=D,ue.setIndex(ke)),L.isMesh)k.wireframe===!0?(mt.setLineWidth(k.wireframeLinewidth*dt()),ue.setMode(A.LINES)):ue.setMode(A.TRIANGLES);else if(L.isLine){let Ot=k.linewidth;Ot===void 0&&(Ot=1),mt.setLineWidth(Ot*dt()),L.isLineSegments?ue.setMode(A.LINES):L.isLineLoop?ue.setMode(A.LINE_LOOP):ue.setMode(A.LINE_STRIP)}else L.isPoints?ue.setMode(A.POINTS):L.isSprite&&ue.setMode(A.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ue.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ue.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ot=L._multiDrawStarts,ei=L._multiDrawCounts,de=L._multiDrawCount,Dn=Pt?tt.get(Pt).bytesPerElement:1,ps=St.get(k).currentProgram.getUniforms();for(let _n=0;_n<de;_n++)ps.setValue(A,"_gl_DrawID",_n),ue.render(Ot[_n]/Dn,ei[_n])}else if(L.isInstancedMesh)ue.renderInstances(ne,ge,L.count);else if(B.isInstancedBufferGeometry){let Ot=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ei=Math.min(B.instanceCount,Ot);ue.renderInstances(ne,ge,ei)}else ue.render(ne,ge)};function Ut(M,P,B){M.transparent===!0&&M.side===He&&M.forceSinglePass===!1?(M.side=$e,M.needsUpdate=!0,hn(M,P,B),M.side=Ui,M.needsUpdate=!0,hn(M,P,B),M.side=He):hn(M,P,B)}this.compile=function(M,P,B=null){B===null&&(B=M),p=te.get(B),p.init(P),b.push(p),B.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),M!==B&&M.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),p.setupLights();let k=new Set;return M.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let Q=L.material;if(Q)if(Array.isArray(Q))for(let it=0;it<Q.length;it++){let At=Q[it];Ut(At,B,L),k.add(At)}else Ut(Q,B,L),k.add(Q)}),b.pop(),p=null,k},this.compileAsync=function(M,P,B=null){let k=this.compile(M,P,B);return new Promise(L=>{function Q(){if(k.forEach(function(it){St.get(it).currentProgram.isReady()&&k.delete(it)}),k.size===0){L(M);return}setTimeout(Q,10)}at.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let ae=null;function qt(M){ae&&ae(M)}function ln(){ve.stop()}function Le(){ve.start()}let ve=new $u;ve.setAnimationLoop(qt),typeof self!="undefined"&&ve.setContext(self),this.setAnimationLoop=function(M){ae=M,U.setAnimationLoop(M),M===null?ve.stop():ve.start()},U.addEventListener("sessionstart",ln),U.addEventListener("sessionend",Le),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(P),P=U.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,P,N),p=te.get(M,b.length),p.init(P),b.push(p),Ft.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),et.setFromProjectionMatrix(Ft),_t=this.localClippingEnabled,ht=ot.init(this.clippingPlanes,_t),m=Et.get(M,T.length),m.init(),T.push(m),U.enabled===!0&&U.isPresenting===!0){let Q=v.xr.getDepthSensingMesh();Q!==null&&je(Q,P,-1/0,v.sortObjects)}je(M,P,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(gt,xt),st=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,st&&kt.addToRenderList(m,M),this.info.render.frame++,ht===!0&&ot.beginShadows();let B=p.state.shadowsArray;Ct.render(B,M,P),ht===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,L=m.transmissive;if(p.setupLights(),P.isArrayCamera){let Q=P.cameras;if(L.length>0)for(let it=0,At=Q.length;it<At;it++){let Pt=Q[it];xe(k,L,M,Pt)}st&&kt.render(M);for(let it=0,At=Q.length;it<At;it++){let Pt=Q[it];ee(m,M,Pt,Pt.viewport)}}else L.length>0&&xe(k,L,M,P),st&&kt.render(M),ee(m,M,P);N!==null&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),M.isScene===!0&&M.onAfterRender(v,M,P),K.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],ht===!0&&ot.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function je(M,P,B,k){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||et.intersectsSprite(M)){k&&bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ft);let it=nt.update(M),At=M.material;At.visible&&m.push(M,it,At,B,bt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||et.intersectsObject(M))){let it=nt.update(M),At=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),bt.copy(M.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),bt.copy(it.boundingSphere.center)),bt.applyMatrix4(M.matrixWorld).applyMatrix4(Ft)),Array.isArray(At)){let Pt=it.groups;for(let Bt=0,Ht=Pt.length;Bt<Ht;Bt++){let Lt=Pt[Bt],ne=At[Lt.materialIndex];ne&&ne.visible&&m.push(M,it,ne,B,bt.z,Lt)}}else At.visible&&m.push(M,it,At,B,bt.z,null)}}let Q=M.children;for(let it=0,At=Q.length;it<At;it++)je(Q[it],P,B,k)}function ee(M,P,B,k){let L=M.opaque,Q=M.transmissive,it=M.transparent;p.setupLightsView(B),ht===!0&&ot.setGlobalState(v.clippingPlanes,B),k&&mt.viewport(I.copy(k)),L.length>0&&tn(L,P,B),Q.length>0&&tn(Q,P,B),it.length>0&&tn(it,P,B),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function xe(M,P,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new di(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Pr:ui,minFilter:ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let Q=p.state.transmissionRenderTarget[k.id],it=k.viewport||I;Q.setSize(it.z,it.w);let At=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor($),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),st&&kt.render(B);let Pt=v.toneMapping;v.toneMapping=Li;let Bt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),ht===!0&&ot.setGlobalState(v.clippingPlanes,k),tn(M,B,k),E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Lt=0,ne=P.length;Lt<ne;Lt++){let me=P[Lt],ge=me.object,ke=me.geometry,ue=me.material,Ot=me.group;if(ue.side===He&&ge.layers.test(k.layers)){let ei=ue.side;ue.side=$e,ue.needsUpdate=!0,Ln(ge,B,k,ke,ue,Ot),ue.side=ei,ue.needsUpdate=!0,Ht=!0}}Ht===!0&&(E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q))}v.setRenderTarget(At),v.setClearColor($,j),Bt!==void 0&&(k.viewport=Bt),v.toneMapping=Pt}function tn(M,P,B){let k=P.isScene===!0?P.overrideMaterial:null;for(let L=0,Q=M.length;L<Q;L++){let it=M[L],At=it.object,Pt=it.geometry,Bt=k===null?it.material:k,Ht=it.group;At.layers.test(B.layers)&&Ln(At,P,B,Pt,Bt,Ht)}}function Ln(M,P,B,k,L,Q){M.onBeforeRender(v,P,B,k,L,Q),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),L.onBeforeRender(v,P,B,k,M,Q),L.transparent===!0&&L.side===He&&L.forceSinglePass===!1?(L.side=$e,L.needsUpdate=!0,v.renderBufferDirect(B,P,k,L,M,Q),L.side=Ui,L.needsUpdate=!0,v.renderBufferDirect(B,P,k,L,M,Q),L.side=He):v.renderBufferDirect(B,P,k,L,M,Q),M.onAfterRender(v,P,B,k,L,Q)}function hn(M,P,B){P.isScene!==!0&&(P=jt);let k=St.get(M),L=p.state.lights,Q=p.state.shadowsArray,it=L.state.version,At=Dt.getParameters(M,L.state,Q,P,B),Pt=Dt.getProgramCacheKey(At),Bt=k.programs;k.environment=M.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(M.isMeshStandardMaterial?X:x).get(M.envMap||k.environment),k.envMapRotation=k.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Bt===void 0&&(M.addEventListener("dispose",It),Bt=new Map,k.programs=Bt);let Ht=Bt.get(Pt);if(Ht!==void 0){if(k.currentProgram===Ht&&k.lightsStateVersion===it)return qn(M,At),Ht}else At.uniforms=Dt.getUniforms(M),M.onBeforeCompile(At,v),Ht=Dt.acquireProgram(At,Pt),Bt.set(Pt,Ht),k.uniforms=At.uniforms;let Lt=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),qn(M,At),k.needsLights=jr(M),k.lightsStateVersion=it,k.needsLights&&(Lt.ambientLightColor.value=L.state.ambient,Lt.lightProbe.value=L.state.probe,Lt.directionalLights.value=L.state.directional,Lt.directionalLightShadows.value=L.state.directionalShadow,Lt.spotLights.value=L.state.spot,Lt.spotLightShadows.value=L.state.spotShadow,Lt.rectAreaLights.value=L.state.rectArea,Lt.ltc_1.value=L.state.rectAreaLTC1,Lt.ltc_2.value=L.state.rectAreaLTC2,Lt.pointLights.value=L.state.point,Lt.pointLightShadows.value=L.state.pointShadow,Lt.hemisphereLights.value=L.state.hemi,Lt.directionalShadowMap.value=L.state.directionalShadowMap,Lt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Lt.spotShadowMap.value=L.state.spotShadowMap,Lt.spotLightMatrix.value=L.state.spotLightMatrix,Lt.spotLightMap.value=L.state.spotLightMap,Lt.pointShadowMap.value=L.state.pointShadowMap,Lt.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=Ht,k.uniformsList=null,Ht}function Mi(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Fs.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function qn(M,P){let B=St.get(M);B.outputColorSpace=P.outputColorSpace,B.batching=P.batching,B.batchingColor=P.batchingColor,B.instancing=P.instancing,B.instancingColor=P.instancingColor,B.instancingMorph=P.instancingMorph,B.skinning=P.skinning,B.morphTargets=P.morphTargets,B.morphNormals=P.morphNormals,B.morphColors=P.morphColors,B.morphTargetsCount=P.morphTargetsCount,B.numClippingPlanes=P.numClippingPlanes,B.numIntersection=P.numClipIntersection,B.vertexAlphas=P.vertexAlphas,B.vertexTangents=P.vertexTangents,B.toneMapping=P.toneMapping}function re(M,P,B,k,L){P.isScene!==!0&&(P=jt),E.resetTextureUnits();let Q=P.fog,it=k.isMeshStandardMaterial?P.environment:null,At=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ys,Pt=(k.isMeshStandardMaterial?X:x).get(k.envMap||it),Bt=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ht=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!B.morphAttributes.position,ne=!!B.morphAttributes.normal,me=!!B.morphAttributes.color,ge=Li;k.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ge=v.toneMapping);let ke=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ue=ke!==void 0?ke.length:0,Ot=St.get(k),ei=p.state.lights;if(ht===!0&&(_t===!0||M!==y)){let An=M===y&&k.id===S;ot.setState(k,M,An)}let de=!1;k.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ei.state.version||Ot.outputColorSpace!==At||L.isBatchedMesh&&Ot.batching===!1||!L.isBatchedMesh&&Ot.batching===!0||L.isBatchedMesh&&Ot.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ot.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ot.instancing===!1||!L.isInstancedMesh&&Ot.instancing===!0||L.isSkinnedMesh&&Ot.skinning===!1||!L.isSkinnedMesh&&Ot.skinning===!0||L.isInstancedMesh&&Ot.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ot.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ot.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ot.instancingMorph===!1&&L.morphTexture!==null||Ot.envMap!==Pt||k.fog===!0&&Ot.fog!==Q||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ot.numPlanes||Ot.numIntersection!==ot.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Ht||Ot.morphTargets!==Lt||Ot.morphNormals!==ne||Ot.morphColors!==me||Ot.toneMapping!==ge||Ot.morphTargetsCount!==ue)&&(de=!0):(de=!0,Ot.__version=k.version);let Dn=Ot.currentProgram;de===!0&&(Dn=hn(k,P,L));let ps=!1,_n=!1,sr=!1,ye=Dn.getUniforms(),Yn=Ot.uniforms;if(mt.useProgram(Dn.program)&&(ps=!0,_n=!0,sr=!0),k.id!==S&&(S=k.id,_n=!0),ps||y!==M){mt.buffers.depth.getReversed()?(lt.copy(M.projectionMatrix),Wf(lt),Xf(lt),ye.setValue(A,"projectionMatrix",lt)):ye.setValue(A,"projectionMatrix",M.projectionMatrix),ye.setValue(A,"viewMatrix",M.matrixWorldInverse);let bi=ye.map.cameraPosition;bi!==void 0&&bi.setValue(A,Nt.setFromMatrixPosition(M.matrixWorld)),Tt.logarithmicDepthBuffer&&ye.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ye.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,_n=!0,sr=!0)}if(L.isSkinnedMesh){ye.setOptional(A,L,"bindMatrix"),ye.setOptional(A,L,"bindMatrixInverse");let An=L.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),ye.setValue(A,"boneTexture",An.boneTexture,E))}L.isBatchedMesh&&(ye.setOptional(A,L,"batchingTexture"),ye.setValue(A,"batchingTexture",L._matricesTexture,E),ye.setOptional(A,L,"batchingIdTexture"),ye.setValue(A,"batchingIdTexture",L._indirectTexture,E),ye.setOptional(A,L,"batchingColorTexture"),L._colorsTexture!==null&&ye.setValue(A,"batchingColorTexture",L._colorsTexture,E));let rr=B.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&Vt.update(L,B,Dn),(_n||Ot.receiveShadow!==L.receiveShadow)&&(Ot.receiveShadow=L.receiveShadow,ye.setValue(A,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Yn.envMap.value=Pt,Yn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(Yn.envMapIntensity.value=P.environmentIntensity),_n&&(ye.setValue(A,"toneMappingExposure",v.toneMappingExposure),Ot.needsLights&&ti(Yn,sr),Q&&k.fog===!0&&yt.refreshFogUniforms(Yn,Q),yt.refreshMaterialUniforms(Yn,k,J,V,p.state.transmissionRenderTarget[M.id]),Fs.upload(A,Mi(Ot),Yn,E)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Fs.upload(A,Mi(Ot),Yn,E),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ye.setValue(A,"center",L.center),ye.setValue(A,"modelViewMatrix",L.modelViewMatrix),ye.setValue(A,"normalMatrix",L.normalMatrix),ye.setValue(A,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let An=k.uniformsGroups;for(let bi=0,Si=An.length;bi<Si;bi++){let xh=An[bi];w.update(xh,Dn),w.bind(xh,Dn)}}return Dn}function ti(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function jr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(M,P,B){St.get(M.texture).__webglTexture=P,St.get(M.depthTexture).__webglTexture=B;let k=St.get(M);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,P){let B=St.get(M);B.__webglFramebuffer=P,B.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,B=0){N=M,C=P,R=B;let k=!0,L=null,Q=!1,it=!1;if(M){let Pt=St.get(M);if(Pt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(Pt.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(Pt.__hasExternalTextures)E.rebindTextures(M,St.get(M.texture).__webglTexture,St.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Lt=M.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&St.has(Lt)&&(M.width!==Lt.image.width||M.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Bt=M.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(it=!0);let Ht=St.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ht[P])?L=Ht[P][B]:L=Ht[P],Q=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?L=St.get(M).__webglMultisampledFramebuffer:Array.isArray(Ht)?L=Ht[B]:L=Ht,I.copy(M.viewport),Y.copy(M.scissor),G=M.scissorTest}else I.copy(ut).multiplyScalar(J).floor(),Y.copy(Xt).multiplyScalar(J).floor(),G=$t;if(mt.bindFramebuffer(A.FRAMEBUFFER,L)&&k&&mt.drawBuffers(M,L),mt.viewport(I),mt.scissor(Y),mt.setScissorTest(G),Q){let Pt=St.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+P,Pt.__webglTexture,B)}else if(it){let Pt=St.get(M.texture),Bt=P||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pt.__webglTexture,B||0,Bt)}S=-1},this.readRenderTargetPixels=function(M,P,B,k,L,Q,it){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&it!==void 0&&(At=At[it]),At){mt.bindFramebuffer(A.FRAMEBUFFER,At);try{let Pt=M.texture,Bt=Pt.format,Ht=Pt.type;if(!Tt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-k&&B>=0&&B<=M.height-L&&A.readPixels(P,B,k,L,H.convert(Bt),H.convert(Ht),Q)}finally{let Pt=N!==null?St.get(N).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(M,P,B,k,L,Q,it){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=St.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&it!==void 0&&(At=At[it]),At){let Pt=M.texture,Bt=Pt.format,Ht=Pt.type;if(!Tt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=M.width-k&&B>=0&&B<=M.height-L){mt.bindFramebuffer(A.FRAMEBUFFER,At);let Lt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.bufferData(A.PIXEL_PACK_BUFFER,Q.byteLength,A.STREAM_READ),A.readPixels(P,B,k,L,H.convert(Bt),H.convert(Ht),0);let ne=N!==null?St.get(N).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,ne);let me=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Gf(A,me,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Lt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Q),A.deleteBuffer(Lt),A.deleteSync(me),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,P=null,B=0){M.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,M=arguments[1]);let k=Math.pow(2,-B),L=Math.floor(M.image.width*k),Q=Math.floor(M.image.height*k),it=P!==null?P.x:0,At=P!==null?P.y:0;E.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,it,At,L,Q),mt.unbindTexture()},this.copyTextureToTexture=function(M,P,B=null,k=null,L=0){M.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1],P=arguments[2],L=arguments[3]||0,B=null);let Q,it,At,Pt,Bt,Ht,Lt,ne,me,ge=M.isCompressedTexture?M.mipmaps[L]:M.image;B!==null?(Q=B.max.x-B.min.x,it=B.max.y-B.min.y,At=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,Bt=B.min.y,Ht=B.isBox3?B.min.z:0):(Q=ge.width,it=ge.height,At=ge.depth||1,Pt=0,Bt=0,Ht=0),k!==null?(Lt=k.x,ne=k.y,me=k.z):(Lt=0,ne=0,me=0);let ke=H.convert(P.format),ue=H.convert(P.type),Ot;P.isData3DTexture?(E.setTexture3D(P,0),Ot=A.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(E.setTexture2DArray(P,0),Ot=A.TEXTURE_2D_ARRAY):(E.setTexture2D(P,0),Ot=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,P.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,P.unpackAlignment);let ei=A.getParameter(A.UNPACK_ROW_LENGTH),de=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Dn=A.getParameter(A.UNPACK_SKIP_PIXELS),ps=A.getParameter(A.UNPACK_SKIP_ROWS),_n=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ge.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ge.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Pt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Bt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ht);let sr=M.isDataArrayTexture||M.isData3DTexture,ye=P.isDataArrayTexture||P.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Yn=St.get(M),rr=St.get(P),An=St.get(Yn.__renderTarget),bi=St.get(rr.__renderTarget);mt.bindFramebuffer(A.READ_FRAMEBUFFER,An.__webglFramebuffer),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Si=0;Si<At;Si++)sr&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(M).__webglTexture,L,Ht+Si),M.isDepthTexture?(ye&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(P).__webglTexture,L,me+Si),A.blitFramebuffer(Pt,Bt,Q,it,Lt,ne,Q,it,A.DEPTH_BUFFER_BIT,A.NEAREST)):ye?A.copyTexSubImage3D(Ot,L,Lt,ne,me+Si,Pt,Bt,Q,it):A.copyTexSubImage2D(Ot,L,Lt,ne,me+Si,Pt,Bt,Q,it);mt.bindFramebuffer(A.READ_FRAMEBUFFER,null),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ye?M.isDataTexture||M.isData3DTexture?A.texSubImage3D(Ot,L,Lt,ne,me,Q,it,At,ke,ue,ge.data):P.isCompressedArrayTexture?A.compressedTexSubImage3D(Ot,L,Lt,ne,me,Q,it,At,ke,ge.data):A.texSubImage3D(Ot,L,Lt,ne,me,Q,it,At,ke,ue,ge):M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,L,Lt,ne,Q,it,ke,ue,ge.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,L,Lt,ne,ge.width,ge.height,ke,ge.data):A.texSubImage2D(A.TEXTURE_2D,L,Lt,ne,Q,it,ke,ue,ge);A.pixelStorei(A.UNPACK_ROW_LENGTH,ei),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,de),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Dn),A.pixelStorei(A.UNPACK_SKIP_ROWS,ps),A.pixelStorei(A.UNPACK_SKIP_IMAGES,_n),L===0&&P.generateMipmaps&&A.generateMipmap(Ot),mt.unbindTexture()},this.copyTextureToTexture3D=function(M,P,B=null,k=null,L=0){return M.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,k=arguments[1]||null,M=arguments[2],P=arguments[3],L=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,P,B,k,L)},this.initRenderTarget=function(M){St.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),mt.unbindTexture()},this.resetState=function(){C=0,R=0,N=null,mt.reset(),K.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ws=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var yl=class extends un{constructor(t=null,e=1,i=1,s,r,o,a,c,l=yn,h=yn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new pe,yu=new pe,bo=[],Mu=new dn,z_=new pe,hr=new Me,ur=new ns,qo=class extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,z_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),Mu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),ur.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),yu.multiplyMatrices(i,Rs),hr.matrixWorld=yu,hr.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){let c=bo[o];c.instanceId=r,c.object=this,e.push(c)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yl(new Float32Array(s*this.count),s,this.count,ql,Jn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Yo=class extends un{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,c=new pe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ml=class extends Tr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var So=new F,mc=new Ql,gc=new Ql,_c=new Ql,Er=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(So.subVectors(s[0],s[1]).add(s[0]),l=So);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(So.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=So),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),mc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),gc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),_c.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),_c.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(mc.calc(c),gc.calc(c),_c.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function k_(n,t){let e=1-n;return e*e*t}function V_(n,t){return 2*(1-n)*n*t}function H_(n,t){return n*n*t}function _r(n,t,e,i){return k_(n,t)+V_(n,e)+H_(n,i)}function G_(n,t){let e=1-n;return e*e*e*t}function W_(n,t){let e=1-n;return 3*e*e*n*t}function X_(n,t){return 3*(1-n)*n*n*t}function q_(n,t){return n*n*n*t}function xr(n,t,e,i,s){return G_(n,t)+W_(n,e)+X_(n,i)+q_(n,s)}var $o=class extends Rn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bl=class extends Rn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xr(t,s.x,r.x,o.x,a.x),xr(t,s.y,r.y,o.y,a.y),xr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Rn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Rn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Rn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Rn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(_r(t,s.x,r.x,o.x),_r(t,s.y,r.y,o.y),_r(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(bu(a,c.x,l.x,h.x,u.x),bu(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:Er,CubicBezierCurve:$o,CubicBezierCurve3:bl,EllipseCurve:Tr,LineCurve:Zo,LineCurve3:Sl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:Qo}),wl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jo[s.type]().fromJSON(s))}return this}},wn=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jo(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new $o(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Tr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xs=class n extends Te{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new F,d=new pt,f=new F,g=new F,_=new F,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let T=0;T<=e;T++){let b=i+T*h*s,v=Math.sin(b),O=Math.cos(b);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*O,o.push(u.x,u.y,u.z),d.x=T/e,d.y=C/(t.length-1),a.push(d.x,d.y);let R=c[3*C+0]*v,N=c[3*C+1],S=c[3*C+0]*O;l.push(R,N,S)}}for(let T=0;T<e;T++)for(let b=0;b<t.length-1;b++){let v=b+T*t.length,O=v,C=v+t.length,R=v+t.length+1,N=v+1;r.push(O,C,N),r.push(R,N,C)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ta=class n extends Xs{constructor(t=1,e=1,i=4,s=8){let r=new wn;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},ea=class n extends Te{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oi=class n extends Te{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=i/2,p=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function T(){let v=new F,O=new F,C=0,R=(e-t)/i;for(let N=0;N<=r;N++){let S=[],y=N/r,I=y*(e-t)+t;for(let Y=0;Y<=s;Y++){let G=Y/s,$=G*c+a,j=Math.sin($),Z=Math.cos($);O.x=I*j,O.y=-y*i+m,O.z=I*Z,u.push(O.x,O.y,O.z),v.set(j,R,Z).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-y),S.push(g++)}_.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){let y=_[S][N],I=_[S+1][N],Y=_[S+1][N+1],G=_[S][N+1];(t>0||S!==0)&&(h.push(y,I,G),C+=3),(e>0||S!==r-1)&&(h.push(I,Y,G),C+=3)}l.addGroup(p,C,0),p+=C}function b(v){let O=g,C=new pt,R=new F,N=0,S=v===!0?t:e,y=v===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let I=g;for(let Y=0;Y<=s;Y++){let $=Y/s*c+a,j=Math.cos($),Z=Math.sin($);R.x=S*Z,R.y=m*y,R.z=S*j,u.push(R.x,R.y,R.z),d.push(0,y,0),C.x=j*.5+.5,C.y=Z*.5*y+.5,f.push(C.x,C.y),g++}for(let Y=0;Y<s;Y++){let G=O+Y,$=I+Y;v===!0?h.push($,$+1,G):h.push($+1,$,G),N+=3}l.addGroup(p,N,v===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ae=class extends wn{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new wn().fromJSON(s))}return this}},Y_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ju(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(i&&(r=Q_(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Ar(r,o,e,a,c,f,0),o}};function ju(n,t,e,i,s){let r,o;if(s===lx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Su(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Su(r,n[r],n[r+1],o);return o&&pa(o,o.next)&&(Rr(o),o=o.next),o}function is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(pa(e,e.next)||we(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ix(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Z_(n,i,s,r):$_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Rr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=J_(is(n),t,e),Ar(n,t,e,i,s,r,2)):o===2&&K_(n,t,e,i,s,r):Ar(is(n),t,e,i,s,r,1);break}}}function $_(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ls(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Z_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Tl(f,g,t,e,i),T=Tl(_,m,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=T;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ls(a,h,c,u,l,d,b.x,b.y)&&we(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ls(a,h,c,u,l,d,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ls(a,h,c,u,l,d,b.x,b.y)&&we(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=T;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ls(a,h,c,u,l,d,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function J_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!pa(s,r)&&td(s,i,i.next,r)&&Cr(s,r)&&Cr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return is(i)}function K_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ox(o,a)){let c=ed(o,a);o=is(o,o.next),c=is(c,c.next),Ar(o,t,e,i,s,r,0),Ar(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Q_(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ju(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(rx(l));for(s.sort(j_),r=0;r<s.length;r++)e=tx(s[r],e);return e}function j_(n,t){return n.x-t.x}function tx(n,t){let e=ex(n,t);if(!e)return t;let i=ed(e,n);return is(i,i.next),is(e,e.next)}function ex(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ls(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Cr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&nx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function nx(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function ix(n,t,e,i){let s=n;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sx(s)}function sx(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ls(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ox(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ax(n,t)&&(Cr(n,t)&&Cr(t,n)&&cx(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||pa(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function pa(n,t){return n.x===t.x&&n.y===t.y}function td(n,t,e,i){let s=To(we(n,t,e)),r=To(we(n,t,i)),o=To(we(e,i,n)),a=To(we(e,i,t));return!!(s!==r&&o!==a||s===0&&wo(n,e,t)||r===0&&wo(n,i,t)||o===0&&wo(e,n,i)||a===0&&wo(e,t,i))}function wo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function To(n){return n>0?1:n<0?-1:0}function ax(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&td(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Cr(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function cx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ed(n,t){let e=new El(n.i,n.x,n.y),i=new El(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Su(n,t,e,i){let s=new El(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function El(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function lx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Di=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wu(t),Tu(i,t);let o=t.length;e.forEach(wu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Tu(i,e[c]);let a=Y_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var na=class n extends Te{constructor(t=new Ae([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:hx,b,v=!1,O,C,R,N;p&&(b=p.getSpacedPoints(h),v=!0,d=!1,O=p.computeFrenetFrames(h,!1),C=new F,R=new F,N=new F),d||(m=0,f=0,g=0,_=0);let S=a.extractPoints(l),y=S.shape,I=S.holes;if(!Di.isClockWise(y)){y=y.reverse();for(let st=0,dt=I.length;st<dt;st++){let A=I[st];Di.isClockWise(A)&&(I[st]=A.reverse())}}let G=Di.triangulateShape(y,I),$=y;for(let st=0,dt=I.length;st<dt;st++){let A=I[st];y=y.concat(A)}function j(st,dt,A){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(dt,A)}let Z=y.length,V=G.length;function J(st,dt,A){let vt,at,Tt,mt=st.x-dt.x,Wt=st.y-dt.y,St=A.x-st.x,E=A.y-st.y,x=mt*mt+Wt*Wt,X=mt*E-Wt*St;if(Math.abs(X)>Number.EPSILON){let tt=Math.sqrt(x),rt=Math.sqrt(St*St+E*E),nt=dt.x-Wt/tt,Dt=dt.y+mt/tt,yt=A.x-E/rt,Et=A.y+St/rt,te=((yt-nt)*E-(Et-Dt)*St)/(mt*E-Wt*St);vt=nt+mt*te-st.x,at=Dt+Wt*te-st.y;let ot=vt*vt+at*at;if(ot<=2)return new pt(vt,at);Tt=Math.sqrt(ot/2)}else{let tt=!1;mt>Number.EPSILON?St>Number.EPSILON&&(tt=!0):mt<-Number.EPSILON?St<-Number.EPSILON&&(tt=!0):Math.sign(Wt)===Math.sign(E)&&(tt=!0),tt?(vt=-Wt,at=mt,Tt=Math.sqrt(x)):(vt=mt,at=Wt,Tt=Math.sqrt(x/2))}return new pt(vt/Tt,at/Tt)}let gt=[];for(let st=0,dt=$.length,A=dt-1,vt=st+1;st<dt;st++,A++,vt++)A===dt&&(A=0),vt===dt&&(vt=0),gt[st]=J($[st],$[A],$[vt]);let xt=[],ut,Xt=gt.concat();for(let st=0,dt=I.length;st<dt;st++){let A=I[st];ut=[];for(let vt=0,at=A.length,Tt=at-1,mt=vt+1;vt<at;vt++,Tt++,mt++)Tt===at&&(Tt=0),mt===at&&(mt=0),ut[vt]=J(A[vt],A[Tt],A[mt]);xt.push(ut),Xt=Xt.concat(ut)}for(let st=0;st<m;st++){let dt=st/m,A=f*Math.cos(dt*Math.PI/2),vt=g*Math.sin(dt*Math.PI/2)+_;for(let at=0,Tt=$.length;at<Tt;at++){let mt=j($[at],gt[at],vt);lt(mt.x,mt.y,-A)}for(let at=0,Tt=I.length;at<Tt;at++){let mt=I[at];ut=xt[at];for(let Wt=0,St=mt.length;Wt<St;Wt++){let E=j(mt[Wt],ut[Wt],vt);lt(E.x,E.y,-A)}}}let $t=g+_;for(let st=0;st<Z;st++){let dt=d?j(y[st],Xt[st],$t):y[st];v?(R.copy(O.normals[0]).multiplyScalar(dt.x),C.copy(O.binormals[0]).multiplyScalar(dt.y),N.copy(b[0]).add(R).add(C),lt(N.x,N.y,N.z)):lt(dt.x,dt.y,0)}for(let st=1;st<=h;st++)for(let dt=0;dt<Z;dt++){let A=d?j(y[dt],Xt[dt],$t):y[dt];v?(R.copy(O.normals[st]).multiplyScalar(A.x),C.copy(O.binormals[st]).multiplyScalar(A.y),N.copy(b[st]).add(R).add(C),lt(N.x,N.y,N.z)):lt(A.x,A.y,u/h*st)}for(let st=m-1;st>=0;st--){let dt=st/m,A=f*Math.cos(dt*Math.PI/2),vt=g*Math.sin(dt*Math.PI/2)+_;for(let at=0,Tt=$.length;at<Tt;at++){let mt=j($[at],gt[at],vt);lt(mt.x,mt.y,u+A)}for(let at=0,Tt=I.length;at<Tt;at++){let mt=I[at];ut=xt[at];for(let Wt=0,St=mt.length;Wt<St;Wt++){let E=j(mt[Wt],ut[Wt],vt);v?lt(E.x,E.y+b[h-1].y,b[h-1].x+A):lt(E.x,E.y,u+A)}}}et(),ht();function et(){let st=s.length/3;if(d){let dt=0,A=Z*dt;for(let vt=0;vt<V;vt++){let at=G[vt];Ft(at[2]+A,at[1]+A,at[0]+A)}dt=h+m*2,A=Z*dt;for(let vt=0;vt<V;vt++){let at=G[vt];Ft(at[0]+A,at[1]+A,at[2]+A)}}else{for(let dt=0;dt<V;dt++){let A=G[dt];Ft(A[2],A[1],A[0])}for(let dt=0;dt<V;dt++){let A=G[dt];Ft(A[0]+Z*h,A[1]+Z*h,A[2]+Z*h)}}i.addGroup(st,s.length/3-st,0)}function ht(){let st=s.length/3,dt=0;_t($,dt),dt+=$.length;for(let A=0,vt=I.length;A<vt;A++){let at=I[A];_t(at,dt),dt+=at.length}i.addGroup(st,s.length/3-st,1)}function _t(st,dt){let A=st.length;for(;--A>=0;){let vt=A,at=A-1;at<0&&(at=st.length-1);for(let Tt=0,mt=h+m*2;Tt<mt;Tt++){let Wt=Z*Tt,St=Z*(Tt+1),E=dt+vt+Wt,x=dt+at+Wt,X=dt+at+St,tt=dt+vt+St;Nt(E,x,X,tt)}}}function lt(st,dt,A){c.push(st),c.push(dt),c.push(A)}function Ft(st,dt,A){bt(st),bt(dt),bt(A);let vt=s.length/3,at=T.generateTopUV(i,s,vt-3,vt-2,vt-1);jt(at[0]),jt(at[1]),jt(at[2])}function Nt(st,dt,A,vt){bt(st),bt(dt),bt(vt),bt(dt),bt(A),bt(vt);let at=s.length/3,Tt=T.generateSideWallUV(i,s,at-6,at-3,at-2,at-1);jt(Tt[0]),jt(Tt[1]),jt(Tt[3]),jt(Tt[1]),jt(Tt[2]),jt(Tt[3])}function bt(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function jt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ux(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jo[s.type]().fromJSON(s)),new n(i,t.options)}},hx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(d,1-g),new pt(_,1-p)]:[new pt(a,1-c),new pt(h,1-u),new pt(f,1-g),new pt(m,1-p)]}};function ux(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class n extends Te{constructor(t=new Ae([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let T=g[m];Di.isClockWise(T)===!0&&(g[m]=T.reverse())}let _=Di.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let T=g[m];f=f.concat(T)}for(let m=0,p=f.length;m<p;m++){let T=f[m];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let m=0,p=_.length;m<p;m++){let T=_[m],b=T[0]+u,v=T[1]+u,O=T[2]+u;i.push(b,v,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function dx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var sa=class n extends Te{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new F,d=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let T=[],b=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let O=0;O<=e;O++){let C=O/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+v,1-b),T.push(l++)}h.push(T)}for(let p=0;p<i;p++)for(let T=0;T<e;T++){let b=h[p][T+1],v=h[p][T],O=h[p+1][T],C=h[p+1][T+1];(p!==0||o>0)&&f.push(b,v,C),(p!==i-1||c<Math.PI)&&f.push(v,O,C)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ra=class n extends Te{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new F,u=new F,d=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;o.push(_,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oa=class n extends Te{constructor(t=new Ko(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new pt,h=new F,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(f,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),T(),p()}function m(b){h=t.getPointAt(b/e,h);let v=o.normals[b],O=o.binormals[b];for(let C=0;C<=s;C++){let R=C/s*Math.PI*2,N=Math.sin(R),S=-Math.cos(R);c.x=S*v.x+N*O.x,c.y=S*v.y+N*O.y,c.z=S*v.z+N*O.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let O=(s+1)*(b-1)+(v-1),C=(s+1)*b+(v-1),R=(s+1)*b+v,N=(s+1)*(b-1)+v;g.push(O,C,N),g.push(C,R,N)}}function T(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var aa=class extends Fi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var pi=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ir=class extends pi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Eo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=t,a=2*e-i;break;case Th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,c=2*i-e;break;case Th:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,T=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+T*o[l+O]+b*o[c+O]+v*o[u+O];return r}},Cl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Rl=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&fx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=il;var ss=class extends Bn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Lo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Bn{};Il.prototype.ValueTypeName="color";var Pl=class extends Bn{};Pl.prototype.ValueTypeName="number";var Ll=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ge.slerpFlat(r,0,o,l-a,o,l,c);return r}},ca=class extends Bn{InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Bn{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Lo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends Bn{};Dl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},px=new Ul,Nl=class{constructor(t){this.manager=t!==void 0?t:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fl=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var xc=new pe,Eu=new F,Au=new F,Ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bl=class extends Ol{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},la=class extends Fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jl="\\[\\]\\.:\\/",mx=new RegExp("["+jl+"]","g"),th="[^"+jl+"]",gx="[^"+jl.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",th),xx=/(WCOD+)?/.source.replace("WCOD",gx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Mx=new RegExp("^"+_x+xx+vx+yx+"$"),bx=["material","materials","bones","map"],zl=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=Mx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=zl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var Cu=new pe,ha=class{constructor(t,e,i=0,s=1/0){this.ray=new Oo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cu),this}intersectObject(t,e=!0,i=[]){return kl(t,this,i,e),i.sort(Ru),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kl(t[s],this,i,e);return i.sort(Ru),i}};function Ru(n,t){return n.distance-t.distance}function kl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function as(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Te,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=nd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function nd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Re(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Kt=Math.PI*2,Bi=(n,t)=>new pt(n,t),Ie=(n=0,t=0,e=0)=>new F(n,t,e),on="Sofia Sans Extra Condensed";function nh(n,t){let e=new Ws,i=(a,c,l,h,u,d,f="#ffffff",g=.5)=>{let _=new Me(new fi(a,c),new Sn({side:He,transparent:!0,depthWrite:!1,uniforms:{c:{value:new zt(f).multiplyScalar(d)},s:{value:g}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform vec3 c;uniform float s;void main(){vec2 d=min(u,1.-u)*2.;float a=smoothstep(0.,s,d.x)*smoothstep(0.,s,d.y);gl_FragColor=vec4(c,a);}"}));_.position.set(l,h,u),_.lookAt(0,0,0),e.add(_)},s=(a,c,l)=>e.add(new Me(new sa(60,48,32),new Sn({side:$e,uniforms:{a:{value:new zt(a)},b:{value:new zt(c)},c:{value:new zt(l)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,c;void main(){gl_FragColor=vec4(p.y<0.?mix(b,a,-p.y):mix(b,c,p.y),1.);}"})));t?(s("#0b0f15","#28303a","#4b5661"),i(44,22,-8,32,26,6.5,"#fff6e8",.8),i(9,46,-36,4,12,6,"#e3ecff",.8),i(7,42,36,-2,10,5.2,"#ffe9cc",.8),i(38,30,10,12,42,3,"#ffffff",1),i(40,7,0,-34,14,2,"#a9c0ff",.8),i(30,26,8,20,-34,4.6,"#fff6e8",.8),i(9,44,-30,-4,-24,4.4,"#e3ecff",.8),i(50,5,0,-7,40,.02,"#05070a",.4),i(5,50,-14,0,38,.02,"#05070a",.5)):(s("#5a636d","#8d98a3","#c3ccd3"),i(30,18,-8,28,20,3.4,"#ffffff",.6),i(9,44,-36,4,12,3.6,"#eaf2ff",.7),i(6,40,36,0,14,3.2,"#fff1dc",.7),i(40,6,0,-32,18,1.8,"#ffffff",.8),i(20,20,12,8,42,1.5,"#ffffff",.9),i(24,30,10,14,-36,3.2,"#ffffff",.7),i(14,30,-28,-8,-30,3,"#eaf2ff",.7),i(52,14,0,6,-44,.01,"#000000",.3),i(12,60,22,0,30,.02,"#0a0d12",.3),i(60,9,0,-14,38,.02,"#0a0d12",.3));let r=new Gs(n),o=r.fromScene(e,.008).texture;return r.dispose(),o}var Zs=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d",{willReadFrequently:!1})]},mi=(n,t={})=>{let e=new Yo(n);return e.anisotropy=8,Object.assign(e,t),e};function Lr(n,t){let[e,i]=Zs(n),s=i.createImageData(n,n);for(let r=0,o=0;r<n;r++)for(let a=0;a<n;a++,o+=4){let c=t(a/n,r/n);s.data[o]=c[0],s.data[o+1]=c[1],s.data[o+2]=c[2],s.data[o+3]=255}return i.putImageData(s,0,0),e}var ma=(n,t)=>[128+n*127,128+t*127,127+128*Math.sqrt(Math.max(0,1-n*n-t*t))],ih=(n,t)=>(n.wrapS=n.wrapT=vr,n.repeat.set(t,t),n),Sx=n=>ih(mi(Lr(n,(t,e)=>{let i=t*5%1;return ma((i-.5)*.36+Math.sin(e*900+t*40)*.016,0)})),.085),wx=n=>ih(mi(Lr(n,(t,e)=>{let s=null;for(let l=Math.floor(e*8)-1;l<=Math.floor(e*8)+1;l++)for(let h=Math.floor(t*8)-1;h<=Math.floor(t*8)+1;h++){let u=t*8-h-.5,d=e*8-l-.5,f=Math.hypot(u,d);f<.74&&(s=[u,d,f])}if(!s)return ma(0,0);let[r,o,a]=s,c=Math.sin(a*90)*.1;return ma(r*.08+r/(a+.01)*c*.8,-(o*.08+o/(a+.01)*c*.8))})),.085),id=n=>{let t=mi(Lr(256,(e,i)=>{let s=e-.5,r=.5-i,o=Math.hypot(s,r)||1,a=n==="sun"?[-r/o,s/o]:[s/o,r/o];return[128+a[0]*127,128+a[1]*127,255]}));return t.repeat.set(1/44,1/44),t.offset.set(.5,.5),t},Tx=n=>{let t=i=>{let s=Math.sin(i*91.7)*4375.85;return s-Math.floor(s)},e=mi(Lr(1024,(i,s)=>{let r=i-.5,o=.5-s,a=Math.floor(n==="sun"?(Math.atan2(o,r)/Kt+.5)*1400:Math.hypot(r,o)*1500);return[255,150+t(a)*80,255]}));return e.repeat.set(1/44,1/44),e.offset.set(.5,.5),e};function Ex(n){let[t,e]=Zs(n);e.fillStyle="#808080",e.fillRect(0,0,n,n);let i=7,s=()=>(i=i*16807%2147483647)/2147483647;for(let a=0;a<n*14;a++){let c=1+s()*n/130;e.fillStyle=`rgba(${s()<.5?"20,20,20":"235,235,235"},${.05+s()*.1})`;let l=s()*n,h=s()*n;for(let u of[0,n,-n])e.beginPath(),e.ellipse(l+u,h,c*1.5,c,s()*3,0,7),e.fill()}let r=e.getImageData(0,0,n,n).data,o=(a,c)=>r[((c+n)%n*n+(a+n)%n)*4];return ih(mi(Lr(n,(a,c)=>{let l=Math.round(a*n),h=Math.round(c*n);return ma((o(l-1,h)-o(l+1,h))/95,(o(l,h+1)-o(l,h-1))/95)})),1)}function sd(n){let t=n?256:512,e=a=>new pi({metalness:1,side:He,...a}),i=a=>new Ir({metalness:1,side:He,...a}),s={anisotropy:.75,anisotropyMap:id("ring")},r={anisotropy:.85,anisotropyMap:id("sun")},o={roughnessMap:Tx("ring")};return{steel:e({color:"#dfe2e4",roughness:.1}),satin:e({color:"#b9bec3",roughness:.3}),circ:i({color:"#c2c6ca",roughness:.42,...s,...o}),brass:i({color:"#d8a24a",roughness:.4,...s,...o}),brassP:e({color:"#e0ad58",roughness:.16}),gold:e({color:"#e9b469",roughness:.14}),bridge:e({color:"#c3c6ca",roughness:.33,metalness:.8,normalMap:Sx(t)}),plate:e({color:"#a7acb4",roughness:.36,metalness:.8,normalMap:wx(t)}),dial:i({color:"#ffffff",metalness:.55,roughness:.46,...r}),sub:i({color:"#ffffff",metalness:.5,roughness:.45,...s}),blue:e({color:"#2347c4",roughness:.24,metalness:.9}),ruby:i({color:"#d1063a",metalness:0,roughness:.05,clearcoat:1,emissive:"#6b0018",emissiveIntensity:.55}),spring:e({color:"#aeb6c4",roughness:.22}),dark:e({color:"#16181c",roughness:.6,metalness:.3}),rubber:e({color:"#15171a",roughness:.72,metalness:0}),leather:e({color:"#6a3318",roughness:.62,metalness:0,normalMap:Ex(t),normalScale:Bi(.7,.7)}),lining:e({color:"#b98d62",roughness:.85,metalness:0}),thread:e({color:"#e8d9bd",roughness:.8,metalness:0}),glass:new Ir({color:"#ffffff",roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.5,depthWrite:!1})}}var he=(n,t,e=.04,i=1,s=20)=>new na(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:i,curveSegments:s}),Dr=n=>{let t=new Ae;return t.absarc(0,0,n,0,Kt),t},Pe=(n,t,e,i)=>{let s=new wn;return s.absarc(t,e,i,0,Kt,!0),n.holes.push(s),n},an=(n,t,e=28,i=n)=>new Oi(n,i,t,e).rotateX(Math.PI/2),zn=(n,t,e=128,i=14)=>new ra(n,t,i,e),fe=(n,t=128,e)=>(e?new Xs(n.map(i=>Bi(...i)),t):as(n.slice(1).map((i,s)=>new Xs([Bi(...n[s]),Bi(...i)],t)))).rotateX(Math.PI/2);function rd(n,t,e=0,i=0){let s=Math.cos(t),r=Math.sin(t),o=h=>Bi(h.x*s-h.y*r+e,h.x*r+h.y*s+i),a=n.extractPoints(28),c=a.shape.filter((h,u,d)=>h.distanceTo(d[(u+1)%d.length])>.004),l=new Ae(c.map(o));return l.holes=a.holes.map(h=>new wn(h.map(o))),l}function In(n,t,e,i,s){let r=n*t/2,o=Kt/n,a=[],c=[[-.5,r-1.25*t],[-.3,r-1.15*t],[-.25,r-.5*t],[-.22,r+.1*t],[-.15,r+.65*t],[-.05,r+.97*t],[.05,r+.97*t],[.15,r+.65*t],[.22,r+.1*t],[.25,r-.5*t],[.3,r-1.15*t]];for(let d=0;d<n;d++)for(let[f,g]of c)a.push(Bi(Math.cos((d+f)*o)*g,Math.sin((d+f)*o)*g));let l=new Ae(a);if(!e)return l;let h=r-1.25*t-s,u=.24;for(let d=0;d<e;d++){let f=d/e*Kt,g=f+Kt/e,_=new wn,m=u/i*1.5,p=u/h;_.absarc(0,0,h,f+p,g-p,!1),_.absarc(0,0,i,g-m,f+m,!0),_.closePath(),l.holes.push(_)}return l}function ga(n,t,e,i,s=40){let r=[];for(let a of[-1,1]){let c=[],l=[];for(let u=0;u<=s;u++){let d=u/s,f=e+(n-e)*d,g=Math.max(.012,t(d));if(c.push(0,f,i*Math.min(1,.35+g*1.4),a*g,f,0),u<s){let _=u*2;a>0?l.push(_,_+1,_+2,_+1,_+3,_+2):l.push(_,_+2,_+1,_+1,_+2,_+3)}}let h=new Te;h.setAttribute("position",new Qt(c,3)),h.setAttribute("uv",new Qt(new Float32Array(c.length/3*2),2)),h.setIndex(l),h.computeVertexNormals(),r.push(h)}let o=new Ae;for(let a=0;a<=s;a++){let c=a/s;o[a?"lineTo":"moveTo"](-Math.max(.012,t(c)),e+(n-e)*c)}for(let a=s;a>=0;a--){let c=a/s;o.lineTo(Math.max(.012,t(c)),e+(n-e)*c)}return r.push(new ia(o)),as(r)}function sh(n,t){let e=new Te,i=new Float32Array(n*24),s=new Float32Array(n*24),r=[];for(let o=0;o<n-1;o++)for(let a=0;a<4;a++){let c=o*8+a*2,l=c+8;r.push(c,c+1,l,c+1,l+1,l)}return e.setAttribute("position",new Re(i,3)),e.setAttribute("normal",new Re(s,3)),e.setAttribute("uv",new Re(new Float32Array(n*16),2)),e.setIndex(r),{g:e,set(o,a){let c=0;for(let l=0;l<n;l++){let[h,u]=o(l/(n-1)),d=Math.cos(u),f=Math.sin(u),g=[h+t,a[0]],_=[h+t,a[1]],m=[h-t,a[1]],p=[h-t,a[0]];for(let[T,b,v,O]of[[g,_,1,0],[_,m,0,1],[m,p,-1,0],[p,g,0,-1]])for(let C of[T,b])i[c]=d*C[0],i[c+1]=f*C[0],i[c+2]=C[1],s[c]=d*v,s[c+1]=f*v,s[c+2]=O,c+=3}e.attributes.position.needsUpdate=e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()}}}function Js(n,t,e,i="#c98f35",s=40){let[r,o]=Zs(Math.round(n*s),Math.round(t*s));o.scale(s,s),o.translate(n/2,t/2),o.fillStyle=o.strokeStyle="#fff",o.textAlign="center",o.textBaseline="middle",e(o);let a=new Me(new fi(n,t),new pi({color:i,alphaMap:mi(r),transparent:!0,metalness:.9,roughness:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:He}));return a.userData.flat=!0,a}var be={barrel:[3.6,6.2],center:[0,0],third:[3.874,-4.383],fourth:[0,-7],escape:[-4,-8.2],balance:[-7.6,-4.15]},_a=-8.7;function od(n){let t=sd(n),e=n?88:180,i=[],s={},r=(D,H,K=0,w=0,z=0)=>{let U=new Me(D,H);return U.position.set(K,w,z),U.castShadow=U.receiveShadow=!0,U};function o(D,H,K,w,z,U={}){let W=new ce,ct={id:D,g:W,at:Ie(...H),ax:Ie(...K),o:w,lay:z,back:!1,pcs:[],v:0,extra:0,...U};return i.push(ct),s[D]=ct,ct}function a(D,H,K,w,z=1,U=D.g){let W=new ce;W.add(...[].concat(w)),U.add(W);let ct={name:H,g:W,x:Ie(...K),n:z};return D.pcs.push(ct),ct}let c=D=>{let H=new Ae;return H.absarc(0,0,.78,D?Math.PI+.15:.15,D?Kt-.15:Math.PI-.15),H},l=as([he(c(0),.24,.06,3,16),he(c(1),.24,.06,3,16)].map(D=>D.translate(0,0,.1)).concat([an(.74,.24).toNonIndexed()])),h=zn(.92,.05,40,8),u=[];for(let D=0;D<7;D++)u.push(zn(.33,.05,16,6).translate(0,0,-.25-D*.15));u.push(an(.33,1.25,16).translate(0,0,-.65));let d=as(u.map(D=>D.toNonIndexed()));function f(D,H,K,w=.6,z=1){let U=new ce;return U.position.set(D,H,K),U.rotation.set(Math.PI,0,w),U.scale.setScalar(z),U.add(r(l,t.blue),r(d,t.steel,0,0,-.1)),U}let g=(D,H,K,w=1)=>{let z=r(h,t.steel,D,H,K);return z.scale.setScalar(w),z},_=fe([[.13,.06],[.2,.14],[.42,.17],[.54,.12],[.56,.04],[.56,-.16],[.13,-.16]],40),m=fe([[.56,-.16],[.56,.15],[.62,.19],[.74,.19],[.8,.12],[.8,-.16]],40);function p(D,H,K,w=1){let z=new ce;return z.position.set(D,H,K),z.scale.setScalar(w),z.rotation.x=Math.PI,z.add(r(_,t.ruby),r(m,t.gold)),z}let T=(D,H,K,w=.34)=>r(fe([[0,H],[.085,H],[.1,H+w*.7],[D*.7,H+w],[D,H+w+.08],[D,K-w-.08],[D*.7,K-w],[.1,K-w*.7],[.085,K],[0,K]],24),t.steel);function b(D,H,K,w){let z=o(D,[0,0,0],[0,H*26,0],.02,w,{layRz:Math.PI/2}),U=n?44:80,W=20,ct=new Float32Array((U+1)*W*3),ft=[],It=[],Zt=[],se=H<0,Ut=P=>(16.3-2.6*Math.min(1,P/50))*(se&&P>K-9?Math.sqrt(Math.max(.07,1-((P-K+9)/9)**2)):1),ae=P=>3.3-1.4*Math.min(1,P/40),qt=new Te;for(let P=0;P<=U;P++)for(let B=0;B<W;B++){let k=P/U*K,L=B/W*Kt;if(ft.push(Math.cos(L)*8/13,k/13),P<U){let Q=P*W+B,it=P*W+(B+1)%W,At=Math.sin(L+Math.PI/W)>-.25?It:Zt;H>0?At.push(Q,Q+W,it,it,Q+W,it+W):At.push(Q,it,Q+W,it,it+W,Q+W)}}for(let P of[0,U])for(let B=1;B<W-1;B++)It.push(P*W,P*W+B,P*W+B+1);qt.setAttribute("position",new Re(ct,3)),qt.setAttribute("uv",new Qt(ft,2)),qt.setIndex(It.concat(Zt)),qt.addGroup(0,It.length,0),qt.addGroup(It.length,Zt.length,1);let ln=r(qt,[t.leather,t.lining]),Le=Math.floor((K-8)/2.6),ve=new qo(new ta(.17,1.25,3,6),t.thread,Le*2),je=[[ln,ve]],ee=[];ve.castShadow=!1;let xe=P=>Math.sign(P)*Math.abs(P)**.42,tn=new pe,Ln=new Ge,hn=Ie(1),Mi=P=>{let B=Math.min(U-1e-4,Math.max(0,P/K*U)),k=Math.floor(B),L=B-k,Q=ee[k],it=ee[k+1];return[Q[0]+(it[0]-Q[0])*L,Q[1]+(it[1]-Q[1])*L,Q[2]+(it[2]-Q[2])*L]},qn=(P,B,k)=>(P.userData.r=[B,k],P),re=[];if(z.bend=0,z.bendTo=0,z.shape=P=>{let B=20.1,k=-5.15,L=0;for(let Q=0;Q<=U;Q++){let it=Q/U*K;L=-(it<15?.36*Math.sin(Math.PI*it/15):0)*(1-P)-P*(it/K)**.9*2.7,ee[Q]=[B,k,L];let At=Ut(it)/2,Pt=ae(it)/2,Bt=Math.cos(L),Ht=Math.sin(L);for(let Lt=0;Lt<W;Lt++){let ne=Lt/W*Kt,me=xe(Math.cos(ne))*At,ge=xe(Math.sin(ne))*Pt*(1-.12*Math.abs(Math.cos(ne))),ke=(Q*W+Lt)*3;ct[ke]=me,ct[ke+1]=H*(B-Ht*ge),ct[ke+2]=k+Bt*ge}B+=Bt*K/U,k+=Ht*K/U}qt.attributes.position.needsUpdate=!0,qt.computeVertexNormals(),qt.computeBoundingSphere();for(let Q=0;Q<Le*2;Q++){let it=5+(Q>>1)*2.6,[At,Pt,Bt]=Mi(it),Ht=ae(it)/2*.97;tn.makeRotationFromQuaternion(Ln.setFromAxisAngle(hn,H*Bt)),tn.setPosition((Q%2?1:-1)*(Ut(it)/2-1.5),H*(At-Math.sin(Bt)*Ht),Pt+Math.cos(Bt)*Ht),ve.setMatrixAt(Q,tn)}ve.instanceMatrix.needsUpdate=!0,ve.computeBoundingSphere();for(let Q of re){let[it,At]=Q.userData.r,[Pt,Bt,Ht]=Mi(it);Q.position.set(0,H*(Pt-Math.sin(Ht)*At),Bt+Math.cos(Ht)*At),Q.rotation.x=H*Ht}},se)for(let P=0;P<7;P++){let B=r(v(.85),t.dark);B.castShadow=!1,re.push(qn(B,K-40+P*5,1)),je[0].push(B)}a(z,se?"\u0428\u043A\u0456\u0440\u0430, \u0434\u043E\u0432\u0433\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430":"\u0428\u043A\u0456\u0440\u0430, \u043A\u043E\u0440\u043E\u0442\u043A\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430",[0,0,0],je[0]);let ti=(P,B,k)=>{let L=new Ae,Q=P/2,it=B/2;return L.moveTo(-Q+k,-it),L.lineTo(Q-k,-it),L.quadraticCurveTo(Q,-it,Q,-it+k),L.lineTo(Q,it-k),L.quadraticCurveTo(Q,it,Q-k,it),L.lineTo(-Q+k,it),L.quadraticCurveTo(-Q,it,-Q,it-k),L.lineTo(-Q,-it+k),L.quadraticCurveTo(-Q,-it,-Q+k,-it),L},jr=(P,B,k,L,Q)=>{let it=ti(k,L,.9);return it.holes.push(new wn(ti(P,B,.6).getPoints(6))),he(it,Q,.15,2,8).translate(0,0,-Q/2).rotateX(Math.PI/2)};if(!se){let P=ti(19.5,10,3);P.holes.push(new wn(ti(15.4,6.6,1.2).getPoints(8)));let B=new ce;B.add(r(he(P,.9,.4,5,14),t.steel,0,0,-.6),r(he(ti(1.5,9.4,.6),.5,.25,3),t.steel,0,H*.6,.55)),re.push(qn(B,K-1.5,.1)),a(z,"\u041F\u0440\u044F\u0436\u043A\u0430 \u0437 \u044F\u0437\u0438\u0447\u043A\u043E\u043C",[0,H*13,3],B,2);let k=r(jr(14.6,3.4,17,5.2,4),t.leather),L=r(jr(14.6,3.4,17,5.2,4),t.leather);re.push(qn(k,K-11,.9),qn(L,K-24,.9)),a(z,"\u0414\u0432\u0456 \u043F\u0435\u0442\u0435\u043B\u044C\u043A\u0438",[0,0,12],[k,L],2)}let M=new ce;M.add(r(an(.75,14.6),t.steel),r(an(.42,18.2),t.steel));for(let P of[-1,1])M.add(r(an(.95,.5),t.steel,0,0,P*6.9));return M.rotation.y=Math.PI/2,M.position.set(0,H*21.9,-5.2),a(z,"\u041F\u0440\u0443\u0436\u0438\u043D\u043D\u0430 \u0448\u043F\u0438\u043B\u044C\u043A\u0430",[0,-H*11,0],M),z.shape(0),z}function v(D){return new ea(D,20)}b("strapA",1,58,[[-88,14],[-2,84]]),b("strapB",-1,82,[[-70,0],[0,106]]);let O=o("bezel",[0,0,0],[0,0,60],.1,[[-41,0]]);a(O,"\u0421\u0430\u043F\u0444\u0456\u0440\u043E\u0432\u0435 \u0441\u043A\u043B\u043E",[0,0,15],r(fe([[0,4.7],[5,4.6],[10,4.28],[13.4,3.75],[14.5,3.5],[14.72,3.3],[14.72,2.5],[14.2,2.5],[10,3.3],[0,3.6]],e,!0),t.glass)),a(O,"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447 \u0441\u043A\u043B\u0430",[0,0,7.5],r(zn(14.82,.17,e,10),t.rubber,0,0,2.7)),a(O,"\u0411\u0435\u0437\u0435\u043B\u044C",[0,0,0],[r(fe([[14.95,1.5],[14.9,2.9],[15.05,3.45],[15.3,3.62],[15.7,3.6],[16.5,3.2],[17.9,2.35],[18.35,1.95],[18.4,1.62],[15,1.5]],e),t.steel)]),a(O,"\u0412\u043D\u0443\u0442\u0440\u0456\u0448\u043D\u0454 \u043A\u0456\u043B\u044C\u0446\u0435",[0,0,-7],r(fe([[14.9,2.6],[14.25,1.25],[14.9,1.2],[14.9,2.6]],e),t.satin));let C=o("case",[0,0,0],[0,0,-52],.5,[[41,0]]);{let D=new Ae;D.moveTo(13,.9),D.lineTo(18,.9),D.bezierCurveTo(22,.5,24.6,-3,25,-7.4),D.quadraticCurveTo(24.6,-8.3,23.6,-7.9),D.bezierCurveTo(22.6,-6,20.5,-5.8,18,-5.8),D.lineTo(13,-5.8),Pe(D,21.9,-5.2+.9,.45);let H=he(D,2.7,.3,5,40);H.applyMatrix4(new pe().makeBasis(Ie(0,1,0),Ie(0,0,1),Ie(1,0,0)));let K=[r(fe([[15.1,-7.4],[15.1,1.2],[15.4,1.5],[18.1,1.5],[18.75,1.15],[19.1,.5]],e),t.steel),r(fe([[19.1,.5],[19.1,-5.2]],e),t.satin),r(fe([[19.1,-5.2],[18.7,-6.3],[17.4,-7.6],[15.1,-7.6]],e),t.steel)];for(let z of[0,Math.PI])for(let U of[8.4,-11.1]){let W=new ce;W.rotation.z=z,W.add(r(H,[t.satin,t.steel],U)),K.push(W)}let w=r(an(1.15,1.1),t.steel,19.3,0,-3);w.rotation.y=Math.PI/2,K.push(w),a(C,"\u041A\u043E\u0440\u043F\u0443\u0441 \u0456\u0437 \u0432\u0443\u0448\u043A\u0430\u043C\u0438",[0,0,0],K),a(C,"\u041A\u0456\u043B\u044C\u0446\u0435 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443",[0,0,11],r(fe([[14.75,-.4],[15.05,-.4],[15.05,-3.4],[14.75,-3.4],[14.75,-.4]],e),t.satin))}let R=o("crown",[19.9,0,-3],[17,0,-52],.42,[[70,-24],[-24,-66]]);{let D=new Ae,H=32;for(let U=0;U<H*6;U++){let W=U/(H*6)*Kt,ct=2.52+.13*Math.cos(W*H)**3;D[U?"lineTo":"moveTo"](Math.cos(W)*ct,Math.sin(W)*ct)}let K=U=>(U.rotation.y=Math.PI/2,U),w=Js(3,3,U=>{U.font=`800 2.6px "${on}"`,U.fillText("\u0425",0,.15)},"#5b636c",60);w.position.x=2.86,w.rotation.y=Math.PI/2,R.in=new ce,R.g.add(R.in),a(R,"\u0413\u043E\u043B\u043E\u0432\u043A\u0430",[9,0,0],[K(r(he(D,2,.3,4),t.steel,.45)),K(r(an(2.1,.3),t.satin,2.7)),w],1,R.in),a(R,"\u0413\u0443\u043C\u043E\u0432\u0456 \u043A\u0456\u043B\u044C\u0446\u044F",[4.5,0,0],[K(r(zn(1.2,.2,40),t.rubber,.2)),K(r(zn(1.2,.2,40),t.rubber,-.3))],2,R.in),a(R,"\u0417\u0430\u0432\u043E\u0434\u043D\u0438\u0439 \u0432\u0430\u043B",[0,0,0],[K(r(fe([[0,1],[.62,1],[.62,-2.6],[.5,-2.7],[.5,-3.1],[.62,-3.2],[.62,-5],[.4,-5.2],[.4,-9.6],[0,-9.8]],28),t.steel)),r(new bn(3,.78,.78),t.steel,-6.9)],1,R.in);let z=In(14,.16);a(R,"\u041A\u0443\u043B\u0430\u0447\u043A\u043E\u0432\u0430 \u043C\u0443\u0444\u0442\u0430",[-6,0,0],[K(r(he(Pe(z,0,0,.55),.5,.05),t.satin,-7.6)),K(r(fe([[.6,-7.6],[.95,-7.6],[.95,-6.2],[1.15,-6.1],[1.15,-5.6],[.6,-5.6],[.6,-7.6]],28),t.steel))],1,R.in)}let N=o("back",[0,0,0],[0,0,-72],.12,[[78,22],[24,-66]],{back:!0});{let D=[];for(let K=0;K<6;K++){let w=K/6*Kt,z=r(new bn(1.5,2.4,.5),t.dark,Math.cos(w)*15.9,Math.sin(w)*15.9,-8.2);z.rotation.z=w,D.push(z)}let H=Js(34,34,K=>{let w="\u0425\u0406\u0414 \xB7 \u041C\u0410\u0419\u0421\u0422\u0415\u0420\u041D\u042F \u0413\u041E\u0414\u0418\u041D\u041D\u0418\u041A\u0406\u0412 \xB7 \u041A\u0410\u041B\u0406\u0411\u0420 1 \xB7 18 000 \u041F\u0406\u0412\u041A\u041E\u041B\u0418\u0412\u0410\u041D\u042C \u041D\u0410 \u0413\u041E\u0414\u0418\u041D\u0423 \xB7 ";K.font=`600 1.25px "${on}"`;for(let z=0;z<w.length;z++)K.save(),K.rotate(z/w.length*Kt),K.fillText(w[z],0,-14.25),K.restore()},"#3e464f",n?26:44);H.rotation.y=Math.PI,H.position.z=-8.45,a(N,"\u0421\u043A\u043B\u044F\u043D\u0430 \u043A\u0440\u0438\u0448\u043A\u0430",[0,0,-9],[r(fe([[12.7,-8.42],[13,-8.44],[15.7,-8.36],[17.1,-7.75],[17.1,-7.5],[12.7,-7.6]],e),t.steel),...D,H]),a(N,"\u0421\u043A\u043B\u043E",[0,0,-17],r(an(12.75,.5,e),t.glass,0,0,-8.05)),a(N,"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447",[0,0,0],r(zn(16.2,.22,e),t.rubber,0,0,-7.35))}let S=(D,H)=>fe([[.32,0],[D,0],[D,H*.7],[D*.86,H],[.32,H],[.32,0]],48),y=(D,H)=>K=>K<.5?D+(H-D)*(K*2)**1.7:H*(1-((K-.5)*2)**1.55),I=o("hour",[0,0,0],[0,0,38],.24,[[-47,30]]),Y=o("minute",[0,0,0],[0,0,43],.2,[[-40,28]]),G=o("second",[0,-7,0],[0,0,48],.16,[[-33.5,32]]);I.in=new ce,Y.in=new ce,G.in=new ce,I.g.add(I.in),Y.g.add(Y.in),G.g.add(G.in),a(I,"\u0413\u043E\u0434\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,4],[r(ga(8.1,y(.24,.95),.7,.2),t.blue,0,0,1.55)],1,I.in),a(I,"\u0412\u0442\u0443\u043B\u043A\u0430",[0,0,0],r(S(1.05,.3),t.blue,0,0,1.5),1,I.in),a(Y,"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,0],[r(ga(12.9,y(.18,.66),.6,.17),t.blue,0,0,1.96),r(S(.85,.26),t.blue,0,0,1.92)],1,Y.in),a(Y,"\u041A\u043E\u0432\u043F\u0430\u0447\u043E\u043A",[0,0,4],r(fe([[0,.42],[.2,.4],[.4,.28],[.44,0],[0,0]],32,!0),t.steel,0,0,2.16),1,Y.in),a(G,"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",[0,0,0],[r(ga(3.15,D=>.1-.07*D,-1.1,.07),t.blue,0,0,1.3),r(an(.36,.16),t.blue,0,0,1.36)],1,G.in),a(G,"\u0422\u0440\u0443\u0431\u043E\u0447\u043A\u0430",[0,0,-2.5],r(fe([[.08,0],[.16,0],[.16,-.7],[.08,-.7],[.08,0]],24),t.brassP,0,0,1.3),1,G.in);let $=o("dial",[0,0,0],[0,0,27],.32,[[0,31]]);{let D=n?1024:2048,H="#11151c",[K,w]=Zs(D),z=D/30;w.fillStyle="#e9e8e3",w.fillRect(0,0,D,D),w.translate(D/2,D/2),w.scale(z,z),w.fillStyle=w.strokeStyle=H,w.textAlign="center",w.textBaseline="middle";let U=(ee,xe)=>{w.lineWidth=xe,w.beginPath(),w.arc(0,0,ee,0,Kt),w.stroke()},W=(ee,xe,tn,Ln)=>{for(let hn=0;hn<ee;hn++)w.save(),w.rotate(hn/ee*Kt),w.fillRect(-Ln/2,-xe,Ln,tn),w.restore()};U(13.55,.045),U(13.05,.045),W(60,13.55,.5,.06),W(300,13.55,.2,.025);for(let ee=1;ee<=12;ee++){if(ee===6)continue;let xe=ee/12*Kt;w.font=`500 3.9px "${on}"`,w.fillText(ee,Math.sin(xe)*10.7,-Math.cos(xe)*10.7+.18)}w.font=`800 2.2px "${on}"`,w.fillText("\u0425\u0456\u0434",0,-5.2),w.font=`500 .62px "${on}"`,w.letterSpacing=".02px",w.fillText("14 \u041A\u0410\u041C\u0415\u041D\u0406\u0412",0,13.95);let ct=mi(K,{colorSpace:sn,anisotropy:16});ct.repeat.set(1/30,1/30),ct.offset.set(.5,.5);let ft=t.dial.clone();ft.map=ct;let It=Dr(14.35);Pe(It,0,0,.75),Pe(It,0,-7,3.72);let Zt=he(It,.3,.05,2,n?70:140),se=[];for(let ee=0;ee<12;ee++){let xe=ee/12*Kt,tn=r(new bn(.24,.56,.18),t.steel,Math.sin(xe)*13.3,Math.cos(xe)*13.3,1.2);tn.rotation.z=-xe,se.push(tn)}a($,"\u0426\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",[0,0,0],[r(Zt,[ft,t.steel],0,0,.8)]),a($,"12 \u043D\u0430\u043A\u043B\u0430\u0434\u043D\u0438\u0445 \u043C\u0456\u0442\u043E\u043A",[0,0,5],se,12);let Ut=n?512:1024,[ae,qt]=Zs(Ut),ln=Ut/8;qt.fillStyle="#dedcd5",qt.fillRect(0,0,Ut,Ut),qt.translate(Ut/2,Ut/2),qt.scale(ln,ln),qt.fillStyle=qt.strokeStyle=H,qt.textAlign="center",qt.textBaseline="middle";for(let[ee,xe]of[[3.4,.035],[3.05,.035]])qt.lineWidth=xe,qt.beginPath(),qt.arc(0,0,ee,0,Kt),qt.stroke();for(let ee=0;ee<60;ee++)qt.save(),qt.rotate(ee/60*Kt),qt.fillRect(-(ee%5?.018:.045),-3.4,ee%5?.036:.09,.35),qt.restore();for(let ee of[15,30,45,60]){let xe=ee/60*Kt;qt.font=`500 1.05px "${on}"`,qt.fillText(ee,Math.sin(xe)*2.38,-Math.cos(xe)*2.38+.06)}let Le=mi(ae,{colorSpace:sn,anisotropy:16});Le.repeat.set(1/8,1/8),Le.offset.set(.5,.5);let ve=t.sub.clone();ve.map=Le;let je=Dr(3.7);Pe(je,0,0,.24),a($,"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0438\u0439 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",[0,0,-5],[r(he(je,.1,.02,1,90),[ve,t.steel],0,-7,.84),r(zn(3.7,.07,110,10),t.steel,0,-7,1.12)],2),a($,"\u0414\u0432\u0456 \u043D\u0456\u0436\u043A\u0438",[0,0,-11],[r(an(.38,1.5,20),t.brassP,11.4,7.2,.1),r(an(.38,1.5,20),t.brassP,-11.4,-7.2,.1)],2)}let j=o("motion",[0,0,0],[0,0,18],.38,[[-21.5,32]]);j.a=new ce,j.b=new ce,j.hw=new ce,j.b.position.set(-2.34,1.222,0),j.g.add(j.a,j.b,j.hw),a(j,"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0438\u0439 \u0442\u0440\u0438\u0431",[0,0,-4],[r(he(Pe(In(12,.11),0,0,.28),.32,.02),t.steel,0,0,-.08),r(fe([[.28,.2],[.42,.2],[.42,1.95],[.28,1.95],[.28,.2]],28),t.steel)],1,j.a),a(j,"\u0412\u0435\u043A\u0441\u0435\u043B\u044C\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,0],[r(he(In(36,.11),.14,.02),t.brass,0,0,-.02),r(he(In(10,.1056),.38,.02),t.steel,0,0,.14)],1,j.b),a(j,"\u0413\u043E\u0434\u0438\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,5],[r(he(Pe(In(40,.1056),0,0,.46),.14,.02),t.brass,0,0,.34),r(fe([[.46,.4],[.68,.4],[.68,1.5],[.46,1.5],[.46,.4]],28),t.brassP)],1,j.hw);let Z=o("plate",[0,0,0],[0,0,6],.9,[[0,-2]],{back:!0});{let D=Dr(14.6);for(let z of[[9.6,-9.2],[-11.8,5.4],[11.9,-4.4]])Pe(D,...z,.8);Pe(D,0,0,.7),Pe(D,-13.2,.3,.42),Pe(D,11.4,7.2,.42),Pe(D,-11.4,-7.2,.42),Pe(D,-9.6,9.3,.5),Pe(D,4.4,-12.9,.5);let H=he(D,.8,.14,3,e),K=[[be.barrel,5.9],[be.balance,5.1]].map(([z,U])=>r(zn(U,.06,120,8),t.steel,...z,-1.09)),w=Js(9,3,z=>{z.font=`600 1.5px "${on}"`,z.fillText("\u2116 0001",0,0)},"#c98f35",60);w.rotation.y=Math.PI,w.position.set(-6.4,9.4,-1.1),a(Z,"\u041F\u043B\u0430\u0442\u0438\u043D\u0430",[0,0,0],[r(H,[t.plate,t.steel],0,0,-.95),...K,w]),a(Z,"\u041F\u2019\u044F\u0442\u044C \u043A\u0430\u043C\u0435\u043D\u0456\u0432",[0,0,-7],[be.third,be.fourth,be.escape,be.balance].map(z=>p(...z,-1,.8)).concat(p(0,0,-1,.95)),5),a(Z,"\u0428\u0442\u0438\u0444\u0442\u0438 \u043C\u043E\u0441\u0442\u0456\u0432",[0,0,-12],[[-9.6,9.3],[9.6,9.5],[-12.6,-1.5],[6.5,-11.6]].map(z=>r(fe([[0,-2.6],[.3,-2.55],[.42,-2.3],[.42,-.6],[0,-.6]],20),t.steel,...z,0)),4)}let V=(D,H,K,w,z,U,W,ct,ft,It,Zt,se=-7)=>{let Ut=o(D,[...be[D],0],[0,0,se],H,K,{back:!0});Ut.in=new ce,Ut.g.add(Ut.in);let ae=w*z/2;return a(Ut,"\u041B\u0430\u0442\u0443\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,ft<It[2]?-4:4],[r(he(In(w,z,U,W,ct),.2,.035,2),[t.brass,t.brassP],0,0,ft),r(fe([[.22,-.12],[W*.72,-.12],[W*.8,0],[W*.8,.3],[.22,.3]],40),t.brassP,0,0,ft),r(zn(ae-1.25*z-ct/2,.02,110,6),t.brassP,0,0,ft-.035)],1,Ut.in),a(Ut,`\u0422\u0440\u0438\u0431 \u043D\u0430 ${It[0]} \u0437\u0443\u0431\u0446\u0456\u0432`,[0,0,0],[r(he(In(It[0],It[1]),It[3],.03,2),t.steel,0,0,It[2]),T(.24,Zt[0],Zt[1])],1,Ut.in),Ut},J=V("center",.74,[[22.5,31]],80,.13,5,1.1,.5,-3.1,[12,.15,-2.6,1.2],[-4.6,.3]),gt=V("third",.76,[[34,31]],75,.11,5,.95,.42,-2.1,[10,.13,-3.3,1.1],[-4.35,-.8]),xt=V("fourth",.78,[[44,31]],80,.095,4,.9,.4,-2.65,[10,.11,-2.3,.7],[-4.35,1.2]),ut=o("barrel",[...be.barrel,0],[0,0,-5],.84,[[15.5,-31]],{back:!0});ut.in=new ce,ut.g.add(ut.in);let Xt=Pe(In(84,.15),0,0,.8),$t=sh(n?420:900,.045),et=r($t.g,t.spring),ht=D=>H=>{let K=H<.15?1.3+2*H/.15:3.3+1.82*(H-.15)/.85,w=H<.86?1.2+1.9*H/.86:3.1+2.02*(H-.86)/.14;return[K+(w-K)*D,H*(6.5+3*D)*Kt]};$t.set(ht(.25),[-2.85,-1.75]),ut.wind=ut.windTo=.25,a(ut,"\u0411\u0430\u0440\u0430\u0431\u0430\u043D",[0,0,5],[r(he(Xt,.24,.04,2),[t.brass,t.brassP],0,0,-1.62),r(fe([[5.22,-1.6],[5.22,-3.02],[5.5,-3.02],[5.56,-2.94],[5.56,-1.6]],e),t.brassP)],1,ut.in),a(ut,"\u0417\u0430\u0432\u043E\u0434\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u0430",[0,0,0],et,1,ut.in),a(ut,"\u0412\u0430\u043B \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",[0,0,-4],[r(fe([[0,-3.9],[.55,-3.9],[.62,-3.8],[.62,-3.1],[1.12,-3],[1.12,-1.7],[.62,-1.6],[.62,-1.1],[.4,-.9],[0,-.9]],40),t.steel),r(new bn(.95,.95,1.7),t.steel,0,0,-4.4),r(new bn(.3,.24,.5),t.steel,1.2,0,-2.3)],1,ut.in);{let D=Pe(Dr(5.2),0,0,.66),H=Js(10.4,10.4,K=>{K.font=`700 .8px "${on}"`;let w="\u0417\u0410\u0412\u041E\u0414\u041D\u0410 \u041F\u0420\u0423\u0416\u0418\u041D\u0410 \xB7 40 \u0413\u041E\u0414\u0418\u041D \u0425\u041E\u0414\u0423 \xB7 ";for(let z=0;z<w.length;z++)K.save(),K.rotate(z/w.length*Kt),K.fillText(w[z],0,-4.2),K.restore()},"#5a3a0c",n?40:70);H.rotation.y=Math.PI,H.position.z=-3.17,a(ut,"\u041A\u0440\u0438\u0448\u043A\u0430",[0,0,-8],[r(he(D,.1,.03,2,80),[t.brass,t.brassP],0,0,-3.1),H],1,ut.in)}let _t=o("escape",[...be.escape,0],[0,0,-12],.68,[[-25,-25]],{back:!0});_t.in=new ce,_t.g.add(_t.in);{let D=[];for(let K=0;K<15;K++){let w=K/15*Kt,z=(U,W)=>D.push(Bi(Math.cos(w+U)*W,Math.sin(w+U)*W));z(0,1.6),z(.06,1.68),z(.12,1.95),z(.2,2.24),z(.285,2.17),z(.24,2),z(.18,1.8),z(.15,1.6)}let H=new Ae(D);for(let K=0;K<4;K++){let w=new wn,z=K/4*Kt;w.absarc(0,0,1.36,z+.12,z+Kt/4-.12),w.absarc(0,0,.5,z+Kt/4-.32,z+.32,!0),w.closePath(),H.holes.push(w)}a(_t,"\u0410\u043D\u043A\u0435\u0440\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,1.7],r(he(H,.18,.035,2),[t.circ,t.steel],0,0,-1.76),1,_t.in),a(_t,"\u0422\u0440\u0438\u0431 \u043D\u0430 8 \u0437\u0443\u0431\u0446\u0456\u0432",[0,0,0],[r(he(In(8,.095),1.1,.02),t.steel,0,0,-3),T(.15,-4.35,-.8,.28)],1,_t.in)}let lt=Math.atan2(be.balance[1]-be.escape[1],be.balance[0]-be.escape[0]),Ft=[be.escape[0]+Math.cos(lt)*2.95,be.escape[1]+Math.sin(lt)*2.95],Nt=o("fork",[...Ft,0],[0,0,-12],.64,[[-25,-33.5]],{back:!0,side:1});Nt.in=new ce,Nt.g.add(Nt.in);{let D=new Ae;D.moveTo(-1.05,1.75),D.bezierCurveTo(-.3,1.5,.1,.8,.35,.2),D.lineTo(1.75,.13),D.lineTo(2.2,.42),D.lineTo(2.3,.3),D.lineTo(2.05,0),D.lineTo(2.3,-.3),D.lineTo(2.2,-.42),D.lineTo(1.75,-.13),D.lineTo(.35,-.2),D.bezierCurveTo(.1,-.8,-.3,-1.5,-1.05,-1.75),D.lineTo(-1.2,-1.4),D.bezierCurveTo(-.75,-1,-.45,-.5,-.4,0),D.bezierCurveTo(-.45,.5,-.75,1,-1.2,1.4),D.closePath(),a(Nt,"\u0412\u0438\u043B\u043A\u0430",[0,0,0],r(he(D,.18,.04,2,24),[t.satin,t.steel],0,0,-1.76),1,Nt.in);for(let H of[1,-1]){let K=r(new bn(.75,.24,.28),t.ruby,-1.25,H*1.5,-1.68);K.rotation.z=H*.5,a(Nt,H>0?"\u0412\u0445\u0456\u0434\u043D\u0430 \u043F\u0430\u043B\u0435\u0442\u0430":"\u0412\u0438\u0445\u0456\u0434\u043D\u0430 \u043F\u0430\u043B\u0435\u0442\u0430",[-.5,H*.7,-.3],K,1,Nt.in)}a(Nt,"\u0412\u0456\u0441\u044C \u0432\u0438\u043B\u043A\u0438",[0,0,-2.2],T(.14,-3,-.8,.26),1,Nt.in)}let bt=o("bridge",[0,0,0],[0,0,-20],.58,[[-9,-43]],{back:!0});{let D=new Ae;D.absarc(0,0,14.2,-.15,Math.PI-.08),D.bezierCurveTo(-6,2.2,-3.2,-2.4,0,-2.4),D.bezierCurveTo(3.2,-2.4,6,-1.2,14.2*Math.cos(-.15),14.2*Math.sin(-.15)),Pe(D,0,0,.74);let H=[[-11.6,4,.4],[-4.6,11.6,1.9],[12,1.6,1.1],[10.4,8.2,2.6]],K=Js(12,5,U=>{U.font=`800 2.5px "${on}"`,U.fillText("\u0425\u0406\u0414",0,-.8),U.font=`600 .92px "${on}"`,U.fillText("\u041A\u0410\u041B\u0406\u0411\u0420 1 \xB7 14 \u041A\u0410\u041C\u0415\u041D\u0406\u0412",0,1.1)},"#b57c24",80);K.rotation.y=Math.PI,K.position.set(-6.1,6.2,-4.64),a(bt,"\u041C\u0456\u0441\u0442 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",[0,0,0],[r(he(D,.74,.15,4,40),[t.bridge,t.steel],0,0,-4.48),...H.map(U=>g(U[0],U[1],-4.62)),K]),a(bt,"\u041A\u0430\u043C\u0456\u043D\u044C",[0,0,5],p(0,0,-4.62)),bt.rat=new ce,bt.rat.position.set(...be.barrel,0),bt.g.add(bt.rat),a(bt,"\u0425\u0440\u0430\u043F\u043E\u0432\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,-6],[r(he(In(56,.13),.3,.06,3),[t.circ,t.steel],0,0,-5.12),r(zn(2.3,.04,90,8),t.dark,0,0,-5.19)],1,bt.rat),a(bt,"\u0413\u0432\u0438\u043D\u0442 \u0445\u0440\u0430\u043F\u043E\u0432\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",[0,0,-11],f(0,0,-5.36,.3,1.5),1,bt.rat),bt.cw=new ce,bt.cw.position.set(8.79,6.6,0),bt.g.add(bt.cw),a(bt,"\u041A\u043E\u0440\u043E\u043D\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",[0,0,-5],[r(he(In(24,.13),.3,.06,3),[t.circ,t.steel],0,0,-5.12),f(0,0,-5.34,2,.9)],2,bt.cw);let w=new Ae;w.absarc(0,0,.75,.5,Kt-.4,!1),w.lineTo(2.1,-.12),w.lineTo(2.15,.1),w.closePath();let z=new ce;z.position.set(-1.6,9.6,0),z.rotation.z=-.9,bt.click=z,bt.g.add(z),a(bt,"\u0421\u043E\u0431\u0430\u0447\u043A\u0430",[0,0,-8],[r(he(w,.26,.05,2),[t.circ,t.steel],0,0,-5.08),f(0,0,-5.28,1,.6)],2,z),a(bt,"\u0427\u043E\u0442\u0438\u0440\u0438 \u0433\u0432\u0438\u043D\u0442\u0438",[0,0,-9],H.map(U=>f(U[0],U[1],-4.66,U[2])),4)}function jt(D,H,K,w,z,U,W,ct){let ft=[D.at.x,D.at.y],It=[Math.cos(H)*12.6,Math.sin(H)*12.6],Zt=It[0]-ft[0],se=It[1]-ft[1],Ut=Math.hypot(Zt,se),ae=new Ae,qt=Math.atan2(se,Zt);if(ae.moveTo(0,-K),ae.absarc(0,0,K,-Math.PI/2,Math.PI/2,!0),ae.bezierCurveTo(Ut*.35,K*.7,Ut*.5,w,Ut*.78,w),ae.lineTo(Ut,w),ae.absarc(Ut,0,w,Math.PI/2,-Math.PI/2,!0),ae.lineTo(Ut*.78,-w),ae.bezierCurveTo(Ut*.5,-w,Ut*.35,-K*.7,0,-K),Pe(ae,0,0,.72),a(D,ct?"\u041C\u0456\u0441\u0442 \u0431\u0430\u043B\u0430\u043D\u0441\u0443":"\u041C\u0456\u0441\u0442",[0,0,0],[r(he(rd(ae,qt),U,.16,4,32),[t.bridge,t.steel],0,0,z),r(an(w*.74,W,40),t.satin,Zt,se,z+U+W/2-.1),g(Zt,se,z-.17)]),a(D,"\u0413\u0432\u0438\u043D\u0442",[0,0,-5],f(Zt,se,z-.21,H)),!ct)a(D,"\u041A\u0430\u043C\u0456\u043D\u044C \u0432 \u043E\u043F\u0440\u0430\u0432\u0456",[0,0,-3],p(0,0,z-.1));else{a(D,"\u041A\u0430\u043C\u0456\u043D\u044C \u0456\u0437 \u043E\u0442\u0432\u043E\u0440\u043E\u043C",[0,0,-2.6],p(0,0,z-.1,1.12)),a(D,"\u041D\u0430\u043A\u043B\u0430\u0434\u043D\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C",[0,0,-4.4],r(fe([[0,-.42],[.3,-.38],[.44,-.24],[.44,-.12],[0,-.12]],32,!0),t.ruby,0,0,z-.1));let ln=new ce;for(let je of[1,-1]){let ee=new Er([[-.1,.16],[.25,.42],[.62,.38],[.74,.12],[.5,.02],[.22,.1]].map(xe=>Ie(xe[0],xe[1]*je,0)));ln.add(r(new oa(ee,40,.05,8),t.gold))}ln.position.z=z-.56,a(D,"\u041F\u0440\u043E\u0442\u0438\u0443\u0434\u0430\u0440\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u043A\u0430",[0,0,-6.4],ln);let Le=new Ae;Le.absarc(0,0,1.3,.16,Kt-.16),Le.lineTo(3.4,-.1),Le.lineTo(3.7,0),Le.lineTo(3.4,.1),Le.closePath(),Pe(Le,0,0,.98);let ve=new ce;ve.rotation.z=qt+1.25,ve.add(r(he(Le,.12,.03,2,40),[t.circ,t.steel],0,0,z-.34),r(an(.09,1.4,10),t.brassP,2.55,0,z+.4)),D.reg=ve,D.g.add(ve),a(D,"\u0413\u0440\u0430\u0434\u0443\u0441\u043D\u0438\u043A",[0,0,-1.4],ve.children.slice(),1,ve)}}let st=o("cock3",[...be.third,0],[0,0,-20],.54,[[33,-37]],{back:!0}),dt=o("cock4",[...be.fourth,0],[0,0,-20],.52,[[45,-38]],{back:!0}),A=o("cock5",[...be.escape,0],[0,0,-20],.5,[[55,-37]],{back:!0});jt(st,-.36,1.25,1.75,-4.35,.65,2.6),jt(dt,-1.18,1.2,1.6,-4.35,.65,2.6),jt(A,-2.06,1.1,1.5,-4.35,.65,2.6);let vt=o("balance",[...be.balance,0],[0,0,-31],.48,[[-37,-31]],{back:!0,kick:0});vt.in=new ce,vt.g.add(vt.in);let at=new Ae;at.moveTo(-3.9,-.28),at.bezierCurveTo(-2,-.28,-1.2,-.9,0,-.95),at.bezierCurveTo(1.2,-.9,2,-.28,3.9,-.28),at.lineTo(3.9,.28),at.bezierCurveTo(2,.28,1.2,.9,0,.95),at.bezierCurveTo(-1.2,.9,-2,.28,-3.9,.28),Pe(at,0,0,.24);let Tt=[];for(let D=0;D<14;D++){let H=(D+.5)/14*Kt,K=r(mt(),t.gold,Math.cos(H)*4.42,Math.sin(H)*4.42,-5.17);K.rotation.z=H-Math.PI/2,Tt.push(K)}function mt(){return mt.g||(mt.g=as([new Oi(.26,.26,.3,20).translate(0,.2,0),new Oi(.13,.13,.3,12),new Oi(.2,.26,.06,20).translate(0,.38,0)]))}a(vt,"\u041E\u0431\u0456\u0434 \u0456 14 \u0433\u0432\u0438\u043D\u0442\u0438\u043A\u0456\u0432",[0,0,0],[r(fe([[3.72,-5.44],[3.78,-5.5],[4.24,-5.5],[4.3,-5.44],[4.3,-4.9],[4.24,-4.84],[3.78,-4.84],[3.72,-4.9],[3.72,-5.44]],e),t.gold),r(he(at,.2,.05,2,24),[t.brass,t.gold],0,0,-5.27),...Tt],15,vt.in);let Wt=n?480:900,St=sh(Wt,.024),E=r(St.g,t.blue),x=D=>H=>[.62+2.05*H,H*11*Kt+D*(1-H)];E.castShadow=!1,St.set(x(0),[-6.02,-5.7]),a(vt,"\u0412\u043E\u043B\u043E\u0441\u043E\u043A",[0,0,-4],[E,r(new bn(.3,.22,.5),t.steel,2.72,0,-5.9)]),a(vt,"\u041A\u043E\u043B\u043E\u0434\u043A\u0430 \u0432\u043E\u043B\u043E\u0441\u043A\u0430",[0,0,-2],r(fe([[.2,-6.05],[.55,-6.05],[.6,-5.98],[.6,-5.7],[.55,-5.62],[.2,-5.62]],32),t.brassP),1,vt.in),a(vt,"\u0412\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",[0,0,3],r(fe([[0,-7.1],[.07,-7.1],[.09,-6.8],[.2,-6.6],[.24,-5.5],[.75,-5.45],[.75,-5],[.3,-4.9],[.24,-2.2],[.09,-2],[.07,-1.7],[0,-1.7]],36),t.steel),1,vt.in),a(vt,"\u0420\u043E\u043B\u0438\u043A \u0437 \u0456\u043C\u043F\u0443\u043B\u044C\u0441\u043D\u0438\u043C \u043A\u0430\u043C\u0435\u043D\u0435\u043C",[0,0,7],[r(fe([[.26,-2.75],[1,-2.75],[1.05,-2.7],[1.05,-2.5],[.26,-2.45]],48),t.steel),r(an(.13,.9,14),t.ruby,.76,0,-2.2)],2,vt.in);let X=o("balcock",[...be.balance,0],[0,0,-41],.46,[[-51,-34]],{back:!0});jt(X,2.78,1.35,1.9,-7.2,.7,5.2,!0);let tt=new dn;for(let D of i)D.g.updateMatrixWorld(!0),tt.setFromObject(D.g,!0),D.box=tt.clone(),D.c=tt.getCenter(Ie()),D.r=tt.getSize(Ie()).length()/2,D.rest=D.back?_a+tt.max.z:_a-tt.min.z,D.id.startsWith("strap")&&(D.rest=0);let rt=(D,H,K,w)=>H+Math.PI+Math.PI/w-(D-H)*K/w,nt=(D,H)=>Math.atan2(be[H][1]-be[D][1],be[H][0]-be[D][0]),Dt=nt("center","barrel"),yt=nt("center","third"),Et=nt("third","fourth"),te=nt("fourth","escape"),ot={M:t,parts:i,by:s,amp:1,on(){},count:i.reduce((D,H)=>D+H.pcs.reduce((K,w)=>K+w.n,0),0)},Ct=0,kt=0,Vt=0,Rt=0;return ot.click=D=>{Rt+=Kt/56*D,ut.windTo=Math.min(1,ut.windTo+D*.035)},ot.act=D=>{let H=s[D];return D==="balance"||D==="balcock"?(vt.kick=1,"beat"):D==="fork"?(H.side*=-1,"tick"):D==="barrel"?ut.windTo>.97?(ut.windTo=0,"unwind"):(ot.click(4),"wind"):D==="crown"?(H.extra+=.9,ot.click(3),"wind"):D==="bridge"?(ot.click(3),"wind"):D.startsWith("strap")?(H.bendTo=H.bendTo?0:1,"soft"):H.in||D==="motion"?(H.v+=D==="escape"?14:D==="second"?16:9,"spin"):""},ot.run=(D,H,K,w)=>{var Mi,qn;let z=Math.min(1,H*8);ot.amp+=((K?1:0)-ot.amp)*Math.min(1,H*1.6),K&&(Ct=D);for(let re of i)re.v&&(re.extra+=re.v*H,re.v*=Math.exp(-H*.9),Math.abs(re.v)<.02&&(re.v=0));let U=Ct*5,W=U-Math.floor(U),ct=(Math.floor(U)+Math.min(1,W*5)**2*(3-2*Math.min(1,W*5)))/5,ft=-ct/3600*Kt,It=rt(ft,yt,80,10),Zt=rt(It,Et,75,10),se=rt(Zt,te,80,8);J.in.rotation.z=ft+J.extra,gt.in.rotation.z=It+gt.extra,xt.in.rotation.z=Zt+xt.extra,_t.in.rotation.z=se+_t.extra,ut.in.rotation.z=rt(ft,Dt,12,84),vt.kick*=Math.exp(-H*.28),vt.kick<.01&&(vt.kick=0);let Ut=Math.max(ot.amp,vt.kick),ae=Math.sin(D*2.5*Kt)*2.5*Ut;(Ut>.004||vt.sw)&&(vt.in.rotation.z=ae,St.set(x(ae),[-6.02,-5.7]),vt.sw=Ut>.004),ot.sw=ae,ot.amp>.05&&(kt=Math.floor(U)%2?1:-1);let qt=ot.amp>.05?kt:Nt.side;Nt.k=((Mi=Nt.k)!=null?Mi:qt)+(qt-((qn=Nt.k)!=null?qn:qt))*Math.min(1,H*40),Nt.in.rotation.z=lt+Nt.k*.13,Vt+=(Rt-Vt)*z,bt.rat.rotation.z=-Vt,bt.cw.rotation.z=Vt*56/24,bt.click.rotation.z=-.9+.1*Math.abs(Math.sin(Vt*28)),R.turn=(R.turn||0)+(R.extra-(R.turn||0))*z,R.in.rotation.x=R.turn,Math.abs(ut.windTo-ut.wind)>.002&&(ut.wind+=(ut.windTo-ut.wind)*Math.min(1,H*5),$t.set(ht(ut.wind),[-2.85,-1.75]));for(let re of[s.strapA,s.strapB])Math.abs(re.bendTo-re.bend)>.001&&(re.bend+=(re.bendTo-re.bend)*Math.min(1,H*4),Math.abs(re.bendTo-re.bend)<.002&&(re.bend=re.bendTo),re.shape(re.bend));let ln=w.getSeconds()+w.getMilliseconds()/1e3,Le=w.getMinutes()+ln/60,ve=w.getHours()%12+Le/60,je=-Le/60*Kt,ee=-ve/12*Kt,xe=1-ot.flat,tn=re=>(re%=Kt,(re<-Math.PI?re+Kt:re)*xe),Ln=(re,ti)=>re.in.rotation.z=tn(ti)*(1-(re.w||0))+re.extra;Ln(I,ee),Ln(Y,je),Ln(G,-Math.floor(ln*5)/300*Kt);let hn=j.extra;j.a.rotation.z=je-hn,j.hw.rotation.z=ee-hn/12,j.b.rotation.z=-(je-hn)/3+.06},ot.flat=0,ot.open=(D,H)=>{for(let K of D.pcs)K.g.position.copy(K.x).multiplyScalar(H)},ot}function ad(n){let t=new ce,e=n?40:64,i=new pi({color:"#d5d9dc",metalness:1,roughness:.18,side:He}),s=new pi({color:"#c3c7ca",metalness:1,roughness:.26,side:He}),r=u=>{let d=new Ae;return d.absarc(0,0,10,u?Math.PI+.15:.15,u?Kt-.15:Math.PI-.15),d};for(let u of[0,1]){let d=new Me(he(r(u),2.6,.7,7,110),i);d.position.z=1.6,t.add(d)}t.add(new Me(fe([[0,1.6],[9.9,1.6],[9.9,-.4],[9.2,-1],[4.6,-1],[4.6,-3],[0,-3]],180),i));let o=13,a=[],c=[];for(let u=0;u<=e*o;u++){let d=u/e*Kt,f=-3-u/e*1.35,g=Math.min(1,(e*o-u)/e);for(let[_,m]of[[4.1,.67],[4.1+g,.06],[4.1+g,-.06],[4.1,-.67]])a.push(Math.cos(d)*_,Math.sin(d)*_,f+m)}for(let u=0;u<e*o;u++)for(let d=0;d<3;d++){let f=u*4+d;c.push(f,f+1,f+4,f+1,f+5,f+4)}let l=new Te;l.setAttribute("position",new Qt(a,3)),l.setIndex(c),l.computeVertexNormals(),t.add(new Me(l,s));let h=new Me(fe([[0,-3],[4.1,-3],[4.1,-20.6],[3,-21.6],[0,-21.6]],80),s);return t.add(h),t.traverse(u=>{u.isMesh&&(u.castShadow=u.receiveShadow=!0)}),{g:t,m:i,th:s}}var Kn={strapA:{n:"\u0420\u0435\u043C\u0456\u043D\u0435\u0446\u044C \u0456\u0437 \u043F\u0440\u044F\u0436\u043A\u043E\u044E",t:"\u041A\u043E\u0440\u043E\u0442\u043A\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430, \u0442\u0430, \u0449\u043E \u0432\u0456\u0434 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u043E\u0457. \u041F\u0440\u044F\u0436\u043A\u0430 \u0431\u0435\u0440\u0435 \u043D\u0430 \u0441\u0435\u0431\u0435 \u0432\u0435\u0441\u044C \u0440\u0438\u0432\u043E\u043A, \u043A\u043E\u043B\u0438 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0437\u0430 \u0449\u043E\u0441\u044C \u0447\u0456\u043F\u043B\u044F\u0454\u0442\u044C\u0441\u044F.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","58 \u043C\u043C"],["\u0411\u0456\u043B\u044F \u0432\u0443\u0448\u043E\u043A","16 \u043C\u043C"]],b:"\u041D\u0430\u0439\u0447\u0430\u0441\u0442\u0456\u0448\u0435 \u0433\u0443\u0431\u0438\u0442\u044C\u0441\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u043D\u0430 \u0448\u043F\u0438\u043B\u044C\u043A\u0430. \u0412\u043E\u043D\u0430 \u043A\u043E\u0448\u0442\u0443\u0454 \u043A\u043E\u043F\u0456\u0439\u043A\u0438, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043F\u0430\u0434\u0430\u0454 \u043D\u0430 \u043F\u043B\u0438\u0442\u043A\u0443.",w:"strap",a:"\u0417\u0456\u0433\u043D\u0443\u0442\u0438 \u043F\u043E \u0440\u0443\u0446\u0456"},strapB:{n:"\u0420\u0435\u043C\u0456\u043D\u0435\u0446\u044C \u0456\u0437 \u043E\u0442\u0432\u043E\u0440\u0430\u043C\u0438",t:"\u0414\u043E\u0432\u0433\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430: \u0441\u0456\u043C \u043E\u0442\u0432\u043E\u0440\u0456\u0432 \u0447\u0435\u0440\u0435\u0437 \u043F\u2019\u044F\u0442\u044C \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0456\u0432. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435 \u0457\u0457, \u0456 \u0432\u0438\u0434\u043D\u043E \u0448\u043F\u0438\u043B\u044C\u043A\u0443, \u043D\u0430 \u044F\u043A\u0456\u0439 \u0443\u0441\u0435 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","82 \u043C\u043C"],["\u041E\u0442\u0432\u043E\u0440\u0456\u0432","7"]],b:"\u0428\u043A\u0456\u0440\u0430 \u0442\u0440\u0456\u0441\u043A\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0430\u043C, \u0434\u0435 \u0457\u0457 \u0449\u043E\u0434\u043D\u044F \u043F\u0435\u0440\u0435\u0433\u0438\u043D\u0430\u0454 \u043F\u0440\u044F\u0436\u043A\u0430. \u041F\u0440\u0438\u0448\u0438\u0442\u0438 \u043B\u0430\u0442\u043A\u0443 \u043D\u0435 \u043C\u043E\u0436\u043D\u0430, \u043B\u0438\u0448\u0435 \u0437\u0430\u043C\u0456\u043D\u0438\u0442\u0438.",w:"strap",a:"\u0417\u0456\u0433\u043D\u0443\u0442\u0438 \u043F\u043E \u0440\u0443\u0446\u0456"},bezel:{n:"\u0411\u0435\u0437\u0435\u043B\u044C \u0437\u0456 \u0441\u043A\u043B\u043E\u043C",t:"\u0421\u043A\u043B\u043E \u0441\u0438\u0434\u0438\u0442\u044C \u0443 \u043A\u0456\u043B\u044C\u0446\u0456 \u0431\u0435\u0437 \u043A\u043B\u0435\u044E, \u0439\u043E\u0433\u043E \u0442\u0440\u0438\u043C\u0430\u0454 \u0442\u043E\u043D\u043A\u0438\u0439 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447. \u0422\u043E\u043C\u0443 \u0432\u043E\u043D\u043E \u0432\u0438\u0439\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0442\u0438\u0441\u043A\u0430\u043D\u043D\u044F\u043C, \u0430 \u043D\u0435 \u0437\u0443\u0431\u0438\u043B\u043E\u043C.",f:[["\u0421\u043A\u043B\u043E","\u0441\u0430\u043F\u0444\u0456\u0440"],["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","36,8 \u043C\u043C"]],b:"\u0421\u0430\u043F\u0444\u0456\u0440 \u043D\u0435 \u0434\u0440\u044F\u043F\u0430\u0454\u0442\u044C\u0441\u044F, \u0437\u0430\u0442\u0435 \u043A\u043E\u043B\u0435\u0442\u044C\u0441\u044F \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443 \u043E\u0431 \u043A\u0443\u0442. \u041E\u0441\u043A\u043E\u043B\u043A\u0438 \u043F\u0430\u0434\u0430\u044E\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0438.",w:"glass",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},case:{n:"\u041A\u043E\u0440\u043F\u0443\u0441",t:"\u0411\u043E\u043A\u0438 \u043C\u0430\u0442\u043E\u0432\u0456, \u0433\u0440\u0430\u043D\u0456 \u0434\u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0456. \u041C\u0435\u0436\u0430 \u043C\u0456\u0436 \u043D\u0438\u043C\u0438 \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0433\u043E\u0441\u0442\u0440\u043E\u044E: \u044F\u043A\u0449\u043E \u0457\u0457 \u0437\u0430\u043C\u0438\u043B\u0438\u043B\u0438, \u043A\u043E\u0440\u043F\u0443\u0441 \u0443\u0436\u0435 \u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043B\u0438.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","38,2 \u043C\u043C"],["\u041C\u0430\u0442\u0435\u0440\u0456\u0430\u043B","\u0441\u0442\u0430\u043B\u044C 316L"]],b:"\u041A\u043E\u0436\u043D\u0435 \u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u2019\u0457\u0434\u0430\u0454 \u043C\u0435\u0442\u0430\u043B. \u041F\u0456\u0441\u043B\u044F \u0442\u0440\u0435\u0442\u044C\u043E\u0433\u043E \u0432\u0443\u0448\u043A\u0430 \u0441\u0442\u0430\u044E\u0442\u044C \u0442\u043E\u043D\u0448\u0438\u043C\u0438, \u0456 \u0446\u0435 \u043D\u0430\u0437\u0430\u0432\u0436\u0434\u0438.",w:"polish",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},crown:{n:"\u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u0442\u0430 \u0432\u0430\u043B",t:"\u0404\u0434\u0438\u043D\u0430 \u0434\u0435\u0442\u0430\u043B\u044C \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443, \u044F\u043A\u043E\u0457 \u0432\u0438 \u0442\u043E\u0440\u043A\u0430\u0454\u0442\u0435\u0441\u044F \u0441\u0430\u043C\u0456. \u0412\u0430\u043B \u0456\u0434\u0435 \u043A\u0440\u0456\u0437\u044C \u043A\u043E\u0440\u043F\u0443\u0441, \u0442\u043E\u0436 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0442\u0438 \u0434\u043E\u0432\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u043E\u0442\u0432\u0456\u0440, \u0443 \u044F\u043A\u043E\u043C\u0443 \u0432\u0441\u0435 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","5,3 \u043C\u043C"],["\u0413\u0443\u043C\u043E\u0432\u0438\u0445 \u043A\u0456\u043B\u0435\u0446\u044C","2"]],b:"\u0413\u0443\u043C\u0430 \u0442\u0432\u0435\u0440\u0434\u043D\u0435 \u0437\u0430 \u0442\u0440\u0438-\u0447\u043E\u0442\u0438\u0440\u0438 \u0440\u043E\u043A\u0438. \u0414\u0430\u043B\u0456 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0431\u043E\u0457\u0442\u044C\u0441\u044F \u043D\u0430\u0432\u0456\u0442\u044C \u043C\u0438\u0442\u0442\u044F \u0440\u0443\u043A.",w:"seal",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},back:{n:"\u0417\u0430\u0434\u043D\u044F \u043A\u0440\u0438\u0448\u043A\u0430",t:"\u0428\u0456\u0441\u0442\u044C \u043F\u0430\u0437\u0456\u0432 \u043F\u0456\u0434 \u043A\u043B\u044E\u0447 \u0456 \u0441\u043A\u043B\u043E, \u043A\u0440\u0456\u0437\u044C \u044F\u043A\u0435 \u0432\u0438\u0434\u043D\u043E \u0431\u0430\u043B\u0430\u043D\u0441. \u042F\u043A\u0449\u043E \u043F\u0430\u0437\u0438 \u0437\u0434\u0435\u0440\u0442\u0456, \u0445\u0442\u043E\u0441\u044C \u0432\u0456\u0434\u043A\u0440\u0438\u0432\u0430\u0432 \u0457\u0457 \u0432\u0438\u043A\u0440\u0443\u0442\u043A\u043E\u044E.",f:[["\u0420\u0456\u0437\u044C\u0431\u0430","34 \u043C\u043C"],["\u041F\u0430\u0437\u0456\u0432","6"]],b:"\u041A\u0440\u0438\u0448\u043A\u0443 \u043F\u0435\u0440\u0435\u0442\u044F\u0433\u0443\u044E\u0442\u044C, \u0456 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447 \u0432\u0438\u0434\u0430\u0432\u043B\u044E\u0454 \u043D\u0430\u0437\u043E\u0432\u043D\u0456. \u0412\u0438\u0433\u043B\u044F\u0434\u0430\u0454 \u0437\u0430\u043A\u0440\u0438\u0442\u043E\u044E, \u0430\u043B\u0435 \u0432\u043E\u0434\u0443 \u0432\u0436\u0435 \u043F\u0443\u0441\u043A\u0430\u0454.",w:"seal",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},hour:{n:"\u0413\u043E\u0434\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0414\u0432\u0456 \u0433\u0440\u0430\u043D\u0456 \u0437 \u0440\u0435\u0431\u0440\u043E\u043C \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456: \u043E\u0434\u043D\u0430 \u0437\u0430\u0432\u0436\u0434\u0438 \u0441\u0432\u0456\u0442\u043B\u0430, \u0434\u0440\u0443\u0433\u0430 \u0442\u0435\u043C\u043D\u0430. \u0422\u0430\u043A \u0447\u0430\u0441 \u0432\u0438\u0434\u043D\u043E \u0439 \u0443 \u0441\u0443\u0442\u0456\u043D\u043A\u0430\u0445. \u0421\u0438\u043D\u0456\u0439 \u043A\u043E\u043B\u0456\u0440 \u0434\u0430\u0432 \u043D\u0430\u0433\u0440\u0456\u0432, \u0444\u0430\u0440\u0431\u0438 \u0442\u0443\u0442 \u043D\u0435\u043C\u0430\u0454.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","8,1 \u043C\u043C"],["\u041E\u0431\u0435\u0440\u0442","12 \u0433\u043E\u0434\u0438\u043D"]],b:"\u0421\u0456\u0434\u0430\u0454 \u043D\u0430 \u0432\u0442\u0443\u043B\u043A\u0443 \u0431\u0435\u0437 \u0433\u0432\u0438\u043D\u0442\u0430. \u041F\u0456\u0441\u043B\u044F \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0437\u043D\u0456\u043C\u0430\u043D\u044C \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u043B\u0430\u0431\u043A\u043E \u0439 \u043F\u043E\u0447\u0438\u043D\u0430\u0454 \u043F\u0440\u043E\u0432\u0438\u0441\u0430\u0442\u0438.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},minute:{n:"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0407\u0457 \u043A\u0456\u043D\u0447\u0438\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u0437\u0430 \u0433\u043E\u0434\u0438\u043D\u0443 \u0432\u0456\u0441\u0456\u043C \u0441\u0430\u043D\u0442\u0438\u043C\u0435\u0442\u0440\u0456\u0432 \u0456 \u043C\u0430\u0454 \u0436\u043E\u0434\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u0430\u0447\u0435\u043F\u0438\u0442\u0438.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","12,9 \u043C\u043C"],["\u041E\u0431\u0435\u0440\u0442","1 \u0433\u043E\u0434\u0438\u043D\u0430"]],b:"\u041F\u043E\u0433\u043D\u0443\u0442\u0430 \u043D\u0430 \u0434\u0435\u0441\u044F\u0442\u0443 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0430, \u0432\u043E\u043D\u0430 \u0447\u0456\u043F\u043B\u044F\u0454 \u0433\u043E\u0434\u0438\u043D\u043D\u0443. \u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0441\u0442\u0430\u0454 \u0449\u043E\u0433\u043E\u0434\u0438\u043D\u0438 \u043D\u0430 \u0442\u043E\u043C\u0443 \u0441\u0430\u043C\u043E\u043C\u0443 \u043C\u0456\u0441\u0446\u0456.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},second:{n:"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0430 \u0441\u0442\u0440\u0456\u043B\u043A\u0430",t:"\u0406\u0434\u0435 \u0434\u0440\u0456\u0431\u043D\u0438\u043C\u0438 \u043A\u0440\u043E\u043A\u0430\u043C\u0438, \u043F\u2019\u044F\u0442\u044C \u043D\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443. \u0421\u0438\u0434\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430 \u043E\u0441\u0456 \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430, \u0431\u0435\u0437 \u0436\u043E\u0434\u043D\u043E\u0433\u043E \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u043D\u0438\u043A\u0430.",f:[["\u0412\u0430\u0433\u0430","\u2248 4 \u043C\u0433"],["\u041A\u0440\u043E\u043A\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443","300"]],b:"\u041F\u0435\u0440\u0448\u0430, \u0449\u043E \u0432\u0456\u0434\u043B\u0456\u0442\u0430\u0454 \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443. \u041F\u043E\u0442\u0456\u043C \u0457\u0457 \u0437\u043D\u0430\u0445\u043E\u0434\u044F\u0442\u044C \u043F\u0456\u0434 \u0441\u043A\u043B\u043E\u043C \u0431\u0456\u043B\u044F \u0448\u0456\u0441\u0442\u043A\u0438.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},dial:{n:"\u0426\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442",t:"\u041F\u0440\u043E\u043C\u0435\u043D\u0456 \u0432\u0456\u0434 \u0446\u0435\u043D\u0442\u0440\u0430 \u043F\u0440\u043E\u0448\u043B\u0456\u0444\u043E\u0432\u0430\u043D\u043E \u0449\u0456\u0442\u043A\u043E\u044E, \u0442\u043E\u043C\u0443 \u0432\u0456\u0434\u0431\u043B\u0438\u0441\u043A \u0431\u0456\u0433\u0430\u0454 \u0437\u0430 \u0441\u0432\u0456\u0442\u043B\u043E\u043C. \u0426\u0438\u0444\u0440\u0438 \u043D\u0430\u0434\u0440\u0443\u043A\u043E\u0432\u0430\u043D\u043E, \u0430 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u043C\u0456\u0442\u043E\u043A \u043D\u0430\u043A\u043B\u0430\u0434\u0435\u043D\u043E \u0437\u0432\u0435\u0440\u0445\u0443.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","28,7 \u043C\u043C"],["\u0422\u043E\u0432\u0449\u0438\u043D\u0430","0,4 \u043C\u043C"]],b:"\u0411\u043E\u0457\u0442\u044C\u0441\u044F \u043F\u0430\u043B\u044C\u0446\u0456\u0432 \u0456 \u0432\u043E\u043B\u043E\u0433\u0438. \u041F\u043B\u044F\u043C\u0438 \u043F\u0456\u0434 \u043B\u0430\u043A\u043E\u043C \u043D\u0435 \u0432\u0438\u0432\u0435\u0441\u0442\u0438, \u0442\u043E\u043C\u0443 \u0440\u0435\u0441\u0442\u0430\u0432\u0440\u0443\u0432\u0430\u0442\u0438 \u043F\u0440\u043E\u043F\u043E\u043D\u0443\u0454\u043C\u043E \u043B\u0438\u0448\u0435 \u0432 \u043A\u0440\u0430\u0439\u043D\u044C\u043E\u043C\u0443 \u0440\u0430\u0437\u0456.",w:"dial",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},motion:{n:"\u0421\u0442\u0440\u0456\u043B\u043A\u043E\u0432\u0438\u0439 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C",t:"\u0422\u0440\u0438 \u043A\u043E\u043B\u0435\u0441\u0430 \u043F\u0456\u0434 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442\u043E\u043C \u0434\u0456\u043B\u044F\u0442\u044C \u0440\u0443\u0445 \u043D\u0430 \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C: \u043F\u043E\u043A\u0438 \u0445\u0432\u0438\u043B\u0438\u043D\u043D\u0430 \u0440\u043E\u0431\u0438\u0442\u044C \u0434\u0432\u0430\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u043E\u0431\u0435\u0440\u0442\u0456\u0432, \u0433\u043E\u0434\u0438\u043D\u043D\u0430 \u0432\u0441\u0442\u0438\u0433\u0430\u0454 \u043E\u0434\u0438\u043D.",f:[["\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430","1 : 12"],["\u041A\u043E\u043B\u0456\u0441","3"]],b:"\u0425\u0432\u0438\u043B\u0438\u043D\u043D\u0438\u0439 \u0442\u0440\u0438\u0431 \u0442\u0440\u0438\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0442\u0435\u0440\u0442\u044F\u043C. \u041E\u0441\u043B\u0430\u0431, \u0456 \u0441\u0442\u0440\u0456\u043B\u043A\u0438 \u0432\u0456\u0434\u0441\u0442\u0430\u044E\u0442\u044C, \u0445\u043E\u0447\u0430 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C \u0456\u0434\u0435 \u0442\u043E\u0447\u043D\u043E.",w:"service",a:"\u041F\u0435\u0440\u0435\u0432\u0435\u0441\u0442\u0438 \u0447\u0430\u0441"},plate:{n:"\u041F\u043B\u0430\u0442\u0438\u043D\u0430",t:"\u041F\u0456\u0434\u043B\u043E\u0433\u0430 \u0432\u0441\u044C\u043E\u0433\u043E \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C\u0443. \u041B\u0443\u0441\u043E\u0447\u043A\u0438 \u0437\u0432\u0443\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u043B\u0430\u0436\u0435\u043C: \u043D\u0430 \u043D\u0438\u0445 \u043E\u0441\u0456\u0434\u0430\u0454 \u043F\u0438\u043B, \u0449\u043E \u0456\u043D\u0430\u043A\u0448\u0435 \u043F\u043E\u0442\u0440\u0430\u043F\u0438\u0432 \u0431\u0438 \u0443 \u0432\u0456\u0441\u044C.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","29,2 \u043C\u043C"],["\u041A\u0430\u043C\u0435\u043D\u0456\u0432","5"]],b:"\u0421\u0430\u043C\u0430 \u043C\u0430\u0439\u0436\u0435 \u0432\u0456\u0447\u043D\u0430. \u041F\u0441\u0443\u044E\u0442\u044C \u0457\u0457 \u0437\u0456\u0440\u0432\u0430\u043D\u0456 \u0440\u0456\u0437\u044C\u0431\u0438 \u0432\u0456\u0434 \u0447\u0443\u0436\u0438\u0445 \u0432\u0438\u043A\u0440\u0443\u0442\u043E\u043A.",w:"service",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},barrel:{n:"\u0411\u0430\u0440\u0430\u0431\u0430\u043D \u0456\u0437 \u043F\u0440\u0443\u0436\u0438\u043D\u043E\u044E",t:"\u0423\u0441\u044F \u0435\u043D\u0435\u0440\u0433\u0456\u044F \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A\u0430 \u043B\u0435\u0436\u0438\u0442\u044C \u0442\u0443\u0442. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435 \u0431\u0430\u0440\u0430\u0431\u0430\u043D \u0456 \u043D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C \xAB\u0417\u0430\u0432\u0435\u0441\u0442\u0438\xBB: \u043F\u0440\u0443\u0436\u0438\u043D\u0430 \u0441\u0442\u044F\u0433\u043D\u0435\u0442\u044C\u0441\u044F \u0434\u043E \u0432\u0430\u043B\u0430, \u0430 \u043F\u043E\u0442\u0456\u043C \u0441\u043E\u0440\u043E\u043A \u0433\u043E\u0434\u0438\u043D \u0432\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0442\u0438\u043C\u0435 \u0457\u0457 \u043D\u0430\u0437\u0430\u0434.",f:[["\u0417\u0430\u043F\u0430\u0441 \u0445\u043E\u0434\u0443","40 \u0433\u043E\u0434\u0438\u043D"],["\u0417\u0443\u0431\u0446\u0456\u0432","84"]],b:"\u041F\u0440\u0443\u0436\u0438\u043D\u0430 \u043B\u0443\u0441\u043A\u0430\u0454 \u043E\u0434\u0440\u0430\u0437\u0443 \u0432\u0441\u044F. \u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F \u0431\u0435\u0437 \u043A\u0456\u043D\u0446\u044F, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043C\u043E\u0432\u0447\u0438\u0442\u044C.",w:"spring",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},center:{n:"\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u0420\u043E\u0431\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u043E\u0431\u0435\u0440\u0442 \u0437\u0430 \u0433\u043E\u0434\u0438\u043D\u0443 \u0456 \u043D\u0435\u0441\u0435 \u043D\u0430 \u0441\u043E\u0431\u0456 \u0445\u0432\u0438\u043B\u0438\u043D\u043D\u0443 \u0441\u0442\u0440\u0456\u043B\u043A\u0443. \u041D\u0430\u0439\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0456\u0448\u0435 \u043A\u043E\u043B\u0435\u0441\u043E \u0439 \u043D\u0430\u0439\u0431\u0456\u043B\u044C\u0448\u0435 \u043D\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u0435.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","80"],["\u041E\u0431\u0435\u0440\u0442","1 \u0433\u043E\u0434\u0438\u043D\u0430"]],b:"\u0421\u0443\u0445\u0435 \u043C\u0430\u0441\u0442\u0438\u043B\u043E \u0441\u0442\u0438\u0440\u0430\u0454 \u0446\u0430\u043F\u0444\u0443 \u0434\u043E \u043A\u043E\u043D\u0443\u0441\u0430. \u0417\u0437\u043E\u0432\u043D\u0456 \u043D\u0435\u043F\u043E\u043C\u0456\u0442\u043D\u043E, \u043F\u0456\u0434 \u043C\u0456\u043A\u0440\u043E\u0441\u043A\u043E\u043F\u043E\u043C \u0432\u0438\u0434\u043D\u043E \u043E\u0434\u0440\u0430\u0437\u0443.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},third:{n:"\u041F\u0440\u043E\u043C\u0456\u0436\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0443\u0454, \u043B\u0438\u0448\u0435 \u043C\u0456\u043D\u044F\u0454 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0435 \u0439 \u0441\u0438\u043B\u044C\u043D\u0435 \u043D\u0430 \u0448\u0432\u0438\u0434\u043A\u0435 \u0439 \u043B\u0435\u0433\u043A\u0435. \u0421\u0456\u043C \u0437 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u043E\u044E \u0445\u0432\u0438\u043B\u0438\u043D \u043D\u0430 \u043E\u0431\u0435\u0440\u0442.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","75"],["\u041E\u0431\u0435\u0440\u0442","7,5 \u0445\u0432\u0438\u043B\u0438\u043D\u0438"]],b:"\u041E\u0434\u043D\u0430 \u043F\u0438\u043B\u0438\u043D\u043A\u0430 \u043C\u0456\u0436 \u0437\u0443\u0431\u0446\u044F\u043C\u0438 \u0437\u0443\u043F\u0438\u043D\u044F\u0454 \u0432\u0435\u0441\u044C \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C, \u043F\u043E\u043A\u0438 \u043D\u0435 \u0441\u0442\u0440\u0443\u0441\u043D\u0435\u0448.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},fourth:{n:"\u0421\u0435\u043A\u0443\u043D\u0434\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u0420\u0456\u0432\u043D\u043E \u043E\u0431\u0435\u0440\u0442 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443, \u0442\u043E\u043C\u0443 \u043D\u0430 \u0439\u043E\u0433\u043E \u0432\u0456\u0441\u044C \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430\u0434\u0456\u0442\u043E \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u0443 \u0441\u0442\u0440\u0456\u043B\u043A\u0443.",f:[["\u0417\u0443\u0431\u0446\u0456\u0432","80"],["\u041E\u0431\u0435\u0440\u0442","60 \u0441\u0435\u043A\u0443\u043D\u0434"]],b:"\u0413\u043D\u0435\u0442\u044C\u0441\u044F \u0439\u043E\u0433\u043E \u0434\u043E\u0432\u0433\u0430 \u0432\u0456\u0441\u044C, \u044F\u043A\u0449\u043E \u0441\u0442\u0440\u0456\u043B\u043A\u0443 \u0437\u043D\u0456\u043C\u0430\u043B\u0438 \u0431\u0435\u0437 \u0432\u0430\u0436\u0435\u043B\u0456\u0432.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},escape:{n:"\u0410\u043D\u043A\u0435\u0440\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E",t:"\u041F\u2019\u044F\u0442\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u0441\u043A\u043E\u0448\u0435\u043D\u0438\u0445 \u0437\u0443\u0431\u0446\u0456\u0432. \u041A\u043E\u0436\u0435\u043D \u0442\u0438\u0441\u043D\u0435 \u043D\u0430 \u0440\u0443\u0431\u0456\u043D, \u0448\u0442\u043E\u0432\u0445\u0430\u0454 \u0432\u0438\u043B\u043A\u0443 \u0439 \u0437\u0430\u0432\u043C\u0438\u0440\u0430\u0454, \u0456 \u0442\u0430\u043A \u043F\u2019\u044F\u0442\u044C \u0440\u0430\u0437\u0456\u0432 \u0437\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443.",f:[["\u0414\u0456\u0430\u043C\u0435\u0442\u0440","4,5 \u043C\u043C"],["\u0417\u0443\u0431\u0446\u0456\u0432","15"]],b:"\u041D\u0430 \u043A\u0456\u043D\u0447\u0438\u043A\u0438 \u0437\u0443\u0431\u0446\u0456\u0432 \u043A\u043B\u0430\u0434\u0443\u0442\u044C \u043C\u0430\u0441\u0442\u0438\u043B\u043E \u0433\u043E\u043B\u043A\u043E\u044E. \u041A\u0440\u0430\u043F\u043B\u044F \u0437\u0430\u0432\u0431\u0456\u043B\u044C\u0448\u043A\u0438 \u0437 \u043F\u0438\u043B\u043E\u043A: \u0431\u0456\u043B\u044C\u0448\u0435 \u0432\u0436\u0435 \u0448\u043A\u043E\u0434\u0438\u0442\u044C.",w:"service",a:"\u041A\u0440\u0443\u0442\u043D\u0443\u0442\u0438"},fork:{n:"\u0410\u043D\u043A\u0435\u0440\u043D\u0430 \u0432\u0438\u043B\u043A\u0430",t:"\u0417\u0432\u0456\u0434\u0441\u0438 \u0431\u0435\u0440\u0443\u0442\u044C\u0441\u044F \xAB\u0446\u043E\u043A\xBB \u0456 \xAB\u0442\u0430\u043A\xBB: \u0434\u0432\u0430 \u0440\u0443\u0431\u0456\u043D\u0438 \u043F\u043E \u0447\u0435\u0440\u0437\u0456 \u043B\u043E\u0432\u043B\u044F\u0442\u044C \u0437\u0443\u0431 \u043A\u043E\u043B\u0435\u0441\u0430. \u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F, \u0456 \u0432\u043E\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0438\u043D\u0435\u0442\u044C\u0441\u044F.",f:[["\u0420\u0443\u0431\u0456\u043D\u0456\u0432","2"],["\u0425\u0456\u0434","15\xB0"]],b:"\u041F\u0430\u043B\u0435\u0442\u0438 \u0442\u0440\u0438\u043C\u0430\u0454 \u0448\u0435\u043B\u0430\u043A, \u0441\u043C\u043E\u043B\u0430. \u0412\u0456\u0434 \u0441\u043F\u0438\u0440\u0442\u0443 \u0432\u043E\u043D\u0430 \u0440\u043E\u0437\u0447\u0438\u043D\u044F\u0454\u0442\u044C\u0441\u044F, \u0442\u043E\u0436 \u0432\u0438\u043B\u043A\u0443 \u043C\u0438\u044E\u0442\u044C \u043E\u043A\u0440\u0435\u043C\u043E.",w:"service",a:"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442\u0438"},bridge:{n:"\u041C\u0456\u0441\u0442 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0430",t:"\u041D\u0430\u043A\u0440\u0438\u0432\u0430\u0454 \u0431\u0430\u0440\u0430\u0431\u0430\u043D \u0456 \u0442\u0440\u0438\u043C\u0430\u0454 \u0437\u0430\u0432\u043E\u0434\u043D\u0456 \u043A\u043E\u043B\u0435\u0441\u0430. \u0421\u043C\u0443\u0433\u0438 \u043F\u0440\u043E\u0440\u0456\u0437\u0430\u043D\u043E \u043F\u0456\u0441\u043B\u044F \u0442\u043E\u0433\u043E, \u044F\u043A \u0437\u043D\u044F\u043B\u0438 \u0444\u0430\u0441\u043A\u0443, \u0442\u043E\u043C\u0443 \u043A\u0440\u0430\u0439 \u0431\u043B\u0438\u0449\u0438\u0442\u044C \u0440\u0456\u0432\u043D\u043E\u044E \u043B\u0456\u043D\u0456\u0454\u044E.",f:[["\u0413\u0432\u0438\u043D\u0442\u0456\u0432","4"],["\u0421\u043C\u0443\u0433\u0430","2,4 \u043C\u043C"]],b:"\u041A\u043B\u0430\u0446\u0430\u043D\u043D\u044F \u0437\u0430\u0432\u043E\u0434\u0443 \u0440\u043E\u0431\u0438\u0442\u044C \u0441\u043E\u0431\u0430\u0447\u043A\u0430. \u041A\u043E\u043B\u0438 \u0457\u0457 \u043F\u0440\u0443\u0436\u0438\u043D\u043A\u0430 \u0441\u043B\u0430\u0431\u043D\u0435, \u0437\u0430\u0432\u043E\u0434 \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0437\u0430\u0434.",w:"spring",a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438"},cock3:{n:"\u041C\u0456\u0441\u0442 \u043F\u0440\u043E\u043C\u0456\u0436\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u041E\u0434\u0438\u043D \u0433\u0432\u0438\u043D\u0442, \u043E\u0434\u0438\u043D \u043A\u0430\u043C\u0456\u043D\u044C. \u041E\u043A\u0440\u0435\u043C\u0438\u0439 \u043C\u0456\u0441\u0442 \u043D\u0430 \u043A\u043E\u0436\u043D\u0435 \u043A\u043E\u043B\u0435\u0441\u043E \u0434\u043E\u0440\u043E\u0436\u0447\u0438\u0439, \u0437\u0430\u0442\u0435 \u043C\u0430\u0439\u0441\u0442\u0435\u0440 \u0437\u043D\u0456\u043C\u0430\u0454 \u043B\u0438\u0448\u0435 \u0442\u0435, \u0449\u043E \u0442\u0440\u0435\u0431\u0430.",f:[["\u0422\u043E\u0432\u0449\u0438\u043D\u0430","1 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041A\u0430\u043C\u0456\u043D\u044C \u0442\u0440\u0456\u0441\u043A\u0430\u0454\u0442\u044C\u0441\u044F, \u044F\u043A\u0449\u043E \u043C\u0456\u0441\u0442 \u043F\u0440\u0438\u0442\u044F\u0433\u043D\u0443\u043B\u0438, \u043D\u0435 \u0432\u043B\u0443\u0447\u0438\u0432\u0448\u0438 \u0432\u0456\u0441\u0441\u044E \u0432 \u043E\u0442\u0432\u0456\u0440.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},cock4:{n:"\u041C\u0456\u0441\u0442 \u0441\u0435\u043A\u0443\u043D\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u0420\u0443\u0431\u0456\u043D \u0442\u0443\u0442 \u043F\u0440\u0430\u0446\u044E\u0454 \u043F\u0456\u0434\u0448\u0438\u043F\u043D\u0438\u043A\u043E\u043C: \u0432\u0456\u043D \u0442\u0432\u0435\u0440\u0434\u0456\u0448\u0438\u0439 \u0437\u0430 \u0441\u0442\u0430\u043B\u044C \u0456 \u043C\u0430\u0439\u0436\u0435 \u043D\u0435 \u0441\u0442\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F.",f:[["\u041E\u0442\u0432\u0456\u0440 \u0443 \u043A\u0430\u043C\u0435\u043D\u0456","0,17 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041C\u0430\u0441\u043B\u043E \u0437\u0431\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u0447\u0430\u0448\u0435\u0447\u0446\u0456 \u043A\u0430\u043C\u0435\u043D\u044F. \u0412\u0438\u0441\u043E\u0445\u043B\u043E, \u0456 \u0432\u0456\u0441\u044C \u043F\u043E\u0447\u0438\u043D\u0430\u0454 \u0439\u043E\u0433\u043E \u043F\u0438\u043B\u044F\u0442\u0438.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},cock5:{n:"\u041C\u0456\u0441\u0442 \u0430\u043D\u043A\u0435\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u043B\u0435\u0441\u0430",t:"\u041D\u0430\u0439\u043C\u0435\u043D\u0448\u0438\u0439 \u0456\u0437 \u043C\u043E\u0441\u0442\u0456\u0432. \u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0456\u0434 \u043D\u0438\u043C \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F \u0448\u0432\u0438\u0434\u0448\u0435 \u0437\u0430 \u0432\u0441\u0456 \u0456\u043D\u0448\u0456: \u0434\u0435\u0441\u044F\u0442\u044C \u043E\u0431\u0435\u0440\u0442\u0456\u0432 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443.",f:[["\u0414\u043E\u0432\u0436\u0438\u043D\u0430","7 \u043C\u043C"],["\u0413\u0432\u0438\u043D\u0442","1"]],b:"\u041F\u0435\u0440\u0435\u043A\u0456\u0441 \u043D\u0430 \u0441\u043E\u0442\u0443 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0430, \u0456 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043B\u0435\u0436\u0430\u0447\u0438 \u0439\u0434\u0435, \u0430 \u043D\u0430 \u0440\u0443\u0446\u0456 \u0441\u0442\u0430\u0454.",w:"jewel",a:"\u041F\u0440\u043E\u0432\u0435\u0441\u0442\u0438 \u0441\u0432\u0456\u0442\u043B\u043E\u043C"},balance:{n:"\u0411\u0430\u043B\u0430\u043D\u0441",t:"\u0421\u0435\u0440\u0446\u0435. \u0428\u0442\u043E\u0432\u0445\u043D\u0456\u0442\u044C \u0439\u043E\u0433\u043E \u0439 \u0434\u0438\u0432\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u043E\u043B\u043E\u0441\u043E\u043A: \u043E\u0434\u0438\u043D\u0430\u0434\u0446\u044F\u0442\u044C \u0432\u0438\u0442\u043A\u0456\u0432 \u0434\u0438\u0445\u0430\u044E\u0442\u044C \u0456 \u043F\u043E\u0432\u0435\u0440\u0442\u0430\u044E\u0442\u044C \u043A\u043E\u043B\u0435\u0441\u043E \u043D\u0430\u0437\u0430\u0434. \u0420\u043E\u0437\u043A\u0440\u0438\u0439\u0442\u0435, \u0449\u043E\u0431 \u0434\u0456\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u0440\u0443\u0431\u0456\u043D\u043E\u0432\u043E\u0433\u043E \u043A\u0430\u043C\u0435\u043D\u044F \u0432\u043D\u0438\u0437\u0443.",f:[["\u041A\u043E\u043B\u0438\u0432\u0430\u043D\u044C \u0437\u0430 \u0434\u043E\u0431\u0443","216 000"],["\u0412\u043E\u043B\u043E\u0441\u043E\u043A","0,05 \u043C\u043C"]],b:"\u0412\u0456\u0441\u044C \u0442\u043E\u043D\u0448\u0430 \u0437\u0430 \u0432\u043E\u043B\u043E\u0441\u0438\u043D\u0443. \u041F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F \u043D\u0430 \u043F\u0456\u0434\u043B\u043E\u0433\u0443 \u0437\u0430\u0437\u0432\u0438\u0447\u0430\u0439 \u043B\u0430\u043C\u0430\u0454\u0442\u044C\u0441\u044F \u0441\u0430\u043C\u0435 \u0432\u043E\u043D\u0430.",w:"axis",a:"\u0428\u0442\u043E\u0432\u0445\u043D\u0443\u0442\u0438"},balcock:{n:"\u041C\u0456\u0441\u0442 \u0431\u0430\u043B\u0430\u043D\u0441\u0443",t:"\u0417\u043E\u043B\u043E\u0442\u0430 \u043B\u0456\u0440\u043A\u0430 \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u043F\u0440\u0443\u0436\u0438\u043D\u0438\u0442\u044C \u0432\u0456\u0434 \u0443\u0434\u0430\u0440\u0443, \u0456 \u0432\u0456\u0441\u044C \u043B\u0438\u0448\u0430\u0454\u0442\u044C\u0441\u044F \u0446\u0456\u043B\u0430. \u0412\u0430\u0436\u0456\u043B\u0435\u0446\u044C \u043F\u043E\u0440\u0443\u0447 \u0440\u043E\u0431\u0438\u0442\u044C \u0432\u043E\u043B\u043E\u0441\u043E\u043A \u043A\u043E\u0440\u043E\u0442\u0448\u0438\u043C \u0430\u0431\u043E \u0434\u043E\u0432\u0448\u0438\u043C: \u0442\u0430\u043A \u0440\u0435\u0433\u0443\u043B\u044E\u044E\u0442\u044C \u0445\u0456\u0434.",f:[["\u041A\u0430\u043C\u0435\u043D\u0456\u0432","2"],["\u041F\u043E\u043F\u0440\u0430\u0432\u043A\u0430","\xB1 60 \u0441 \u043D\u0430 \u0434\u043E\u0431\u0443"]],b:"\u041B\u0456\u0440\u043A\u0443 \u043B\u0435\u0433\u043A\u043E \u0437\u0433\u0443\u0431\u0438\u0442\u0438: \u0432\u043E\u043D\u0430 \u0442\u0440\u0438 \u043C\u0456\u043B\u0456\u043C\u0435\u0442\u0440\u0438 \u0437\u0430\u0432\u0431\u0456\u043B\u044C\u0448\u043A\u0438 \u0439 \u0432\u0456\u0434\u0441\u043A\u0430\u043A\u0443\u0454 \u0434\u0430\u043B\u0435\u043A\u043E.",w:"reg",a:"\u0428\u0442\u043E\u0432\u0445\u043D\u0443\u0442\u0438 \u0431\u0430\u043B\u0430\u043D\u0441"}},kn=Object.keys(Kn);var xa=[{id:"service",n:"\u041F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F",d:"\u0420\u043E\u0437\u0431\u0438\u0440\u0430\u043D\u043D\u044F, \u043C\u0438\u0442\u0442\u044F, \u0437\u043C\u0430\u0449\u0435\u043D\u043D\u044F, \u0440\u0435\u0433\u0443\u043B\u044E\u0432\u0430\u043D\u043D\u044F",p:[2400,2900,4800,1200],t:[7,8,14,4]},{id:"reg",n:"\u0420\u0435\u0433\u0443\u043B\u044E\u0432\u0430\u043D\u043D\u044F \u0445\u043E\u0434\u0443",d:"\u0412\u0445\u043E\u0434\u0438\u0442\u044C \u0443 \u043F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F",p:[500,600,800,0],t:[2,2,3,0]},{id:"demag",n:"\u0420\u043E\u0437\u043C\u0430\u0433\u043D\u0456\u0447\u0443\u0432\u0430\u043D\u043D\u044F",d:"\u0420\u043E\u0431\u0438\u043C\u043E \u043F\u0440\u0438 \u0432\u0430\u0441",p:[300,300,300,0],t:[0,0,0,0]},{id:"axis",n:"\u041D\u043E\u0432\u0430 \u0432\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",d:"\u041F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F \u0430\u0431\u043E \u0443\u0434\u0430\u0440\u0443",p:[1600,1800,2200,0],t:[5,5,7,0]},{id:"spring",n:"\u041D\u043E\u0432\u0430 \u0437\u0430\u0432\u043E\u0434\u043D\u0430 \u043F\u0440\u0443\u0436\u0438\u043D\u0430",d:"\u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u044C\u0441\u044F, \u0430 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u0441\u0442\u043E\u0457\u0442\u044C",p:[900,1100,1300,0],t:[4,4,5,0]},{id:"jewel",n:"\u041D\u043E\u0432\u0438\u0439 \u043A\u0430\u043C\u0456\u043D\u044C",d:"\u041E\u0434\u0438\u043D \u0440\u0443\u0431\u0456\u043D \u0437 \u043E\u043F\u0440\u0430\u0432\u043E\u044E",p:[800,800,950,0],t:[4,4,5,0]},{id:"batt",n:"\u0411\u0430\u0442\u0430\u0440\u0435\u0439\u043A\u0430",d:"\u0420\u0430\u0437\u043E\u043C \u0456\u0437 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u043E\u044E \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456\u0432",p:[0,0,0,200],t:[0,0,0,0]},{id:"glass",n:"\u041D\u043E\u0432\u0435 \u0441\u043A\u043B\u043E",d:"\u0421\u0430\u043F\u0444\u0456\u0440\u043E\u0432\u0435, \u0437\u0430 \u0440\u043E\u0437\u043C\u0456\u0440\u043E\u043C \u0431\u0435\u0437\u0435\u043B\u044F",p:[1100,1100,1300,1100],t:[3,3,3,3]},{id:"seal",n:"\u0423\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456",d:"\u0417\u0430\u043C\u0456\u043D\u0430 \u0439 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0430 \u0442\u0438\u0441\u043A\u043E\u043C",p:[600,600,800,600],t:[2,2,2,2]},{id:"dial",n:"\u0414\u043E\u0433\u043B\u044F\u0434 \u0437\u0430 \u0446\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442\u043E\u043C",d:"\u0411\u0435\u0437 \u043F\u0435\u0440\u0435\u0444\u0430\u0440\u0431\u043E\u0432\u0443\u0432\u0430\u043D\u043D\u044F",p:[700,700,900,700],t:[3,3,4,3]},{id:"polish",n:"\u041F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u043A\u043E\u0440\u043F\u0443\u0441\u0443",d:"\u0417\u0431\u0435\u0440\u0456\u0433\u0430\u0454\u043C\u043E \u0433\u0440\u0430\u043D\u0456, \u0441\u043F\u0435\u0440\u0448\u0443 \u043F\u043E\u043A\u0430\u0437\u0443\u0454\u043C\u043E \u043F\u0440\u043E\u0431\u0443",p:[1200,1200,1500,1200],t:[3,3,3,3]},{id:"strap",n:"\u041D\u043E\u0432\u0438\u0439 \u0440\u0435\u043C\u0456\u043D\u0435\u0446\u044C",d:"\u0428\u043A\u0456\u0440\u0430, \u0448\u043F\u0438\u043B\u044C\u043A\u0438 \u0432\u0445\u043E\u0434\u044F\u0442\u044C \u0443 \u0446\u0456\u043D\u0443",p:[850,850,850,850],t:[0,0,0,0]}],pn=new Set(["service"]);var Gt=n=>document.querySelector(n);var cs=[{n:"\u0421\u043F\u0440\u0430\u0432\u043D\u0438\u0439",rate:4,amp:290,be:.2,noise:.5,vol:1,t:"\u0406\u0434\u0435 \u0440\u0456\u0432\u043D\u043E",p:"\u041B\u0456\u043D\u0456\u044F \u043C\u0430\u0439\u0436\u0435 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u0430, \u0434\u0432\u0456 \u0434\u043E\u0440\u0456\u0436\u043A\u0438 \u0437\u043B\u0438\u0432\u0430\u044E\u0442\u044C\u0441\u044F. \u0422\u0430\u043A\u0438\u0439 \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A \u043C\u043E\u0436\u043D\u0430 \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u043E\u0441\u0438\u0442\u0438.",c:"\u041D\u0456\u0447\u043E\u0433\u043E \u0440\u043E\u0431\u0438\u0442\u0438 \u043D\u0435 \u0442\u0440\u0435\u0431\u0430.",w:[]},{n:"\u041F\u043E\u0441\u043F\u0456\u0448\u0430\u0454",rate:95,amp:272,be:.4,noise:.8,vol:1,t:"\u041D\u0430\u043C\u0430\u0433\u043D\u0456\u0447\u0435\u043D\u0438\u0439",p:"\u0412\u0438\u0442\u043A\u0438 \u0432\u043E\u043B\u043E\u0441\u043A\u0430 \u0437\u043B\u0438\u043F\u0430\u044E\u0442\u044C\u0441\u044F, \u0431\u0430\u043B\u0430\u043D\u0441 \u043A\u043E\u043B\u0438\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u0448\u0432\u0438\u0434\u0448\u0435. \u041B\u0456\u043D\u0456\u044F \u043A\u0440\u0443\u0442\u043E \u0439\u0434\u0435 \u0432\u0433\u043E\u0440\u0443.",c:"\u0420\u043E\u0437\u043C\u0430\u0433\u043D\u0456\u0447\u0443\u0432\u0430\u043D\u043D\u044F: 300 \u0433\u0440\u043D, \u043F\u043E\u043A\u0438 \u0432\u0438 \u0447\u0435\u043A\u0430\u0454\u0442\u0435.",w:["demag"],d:"balance"},{n:"\u0412\u0456\u0434\u0441\u0442\u0430\u0454",rate:-48,amp:188,be:.9,noise:5,vol:.5,t:"\u0417\u0430\u0441\u043E\u0445\u043B\u043E \u043C\u0430\u0441\u0442\u0438\u043B\u043E",p:"\u0423\u0434\u0430\u0440 \u0441\u043B\u0430\u0431\u043A\u0438\u0439, \u043A\u0440\u0430\u043F\u043A\u0438 \u0440\u043E\u0437\u0441\u0438\u043F\u0430\u044E\u0442\u044C\u0441\u044F, \u0430\u043C\u043F\u043B\u0456\u0442\u0443\u0434\u0430 \u0432\u043F\u0430\u043B\u0430 \u043D\u0438\u0436\u0447\u0435 200\xB0. \u0414\u0435\u0442\u0430\u043B\u0456 \u0432\u0436\u0435 \u0442\u0440\u0443\u0442\u044C\u0441\u044F \u043D\u0430\u0441\u0443\u0445\u043E.",c:"\u041F\u043E\u0432\u043D\u0435 \u0447\u0438\u0449\u0435\u043D\u043D\u044F: \u0432\u0456\u0434 2 400 \u0433\u0440\u043D, 7 \u0434\u043D\u0456\u0432.",w:["service"],d:"escape"},{n:"\u041A\u0443\u043B\u044C\u0433\u0430\u0454 \u043F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F",rate:-14,amp:236,be:5.2,noise:1.6,vol:.85,t:"\u041F\u043E\u0433\u043D\u0443\u0442\u0430 \u0432\u0456\u0441\u044C \u0431\u0430\u043B\u0430\u043D\u0441\u0443",p:"\u0414\u0432\u0456 \u0434\u043E\u0440\u0456\u0436\u043A\u0438 \u0440\u043E\u0437\u0456\u0439\u0448\u043B\u0438\u0441\u044F: \xAB\u0446\u043E\u043A\xBB \u0456 \xAB\u0442\u0430\u043A\xBB \u0440\u0456\u0437\u043D\u043E\u0457 \u0434\u043E\u0432\u0436\u0438\u043D\u0438. \u0412\u0438 \u0446\u0435 \u043F\u043E\u0447\u0443\u0454\u0442\u0435.",c:"\u0417\u0430\u043C\u0456\u043D\u0430 \u043E\u0441\u0456: 1 600 \u0433\u0440\u043D, 5 \u0434\u043D\u0456\u0432.",w:["axis"],d:"balance"},{n:"\u0406\u0434\u0435 \u0440\u0438\u0432\u043A\u0430\u043C\u0438",rate:20,amp:214,be:1.8,noise:9,wave:26,vol:.7,t:"\u0411\u0443\u043B\u0430 \u0432\u043E\u0434\u0430",p:"\u0425\u0456\u0434 \u0433\u0443\u043B\u044F\u0454 \u0445\u0432\u0438\u043B\u0435\u044E: \u0434\u0435\u0441\u044C \u0443 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0456 \u0456\u0440\u0436\u0430 \u0430\u0431\u043E \u0431\u0440\u0443\u0434, \u0456 \u043A\u043E\u043B\u0435\u0441\u043E \u0449\u043E\u043E\u0431\u0435\u0440\u0442\u0443 \u0441\u043F\u043E\u0442\u0438\u043A\u0430\u0454\u0442\u044C\u0441\u044F.",c:"\u0427\u0438\u0449\u0435\u043D\u043D\u044F \u0439 \u043D\u043E\u0432\u0456 \u0443\u0449\u0456\u043B\u044C\u043D\u044E\u0432\u0430\u0447\u0456: \u0432\u0456\u0434 3 000 \u0433\u0440\u043D.",w:["service","seal"],d:"crown"}],Ks=0,va=0,zi=Gt("#trace"),mn=zi.getContext("2d"),rh=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)-.5};cs.forEach((n,t)=>{let e=document.createElement("button");e.type="button",e.setAttribute("role","radio"),e.textContent=n.n,e.onclick=()=>ah(t),Gt(".cases").append(e)});Gt(".cases").addEventListener("keydown",n=>{let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[n.key];t&&(n.preventDefault(),ah((Ks+t+cs.length)%cs.length),Gt(".cases").children[Ks].focus())});function ah(n){Ks=n;let t=cs[n];[...Gt(".cases").children].forEach((e,i)=>{e.setAttribute("aria-checked",i===n),e.tabIndex=i===n?0:-1}),Gt("#r1").textContent=(t.rate>0?"+":"\u2212")+Math.abs(t.rate)+" \u0441",Gt("#r2").textContent=t.amp+"\xB0",Gt("#r3").textContent=String(t.be).replace(".",",")+" \u043C\u0441",Gt("#vt").textContent=t.t,Gt("#vp").textContent=t.p,Gt("#vc").textContent=t.c,Gt("#take").hidden=Gt("#blame").hidden=!t.d,Gt("#blame").dataset.open=t.d||"",Ma()}function Ma(){let n=Math.min(devicePixelRatio||1,2),t=zi.clientWidth,e=zi.clientHeight;if(!t)return;(zi.width!==Math.round(t*n)||zi.height!==Math.round(e*n))&&(zi.width=Math.round(t*n),zi.height=Math.round(e*n)),mn.setTransform(n,0,0,n,0,0),mn.clearRect(0,0,t,e),mn.strokeStyle="rgba(16,21,29,.13)",mn.lineWidth=1,mn.beginPath();for(let c=e%32/2;c<e;c+=32)mn.moveTo(0,c),mn.lineTo(t,c);let i=4,s=va*i%80;for(let c=t-s;c>-80;c-=80)mn.moveTo(c,0),mn.lineTo(c,e);mn.stroke();let r=cs[Ks],o=Math.ceil(t/i),a=Math.floor(va);for(let c=0;c<=o;c++){let l=a-c,h=t-14-(va-l)*i,u=e/2-l*r.rate*.0125*(r.rate>50?1.2:1)+(l%2?1:-1)*r.be*6.5+rh(l)*r.noise*5+(r.wave?Math.sin(l/19)*r.wave:0);u=(u%e+e)%e,mn.fillStyle=l%2?"#1b3cb8":"#c8073a",mn.beginPath(),mn.arc(h,u,c?2.1:5,0,7),mn.fill()}}var cn,ya=0,Ur=0,ba=!1,oh;function gi(n,t,e){[[0,.45,3400],[.006,.3,5200],[.0135,1,e?2900:2500]].forEach(([i,s,r])=>{let o=cn.createBufferSource(),a=cn.createBiquadFilter(),c=cn.createGain();o.buffer=oh,a.type="bandpass",a.frequency.value=r,a.Q.value=5,c.gain.setValueAtTime(t*s*1.6,n+i),c.gain.exponentialRampToValueAtTime(5e-4,n+i+.045),o.connect(a).connect(c).connect(cn.destination),o.start(n+i),o.stop(n+i+.06)})}function Ax(){if(!ba)return;let n=cs[Ks];for(;ya<cn.currentTime+.25;){let t=n.be>3?.034:n.be*.002;gi(Math.max(cn.currentTime,ya+(Ur%2?t:-t)+rh(Ur)*n.noise*.0022),n.vol*(1+rh(Ur+9)*n.noise*.07),Ur%2),ya+=.2,Ur++}}function Sa(n){n&&hd(),ba=n,Gt("#play").textContent=n?"\u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A":"\u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A",Gt("#play").setAttribute("aria-pressed",n)}var cd=!1,ld=n=>cd=n;function hd(){if(!cn){cn=new(window.AudioContext||window.webkitAudioContext),oh=cn.createBuffer(1,cn.sampleRate*.08,cn.sampleRate);let n=oh.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}return cn.resume(),ya=cn.currentTime+.05,cn}Gt("#play").onclick=()=>Sa(!ba);setInterval(Ax,60);var ud=["\u041C\u0435\u0445\u0430\u043D\u0456\u0447\u043D\u0438\u0439","\u0417 \u0430\u0432\u0442\u043E\u043F\u0456\u0434\u0437\u0430\u0432\u043E\u0434\u043E\u043C","\u0425\u0440\u043E\u043D\u043E\u0433\u0440\u0430\u0444","\u041A\u0432\u0430\u0440\u0446\u043E\u0432\u0438\u0439"],Tn=0,Nr=n=>n.toLocaleString("uk-UA").replace(/\s/g,"\xA0")+"\xA0\u0433\u0440\u043D";Gt(".kinds>div").innerHTML=ud.map((n,t)=>`<label><input type="radio" name="kind" value="${t}" ${t?"":"checked"}><span>${n}</span></label>`).join("");Gt(".kinds").onchange=n=>{Tn=+n.target.value,Qs()};var dd=n=>n.getDay()>1&&!(n.getMonth()===0&&n.getDate()===1),Fr=[];for(let n=new Date,t=0;Fr.length<6&&t<20;t++)n=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),dd(n)&&Fr.push(n);Gt(".days").innerHTML=Fr.map((n,t)=>`<label><input type="radio" name="day" value="${t}" ${t?"":"checked"}><span>${n.toLocaleDateString("uk-UA",{weekday:"short"})}<b>${n.getDate()}</b>${n.toLocaleDateString("uk-UA",{month:"short"}).replace(".","")}</span></label>`).join("");Gt(".days").onchange=wa;function Qs(){Gt(".works>div").innerHTML=xa.filter(n=>n.p[Tn]).map(n=>{let t=n.id==="reg"&&pn.has("service");return`<label><input type="checkbox" value="${n.id}" ${pn.has(n.id)||t?"checked":""} ${t?"disabled":""}><span><b>${n.n}</b><small>${n.d}</small></span><em>${t?"\u0432\u0445\u043E\u0434\u0438\u0442\u044C":Nr(n.p[Tn])}</em></label>`}).join(""),wa()}Gt(".works").onchange=n=>{let t=n.target.value;n.target.checked?pn.add(t):pn.delete(t),Qs(),Gt(`.works input[value="${t}"]`).focus({preventScroll:!0})};function wa(){let n=xa.filter(s=>s.p[Tn]&&pn.has(s.id)&&!(s.id==="reg"&&pn.has("service"))),t=n.reduce((s,r)=>s+r.p[Tn],0),e=Math.max(0,...n.map(s=>s.t[Tn])),i=new Date(Fr[+Gt(".days input:checked").value]);for(i.setDate(i.getDate()+e);!dd(i);)i.setDate(i.getDate()+1);Gt("#tw").textContent=Gt("#model").value.trim()||ud[Tn]+" \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A",Gt("#tl").replaceChildren(...(n.length?n:[{n:"\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",p:[0,0,0,0]}]).map(s=>{let r=document.createElement("li");return r.innerHTML=`<span>${s.n}</span><span>${s.p[Tn]?Nr(s.p[Tn]):"\u0431\u0435\u0437\u043A\u043E\u0448\u0442\u043E\u0432\u043D\u043E"}</span>`,r})),Gt("#ts").textContent=Nr(t),Gt("#td").textContent=i.toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),Gt("#ticket").classList.remove("done"),Gt("#print").hidden=!0,Gt("#tn").textContent="\u0447\u0435\u0440\u043D\u0435\u0442\u043A\u0430",Gt("#tc").textContent="\u0417\u0430\u043F\u043E\u0432\u043D\u0456\u0442\u044C \u0444\u043E\u0440\u043C\u0443, \u0456 \u0442\u0443\u0442 \u0437\u2019\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043D\u043E\u043C\u0435\u0440.",Gt("#err").textContent=""}Gt("#model").oninput=Gt("#name").oninput=wa;Gt("#calc").onsubmit=n=>{n.preventDefault();let t=Gt("#name").value.trim();if(!t){Gt("#err").textContent="\u041D\u0430\u043F\u0438\u0448\u0456\u0442\u044C \u0456\u043C\u2019\u044F, \u0449\u043E\u0431 \u043F\u0456\u0434\u043F\u0438\u0441\u0430\u0442\u0438 \u043A\u0432\u0438\u0442\u0430\u043D\u0446\u0456\u044E.",Gt("#name").focus();return}wa();let e=Fr[+Gt(".days input:checked").value];Gt("#tn").textContent="\u2116 "+(1e3+Math.floor(Math.random()*9e3)),Gt("#tc").textContent=`${t}, \u0447\u0435\u043A\u0430\u0454\u043C\u043E \u0432\u0430\u0441 ${e.toLocaleDateString("uk-UA",{day:"numeric",month:"long"})} \u0437 10:00 \u0434\u043E 19:00. \u0426\u0435 \u043A\u043E\u043D\u0446\u0435\u043F\u0442, \u0437\u0430\u044F\u0432\u043A\u0443 \u043D\u0456\u043A\u0443\u0434\u0438 \u043D\u0435 \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.`,Gt("#ticket").classList.add("done"),Gt("#print").hidden=!1,innerWidth<860&&Gt("#ticket").scrollIntoView({block:"center"})};Gt("#print").onclick=()=>print();Gt("#take").onclick=()=>{pn.clear(),cs[Ks].w.forEach(n=>pn.add(n)),Tn===3&&(Tn=0,Gt(".kinds input").checked=!0),Qs(),Gt("#vartist").scrollIntoView()};Qs();ah(0);var ch=(n,t,e)=>{let i=zi.getBoundingClientRect();i.bottom>0&&i.top<t?(e||(va+=n*5),Ma()):ba&&(i.bottom<-t||i.top>t*2)&&Sa(!1)},fd=n=>{let t=xa.find(e=>e.id===n);return t&&t.p[Tn]?{...t,k:Tn}:null};function _i(n){if(cd||!n)return;hd();let t=cn.currentTime+.01;if(n==="tick")gi(t,.9,Math.random()<.5);else if(n==="lamp")gi(t,.5,0),gi(t+.05,.25,1);else if(n==="beat")for(let e=0;e<26;e++)gi(t+e*.2,.85*Math.exp(-e*.09),e%2);else if(n==="wind")for(let e=0;e<4;e++)gi(t+e*.07+e*e*.006,.55+e*.08,e%2);else if(n==="unwind")for(let e=0;e<30;e++)gi(t+e*.024+e*e*4e-4,.45*Math.exp(-e*.05),e%2);else if(n==="spin"){let e=.03,i=0;for(let s=0;s<26;s++)gi(t+i,.16*Math.exp(-s*.07),s%2),i+=e,e*=1.09}else n==="soft"&&gi(t,.12,0)}var wt=n=>document.querySelector(n),Qr=n=>[...document.querySelectorAll(n)],vi=document.documentElement,Be=matchMedia("(prefers-reduced-motion: reduce)").matches||!1,{lerp:We,clamp:Ue,smootherstep:Vn}=Wu,fh=n=>String(n).padStart(2,"0"),ph=[],pd=-1;Qr("h1>span").forEach(n=>{let t=n.textContent;n.textContent="";for(let e of t){let i=document.createElement("i");i.textContent=e===" "?"\xA0":e,n.append(i),e!==" "&&ph.push(i)}});function Cx(n){let t=Math.floor(n/1e3);if(t===pd)return;pd=t;let e=t%ph.length;ph.forEach((i,s)=>i.className=s===e?"on":Math.abs(s-e)===1?"near":"")}wt("#spec").innerHTML=kn.map((n,t)=>`<li><button data-open="${n}"><img src="img/${n}.webp" alt="" width="240" height="240" loading="lazy"><span>${Kn[n].n}</span><i>${fh(t+1)}</i></button></li>`).join("");wt("#strip").innerHTML='<button role="option" data-id=""><b>\u0412\u0435\u0441\u044C</b></button>'+kn.map((n,t)=>`<button role="option" data-id="${n}" aria-label="${Kn[n].n}"><img src="img/${n}.webp" alt="" width="120" height="120" loading="lazy"></button>`).join("");var q={on:!1,id:"",ex:0,exTo:0,zoom:1,zoomTo:1,q:new Ge,qTo:null,vx:0,vy:0,idle:!0,t:0,iso:0,from:null},ds=wt("#view"),Ed=wt("#page"),ie=null,us=null,Vr=!0,Rx={n:"\u0413\u043E\u0434\u0438\u043D\u043D\u0438\u043A",t:"\u041F\u043E\u0442\u044F\u0433\u043D\u0456\u0442\u044C \u043F\u043E\u0432\u0437\u0443\u043D\u043E\u043A, \u0456 \u043C\u0435\u0445\u0430\u043D\u0456\u0437\u043C \u0440\u043E\u0437\u0456\u0439\u0434\u0435\u0442\u044C\u0441\u044F \u0432\u0437\u0434\u043E\u0432\u0436 \u043E\u0441\u0456. \u0422\u043E\u0440\u043A\u043D\u0456\u0442\u044C\u0441\u044F \u0431\u0443\u0434\u044C-\u0447\u043E\u0433\u043E, \u0449\u043E\u0431 \u0443\u0437\u044F\u0442\u0438 \u0446\u0435 \u043E\u043A\u0440\u0435\u043C\u043E.",b:""},Xe=(n,t,e=0)=>new Ge().setFromEuler(new Mn(n,t,e)),Ix=()=>innerHeight>innerWidth;function qr(n,t){let e=ie&&ie.by[n],i=Ix();if(!n)return t>.3?i?Xe(-1.12,.34,0):Xe(-.36,.92,0):Xe(-.42,-.5,.1);if(!e)return Xe(0,0);let s=e.back?Math.PI:0;return t>.3&&!n.startsWith("strap")&&n!=="crown"?i?Xe(-1.05,s+.35):Xe(-.42,s+.95):n.startsWith("strap")?Xe(-.95,n==="strapA"?.5:-.5,.35):n==="crown"?t>.3?i?Xe(.3,-.45,-1.15):Xe(.35,-.25):Xe(.35,.75):["hour","minute","second"].includes(n)?Xe(-.7,-.45,.5):Xe(-.62,s+.5)}function Px(n){let t=wt("#roll"),e=document.createElement("span");e.textContent=n;let i=t.lastElementChild;t.append(e),i&&!Be?(i.className="out",e.className="in",i.addEventListener("animationend",()=>i.remove(),{once:!0}),setTimeout(()=>i.remove(),600)):i&&i.remove()}function Ad(){let n=q.id,t=Kn[n]||Rx,e=kn.indexOf(n),i=ie&&ie.by[n];Px(fh(n?e+1:kn.length)),wt("#vn").textContent=t.n,wt("#vd").textContent=t.t,wt("#vb").textContent=t.b,wt("#txt").scrollTop=0;let s=n?t.f:[["\u0412\u0443\u0437\u043B\u0456\u0432",kn.length],["\u0414\u0435\u0442\u0430\u043B\u0435\u0439",ie?ie.count:"\u2014"]];wt("#vf").replaceChildren(...s.map(([o,a])=>{let c=document.createElement("div"),l=document.createElement("dt"),h=document.createElement("dd");return l.textContent=o,h.textContent=a,c.append(l,h),c})),wt("#act").hidden=!Vr||!!n&&!t.a,wt("#act").textContent=n?t.a:"\u0417\u0430\u0432\u0435\u0441\u0442\u0438";let r=i&&i.pcs.length<2;wt(".cal").classList.toggle("off",!!r||!Vr),wt("#ex").disabled=!!r||!Vr,wt("#back span").textContent=n&&q.from==="whole"?"\u0414\u043E \u0433\u043E\u0434\u0438\u043D\u043D\u0438\u043A\u0430":"\u0414\u043E \u0441\u0430\u0439\u0442\u0443",Cd(),Qr("#strip button").forEach(o=>{let a=o.dataset.id===n;if(o.setAttribute("aria-selected",a),a){let c=wt("#strip");c.scrollTo({left:o.offsetLeft-c.clientWidth/2+o.clientWidth/2,behavior:Be?"auto":"smooth"})}}),Vr||(wt("#stage").innerHTML=`<img src="img/${n||"whole"}.webp" alt="${t.n}">`),Dx(),ds.classList.toggle("whole",!n),Pa=wt(".card").getBoundingClientRect().top}function Cd(){let n=Kn[q.id],t=n&&fd(n.w),e=wt("#add");if(e.hidden=!t,t){let i=pn.has(n.w);e.textContent=i?`${t.n}: \u0443 \u0440\u043E\u0437\u0440\u0430\u0445\u0443\u043D\u043A\u0443`:`${t.n}, ${Nr(t.p[t.k])}`,e.setAttribute("aria-pressed",i)}}wt("#add").onclick=()=>{let n=Kn[q.id].w;pn.has(n)?pn.delete(n):pn.add(n),Qs(),Cd(),_i("tick")};var nr=null;function Hi(n,t={}){var r,o;let e=!q.on,i=q.id,s=t.dir||1;if(e?(nr=document.activeElement,fs(null),q.on=!0,q.idle=!0,ds.hidden=!1,Sa(!1),Ed.inert=!0,vi.classList.add("viewing"),t.pop||history.pushState({v:n},"","#detal"+(n?"="+n:"")),q.from=n?"site":"whole",_i("lamp"),requestAnimationFrame(()=>ds.classList.add("in"))):t.pop||history.replaceState({v:n},"","#detal"+(n?"="+n:"")),!e&&!n&&(q.from="whole"),q.id=n,q.zoomTo=1,q.vx=q.vy=0,ie){if(e||!n||!i?(q.qTo=qr(n,0),e&&q.q.copy(n?q.qTo:qr("",0))):(q.q.copy(qr(n,0)),q.qTo=null),n&&i&&i!==n){let a=ie.by[i],c=ie.by[n];a.slTo=-s,c.w=1,c.sl=s,c.slTo=0,c.e=0}else if(n){let a=ie.by[n];a.sl=a.slTo=0,e&&!Ux()&&(a.w=.6)}}za(n?0:(o=t.ex)!=null?o:e?1:(r=q.exWhole)!=null?r:1,!0),n||(q.exWhole=q.exTo),Ad(),e&&wt("#stage").focus({preventScroll:!0}),Lx()}function Rd(n){var t,e;q.on&&(q.on=!1,q.t0=performance.now(),vi.classList.remove("viewing"),ds.classList.remove("in"),Ed.inert=!1,setTimeout(()=>{q.on||(ds.hidden=!0)},Be?0:350),q.exTo=0,_i("lamp"),n||(((t=history.state)==null?void 0:t.v)!==void 0?history.back():history.replaceState(null,"",location.pathname+location.search)),(e=nr==null?void 0:nr.focus)==null||e.call(nr,{preventScroll:!0}),wt("#tags").replaceChildren(),wt("#wires").replaceChildren(),gn=null)}addEventListener("popstate",()=>{let n=/^#detal(?:=(\w+))?$/.exec(location.hash);n?Hi(Kn[n[1]]?n[1]:"",{pop:!0}):Rd(!0)});function La(n){let t=kn.length,e=kn.indexOf(q.id);Hi(kn[e<0?n>0?0:t-1:(e+n+t)%t],{dir:n}),_i("tick")}function za(n,t){let e=q.exTo;q.exTo=n,wt("#ex").value=n*100,wt(".cal").style.setProperty("--v",n),wt("#cl").classList.toggle("on",n<.05),wt("#cr").classList.toggle("on",n>.95),q.id||(q.exWhole=n),ie&&e>.3!=n>.3&&!(t&&q.id)&&(q.qTo=qr(q.id,n))}var Lx=()=>{wt("#hint").textContent=matchMedia("(pointer:coarse)").matches?"\u041A\u0440\u0443\u0442\u0456\u0442\u044C \u0456 \u043D\u0430\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435":"\u041A\u0440\u0443\u0442\u0456\u0442\u044C \u043C\u0438\u0448\u0435\u044E, \u043D\u0430\u0431\u043B\u0438\u0436\u0430\u0439\u0442\u0435 \u043A\u043E\u043B\u0456\u0449\u0430\u0442\u043A\u043E\u043C",wt("#hint").className="on"};wt("#ex").oninput=n=>za(n.target.value/100);wt("#cl").onclick=n=>{n.preventDefault(),za(0),_i("tick")};wt("#cr").onclick=n=>{n.preventDefault(),za(1),_i("tick")};wt("#prev").onclick=()=>La(-1);wt("#next").onclick=()=>La(1);wt("#zin").onclick=()=>Jr(1.35);wt("#zout").onclick=()=>Jr(1/1.35);var Jr=n=>q.zoomTo=Ue(q.zoomTo*n,.55,5);wt("#back").onclick=()=>q.id&&q.from==="whole"?Hi(""):Rd();wt("#mute").onclick=()=>{let n=wt("#mute").getAttribute("aria-pressed")==="true";wt("#mute").setAttribute("aria-pressed",!n),ld(n),_i("tick")};var Hr=0,_h=()=>{if(!ie)return;let n=ie.act(q.id||"crown");n?_i(n):Hr=1};wt("#act").onclick=_h;wt("#strip").onclick=n=>{let t=n.target.closest("button");t&&t.dataset.id!==q.id&&Hi(t.dataset.id,{dir:kn.indexOf(t.dataset.id)>kn.indexOf(q.id)?1:-1})};document.addEventListener("click",n=>{let t=n.target.closest("[data-open]");t&&Hi(t.dataset.open)});addEventListener("keydown",n=>{if(!q.on)return;if(n.key==="Escape"){n.preventDefault(),wt("#back").click();return}if(n.key==="Tab"){let e=[...ds.querySelectorAll('button,input,[tabindex="0"]')].filter(r=>!r.disabled&&r.offsetParent),i=e[0],s=e[e.length-1];n.shiftKey&&document.activeElement===i?(n.preventDefault(),s.focus()):!n.shiftKey&&document.activeElement===s&&(n.preventDefault(),i.focus());return}if(n.target.id==="ex")return;let t={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]}[n.key];t&&(n.target.id==="stage"||n.target===document.body)?(n.preventDefault(),Id(t[0],t[1]),q.vx=t[0]*.25,q.vy=t[1]*.25,q.idle=!1):n.key==="+"||n.key==="="?Jr(1.25):n.key==="-"?Jr(.8):n.key==="PageDown"?La(1):n.key==="PageUp"?La(-1):(n.key===" "||n.key==="Enter")&&n.target.id==="stage"&&(n.preventDefault(),_h())});var gn=null;function Dx(){wt("#tags").replaceChildren(),wt("#wires").replaceChildren(),gn=null}var Id=(n,t)=>{q.qTo=null,q.q.premultiply(Xe(t,n)),q.q.normalize()},Gn,Ce=0,le=0,Ke=!1,mh=1,Xn,Hn,Wn,xi,Da,gh,Ra=Math.min(innerWidth,innerHeight)<600||(navigator.deviceMemory||8)<=3,md=Qr("main>section"),Pd=Qr(".see"),Yr=Qr("#rozbyrannia li");function Gr(){Ce=innerWidth,le=q.on?innerHeight:wt("#gl").clientHeight||innerHeight,Ke=le>Ce,Gn&&(Gn.setPixelRatio(Math.min(devicePixelRatio||1,Ra?2:1.75)*mh),Gn.setSize(Ce,le,!1)),Ma(),q.on&&gn&&(gn=null)}function Ux(){return Pd.some(n=>{let t=n.getBoundingClientRect();return n.id!=="voronennia"&&t.bottom>le*.4&&t.top<le*.6})}var Wr=[[20,"#c9d0d5","\u041F\u043E\u043B\u0456\u0440\u043E\u0432\u0430\u043D\u0430 \u0441\u0442\u0430\u043B\u044C"],[195,"#c9d0d5","\u0429\u0435 \u0441\u0456\u0440\u0430. \u0413\u0440\u0456\u0439\u0442\u0435 \u0434\u0430\u043B\u0456"],[225,"#e6d08a","\u0421\u043E\u043B\u043E\u043C\u2019\u044F\u043D\u0438\u0439. \u0422\u0430\u043A \u0433\u0430\u0440\u0442\u0443\u044E\u0442\u044C \u0440\u0456\u0437\u0446\u0456"],[250,"#c98a35","\u0411\u0440\u043E\u043D\u0437\u043E\u0432\u0438\u0439"],[268,"#8c4438","\u0427\u0435\u0440\u0432\u043E\u043D\u043E-\u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u0438\u0439"],[283,"#5d2a78","\u041F\u0443\u0440\u043F\u0443\u0440\u043E\u0432\u0438\u0439. \u0423\u0436\u0435 \u0431\u043B\u0438\u0437\u044C\u043A\u043E"],[296,"#1f35ad","\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435"],[309,"#1d49c4","\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435"],[325,"#4d86cf","\u0411\u043B\u0430\u043A\u0438\u0442\u043D\u0438\u0439. \u041F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438"],[350,"#a3b6bf","\u0421\u0456\u0440\u0438\u0439. \u041A\u043E\u043B\u0456\u0440 \u0437\u0433\u043E\u0440\u0456\u0432"]].map(([n,t,e])=>({t:n,c:new zt(t),n:e})),Qn=new zt(Wr[0].c),En=wt("#burn"),ze=20,Ua=!1,Xr=!1;function Na(n){let t=0;for(;t<Wr.length-2&&n>Wr[t+1].t;)t++;let e=Wr[t],i=Wr[t+1];return Qn.lerpColors(e.c,i.c,Ue((n-e.t)/(i.t-e.t),0,1)),n>=291&&n<=314?"\u0421\u0438\u043D\u0456\u0439! \u0412\u0456\u0434\u043F\u0443\u0441\u043A\u0430\u0439\u0442\u0435":n<195&&n>40?"\u0429\u0435 \u0441\u0456\u0440\u0430. \u0413\u0440\u0456\u0439\u0442\u0435 \u0434\u0430\u043B\u0456":e.n}function ir(n){n&&ze>=350||(Ua&&!n&&ze>60&&(Xr=ze>=291&&ze<=314,wt("#tone").textContent=Xr?"\u0427\u0438\u0441\u0442\u0438\u0439 \u0441\u0438\u043D\u0456\u0439. \u0421\u0442\u0440\u0456\u043B\u043A\u0438 \u0432\u043D\u0438\u0437\u0443 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438 \u0442\u0435\u043F\u0435\u0440 \u0446\u044C\u043E\u0433\u043E \u0441\u0430\u043C\u043E\u0433\u043E \u043A\u043E\u043B\u044C\u043E\u0440\u0443.":ze<291?Na(ze)+". \u041C\u043E\u0436\u043D\u0430 \u0433\u0440\u0456\u0442\u0438 \u0434\u0430\u043B\u0456.":"\u041F\u0435\u0440\u0435\u0433\u0440\u0456\u043B\u0438. \u0426\u0435\u0439 \u043A\u043E\u043B\u0456\u0440 \u0443\u0436\u0435 \u043D\u0435 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u0438, \u043B\u0438\u0448\u0435 \u0441\u043F\u043E\u043B\u0456\u0440\u0443\u0432\u0430\u0442\u0438.",wt("#again").hidden=ze<291,ie&&ie.M.blue.color.copy(ze>210?Qn:new zt("#2347c4")).multiplyScalar(Xr?.9:1.1)),Ua=n,En.textContent=n?"\u0413\u0440\u0456\u0454\u0442\u044C\u0441\u044F":ze<291?"\u0422\u0440\u0438\u043C\u0430\u0439\u0442\u0435, \u0449\u043E\u0431 \u0433\u0440\u0456\u0442\u0438":Xr?"\u0413\u043E\u0442\u043E\u0432\u043E":"\u041F\u0435\u0440\u0435\u0433\u0440\u0456\u0442\u043E",En.disabled=!n&&ze>=291)}function Ld(n){if(!Ua)return Na(ze);ze=Math.min(352,ze+n*(ze<190?105:26));let t=Na(ze);wt("#deg").textContent=Math.round(ze)+" \xB0C",wt("#tone").textContent!==t&&(wt("#tone").textContent=t),ze>=351&&ir(!1)}En.addEventListener("pointerdown",n=>{var t;n.preventDefault(),(t=En.setPointerCapture)==null||t.call(En,n.pointerId),En.focus(),ir(!0)});for(let n of["pointerup","pointercancel","lostpointercapture","blur"])En.addEventListener(n,()=>Ua&&ir(!1));En.addEventListener("keydown",n=>{(n.key===" "||n.key==="Enter")&&!n.repeat&&(n.preventDefault(),ir(!0))});En.addEventListener("keyup",n=>{(n.key===" "||n.key==="Enter")&&ir(!1)});En.addEventListener("contextmenu",n=>n.preventDefault());wt("#again").onclick=()=>{ze=20,Xr=!1,wt("#again").hidden=!0,ir(!1),En.disabled=!1,wt("#tone").textContent="\u041F\u043E\u043B\u0456\u0440\u043E\u0432\u0430\u043D\u0430 \u0441\u0442\u0430\u043B\u044C",wt("#deg").textContent="20 \xB0C",Na(20),En.focus()};var gd=new ha,Or=[],hs=0,Fa=0,Oa=0,Pn=null,Dd=0,Ud=0,Ta=0,Ea=0,Ba=0;function _d(n,t){gd.setFromCamera({x:n/Ce*2-1,y:1-t/le*2},Hn),Or.length=0;for(let r of ie.parts)r.g.visible&&gd.intersectObject(r.g,!0,Or);Or.sort((r,o)=>r.distance-o.distance);let e=Or.find(r=>r.object.material!==ie.M.glass&&!r.object.userData.flat)||Or[0];if(!e)return null;let i=e.object,s=null;for(;i&&!i.userData.part;)i.userData.pc&&(s=i.userData.pc),i=i.parent;return i&&{p:i.userData.part,pc:s}}function ka(n,t,e){if(!ie)return null;let i=_d(n,t);if(!i&&e)for(let s=0;s<8&&!i;s++)i=_d(n+Math.cos(s*.785)*16,t+Math.sin(s*.785)*16);return i}var Br=wt("#tip");function fs(n,t,e){var i;Br.textContent=n?q.on&&q.id?((i=n.pc)==null?void 0:i.name)||"":Kn[n.p.id].n:"",Br.className=Br.textContent?"on":"",Br.style.translate=`${Math.min(t+18,Ce-Br.offsetWidth-10)}px ${e+20}px`}for(let n of["scroll","blur"])addEventListener(n,()=>fs(null),{passive:!0});document.documentElement.addEventListener("pointerleave",()=>fs(null));var Nd=n=>{var t,e;return((e=(t=n.target).closest)==null?void 0:e.call(t,".see"))&&!n.target.closest("a,button,input,.heat")};addEventListener("pointerdown",n=>{q.on||!Nd(n)||n.button||(Pn={x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()})});addEventListener("pointermove",n=>{if(Dd=n.clientX/Ce*2-1,Ud=n.clientY/le*2-1,!q.on&&(Pn&&(Oa=(n.clientX-Pn.x)*.008,hs+=Oa,Fa=Ue(Fa+(n.clientY-Pn.y)*.004,-.6,.6),Pn.x=n.clientX,Pn.y=n.clientY),n.pointerType==="mouse"&&performance.now()-Ba>70)){Ba=performance.now();let t=!Pn&&Nd(n)&&Vi!=="voronennia"?ka(n.clientX,n.clientY):null;fs(t,n.clientX,n.clientY),vi.style.cursor=t?"pointer":""}});addEventListener("pointerup",n=>{if(!Pn)return;let t=Pn;if(Pn=null,q.on||Vi==="voronennia"||Math.hypot(n.clientX-t.x0,n.clientY-t.y0)>9||performance.now()-t.t>600)return;let e=ka(n.clientX,n.clientY,n.pointerType!=="mouse");e&&(fs(null),Hi(e.p.id))});addEventListener("pointercancel",()=>Pn=null);var jn=wt("#stage"),yi=new Map,$r=0,Kr=0,Fd=0,xd=0;jn.addEventListener("pointerdown",n=>{jn.setPointerCapture(n.pointerId),yi.set(n.pointerId,[n.clientX,n.clientY]),q.idle=!1,q.vx=q.vy=0,yi.size===1?(Kr=0,Fd=performance.now()):Kr=99,$r=0,wt("#hint").className="",jn.classList.add("grab"),fs(null)});jn.addEventListener("pointermove",n=>{let t=yi.get(n.pointerId);if(!t){if(ie&&n.pointerType==="mouse"&&performance.now()-Ba>70){Ba=performance.now();let s=ka(n.clientX,n.clientY);fs(gn&&q.id?null:s,n.clientX,n.clientY),jn.style.cursor=s&&!q.id?"pointer":""}return}let e=n.clientX-t[0],i=n.clientY-t[1];if(yi.set(n.pointerId,[n.clientX,n.clientY]),yi.size===1){if(Kr+=Math.hypot(e,i),Kr>5){let s=5.2/Math.min(Ce,le)/Math.sqrt(q.zoom);Id(e*s,i*s),q.vx=q.vx*.4+e*s*.6,q.vy=q.vy*.4+i*s*.6,q.at=performance.now()}}else{let[s,r]=[...yi.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);$r&&(q.zoomTo=q.zoom=Ue(q.zoom*o/$r,.55,5)),$r=o}});var Od=n=>{if(yi.delete(n.pointerId)&&($r=0,jn.classList.remove("grab"),performance.now()-q.at>70&&(q.vx=q.vy=0),n.type==="pointerup"&&!yi.size&&Kr<9&&performance.now()-Fd<500&&ie)){let t=ka(n.clientX,n.clientY,n.pointerType!=="mouse"),e=performance.now();t&&!q.id?(Hi(t.p.id),q.from="whole",Ad()):t?_h():e-xd<350&&(q.zoomTo=1,q.qTo=qr(q.id,q.exTo)),xd=e}};jn.addEventListener("pointerup",Od);jn.addEventListener("pointercancel",Od);jn.addEventListener("wheel",n=>{n.preventDefault(),Jr(Math.exp(-Ue(n.deltaY,-120,120)*.0022)),q.idle=!1,wt("#hint").className=""},{passive:!1});jn.addEventListener("contextmenu",n=>n.preventDefault());var Qe=Ie(),js=Ie(),Ze=Ie(),ls=new Ge,tr=new Ge,lh=new Ge,Nx=Xe(0,Math.PI);function Fx(n,t){let e=wt("#tags"),i=wt("#wires"),s=n&&q.ex>.55&&n.pcs.length>1&&Math.abs(n.sl)<.02&&n.w>.98&&q.zoom<2.2;if(ds.classList.toggle("tagged",!!s),!s){gn&&(e.replaceChildren(),i.replaceChildren(),gn=null);return}gn||(e.replaceChildren(...n.pcs.map(u=>{let d=document.createElement("span");return d.textContent=u.name,d})),i.innerHTML=n.pcs.map(()=>"<path/>").join(""),gn={el:[...e.children],ln:[...i.children]},gn.w=gn.el.map(u=>u.offsetWidth));let r=n.pcs.map((u,d)=>(Qe.copy(u.c).applyMatrix4(u.g.matrixWorld).project(Hn),{i:d,x:(Qe.x+1)/2*Ce,y:(1-Qe.y)/2*le})),o=(t[0]+t[2])/2,a=Ce<860?24:32,c=Ce<860?10:24;r.sort((u,d)=>u.x-d.x);let l=r.slice(0,r.length>>1),h=r.slice(r.length>>1);for(let[u,d]of[[l,-1],[h,1]]){u.sort((_,m)=>_.y-m.y);let f=t[1];for(let _ of u)_.ty=Math.max(f,Ue(_.y,t[1],t[3])),f=_.ty+a;let g=t[3];for(let _=u.length-1;_>=0;_--)u[_].ty=Math.min(u[_].ty,g),g=u[_].ty-a;for(let _ of u){let m=gn.w[_.i],p=d<0?t[0]+c:t[2]-c-m,T=d<0?p+m+6:p-6;gn.el[_.i].style.translate=`${p}px ${_.ty-a/2}px`,gn.ln[_.i].setAttribute("d",`M${T} ${_.ty}H${T-d*14}L${_.x} ${_.y}`)}}}var hh=[[118,0,0,-3,-.42,-.5,0,0,190,-.42,-.5],[165,0,0,2,-.4,.3,.25,0,290,-.75,.3],[210,0,0,10,-.42,.62,1,0,440,-1,.35],[240,0,0,-20,-.3,-2.45,1,0,430,-2.1,.3],[126,-4,-1,-24,-.34,-2.5,1,0,225,-2.35,.25],[366,0,0,0,-.16,0,1,1,640,-.1,0],[122,0,0,-3,-.42,-.5,0,0,190,-.42,-.5]];function Ox(n){let t=Ue(Math.floor(n),0,hh.length-2),e=Vn(n-t,0,1),i=hh[t],s=hh[t+1],r=i.map((o,a)=>We(o,s[a],e));return Ke?{d:r[8]*We(1,Math.max(.9,.63*le/(le-300)),Ue(n,0,1)),f:[r[1]*(1-r[7]),r[2]+r[7]*15,r[3]],x:r[9],y:r[10],e:r[6],u:r[7]}:{d:r[0],f:[r[1],r[2],r[3]],x:r[4],y:r[5],e:r[6],u:r[7]}}var Bd=0;function Bx(){let n=Ke?innerHeight:le*.7;for(let t=0;t<Yr.length;t++){let e=Yr[t].getBoundingClientRect();if(e.bottom>n||t===Yr.length-1)return Bd=t,t+Ue((n-e.top)/e.height/.55,0,1)}return 0}var Aa={steel:new zt("#c9d0d5"),fin:new zt("#0d1635"),night:new zt("#0d1117")},uh=new zt("#c9d0d5"),zr=new zt,Ia=n=>.2126*n.r+.7152*n.g+.0722*n.b,zx={case:1,back:1.3,crown:1,bezel:-1.3,hour:-1,minute:-1,second:-1,dial:-1.1,motion:-1},Pa=420,Vi="hero",Zr=0,Ca=0,vd=0,kr=0,er=!1,ki=1,yd=null,Md="",dh=()=>Ue((Ce/le-.5)/.3,0,1),Je={p:Ie(),q:new Ge,d:118,e:0,u:0,ox:.17,oy:0};function zd(n){var h;requestAnimationFrame(zd);let t=Math.min(.06,(n-Zr)/1e3);Zr=n;let e=new Date;if(!q.on){let u=md.find(g=>{let _=g.getBoundingClientRect();return _.top<=30&&_.bottom>30})||md[0],d=u.id,f=wt(".top");f.style.color=d==="diahnostyka"||d==="fin"?"#fff":d==="voronennia"?Ia(Qn)>.2?"#10151d":"#fff":"#10151d",d!==Md&&(Md=d,f.classList.toggle("solid",!["hero","rozbyrannia","voronennia","fin"].includes(d)),f.style.setProperty("--hb",d==="diahnostyka"?"#0d1635":d==="rozbyrannia"?"#c9d0d5":"#f1f0ea")),Be||Cx(n),ch(t,le,Be)}let i=Pd.map(u=>{let d=u.getBoundingClientRect();return[u.id,Math.min(d.bottom,le)-Math.max(d.top,0)]}).sort((u,d)=>d[1]-u[1])[0];if(q.t+=((q.on?1:0)-q.t)*(Be?1:1-Math.exp(-t*5.5)),Math.abs(q.t-(q.on?1:0))<.002&&(q.t=q.on?1:0),!q.on&&q.t===0&&i[1]<=0)return;i[1]>0&&(Vi=i[0]),++vd>60&&t>.034?++Ca>40&&mh>.5&&(mh*=.8,Ca=0,Gr()):Ca=Math.max(0,Ca-.5),Ta+=(Dd-Ta)*.05,Ea+=(Ud-Ea)*.05,Pn||(hs+=Oa,Oa*=.93,hs+=(Math.round(hs/(Math.PI*2))*Math.PI*2-hs)*.012,Fa*=.985);let s=Vn(q.t,0,1),r=Vi==="voronennia"&&!q.on&&q.t<.02;us.g.visible=r;let o,a,c;if(r){Ld(t);for(let d of ie.parts)d.g.visible=!1;us.m.color.copy(Qn).multiplyScalar(1.1),Ia(Qn)<.12&&us.m.color.lerp(new zt("#4a72ff"),.35),us.th.color.copy(Qn).lerp(Aa.steel,.25);let u=Ia(Qn);zr.copy(Qn).multiplyScalar(u>.2?1:.42),uh.copy(zr),vi.style.setProperty("--fg",u>.2?"#10151d":"#fff"),vi.style.setProperty("--bt",u>.2?"#fff":"#10151d"),us.g.rotation.set(-.62+Ea*.1,.72+Ta*.16+hs,Be?.5:n*6e-5+ze*.004),c=Ke?128+34*dh():92,o=Ke?0:.235,a=Ke?.24+.05*dh():0,xi.visible=!1,bd(!1,t),wd(26)}else{let u=Vi==="fin",d=u?0:Vi==="hero"?Ue(scrollY/le,0,1)*.3:Vi==="rozbyrannia"?Math.max(.3,Bx()):0;kr=Math.abs(d-kr)>1.6||Be?d:kr+(d-kr)*Math.min(1,t*6),wt("#hero").style.setProperty("--hide",Ue(scrollY/le*3-1,0,1).toFixed(2));let f=kr,g=Ox(f),_=1-Ue(f*1.6,0,1),m=Ke?dh():0;Yr.forEach((V,J)=>V.classList.toggle("on",Vi==="rozbyrannia"&&!q.on&&Bd===J));let p=1-g.u;Je.q.setFromEuler(new Mn(g.x+Ea*.06*p+Fa*(_||.4*p),g.y+Ta*.1*p+hs*p,(Ke?.1:.16)*_)),Je.p.set(...g.f).multiplyScalar(-1).applyQuaternion(Je.q),Je.d=g.d,Je.e=g.e,Je.u=g.u,Je.ox=Ke?0:u?.2:We(.17,We(.16,.145,g.u),Ue(f,0,1)),Je.oy=Ke?u?.02:We(.02-.1*m,90/le,Ue(f*2,0,1)):0,q.zoom+=(q.zoomTo-q.zoom)*Math.min(1,t*9),q.ex+=(q.exTo-q.ex)*(Be?1:Math.min(1,t*4.2)),q.qTo?(q.q.slerp(q.qTo,Be?1:1-Math.exp(-t*4)),q.q.angleTo(q.qTo)<.004&&(q.qTo=null)):yi.size||(Math.abs(q.vx)+Math.abs(q.vy)>4e-4?(q.q.premultiply(Xe(q.vy,q.vx)),q.vx*=.95,q.vy*=.95):q.idle&&q.on&&!Be&&q.q.premultiply(Xe(0,t*.12)));let T=!Ke,b=le<520,v=Pa-66,O=q.on?q.id:"",C=q.id?(h=q.exWhole)!=null?h:0:q.ex;q.on&&vd%12===0&&(Pa=wt(".card").getBoundingClientRect().top),q.iso+=((O?1:0)-q.iso)*(Be?1:1-Math.exp(-t*5)),Math.abs(q.iso-(O?1:0))<.003&&(q.iso=O?1:0);let R=(V,J)=>Math.max(V*le/(.4617*v),J*le/(.4617*Ce)),N=(T?We(128,288,C)*(b?1.06:1)*Math.max(1,1.5*le/Ce):We(R(58,48),R(128,54),C))/(q.id?1:q.zoom);c=We(Je.d,We(N,(T?92*(b?.95:1.02)*Math.max(1,1.45*le/Ce):R(24,29))/(q.id?q.zoom:1),Vn(q.iso,0,1)),s);let S=T?Ce>=1100?.15:.2:0,y=T?b?.045:.035:.5-(Pa+58)/2/le;o=We(Je.ox,S,s),a=We(Je.oy,y,s),ls.copy(Je.q).slerp(q.id?Je.q:q.q,s),js.set(0,0,We(-3,3,C)).multiplyScalar(-1).applyQuaternion(ls),js.lerp(Je.p,1-s);let I=We(Je.e,C,s),Y=Je.u*(1-s);ie.flat=Math.max(Y,0);let G=q.id?ie.by[q.id]:null,$=Math.max(0,1-Math.abs(f-4))**.7*(1-s);for(let V of ie.parts){let J=Ue(I*1.8-V.o*.8,0,1),gt=Vn(J,0,1),xt=Vn(Ue(Y*1.5-(1-V.o)*.5,0,1),0,1),ut=Ke?V.lay[1]||[V.lay[0][1],-V.lay[0][0]]:V.lay[0];if(Qe.copy(V.ax).multiplyScalar(gt).add(V.at),Ke&&V.layRz){let _t=V.id==="strapA"?-1:1,lt=Vn(Ue((I-.3)/.6,0,1),0,1)*(1-xt);Qe.x+=46*_t*lt,Qe.y+=44*_t*lt}if($&&xt<1&&(Qe.y+=(zx[V.id]||0)*80*$*(1-xt)),tr.identity(),xt>0){V.box.getCenter(Ze);let _t=Ke&&V.layRz,lt=ut[0]+(_t?Ze.y:V.back?Ze.x:-Ze.x),Ft=ut[1]-(_t?Ze.x:Ze.y);Qe.lerp(Ze.set(lt,Ft,V.rest),xt),Qe.z+=Math.sin(Math.PI*xt)*14,V.back&&tr.slerp(Nx,xt),V.layRz&&tr.multiply(Xe(0,0,V.layRz*xt*(Ke?1:0)))}Qe.applyQuaternion(ls).add(js),tr.premultiply(ls);let Xt=1,$t=O===V.id;!V.slTo&&!$t?V.w+=(0-V.w)*(Be?1:1-Math.exp(-t*6)):$t&&(V.w+=(1-V.w)*(Be?1:1-Math.exp(-t*5.5))),V.w<.004&&(V.w=0),V.w>.996&&(V.w=1),V.sl!==V.slTo&&(V.sl+=(V.slTo-V.sl)*(Be?1:1-Math.exp(-t*7)),Math.abs(V.sl-V.slTo)<.004&&(V.sl=V.slTo,V.slTo&&(V.w=V.sl=V.slTo=0))),V.e=$t?q.ex:V.e*(1-Math.min(1,t*7)),V.e<.001&&(V.e=0),V.e!==V.ed&&(ie.open(V,Vn(V.e,0,1)),V.ed=V.e);let et=Vn(V.w,0,1),ht=!0;if(q.iso>0&&!et){Ze.copy(Qe).sub(js),G&&Ze.sub(G.wp||Ie());let _t=Ze.length()||1;Qe.addScaledVector(Ze.divideScalar(_t),q.iso**2*130),Qe.z+=q.iso**2*-40,ht=q.iso<.82}if(et||(V.wp=Ze.copy(Qe).sub(js).clone()),et){let _t=16/We(V.r,V.r2,Vn(V.e,0,1)),lt=V.sl*(T?70:46);Xt=We(1,_t,et),lh.copy(V.slTo&&!$t&&V.vq||q.q),$t&&(V.vq=q.q.clone()),Ze.copy(V.c).lerp(V.c2,Vn(V.e,0,1)).multiplyScalar(-_t).applyQuaternion(lh),Ze.x+=lt,Qe.lerp(Ze,et),tr.slerp(lh,et)}V.g.visible=ht,V.g.position.copy(Qe),V.g.quaternion.copy(tr),V.g.scale.setScalar(Xt)}ie.run(e.getHours()%6*3600+e.getMinutes()*60+e.getSeconds()+e.getMilliseconds()/1e3,t,!Be&&I<.12&&!q.id,e);let j=Math.max(I*(1-Y),u?1:0,s*1.5),Z=Ie(0,0,1).applyQuaternion(ls).z;xi.visible=j<.3&&Z>.25,xi.visible&&(xi.material.opacity=.42*Ue(1-j*3.4,0,1)*Ue((Z-.25)*3,0,1),xi.quaternion.copy(ls),xi.position.copy(Ze.set(0,0,_a).applyQuaternion(ls)).add(js)),wd(We(Y>.05?112:We(48,78,I),q.id?24:80,s)),zr.copy(u?Aa.fin:Aa.steel),Math.abs(s)>.001&&zr.lerp(Aa.night,s),uh.copy(zr),bd(q.on||u,t),vi.style.setProperty("--fg","#10151d")}let l="#"+uh.getHexString();if(l!==yd&&(yd=l,vi.style.setProperty("--bg",l)),Hn.position.set(0,0,c),Hn.near=Math.max(1,c-170),Hn.far=c+260,Hn.aspect=Ce/le,Hn.setViewOffset(Ce,le,-o*Ce,a*le,Ce,le),Hn.updateProjectionMatrix(),Hn.updateMatrixWorld(),Gn.render(Xn,Hn),q.on&&q.t>.9){let u=wt(".card").getBoundingClientRect();Fx(ie.by[q.id],Ke?[0,78,Ce,u.top-26]:[u.right+10,le<520?60:86,Ce-(Ce>=860?74:56),le-(le<520?78:130)])}}function bd(n,t){n!==er?(ki-=t*9,ki<=.15&&(er=n,Xn.environment=n?gh:Da)):ki=Math.min(1,ki+t*3.2),Be&&n!==er&&(er=n,Xn.environment=n?gh:Da,ki=1),Hr>0&&(Hr=Be?0:Math.max(0,Hr-t/2.6),Xn.environmentRotation.y=(1-Vn(1-Hr,0,1))*Math.PI*2),Xn.environmentIntensity=ki*(er?1.25:1),Wn.intensity=ki*(er?1.7:1.25),vi.style.setProperty("--lamp",q.on?ki.toFixed(2):0)}var Sd=0;function wd(n){if(Wn.position.set(-34,62,88),Math.abs(Sd-n)>.6){Sd=n;let t=Wn.shadow.camera;t.left=t.bottom=-n,t.right=t.top=n,t.near=1,t.far=330,t.updateProjectionMatrix(),Wn.shadow.normalBias=n>60?.09:.045}}async function kx(){await Promise.race([Promise.all([document.fonts.load(`500 40px "${on}"`,"12"),document.fonts.load(`800 40px "${on}"`,"\u0425\u0456\u0434"),document.fonts.load(`600 40px "${on}"`,"\u041A\u0430\u043B\u0456\u0431\u0440")]),new Promise(i=>setTimeout(i,3e3))]);try{Gn=new Xo({canvas:wt("#gl"),antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{Vr=!1,document.body.classList.add("nogl"),Gr();let s=(r,o)=>{let a=new Image;a.src=`img/${r}.webp`,a.alt="",o.append(a)};s("whole",wt("#hero")),Yr.forEach(r=>{let o=r.querySelector("[data-open]");s(o?o.dataset.open:"whole",r.firstElementChild),r.classList.add("on")}),Td(),addEventListener("resize",Gr),requestAnimationFrame(function r(o){requestAnimationFrame(r);let a=Math.min(.06,(o-Zr)/1e3);ch(a,le,Be),Ld(a);let c=Ia(Qn),l=wt("#voronennia").style;l.background="#"+Qn.getHexString(),l.color=c>.2?"#10151d":"#fff",Zr=o});return}Gn.toneMapping=Hl,Gn.toneMappingExposure=1.06,Gn.shadowMap.enabled=!0,Gn.shadowMap.type=Vl,Xn=new Ws,Hn=new rn(26,1,5,900),Da=nh(Gn,!1),gh=nh(Gn,!0),Xn.environment=Da,ie=od(Ra),us=ad(Ra),Xn.add(us.g);let n=new dn,t=Ie();for(let i of ie.parts){Xn.add(i.g),i.g.userData.part=i,Object.assign(i,{w:0,sl:0,slTo:0,e:0,ed:0});let s=new dn;i.g.position.set(0,0,0),i.g.updateMatrixWorld(!0);for(let r of i.pcs){r.g.userData.pc=r,n.setFromObject(r.g,!0),r.c=n.getCenter(Ie());let o=r.g.worldToLocal(r.c.clone());s.union(n.clone().translate(r.x)),r.c=o}i.r2=Math.max(i.r,s.getSize(t).length()/2),i.c2=s.getCenter(Ie())}Wn=new la("#fff",1.2),Wn.castShadow=!0;let e=Ra?1024:2048;Wn.shadow.mapSize.set(e,e),Wn.shadow.bias=-5e-4,Wn.shadow.radius=5,Xn.add(Wn,Wn.target),xi=new Me(new fi(1600,1600),new aa({opacity:.4,color:"#0a1424"})),xi.receiveShadow=!0,Xn.add(xi),wt("#cnt").textContent=`\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 ${ie.count} ${ie.count%10===1&&ie.count%100!==11?"\u0434\u0435\u0442\u0430\u043B\u044C":ie.count%10>1&&ie.count%10<5&&(ie.count%100<10||ie.count%100>20)?"\u0434\u0435\u0442\u0430\u043B\u0456":"\u0434\u0435\u0442\u0430\u043B\u0435\u0439"}, \u0456 \u043A\u043E\u0436\u043D\u0443 \u043C\u043E\u0436\u043D\u0430 \u0432\u0437\u044F\u0442\u0438 \u0432 \u0440\u0443\u043A\u0438.`,addEventListener("resize",Gr),Gr(),Td(),requestAnimationFrame(i=>{Zr=i,zd(i),vi.classList.add("ready")})}function Td(){let n=/^#detal(?:=(\w+))?$/.exec(location.hash);n&&(history.replaceState(null,"",location.pathname+location.search),Hi(Kn[n[1]]?n[1]:""))}kx();})();
