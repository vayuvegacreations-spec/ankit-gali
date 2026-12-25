var af=0,au=1,of=2;var ga=1,lf=2,_r=3,ds=0,fn=1,Pn=2,ki=0,yr=1,ou=2,lu=3,cu=4,Hi=5;var Ds=100,cf=101,uf=102,hf=103,ff=104,Ns=200,Vi=201,df=202,pf=203,uu=204,In=205,mf=206,gf=207,vf=208,xf=209,_f=210,yf=211,Mf=212,Sf=213,bf=214,Eo=0,Ao=1,Ro=2,nr=3,Co=4,Po=5,Io=6,Lo=7,hu=0,wf=1,Tf=2,zn=0,fu=1,du=2,pu=3,mu=4,gu=5,vu=6,xu=7;var _u=300,Gi=301,ps=302,va=303,xa=304,ir=1e3,pi=1001,Do=1002,Lt=1003,ll=1004;var yu=1005;var Rt=1006,Ef=1007;var ti=1008;var Ln=1009,Mu=1010,Su=1011,Mr=1012,cl=1013,ni=1014,kn=1015,Dn=1016,ul=1017,hl=1018,Us=1020,bu=35902,wu=35899,Tu=1021,Eu=1022,_n=1023,gi=1026,yi=1027,Au=1028,fl=1029,ms=1030,dl=1031;var pl=1033,_a=33776,ya=33777,Ma=33778,Sa=33779,ml=35840,gl=35841,vl=35842,xl=35843,_l=36196,yl=37492,Ml=37496,Sl=37488,bl=37489,ba=37490,wl=37491,Tl=37808,El=37809,Al=37810,Rl=37811,Cl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,zl=36492,kl=36494,Hl=36495,Vl=36283,Gl=36284,wa=36285,Wl=36286;var Zr=2300,No=2301,wo=2302,Zc=2303,$c=2400,Kc=2401,Jc=2402;var Af=3200;var Ru=0,Rf=1,Hn="",Kt="srgb",As="srgb-linear",$r="linear",St="srgb";var To=7680;var Cf=519,Pf=512,If=513,Lf=514,Cu=515,Df=516,Nf=517,Pu=518,Iu=519,Uf=35044;var Lu="300 es",Bn=2e3,Kr=2001;function Ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lp.Float16Array=Float16Array);function Dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=sr("canvas");return i.style.display="block",i}var wh={},rr=null;function Du(...i){let e="THREE."+i.shift();rr?rr("log",e,...i):console.log(e,...i)}function Of(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Of(i);let e="THREE."+i.shift();if(rr)rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Of(i);let e="THREE."+i.shift();if(rr)rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in wh||(wh[e]=!0,Ye(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zf={[Eo]:Eo,[Ro]:Io,[Co]:Co,[nr]:Po,[Ao]:Ao,[Io]:Ro,[Lo]:Lo,[Po]:nr},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Uo=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Np(i,e){return(i%e+e)%e}function Sc(i,e,t){return(1-t)*i+t*e}function ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],v=r[a+2],M=r[a+3];if(h!==M||l!==f||c!==d||u!==v){let m=l*f+c*d+u*v+h*M;m<0&&(f=-f,d=-d,v=-v,M=-M,m=-m);let g=1-o;if(m<.9995){let T=Math.acos(m),E=Math.sin(T);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E,l=l*g+f*o,c=c*g+d*o,u=u*g+v*o,h=h*g+M*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+v*o,h=h*g+M*o;let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*d-c*f,e[t+1]=l*v+u*f+c*h-o*d,e[t+2]=c*v+u*d+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new U,Th=new xi,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],M=s[0],m=s[3],g=s[6],T=s[1],E=s[4],S=s[7],A=s[2],y=s[5],p=s[8];return r[0]=a*M+o*T+l*A,r[3]=a*m+o*E+l*y,r[6]=a*g+o*S+l*p,r[1]=c*M+u*T+h*A,r[4]=c*m+u*E+h*y,r[7]=c*g+u*S+h*p,r[2]=f*M+d*T+v*A,r[5]=f*m+d*E+v*y,r[8]=f*g+d*S+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,v=t*h+n*f+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new et,Eh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var ft=Op();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=sr("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var zp=0,Ec=new U,Gt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=Rt,a=ti,o=_n,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Sr(),this.name="",this.source=new ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ir:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ir:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=_u;Gt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(d+1)/2,A=(g+1)/2,y=(u+f)/4,p=(h+M)/4,b=(v+m)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=p/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=b/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-v)*(m-v)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-v)/T,this.y=(h-M)/T,this.z=(f-u)/T,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var At=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,v,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,v,M,m)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,v,M,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=v,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,v=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=v+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,v=c*u,M=c*h;t[0]=f+M*o,t[4]=v*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-v,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,v=c*u,M=c*h;t[0]=f-M*o,t[4]=-a*h,t[8]=v+d*o,t[1]=d+v*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,v=o*u,M=o*h;t[0]=l*u,t[4]=v*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=M-f*h,t[8]=v*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+v,t[10]=f-M*h}else if(e.order==="XZY"){let f=a*l,d=a*c,v=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kp,e,Hp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ns.crossVectors(n,En),ns.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ns.crossVectors(n,En)),ns.normalize(),Za.crossVectors(En,ns),s[0]=ns.x,s[4]=Za.x,s[8]=En.x,s[1]=ns.y,s[5]=Za.y,s[9]=En.y,s[2]=ns.z,s[6]=Za.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],M=n[6],m=n[10],g=n[14],T=n[3],E=n[7],S=n[11],A=n[15],y=s[0],p=s[4],b=s[8],F=s[12],C=s[1],N=s[5],D=s[9],I=s[13],H=s[2],G=s[6],Z=s[10],V=s[14],te=s[3],W=s[7],ne=s[11],ge=s[15];return r[0]=a*y+o*C+l*H+c*te,r[4]=a*p+o*N+l*G+c*W,r[8]=a*b+o*D+l*Z+c*ne,r[12]=a*F+o*I+l*V+c*ge,r[1]=u*y+h*C+f*H+d*te,r[5]=u*p+h*N+f*G+d*W,r[9]=u*b+h*D+f*Z+d*ne,r[13]=u*F+h*I+f*V+d*ge,r[2]=v*y+M*C+m*H+g*te,r[6]=v*p+M*N+m*G+g*W,r[10]=v*b+M*D+m*Z+g*ne,r[14]=v*F+M*I+m*V+g*ge,r[3]=T*y+E*C+S*H+A*te,r[7]=T*p+E*N+S*G+A*W,r[11]=T*b+E*D+S*Z+A*ne,r[15]=T*F+E*I+S*V+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],M=e[7],m=e[11],g=e[15],T=l*d-c*f,E=o*d-c*h,S=o*f-l*h,A=a*d-c*u,y=a*f-l*u,p=a*h-o*u;return t*(M*T-m*E+g*S)-n*(v*T-m*A+g*y)+s*(v*E-M*A+g*p)-r*(v*S-M*y+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],M=e[13],m=e[14],g=e[15],T=t*o-n*a,E=t*l-s*a,S=t*c-r*a,A=n*l-s*o,y=n*c-r*o,p=s*c-r*l,b=u*M-h*v,F=u*m-f*v,C=u*g-d*v,N=h*m-f*M,D=h*g-d*M,I=f*g-d*m,H=T*I-E*D+S*N+A*C-y*F+p*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return e[0]=(o*I-l*D+c*N)*G,e[1]=(s*D-n*I-r*N)*G,e[2]=(M*p-m*y+g*A)*G,e[3]=(f*y-h*p-d*A)*G,e[4]=(l*C-a*I-c*F)*G,e[5]=(t*I-s*C+r*F)*G,e[6]=(m*S-v*p-g*E)*G,e[7]=(u*p-f*S+d*E)*G,e[8]=(a*D-o*C+c*b)*G,e[9]=(n*C-t*D-r*b)*G,e[10]=(v*y-M*S+g*T)*G,e[11]=(h*S-u*y-d*T)*G,e[12]=(o*F-a*N-l*b)*G,e[13]=(t*N-n*F+s*b)*G,e[14]=(M*E-v*A-m*T)*G,e[15]=(u*A-h*E+f*T)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,v=r*h,M=a*u,m=a*h,g=o*h,T=l*c,E=l*u,S=l*h,A=n.x,y=n.y,p=n.z;return s[0]=(1-(M+g))*A,s[1]=(d+S)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(f+g))*y,s[6]=(m+T)*y,s[7]=0,s[8]=(v+E)*p,s[9]=(m-T)*p,s[10]=(1-(f+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,u=1/o,h=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),v,M;if(l)v=r/(a-r),M=a*r/(a-r);else if(o===Bn)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Kr)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),v,M;if(l)v=1/(a-r),M=a/(a-r);else if(o===Bn)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===Kr)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new U,$n=new At,kp=new U(0,0,0),Hp=new U(1,1,1),ns=new U,Za=new U,En=new U,Rh=new At,Ch=new xi,os=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vp=0,Ph=new U,Gs=new xi,Ii=new At,$a=new U,Hr=new U,Gp=new U,Wp=new xi,Ih=new U(1,0,0),Lh=new U(0,1,0),Dh=new U(0,0,1),Nh={type:"added"},qp={type:"removed"},Ws={type:"childadded",child:null},Ac={type:"childremoved",child:null},Rc=!0,Cc=!0,ei=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new os,n=new xi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new et}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$a.copy(e):$a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Hr,$a,this.up):Ii.lookAt($a,Hr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=e}};ei.DEFAULT_UP=new U(0,1,0);var Fi=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Np(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pc(a,r,e+1/3),this.g=Pc(a,r,e),this.b=Pc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ft.workingToColorSpace(rn.copy(this),e),Math.round(ut(rn.r*255,0,255))*65536+Math.round(ut(rn.g*255,0,255))*256+Math.round(ut(rn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Kt){ft.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(ys),Kn.s===0&&(Kn.h=ys.h),ys.s===0&&(ys.h=Kn.h);let n=Sc(Kn.h,ys.h,t),s=Sc(Kn.s,ys.s,t),r=Sc(Kn.l,ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new tt;tt.NAMES=kf;var _i=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new U,Li=new U,Ic=new U,Di=new U,qs=new U,Xs=new U,Uh=new U,Lc=new U,Dc=new U,Nc=new U,Uc=new ht,Fc=new ht,Oc=new ht,Qr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Li.subVectors(n,t),Ic.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Li),l=Jn.dot(Ic),c=Li.dot(Li),u=Li.dot(Ic),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-d-v,v,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uc,r.x),a.addScaledVector(Fc,r.y),a.addScaledVector(Oc,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Li.subVectors(e,t),Jn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Xs.subVectors(r,n),Lc.subVectors(e,n);let l=qs.dot(Lc),c=Xs.dot(Lc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,s);let u=qs.dot(Dc),h=Xs.dot(Dc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(qs,a);Nc.subVectors(e,r);let d=qs.dot(Nc),v=Xs.dot(Nc);if(v>=0&&d<=v)return t.copy(r);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Xs,o);let m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return Uh.subVectors(r,s),o=(h-u)/(h-u+(d-v)),t.copy(s).addScaledVector(Uh,o);let g=1/(m+M+f);return a=M*g,o=f*g,t.copy(n).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ls=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),Ja.subVectors(this.max,Vr),Ys.subVectors(e.a,Vr),Zs.subVectors(e.b,Vr),$s.subVectors(e.c,Vr),!Bc(Yp,Ys,Zs,$s,Ja)))return!1;is.subVectors(Zs,Ys),ss.subVectors($s,Zs),Ms.subVectors(Ys,$s);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ms.z,Ms.y,is.z,0,-is.x,ss.z,0,-ss.x,Ms.z,0,-Ms.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ms.y,Ms.x,0];return Bc(t,Ys,Zs,$s,Ja)?(Qa.crossVectors(is,ss),t=[Qa.x,Qa.y,Qa.z],Bc(t,Ys,Zs,$s,Ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Ka=new ls,Ys=new U,Zs=new U,$s=new U,is=new U,ss=new U,Ms=new U,Vr=new U,Ja=new U,Qa=new U,Ss=new U,Yp=[1,0,0,0,1,0,0,0,1];function Bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Bt=new U,ja=new xe,Zp=0,Vt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ja.fromBufferAttribute(this,t),ja.applyMatrix3(e),this.setXY(t,ja.x,ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Up(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}};var jr=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vn=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new ls,Gr=new U,zc=new U,Bi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(zc)),this.expandByPoint(Gr.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kp=0,On=new At,kc=new ei,Ks=new U,An=new ls,Wr=new ls,fi=new U,eo=new U,to=new U,hn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?ea:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(eo.addVectors(this.boundingBox.min,An.min),to.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(eo),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(eo.addVectors(An.min,Wr.min),to.addVectors(An.max,Wr.max),An.expandByPoint(eo),An.expandByPoint(to)):(An.expandByPoint(Wr.min),An.expandByPoint(Wr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fi.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(e,c),fi.add(Ks)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;let u=new U,h=new U,f=new U,d=new xe,v=new xe,M=new xe,m=new U,g=new U;function T(F,C,N){c[F]=c[C]=c[N]=1,u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,F),v.fromBufferAttribute(r,C),M.fromBufferAttribute(r,N),h.sub(u),f.sub(u),v.sub(d),M.sub(d);let D=1/(v.x*M.y-M.x*v.y);isFinite(D)&&(m.copy(h).multiplyScalar(M.y).addScaledVector(f,-v.y).multiplyScalar(D),g.copy(f).multiplyScalar(v.x).addScaledVector(h,-M.x).multiplyScalar(D),o[F].add(m),o[C].add(m),o[N].add(m),l[F].add(g),l[C].add(g),l[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let F=0,C=E.length;F<C;++F){let N=E[F],D=N.start,I=N.count;for(let H=D,G=Math.min(e.count,D+I);H<G;H+=3)T(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let S=new U,A=new U,y=new U,p=new U;function b(F){y.fromBufferAttribute(s,F),p.copy(y);let C=o[F];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(p.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(p,S).normalize()),A.crossVectors(p,C);let D=A.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,D)}for(let F=0,C=n.count;F<C;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,v=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)f[v++]=c[d++]}return new Vt(f,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new U,Jp=new U,Qp=new et,jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hc.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qp.getNormalMatrix(e),s=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jp=0,cs=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=yr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uu,this.blendDst=In,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new U,Vc=new U,no=new U,io=new U,ur=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),u=Math.abs(1-a*a),h,f,d,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vc).addScaledVector(no,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,v=t.x-a.x,M=t.y-a.y,m=t.z-a.z,g=n.x-a.x,T=n.y-a.y,E=n.z-a.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(u),p,b,F,C,N,D,I,H,G,Z,V,te;if(S>=A&&S>=y?(F=l,D=h,G=v,te=g,l>=0?(p=c,b=u,C=f,N=d,I=M,H=m,Z=T,V=E):(p=u,b=c,C=d,N=f,I=m,H=M,Z=E,V=T)):A>=y?(F=c,D=f,G=M,te=T,c>=0?(p=u,b=l,C=d,N=h,I=m,H=v,Z=E,V=g):(p=l,b=u,C=h,N=d,I=v,H=m,Z=g,V=E)):(F=u,D=d,G=m,te=E,u>=0?(p=l,b=c,C=h,N=f,I=v,H=M,Z=g,V=T):(p=c,b=l,C=f,N=h,I=M,H=v,Z=T,V=g)),F===0)return null;let W=p/F,ne=b/F,ge=1/F,we=C-W*D,le=N-ne*D,O=I-W*G,X=H-ne*G,ie=Z-W*te,j=V-ne*te,se=ie*X-j*O,Te=we*j-le*ie,ze=O*le-X*we;if(s){if(se<0||Te<0||ze<0)return null}else if((se<0||Te<0||ze<0)&&(se>0||Te>0||ze>0))return null;let Ce=se+Te+ze;if(Ce===0)return null;let De=ge*(se*D+Te*G+ze*te);return(Ce>0?De<0:De>0)?null:this.at(De/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bo=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fh=new At,ws=new ur,so=new Bi,Oh=new U,ro=new U,ao=new U,oo=new U,Bh=new U,zh=new U,kh=new U,lo=new xe,co=new xe,uo=new xe,Gc=new ht,ho=new ht,Hh=new U,fo=new U,Ft=class extends ei{constructor(e=new hn,t=new Bo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Gc.fromBufferAttribute(a[c],t),o?ho.addScaledVector(Gc,h):ho.addScaledVector(Gc.sub(n),h))}n.add(ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(so.containsPoint(ws.origin)===!1&&(ws.intersectSphere(so,Oh)===null||ws.origin.distanceToSquared(Oh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){let m=f[v],g=a[m.materialIndex],T=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let S=T,A=E;S<A;S+=3){let y=o.getX(S),p=o.getX(S+1),b=o.getX(S+2);s=po(this,g,e,n,c,u,h,y,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let T=o.getX(m),E=o.getX(m+1),S=o.getX(m+2);s=po(this,a,e,n,c,u,h,T,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,M=f.length;v<M;v++){let m=f[v],g=a[m.materialIndex],T=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=T,A=E;S<A;S+=3){let y=S,p=S+1,b=S+2;s=po(this,g,e,n,c,u,h,y,p,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let m=v,g=M;m<g;m+=3){let T=m,E=m+1,S=m+2;s=po(this,a,e,n,c,u,h,T,E,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function e0(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ds,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fo);return c<t.near||c>t.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ro),i.getVertexAttribute("position",l,ao),i.getVertexAttribute("position",c,oo);let u=e0(i,e,t,n,ro,ao,oo,Hh);if(u){let h=new U;Qr.getBarycoord(Hh,ro,ao,oo,h),s&&(i.getVertexAttribute("uv",o,lo),i.getVertexAttribute("uv",l,co),i.getVertexAttribute("uv",c,uo),u.uv=new xe().addScaledVector(lo,h.x).addScaledVector(co,h.y).addScaledVector(uo,h.z)),r&&(i.getVertexAttribute("uv1",o,lo),i.getVertexAttribute("uv1",l,co),i.getVertexAttribute("uv1",c,uo),u.uv1=new xe().addScaledVector(lo,h.x).addScaledVector(co,h.y).addScaledVector(uo,h.z)),a&&(i.getVertexAttribute("normal",o,Bh),i.getVertexAttribute("normal",l,zh),i.getVertexAttribute("normal",c,kh),u.normal=new U().addScaledVector(Bh,h.x).addScaledVector(zh,h.y).addScaledVector(kh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};Qr.getNormal(ro,ao,oo,f.normal),u.face=f,u.barycoord=h}return u}var hr=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,u=Lt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=new Bi,t0=new xe(.5,.5),mo=new U,Rs=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],v=r[8],M=r[9],m=r[10],g=r[11],T=r[12],E=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,g-v,A-T).normalize(),s[1].setComponents(c+a,d+u,g+v,A+T).normalize(),s[2].setComponents(c+o,d+h,g+M,A+E).normalize(),s[3].setComponents(c-o,d-h,g-M,A-E).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,g-m,A-S).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-S).normalize(),t===Bn)s[5].setComponents(c+l,d+f,g+m,A+S).normalize();else if(t===Kr)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=t0.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mo.x=s.normal.x>0?e.max.x:e.min.x,mo.y=s.normal.y>0?e.max.y:e.min.y,mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vh=new At,zo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ko=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gh=new At,Qc=new ur,go=new Bi,vo=new U,ta=class extends ei{constructor(e=new hn,t=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(s),go.radius+=r,e.ray.intersectsSphere(go)===!1)return;Gh.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Gh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let v=f,M=d;v<M;v++){let m=c.getX(v);vo.fromBufferAttribute(h,m),Wh(vo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=f,M=d;v<M;v++)vo.fromBufferAttribute(h,v),Wh(vo,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wh(i,e,t,n,s,r,a){let o=Qc.distanceSqToPoint(i);if(o<t){let l=new U;Qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends Gt{constructor(e,t,n,s,r=Rt,a=Rt,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ia=class extends Gt{constructor(e=[],t=Gi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var zi=class extends Gt{constructor(e,t,n=ni,s,r,a,o=Lt,l=Lt,c,u=gi,h=1){if(u!==gi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends zi{constructor(e,t=ni,n=Gi,s,r,a=Lt,o=Lt,l,c=gi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fr=class i extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(u,3)),this.setAttribute("uv",new vn(h,2));function v(M,m,g,T,E,S,A,y,p,b,F){let C=S/p,N=A/b,D=S/2,I=A/2,H=y/2,G=p+1,Z=b+1,V=0,te=0,W=new U;for(let ne=0;ne<Z;ne++){let ge=ne*N-I;for(let we=0;we<G;we++){let le=we*C-D;W[M]=le*T,W[m]=ge*E,W[g]=H,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[g]=y>0?1:-1,u.push(W.x,W.y,W.z),h.push(we/p),h.push(1-ne/b),V+=1}}for(let ne=0;ne<b;ne++)for(let ge=0;ge<p;ge++){let we=f+ge+G*ne,le=f+ge+G*(ne+1),O=f+(ge+1)+G*(ne+1),X=f+(ge+1)+G*ne;l.push(we,le,X),l.push(le,O,X),te+=6}o.addGroup(d,te,F),d+=te,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new At;for(let d=0;d<=e;d++){let v=d/e;s[d]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},dr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ho=class extends dr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var qh=new U,Xh=new U,Wc=new Uu,qc=new Uu,Xc=new Uu,Vo=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Xh.subVectors(s[0],s[1]).add(s[0]),c=Xh);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),v<1e-4&&(v=M),m<1e-4&&(m=M),Wc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,M,m),qc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,M,m),Xc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,M,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),qc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Xc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Wc.calc(l),qc.calc(l),Xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function n0(i,e){let t=1-i;return t*t*e}function i0(i,e){return 2*(1-i)*i*e}function s0(i,e){return i*i*e}function Xr(i,e,t,n){return n0(i,e)+i0(i,t)+s0(i,n)}function r0(i,e){let t=1-i;return t*t*t*e}function a0(i,e){let t=1-i;return 3*t*t*i*e}function o0(i,e){return 3*(1-i)*i*i*e}function l0(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return r0(i,e)+a0(i,t)+o0(i,n)+l0(i,s)}var aa=class extends Rn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Rn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y),Yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Rn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Rn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Rn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Rn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y),Xr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,l.x,c.x,u.x,h.x),Yh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:Vo,CubicBezierCurve:aa,CubicBezierCurve3:Go,EllipseCurve:dr,LineCurve:oa,LineCurve3:Wo,QuadraticBezierCurve:la,QuadraticBezierCurve3:qo,SplineCurve:ca}),Xo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Xo{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new dr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pr=class extends Cs{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Cs().fromJSON(s))}return this}};function c0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=p0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){let d=i[f],v=i[f+1];d<o&&(o=d),v<l&&(l=v),d>u&&(u=d),v>h&&(h=v)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ua(r,a,t,o,l,c,0),a}function Hf(i,e,t,n,s){let r;if(s===T0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Zh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Zh(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(fa(r),r=r.next),r}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(mr(t,t.next)||It(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&_0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?h0(i,n,s,r):u0(i)){e.push(l.i,i.i,c.i),fa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=f0(Ps(i),e),ua(i,e,t,n,s,r,2)):a===2&&d0(i,e,t,n,s,r):ua(Ps(i),e,t,n,s,r,1);break}}}function u0(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=d&&qr(s,o,r,l,a,c,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function h0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),v=Math.min(u,h,f),M=Math.max(o,l,c),m=Math.max(u,h,f),g=eu(d,v,e,t,n),T=eu(M,m,e,t,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=g&&S&&S.z<=T;){if(E.x>=d&&E.x<=M&&E.y>=v&&E.y<=m&&E!==s&&E!==a&&qr(o,u,l,h,c,f,E.x,E.y)&&It(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=M&&S.y>=v&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,h,c,f,S.x,S.y)&&It(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=M&&E.y>=v&&E.y<=m&&E!==s&&E!==a&&qr(o,u,l,h,c,f,E.x,E.y)&&It(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=T;){if(S.x>=d&&S.x<=M&&S.y>=v&&S.y<=m&&S!==s&&S!==a&&qr(o,u,l,h,c,f,S.x,S.y)&&It(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function f0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!mr(n,s)&&Gf(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return Ps(t)}function d0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S0(a,o)){let l=Wf(a,o);a=Ps(a,a.next),l=Ps(l,l.next),ua(a,e,t,n,s,r,0),ua(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function p0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Hf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(M0(c))}s.sort(m0);for(let r=0;r<s.length;r++)t=g0(s[r],t);return t}function m0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function g0(i,e){let t=v0(i,e);if(!t)return e;let n=Wf(t,i);return Ps(n,n.next),Ps(t,t.next)}function v0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(mr(i,t))return t;do{if(mr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&x0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function x0(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function _0(i,e,t,n){let s=i;do s.z===0&&(s.z=eu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y0(s)}function y0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function eu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function M0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Vf(i,e,t,n,s,r,a,o)}function S0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!b0(i,e)&&(ha(i,e)&&ha(e,i)&&w0(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||mr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function mr(i,e){return i.x===e.x&&i.y===e.y}function Gf(i,e,t,n){let s=_o(It(i,e,t)),r=_o(It(i,e,n)),a=_o(It(t,n,i)),o=_o(It(t,n,e));return!!(s!==r&&a!==o||s===0&&xo(i,t,e)||r===0&&xo(i,n,e)||a===0&&xo(t,i,n)||o===0&&xo(t,e,n))}function xo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _o(i){return i>0?1:i<0?-1:0}function b0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function w0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wf(i,e){let t=tu(i.i,i.x,i.y),n=tu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zh(i,e,t,n){let s=tu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function T0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nu=class{static triangulate(e,t,n=2){return c0(e,t,n)}},Es=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];$h(e),Kh(n,e);let a=e.length;t.forEach($h);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Kh(n,t[l]);let o=nu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $h(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Kh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var da=class i extends hn{constructor(e=new pr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new vn(s,3)),this.setAttribute("uv",new vn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:E0,E,S=!1,A,y,p,b;if(g){E=g.getSpacedPoints(u),S=!0,f=!1;let J=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,J),y=new U,p=new U,b=new U}f||(m=0,d=0,v=0,M=0);let F=o.extractPoints(c),C=F.shape,N=F.holes;!Es.isClockWise(C)&&(C=C.reverse());for(let J=0,ue=N.length;J<ue;J++){let ce=N[J];Es.isClockWise(ce)&&(N[J]=ce.reverse())}function I(J){let ce=10000000000000001e-36,Re=J[0];for(let re=1;re<=J.length;re++){let Ie=re%J.length,be=J[Ie],Ze=be.x-Re.x,Qe=be.y-Re.y,He=Ze*Ze+Qe*Qe,P=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Re.x),Math.abs(Re.y)),ot=ce*P*P;if(He<=ot){J.splice(Ie,1),re--;continue}Re=be}}I(C),N.forEach(I);let H=N.length,G=C;for(let J=0;J<H;J++){let ue=N[J];C=C.concat(ue)}function Z(J,ue,ce){return ue||Xe("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ue,ce)}let V=C.length;function te(J,ue,ce){let Re,re,Ie,be=J.x-ue.x,Ze=J.y-ue.y,Qe=ce.x-J.x,He=ce.y-J.y,P=be*be+Ze*Ze,ot=be*He-Ze*Qe;if(Math.abs(ot)>Number.EPSILON){let $e=Math.sqrt(P),pt=Math.sqrt(Qe*Qe+He*He),he=ue.x-Ze/$e,gt=ue.y+be/$e,Ve=ce.x-He/pt,We=ce.y+Qe/pt,w=((Ve-he)*He-(We-gt)*Qe)/(be*He-Ze*Qe);Re=he+be*w-J.x,re=gt+Ze*w-J.y;let x=Re*Re+re*re;if(x<=2)return new xe(Re,re);Ie=Math.sqrt(x/2)}else{let $e=!1;be>Number.EPSILON?Qe>Number.EPSILON&&($e=!0):be<-Number.EPSILON?Qe<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(He)&&($e=!0),$e?(Re=-Ze,re=be,Ie=Math.sqrt(P)):(Re=be,re=Ze,Ie=Math.sqrt(P/2))}return new xe(Re/Ie,re/Ie)}let W=[];for(let J=0,ue=G.length,ce=ue-1,Re=J+1;J<ue;J++,ce++,Re++)ce===ue&&(ce=0),Re===ue&&(Re=0),W[J]=te(G[J],G[ce],G[Re]);let ne=[],ge,we=W.concat();for(let J=0,ue=H;J<ue;J++){let ce=N[J];ge=[];for(let Re=0,re=ce.length,Ie=re-1,be=Re+1;Re<re;Re++,Ie++,be++)Ie===re&&(Ie=0),be===re&&(be=0),ge[Re]=te(ce[Re],ce[Ie],ce[be]);ne.push(ge),we=we.concat(ge)}let le;if(m===0)le=Es.triangulateShape(G,N);else{let J=[],ue=[];for(let ce=0;ce<m;ce++){let Re=ce/m,re=d*Math.cos(Re*Math.PI/2),Ie=v*Math.sin(Re*Math.PI/2)+M;for(let be=0,Ze=G.length;be<Ze;be++){let Qe=Z(G[be],W[be],Ie);Te(Qe.x,Qe.y,-re),Re===0&&J.push(Qe)}for(let be=0,Ze=H;be<Ze;be++){let Qe=N[be];ge=ne[be];let He=[];for(let P=0,ot=Qe.length;P<ot;P++){let $e=Z(Qe[P],ge[P],Ie);Te($e.x,$e.y,-re),Re===0&&He.push($e)}Re===0&&ue.push(He)}}le=Es.triangulateShape(J,ue)}let O=le.length,X=v+M;for(let J=0;J<V;J++){let ue=f?Z(C[J],we[J],X):C[J];S?(p.copy(A.normals[0]).multiplyScalar(ue.x),y.copy(A.binormals[0]).multiplyScalar(ue.y),b.copy(E[0]).add(p).add(y),Te(b.x,b.y,b.z)):Te(ue.x,ue.y,0)}for(let J=1;J<=u;J++)for(let ue=0;ue<V;ue++){let ce=f?Z(C[ue],we[ue],X):C[ue];S?(p.copy(A.normals[J]).multiplyScalar(ce.x),y.copy(A.binormals[J]).multiplyScalar(ce.y),b.copy(E[J]).add(p).add(y),Te(b.x,b.y,b.z)):Te(ce.x,ce.y,h/u*J)}for(let J=m-1;J>=0;J--){let ue=J/m,ce=d*Math.cos(ue*Math.PI/2),Re=v*Math.sin(ue*Math.PI/2)+M;for(let re=0,Ie=G.length;re<Ie;re++){let be=Z(G[re],W[re],Re);Te(be.x,be.y,h+ce)}for(let re=0,Ie=N.length;re<Ie;re++){let be=N[re];ge=ne[re];for(let Ze=0,Qe=be.length;Ze<Qe;Ze++){let He=Z(be[Ze],ge[Ze],Re);S?Te(He.x,He.y+E[u-1].y,E[u-1].x+ce):Te(He.x,He.y,h+ce)}}}ie(),j();function ie(){let J=s.length/3;if(f){let ue=0,ce=V*ue;for(let Re=0;Re<O;Re++){let re=le[Re];ze(re[2]+ce,re[1]+ce,re[0]+ce)}ue=u+m*2,ce=V*ue;for(let Re=0;Re<O;Re++){let re=le[Re];ze(re[0]+ce,re[1]+ce,re[2]+ce)}}else{for(let ue=0;ue<O;ue++){let ce=le[ue];ze(ce[2],ce[1],ce[0])}for(let ue=0;ue<O;ue++){let ce=le[ue];ze(ce[0]+V*u,ce[1]+V*u,ce[2]+V*u)}}n.addGroup(J,s.length/3-J,0)}function j(){let J=s.length/3,ue=0;se(G,ue),ue+=G.length;for(let ce=0,Re=N.length;ce<Re;ce++){let re=N[ce];se(re,ue),ue+=re.length}n.addGroup(J,s.length/3-J,1)}function se(J,ue){let ce=J.length;for(;--ce>=0;){let Re=ce,re=ce-1;re<0&&(re=J.length-1);for(let Ie=0,be=u+m*2;Ie<be;Ie++){let Ze=V*Ie,Qe=V*(Ie+1),He=ue+Re+Ze,P=ue+re+Ze,ot=ue+re+Qe,$e=ue+Re+Qe;Ce(He,P,ot,$e)}}}function Te(J,ue,ce){l.push(J),l.push(ue),l.push(ce)}function ze(J,ue,ce){De(J),De(ue),De(ce);let Re=s.length/3,re=T.generateTopUV(n,s,Re-3,Re-2,Re-1);Pe(re[0]),Pe(re[1]),Pe(re[2])}function Ce(J,ue,ce,Re){De(J),De(ue),De(Re),De(ue),De(ce),De(Re);let re=s.length/3,Ie=T.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Pe(Ie[0]),Pe(Ie[1]),Pe(Ie[3]),Pe(Ie[1]),Pe(Ie[2]),Pe(Ie[3])}function De(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Pe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return A0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jc[s.type]().fromJSON(s)),new i(n,e.options)}},E0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],v=e[s*3+2],M=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-h),new xe(f,1-v),new xe(M,1-g)]:[new xe(o,1-l),new xe(u,1-h),new xe(d,1-v),new xe(m,1-g)]}};function A0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var xn=class i extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],v=[],M=[],m=[];for(let g=0;g<u;g++){let T=g*f-a;for(let E=0;E<c;E++){let S=E*h-r;v.push(S,-T,0),M.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let E=T+c*g,S=T+c*(g+1),A=T+1+c*(g+1),y=T+1+c*g;d.push(E,S,y),d.push(S,A,y)}this.setIndex(d),this.setAttribute("position",new vn(v,3)),this.setAttribute("normal",new vn(M,3)),this.setAttribute("uv",new vn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jh(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var qf={clone:Fs,merge:an},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yo=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zo=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,o=2*t-n;break;case Jc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=e,l=2*n-t;break;case Jc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(s-t),M=v*v,m=M*v,g=-f*m+2*f*M-f*v,T=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*v+1,E=(-1-d)*m+(1.5+d)*M+.5*v,S=d*m-d*M;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+T*a[c+A]+E*a[l+A]+S*a[h+A];return r}},Jo=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Qo=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jo=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(s-t),M=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*v;return r}let f=o*2,d=e-1;for(let v=0;v!==o;++v){let M=a[c+v],m=a[l+v],g=d*f+v*2,T=h[g],E=h[g+1],S=e*f+v*2,A=u[S],y=u[S+1],p=L0(n,t,T,A,s);r[v]=Xf(p,M,E,y,m)}return r}};function Xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function I0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function L0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=I0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(Qh(this.settings.inTangents,e),Qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(jh(this.settings.inTangents,e),jh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let M=t[h+v];if(M!==t[f+v]||M!==t[d+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=No;var hs=class extends Cn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Zr;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var tl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="number";var nl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Cn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="vector";var as={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ef(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ef(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ef(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var sl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],v=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new sl,Is=class{constructor(e){this.manager=e!==void 0?e:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,rl=class extends Is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Qs.get(a);h===void 0&&(h=[],Qs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=sr("img");function l(){u(),t&&t(this);let h=Qs.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),as.remove(`image:${e}`);let f=Qs.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(h)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),as.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var gr=class extends Is{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Mo=new U,So=new xi,di=new U,Ls=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,So,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mo,So,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,So,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new U,tf=new xe,nf=new xe,un=class extends Ls{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var al=class extends Ls{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yc=new WeakMap,vr=class extends Is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=as.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yc.has(a)===!0?(s&&s(Yc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return as.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yc.set(l,c),as.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});as.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=-90,er=1,xr=class extends ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(js,er,e,t);s.layers=this.layers,this.add(s);let r=new un(js,er,e,t);r.layers=this.layers,this.add(r);let a=new un(js,er,e,t);a.layers=this.layers,this.add(a);let o=new un(js,er,e,t);o.layers=this.layers,this.add(o);let l=new un(js,er,e,t);l.layers=this.layers,this.add(l);let c=new un(js,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ol=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",D0=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",N0="[^"+Ou.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Bu),F0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),z0=new RegExp("^"+U0+F0+O0+B0+"$"),k0=["material","materials","bones","map"],bo=["__proto__","constructor","prototype"],iu=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(bo.includes(n)||bo.includes(t.objectIndex)||bo.includes(s)||bo.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=iu;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O_=new Float32Array(1);var sf=new At,ma=class{constructor(e,t,n=0,s=1/0){this.ray=new ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)su(e[s],this,n,t);return n.sort(rf),n}};function rf(i,e){return i.distance-e.distance}function su(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)su(r[a],e,t,!0)}}var ru=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zu(i,e,t,n){let s=H0(n);switch(t){case Tu:return i*e;case Au:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case dl:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case pl:return i*e*4/s.components*s.byteLength;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(i,16)*Math.max(e,8)/4;case ml:case vl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case yl:case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:case ba:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case kl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H0(i){switch(i){case Ln:case Mu:return{byteLength:1,components:1};case Mr:case Su:case Dn:return{byteLength:2,components:1};case ul:case hl:return{byteLength:2,components:4};case ni:case cl:case kn:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function G0(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let v=1;v<f.length;v++){let M=f[d],m=f[v];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++d,f[d]=m)}f.length=d+1;for(let v=0,M=f.length;v<M;v++){let m=f[v];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Hm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vm=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Rg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ov=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,uv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hv=`#define PHONG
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
}`,fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,dv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,vv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,yv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Mv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:W0,alphahash_pars_fragment:q0,alphamap_fragment:X0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:$0,aomap_fragment:K0,aomap_pars_fragment:J0,batching_pars_vertex:Q0,batching_vertex:j0,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:um,color_pars_vertex:hm,color_vertex:fm,common:dm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Um,envmap_vertex:Tm,fog_vertex:Em,fog_pars_vertex:Am,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:zm,lights_physical_fragment:km,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Gm,lights_fragment_end:Wm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:Jm,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:ag,normal_fragment_begin:og,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:ug,normal_vertex:hg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:vg,packing:xg,premultiplied_alpha_fragment:_g,project_vertex:yg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Ag,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ng,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:zg,uv_pars_vertex:kg,uv_vertex:Hg,worldpos_vertex:Vg,background_vert:Gg,background_frag:Wg,backgroundCube_vert:qg,backgroundCube_frag:Xg,cube_vert:Yg,cube_frag:Zg,depth_vert:$g,depth_frag:Kg,distance_vert:Jg,distance_frag:Qg,equirect_vert:jg,equirect_frag:ev,linedashed_vert:tv,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:av,meshmatcap_vert:ov,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:uv,meshphong_vert:hv,meshphong_frag:fv,meshphysical_vert:dv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:vv,points_frag:xv,shadow_vert:_v,shadow_frag:yv,sprite_vert:Mv,sprite_frag:Sv},Aa=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ki});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=Rt),new xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Ft(new fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gi||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $l(i,e,t){return new Aa(i,{minFilter:ti,generateMipmaps:e,type:Dn,colorSpace:As,depthBuffer:t})}function wr(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:fn,blending:ki,depthTest:!1,depthWrite:!1})}function Zf(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $f(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bv=256,Kf=256,wv=512,Vu=class{constructor(e){this._cubeMapGenerator=new Zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ql(6/r),16),bv),o=Math.min(2*a,Kf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$l(a,!1,!1),n.texture.minFilter=Rt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tv());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gi||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ql(s),Kf),wv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tv(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Si={basic:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:an([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:an([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:an([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:an([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:an([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:an([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:an([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:an([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:an([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:an([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:an([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Si.physical={uniforms:an([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Xl={r:0,b:0,g:0},Ev=new At,gd=new et;gd.set(-1,0,0,0,1,0,0,0,1);function Av(i,e,t,n,s,r){let a=new tt(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,v=null;function M(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let p=y.mapping;(p===Gi||p===ps||p===va||p===xa)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=e.get(y)}return y}function m(A){let y=A.background,p=d.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==b){let F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;v===null&&(v=new Vu(i)),p.renderTarget=v.fromTexture(y,b,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(A){let y=!1,p=M(A);p===null?E(a,o):p&&p.isColor&&(E(p,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(A,y){let p=M(y);p&&p.isCubeTexture?(c===void 0&&(c=new Ft(new fr(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Fs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=ft.getTransfer(p.colorSpace)!==St,(u!==p||h!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ft(new xn(2,2),new Nt({name:"BackgroundMaterial",uniforms:Fs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||h!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,h=p.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,y){A.getRGB(Xl,Fu(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:T,dispose:S}}function Rv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,D,I,H,G){let Z=!1,V=h(N,H,I,D);r!==V&&(r=V,c(r.object)),Z=d(N,H,I,G),Z&&v(N,H,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(N,D,I,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,D,I,H){let G=H.wireframe===!0,Z=n[D.id];Z===void 0&&(Z={},n[D.id]=Z);let V=N.isInstancedMesh===!0?N.id:0,te=Z[V];te===void 0&&(te={},Z[V]=te);let W=te[I.id];W===void 0&&(W={},te[I.id]=W);let ne=W[G];return ne===void 0&&(ne=f(l()),W[G]=ne),ne}function f(N){let D=[],I=[],H=[];for(let G=0;G<t;G++)D[G]=0,I[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:H,object:N,attributes:{},index:null}}function d(N,D,I,H){let G=r.attributes,Z=D.attributes,V=0,te=I.getAttributes();for(let W in te)if(te[W].location>=0){let ge=G[W],we=Z[W];if(we===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(we=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(we=N.instanceColor)),ge===void 0||ge.attribute!==we||we&&ge.data!==we.data)return!0;V++}return r.attributesNum!==V||r.index!==H}function v(N,D,I,H){let G={},Z=D.attributes,V=0,te=I.getAttributes();for(let W in te)if(te[W].location>=0){let ge=Z[W];ge===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ge=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ge=N.instanceColor));let we={};we.attribute=ge,ge&&ge.data&&(we.data=ge.data),G[W]=we,V++}r.attributes=G,r.attributesNum=V,r.index=H}function M(){let N=r.newAttributes;for(let D=0,I=N.length;D<I;D++)N[D]=0}function m(N){g(N,0)}function g(N,D){let I=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),G[N]!==D&&(i.vertexAttribDivisor(N,D),G[N]=D)}function T(){let N=r.newAttributes,D=r.enabledAttributes;for(let I=0,H=D.length;I<H;I++)D[I]!==N[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function E(N,D,I,H,G,Z,V){V===!0?i.vertexAttribIPointer(N,D,I,G,Z):i.vertexAttribPointer(N,D,I,H,G,Z)}function S(N,D,I,H){M();let G=H.attributes,Z=I.getAttributes(),V=D.defaultAttributeValues;for(let te in Z){let W=Z[te];if(W.location>=0){let ne=G[te];if(ne===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor)),ne!==void 0){let ge=ne.normalized,we=ne.itemSize,le=e.get(ne);if(le===void 0)continue;let O=le.buffer,X=le.type,ie=le.bytesPerElement,j=X===i.INT||X===i.UNSIGNED_INT||ne.gpuType===cl;if(ne.isInterleavedBufferAttribute){let se=ne.data,Te=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ze=ne.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Ce=0;Ce<W.locationSize;Ce++)g(W.location+Ce,se.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ce=0;Ce<W.locationSize;Ce++)E(W.location+Ce,we/W.locationSize,X,ge,Te*ie,(ze+we/W.locationSize*Ce)*ie,j)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)g(W.location+se,ne.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<W.locationSize;se++)m(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,O);for(let se=0;se<W.locationSize;se++)E(W.location+se,we/W.locationSize,X,ge,we*ie,we/W.locationSize*se*ie,j)}}else if(V!==void 0){let ge=V[te];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(W.location,ge);break;case 3:i.vertexAttrib3fv(W.location,ge);break;case 4:i.vertexAttrib4fv(W.location,ge);break;default:i.vertexAttrib1fv(W.location,ge)}}}}T()}function A(){F();for(let N in n){let D=n[N];for(let I in D){let H=D[I];for(let G in H){let Z=H[G];for(let V in Z)u(Z[V].object),delete Z[V];delete H[G]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let I in D){let H=D[I];for(let G in H){let Z=H[G];for(let V in Z)u(Z[V].object),delete Z[V];delete H[G]}}delete n[N.id]}function p(N){for(let D in n){let I=n[D];for(let H in I){let G=I[H];if(G[N.id]===void 0)continue;let Z=G[N.id];for(let V in Z)u(Z[V].object),delete Z[V];delete G[N.id]}}}function b(N){for(let D in n){let I=n[D],H=N.isInstancedMesh===!0?N.id:0,G=I[H];if(G!==void 0){for(let Z in G){let V=G[Z];for(let te in V)u(V[te].object),delete V[te];delete G[Z]}delete I[H],Object.keys(I).length===0&&delete n[D]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:m,disableUnusedAttributes:T}}function Cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==_n&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==kn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Iv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let T=r?0:n,E=T*4,S=g.clippingState||null;l.value=S,S=u(v,f,E,d);for(let A=0;A!==E;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){let M=h!==null?h.length:0,m=null;if(M!==0){if(m=l.value,v!==!0||m===null){let g=d+M*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,S=d;E!==M;++E,S+=4)a.copy(h[E]).applyMatrix4(T,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Jf=256,Lv=3,Dv=20,vd=256,xd=16,Nv=3,Uv=new U,Fv=new tt,Kl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Uv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Fv));let m=new xr(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=v,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jf,ql(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===ps?this._setSize(e.image.length===0?Jf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$l(e,!1,!1),n=Math.log2(e)-Lv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ov(),this._integrationMaterial=Bv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Nv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ov(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bv(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zv(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===va||d===xa)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let M=new Aa(v.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,v=d===va||d===xa,M=d===Gi||d===ps;if(v||M){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Kl(i)),m=v?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let T=f.image;return v&&T&&T.height>0||M&&T&&l(T)?(n===null&&(n=new Kl(i)),m=v?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===va?f.mapping=Gi:d===xa&&(f.mapping=ps),f}function l(f){let d=0,v=6;for(let M=0;M<v;M++)f[M]!==void 0&&d++;return d===v}function c(f){let d=f.target;d.removeEventListener("dispose",c);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let M=r.get(v);M&&(e.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(v){let M=v.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function h(v){let M=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let T=M!==null?M.count:m.count-1,E=m.count>=65535?ea:jr,S=new E(Math.ceil(T/3)*6,1),A=S.array;if(M!==null){let p=M.array;g=M.version;for(let b=0,F=0;b<T;b+=3){let C=p[b+0],N=p[b+1],D=p[b+2];A[F++]=C,A[F++]=N,A[F++]=N,A[F++]=D,A[F++]=D,A[F++]=C}}else{g=m.version;for(let p=0,b=0;p<T;p+=3){let F=p+0,C=p+1,N=p+2;A[b++]=F,A[b++]=C,A[b++]=C,A[b++]=N,A[b++]=N,A[b++]=F}}S.version=g;let y=r.get(v);y&&e.remove(y),r.set(v,S)}function f(v){let M=r.get(v);if(M){let m=v.index;m!==null&&M.version<m.version&&h(v)}else h(v);return r.get(v)}function d(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Gv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let m=0;m<d;m++)M+=f[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Wv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let F=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;d===!0&&(E=1),v===!0&&(E=2),M===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*A*4*h),p=new Jr(y,S,A,h);p.type=kn,p.needsUpdate=!0;let b=E*4;for(let C=0;C<h;C++){let N=m[C],D=g[C],I=T[C],H=S*A*4*C;for(let G=0;G<N.count;G++){let Z=G*b;d===!0&&(s.fromBufferAttribute(N,G),y[H+Z+0]=s.x,y[H+Z+1]=s.y,y[H+Z+2]=s.z,y[H+Z+3]=0),v===!0&&(s.fromBufferAttribute(D,G),y[H+Z+4]=s.x,y[H+Z+5]=s.y,y[H+Z+6]=s.z,y[H+Z+7]=0),M===!0&&(s.fromBufferAttribute(I,G),y[H+Z+8]=s.x,y[H+Z+9]=s.y,y[H+Z+10]=s.z,y[H+Z+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:p,size:new xe(S,A)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Yv={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function Zv(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new hn;u.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vn([0,2,0,0,2,0],2));let h=new Yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ft(u,h),d=new al(-1,1,1,-1,0,1),v=null,M=null,m=!1,g,T=null,E=[],S=!1,A=performance.now();this.setSize=function(y,p){a.setSize(y,p),o!==null&&o.setSize(y,p),l!==null&&l.setSize(y,p);for(let b=0;b<E.length;b++){let F=E[b];F.setSize&&F.setSize(y,p)}},this.setEffects=function(y){E=y,S=E.length>0&&E[0].isRenderPass===!0;let p=a.width,b=a.height;E.length>0&&o===null&&(o=new zt(p,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(p,b,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(C=>C.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new zi(p,b),r===!0&&(c.format=yi,c.type=Us)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let C=0;C<E.length;C++){let N=E[C];N.setSize&&N.setSize(p,b),F&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,p){if(m||y.toneMapping===zn&&E.length===0)return!1;if(T=p,p!==null){let b=p.width,F=p.height;(a.width!==b||a.height!==F)&&this.setSize(b,F)}return S===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=zn,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,m=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let F=a,C=o;for(let N=0;N<E.length;N++){let D=E[N];D.enabled!==!1&&(D.render(y,C,F,b),D.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(v!==y.outputColorSpace||M!==y.toneMapping){v=y.outputColorSpace,M=y.toneMapping,h.defines={},ft.getTransfer(v)===St&&(h.defines.SRGB_TRANSFER="");let N=Yv[M];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(T),y.render(f,d),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var _d=new Gt,yd=new zi(1,1),Md=new sa(1),Sd=new Jr,bd=new or,wd=new ia,Qf=[],jf=[],ed=new Float32Array(16),td=new Float32Array(9),nd=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ql(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),qt(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),qt(t,n)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),qt(t,n)}}function nx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function jl(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(yd):r=_d,t.setTexture2D(e||r,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bd,s)}function fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Md):r=wd,t.setTextureCube(e||r,s)}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sd,s)}function px(i){switch(i){case 5126:return $v;case 35664:return Kv;case 35665:return Jv;case 35666:return Qv;case 35674:return jv;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,e){i.uniform1fv(this.addr,e)}function gx(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function vx(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function xx(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function _x(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yx(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mx(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sx(i,e){i.uniform1iv(this.addr,e)}function bx(i,e){i.uniform2iv(this.addr,e)}function wx(i,e){i.uniform3iv(this.addr,e)}function Tx(i,e){i.uniform4iv(this.addr,e)}function Ex(i,e){i.uniform1uiv(this.addr,e)}function Ax(i,e){i.uniform2uiv(this.addr,e)}function Rx(i,e){i.uniform3uiv(this.addr,e)}function Cx(i,e){i.uniform4uiv(this.addr,e)}function Px(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl(yd):a=_d;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bd,r[a])}function Lx(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(Md):a=wd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dx(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sd,r[a])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return vx;case 35666:return xx;case 35674:return _x;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=px(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nx(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;function id(i,e){i.seq.push(e),i.map[e.id]=e}function Ux(i,e,t){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),a=ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(t,c===void 0?new Gu(o,i,e):new Wu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new qu(o),id(t,h)),t=h}}}var br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ux(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fx=37297,Ox=0;function Bx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rd=new et;function zx(i){ft._getMatrix(rd,ft.workingColorSpace,i);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ad(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bx(i.getShaderSource(e),o)}else return r}function kx(i,e){let t=zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hx={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[vu]:"AgX",[xu]:"Neutral",[gu]:"Custom"};function Vx(i,e){let t=Hx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yl=new U;function Gx(){ft.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function qx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ea(i){return i!==""}function od(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ld(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(Yx,Zx)}function Zx(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}var $x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace($x,Kx)}function Kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jx={[ga]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Qx(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[ps]:"ENVMAP_MODE_REFRACTION"};function e1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[hu]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Tf]:"ENVMAP_BLENDING_ADD"};function n1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function i1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=e1(t),h=n1(t),f=Wx(t),d=qx(r),v=s.createProgram(),M,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),m.length>0&&(m+=`
`)):(M=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),m=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?at.tonemapping_pars_fragment:"",t.toneMapping!==zn?Vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,kx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Xu(a),a=od(a,t),a=ld(a,t),o=Xu(o),o=od(o,t),o=ld(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=g+M+a,E=g+m+o,S=sd(s,s.VERTEX_SHADER,T),A=sd(s,s.FRAGMENT_SHADER,E);s.attachShader(v,S),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",D=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",H=N.trim(),G=D.trim(),Z=I.trim(),V=!0,te=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,A);else{let W=ad(s,S,"vertex"),ne=ad(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+W+`
`+ne)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):(G===""||Z==="")&&(te=!1);te&&(C.diagnostics={runnable:V,programLog:H,vertexShader:{log:G,prefix:M},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(A),p=new br(s,v),b=Xx(s,v)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(v,Fx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ox++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var s1=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zu(e),t.set(e,n)),n}},Zu=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function r1(i){return i===ms||i===ba||i===wa}function a1(i,e,t,n,s,r){let a=new lr,o=new Yu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function v(p,b,F,C,N,D){let I=C.fog,H=N.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=e.get(p.envMap||G,Z),te=f[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Ye("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let ne=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=ne!==void 0?ne.length:0,we=0;H.morphAttributes.position!==void 0&&(we=1),H.morphAttributes.normal!==void 0&&(we=2),H.morphAttributes.color!==void 0&&(we=3);let le,O,X,ie;if(te){let ve=Si[te];le=ve.vertexShader,O=ve.fragmentShader}else{le=p.vertexShader,O=p.fragmentShader;let ve=o.getVertexShaderStage(p),it=o.getFragmentShaderStage(p);o.update(p,ve,it),X=ve.id,ie=it.id}let j=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,ze=N.isBatchedMesh===!0,Ce=!!p.map,De=!!p.matcap,Pe=!!V,J=Pe&&V.isPMREMTexture===!0,ue=!!p.aoMap,ce=!!p.lightMap,Re=!!p.bumpMap&&p.wireframe===!1,re=!!p.normalMap,Ie=!!p.displacementMap,be=!!p.emissiveMap,Ze=!!p.metalnessMap,Qe=!!p.roughnessMap,He=p.anisotropy>0,P=p.clearcoat>0,ot=p.diffuseRoughness>0,$e=p.dispersion>0,pt=p.retroreflectivity>0,he=p.iridescence>0,gt=p.sheen>0,Ve=p.transmission>0,We=He&&!!p.anisotropyMap,w=P&&!!p.clearcoatMap,x=P&&!!p.clearcoatNormalMap,z=P&&!!p.clearcoatRoughnessMap,ae=ot&&!!p.diffuseRoughnessMap,ee=he&&!!p.iridescenceMap,fe=he&&!!p.iridescenceThicknessMap,pe=gt&&!!p.sheenColorMap,K=gt&&!!p.sheenRoughnessMap,$=!!p.specularMap,me=!!p.specularColorMap,Fe=!!p.specularIntensityMap,R=Ve&&!!p.transmissionMap,Y=Ve&&!!p.thicknessMap,Q=!!p.gradientMap,de=!!p.alphaMap,_e=p.alphaTest>0,ye=!!p.alphaHash,Ge=!!p.extensions,oe=zn;p.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(oe=i.toneMapping);let nt=J?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,ke={shaderID:te,shaderType:p.type,shaderName:p.name,vertexShader:le,fragmentShader:O,defines:p.defines,customVertexShaderID:X,customFragmentShaderID:ie,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:ze,batchingColor:ze&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:De,envMap:Pe,envMapMode:Pe&&V.mapping,envMapPMREM:J,envMapMaxLod:J?nt.length-1:null,envMapSize:J?nt[0].width:null,aoMap:ue,lightMap:ce,bumpMap:Re,normalMap:re,displacementMap:Ie,emissiveMap:be,normalMapObjectSpace:re&&p.normalMapType===Rf,normalMapTangentSpace:re&&p.normalMapType===Ru,packedNormalMap:re&&p.normalMapType===Ru&&r1(p.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:He,anisotropyMap:We,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:ot,diffuseRoughnessMap:ae,dispersion:$e,retroreflection:pt,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:gt,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:$,specularColorMap:me,specularIntensityMap:Fe,transmission:Ve,transmissionMap:R,thicknessMap:Y,gradientMap:Q,opaque:p.transparent===!1&&p.blending===yr&&p.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:ye,combine:p.combine,mapUv:Ce&&d(p.map.channel),aoMapUv:ue&&d(p.aoMap.channel),lightMapUv:ce&&d(p.lightMap.channel),bumpMapUv:Re&&d(p.bumpMap.channel),normalMapUv:re&&d(p.normalMap.channel),displacementMapUv:Ie&&d(p.displacementMap.channel),emissiveMapUv:be&&d(p.emissiveMap.channel),metalnessMapUv:Ze&&d(p.metalnessMap.channel),roughnessMapUv:Qe&&d(p.roughnessMap.channel),anisotropyMapUv:We&&d(p.anisotropyMap.channel),clearcoatMapUv:w&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(p.sheenRoughnessMap.channel),specularMapUv:$&&d(p.specularMap.channel),specularColorMapUv:me&&d(p.specularColorMap.channel),specularIntensityMapUv:Fe&&d(p.specularIntensityMap.channel),transmissionMapUv:R&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:de&&d(p.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(re||He),vertexNormals:!!H.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ce||de),fog:!!I,useFog:p.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||H.attributes.normal===void 0&&re===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:we,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&ft.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:be&&p.emissiveMap.isVideoTexture===!0&&ft.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pn,flipSided:p.side===fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function M(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let F in p.defines)b.push(F),b.push(p.defines[F]);return p.isRawShaderMaterial===!1&&(m(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function m(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let b=f[p.type],F;if(b){let C=Si[b];F=qf.clone(C.uniforms)}else F=p.uniforms;return F}function E(p,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new i1(i,b,p,s),c.push(F),u.set(b,F)),F}function S(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function y(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:T,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function o1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function l1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,v,M,m,g){let T=i[e];return T===void 0?(T={id:f.id,object:f,geometry:d,material:v,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:g},i[e]=T):(T.id=f.id,T.object=f,T.geometry=d,T.material=v,T.materialVariant=a(f),T.groupOrder=M,T.renderOrder=f.renderOrder,T.z=m,T.group=g),e++,T}function l(f,d,v,M,m,g,T){T.reversedDepth===!0&&(m=-m);let E=o(f,d,v,M,m,g);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):t.push(E)}function c(f,d,v,M,m,g){let T=o(f,d,v,M,m,g);v.transmission>0?n.unshift(T):v.transparent===!0?s.unshift(T):t.unshift(T)}function u(f,d){t.length>1&&t.sort(f||l1),n.length>1&&n.sort(d||hd),s.length>1&&s.sort(d||hd)}function h(){for(let f=e,d=i.length;f<d;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function c1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new fd,i.set(n,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function h1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var f1=0;function d1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p1(i){let e=new u1,t=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new At,a=new At;function o(c){let u=0,h=0,f=0,d=0,v=0,M=0,m=0,g=0,T=0,E=0,S=0,A=0,y=0,p=0,b=0,F=0;c.sort(d1);for(let N=0,D=c.length;N<D;N++){let I=c[N],H=I.color,G=I.intensity,Z=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=H.r*G,h+=H.g*G,f+=H.b*G;else if(I.isSunLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=ne,n.sunShadowMap[v]=V;let ge=W.getViewportCount();for(let we=0;we<ge;we++)n.sunShadowMatrix[M+we]=W.getMatrix(we),n.sunShadowCascade[M+we]=W._cascadeData[we];M+=ge,v++}n.sun[d]=te,d++}else if(I.isDirectionalLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=te,m++}else if(I.isSpotLight){let te=e.get(I);te.position.setFromMatrixPosition(I.matrixWorld),te.color.copy(H).multiplyScalar(G),te.distance=Z,te.coneCos=Math.cos(I.angle),te.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),te.decay=I.decay,n.spot[T]=te;let W=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[T]=W.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,n.spotShadow[T]=ne,n.spotShadowMap[T]=V,p++}T++}else if(I.isRectAreaLight){let te=e.get(I);te.color.copy(H).multiplyScalar(G),te.halfWidth.set(I.width*.5,0,0),te.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=te,E++}else if(I.isPointLight){let te=e.get(I);if(te.color.copy(I.color).multiplyScalar(I.intensity),te.distance=I.distance,te.decay=I.decay,I.castShadow){let W=I.shadow,ne=t.get(I);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,ne.shadowCameraNear=W.camera.near,ne.shadowCameraFar=W.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=te,g++}else if(I.isHemisphereLight){let te=e.get(I);te.skyColor.copy(I.color).multiplyScalar(G),te.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[S]=te,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==T||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==A||C.numPointShadows!==y||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=m,n.spot.length=T,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=T,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=A,C.numPointShadows=y,C.numSpotShadows=p,C.numSpotMaps=b,n.version=f1++)}function l(c,u){let h=0,f=0,d=0,v=0,M=0,m=0,g=u.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let S=c[T];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(S.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),v++}else if(S.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function dd(i){let e=new p1(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function m1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dd(i),e.set(s,[o])):r>=a.length?(o=new dd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],pd=new At,Ta=new U,Hu=new U;function y1(i,e,t){let n=new Rs,s=new xe,r=new xe,a=new ht,o=new Zo,l=new $o,c={},u=t.maxTextureSize,h={[ds]:fn,[fn]:ds,[Pn]:Pn},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:g1,fragmentShader:v1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new hn;v.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let g=this.type;this.render=function(y,p,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===lf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ki),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=g!==this.type;I&&p.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=y.length;H<G;H++){let Z=y[H],V=Z.shadow;if(V===void 0){Ye("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();s.multiply(te),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===_r){if(Z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new zt(s.x,s.y,{format:ms,type:Dn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new zi(s.x,s.y,kn),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt}else Z.isPointLight?(V.map=new Aa(s.x),V.map.depthTexture=new sa(s.x,ni)):(V.map=new zt(s.x,s.y),V.map.depthTexture=new zi(s.x,s.y,ni)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=gi,this.type===ga?(V.map.depthTexture.compareFunction=W?Pu:Cu,V.map.depthTexture.minFilter=Rt,V.map.depthTexture.magFilter=Rt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Lt,V.map.depthTexture.magFilter=Lt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let ne=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,b);let ge=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let we=0;we<ne;we++){let le=V.getCamera(we);if(Z.isPointLight){let O=V.camera,X=V.matrix,ie=Z.distance||O.far;ie!==O.far&&(O.far=ie,O.updateProjectionMatrix()),Ta.setFromMatrixPosition(Z.matrixWorld),O.position.copy(Ta),Hu.copy(O.position),Hu.add(x1[we]),O.up.copy(_1[we]),O.lookAt(Hu),O.updateMatrixWorld(),X.makeTranslation(-Ta.x,-Ta.y,-Ta.z),pd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V._frustum.setFromProjectionMatrix(pd,O.coordinateSystem,O.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,we),i.clear();else{we===0&&(i.setRenderTarget(V.map),i.clear());let O=V.getViewport(we);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),D.viewport(a)}n=V.getFrustum(we),S(p,b,le,Z,ge,this.type)}V.isPointLightShadow!==!0&&this.type===_r&&T(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,N)};function T(y,p){let b=e.update(M);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new zt(s.x,s.y,{format:ms,type:Dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,b,f,M,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,b,d,M,null)}function E(y,p,b,F){let C=null,N=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let D=C.uuid,I=p.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let G=H[I];G===void 0&&(G=C.clone(),H[I]=G,p.addEventListener("dispose",A)),C=G}if(C.visible=p.visible,C.wireframe=p.wireframe,F===_r?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:h[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=b}return C}function S(y,p,b,F,C,N){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===_r)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let H=e.update(y),G=y.material;if(Array.isArray(G)){let Z=H.groups;for(let V=0,te=Z.length;V<te;V++){let W=Z[V],ne=G[W.materialIndex];if(ne&&ne.visible){let ge=E(y,ne,F,N);y.onBeforeShadow(i,y,p,b,H,ge,W),i.renderBufferDirect(b,null,H,ge,y,W),y.onAfterShadow(i,y,p,b,H,ge,W)}}}else if(G.visible){let Z=E(y,G,F,N);y.onBeforeShadow(i,y,p,b,H,Z,null),i.renderBufferDirect(b,null,H,Z,y,null),y.onAfterShadow(i,y,p,b,H,Z,null)}}let I=y.children;for(let H=0,G=I.length;H<G;H++)S(I[H],p,b,F,C,N)}function A(y){y.target.removeEventListener("dispose",A);for(let b in c){let F=c[b],C=y.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function M1(i,e){function t(){let R=!1,Y=new ht,Q=null,de=new ht(0,0,0,0);return{setMask:function(_e){Q!==_e&&!R&&(i.colorMask(_e,_e,_e,_e),Q=_e)},setLocked:function(_e){R=_e},setClear:function(_e,ye,Ge,oe,nt){nt===!0&&(_e*=oe,ye*=oe,Ge*=oe),Y.set(_e,ye,Ge,oe),de.equals(Y)===!1&&(i.clearColor(_e,ye,Ge,oe),de.copy(Y))},reset:function(){R=!1,Q=null,de.set(-1,0,0,0)}}}function n(){let R=!1,Y=!1,Q=null,de=null,_e=null;return{setReversed:function(ye){if(Y!==ye){let Ge=e.get("EXT_clip_control");ye?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=ye;let oe=_e;_e=null,this.setClear(oe)}},getReversed:function(){return Y},setTest:function(ye){ye?se(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ye){Q!==ye&&!R&&(i.depthMask(ye),Q=ye)},setFunc:function(ye){if(Y&&(ye=zf[ye]),de!==ye){switch(ye){case Eo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ye}},setLocked:function(ye){R=ye},setClear:function(ye){_e!==ye&&(_e=ye,Y&&(ye=1-ye),i.clearDepth(ye))},reset:function(){R=!1,Q=null,de=null,_e=null,Y=!1}}}function s(){let R=!1,Y=null,Q=null,de=null,_e=null,ye=null,Ge=null,oe=null,nt=null;return{setTest:function(ke){R||(ke?se(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(ke){Y!==ke&&!R&&(i.stencilMask(ke),Y=ke)},setFunc:function(ke,ve,it){(Q!==ke||de!==ve||_e!==it)&&(i.stencilFunc(ke,ve,it),Q=ke,de=ve,_e=it)},setOp:function(ke,ve,it){(ye!==ke||Ge!==ve||oe!==it)&&(i.stencilOp(ke,ve,it),ye=ke,Ge=ve,oe=it)},setLocked:function(ke){R=ke},setClear:function(ke){nt!==ke&&(i.clearStencil(ke),nt=ke)},reset:function(){R=!1,Y=null,Q=null,de=null,_e=null,ye=null,Ge=null,oe=null,nt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,v=[],M=null,m=!1,g=null,T=null,E=null,S=null,A=null,y=null,p=null,b=new tt(0,0,0),F=0,C=!1,N=null,D=null,I=null,H=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,te=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=te>=1):W.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=te>=2);let ne=null,ge={},we=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),O=new ht().fromArray(we),X=new ht().fromArray(le);function ie(R,Y,Q,de){let _e=new Uint8Array(4),ye=i.createTexture();i.bindTexture(R,ye),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Q;Ge++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Y+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ye}let j={};j[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(nr),re(!1),Ie(au),se(i.CULL_FACE),ce(ki);function se(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Te(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function ze(R,Y){return R===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[R]===Y?!1:(i.bindFramebuffer(R,Y),f[R]=Y,!0)}function Ce(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),f[R]||null}function De(R,Y){let Q=v,de=!1;if(R){Q=d.get(Y),Q===void 0&&(Q=[],d.set(Y,Q));let _e=R.textures;if(Q.length!==_e.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ge=_e.length;ye<Ge;ye++)Q[ye]=i.COLOR_ATTACHMENT0+ye;Q.length=_e.length,de=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,de=!0);de&&i.drawBuffers(Q)}function Pe(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let J={[Ds]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};J[hf]=i.MIN,J[ff]=i.MAX;let ue={[Ns]:i.ZERO,[Vi]:i.ONE,[df]:i.SRC_COLOR,[uu]:i.SRC_ALPHA,[_f]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[In]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(R,Y,Q,de,_e,ye,Ge,oe,nt,ke){if(R===ki){m===!0&&(Te(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),R!==Hi){if(R!==g||ke!==C){if((T!==Ds||A!==Ds)&&(i.blendEquation(i.FUNC_ADD),T=Ds,A=Ds),ke)switch(R){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",R);break}else switch(R){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ou:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",R);break}E=null,S=null,y=null,p=null,b.set(0,0,0),F=0,g=R,C=ke}return}_e=_e||Y,ye=ye||Q,Ge=Ge||de,(Y!==T||_e!==A)&&(i.blendEquationSeparate(J[Y],J[_e]),T=Y,A=_e),(Q!==E||de!==S||ye!==y||Ge!==p)&&(i.blendFuncSeparate(ue[Q],ue[de],ue[ye],ue[Ge]),E=Q,S=de,y=ye,p=Ge),(oe.equals(b)===!1||nt!==F)&&(i.blendColor(oe.r,oe.g,oe.b,nt),b.copy(oe),F=nt),g=R,C=!1}function Re(R,Y){R.side===Pn?Te(i.CULL_FACE):se(i.CULL_FACE);let Q=R.side===fn;Y&&(Q=!Q),re(Q),R.blending===yr&&R.transparent===!1?ce(ki):ce(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let de=R.stencilWrite;o.setTest(de),de&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Ze(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function Ie(R){R!==af?(se(i.CULL_FACE),R!==D&&(R===au?i.cullFace(i.BACK):R===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),D=R}function be(R){R!==I&&(V&&i.lineWidth(R),I=R)}function Ze(R,Y,Q){R?(se(i.POLYGON_OFFSET_FILL),(H!==Y||G!==Q)&&(H=Y,G=Q,a.getReversed()&&(Y=-Y,Q=-Q),i.polygonOffset(Y,Q))):Te(i.POLYGON_OFFSET_FILL)}function Qe(R){R?se(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function He(R){R===void 0&&(R=i.TEXTURE0+Z-1),ne!==R&&(i.activeTexture(R),ne=R)}function P(R,Y,Q){Q===void 0&&(ne===null?Q=i.TEXTURE0+Z-1:Q=ne);let de=ge[Q];de===void 0&&(de={type:void 0,texture:void 0},ge[Q]=de),(de.type!==R||de.texture!==Y)&&(ne!==Q&&(i.activeTexture(Q),ne=Q),i.bindTexture(R,Y||j[R]),de.type=R,de.texture=Y)}function ot(){let R=ge[ne];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function he(){try{i.texSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function gt(){try{i.texSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function z(){try{i.texImage2D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ae(){try{i.texImage3D(...arguments)}catch(R){Xe("WebGLState:",R)}}function ee(R){return h[R]!==void 0?h[R]:i.getParameter(R)}function fe(R,Y){h[R]!==Y&&(i.pixelStorei(R,Y),h[R]=Y)}function pe(R){O.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),O.copy(R))}function K(R){X.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),X.copy(R))}function $(R,Y){let Q=c.get(Y);Q===void 0&&(Q=new WeakMap,c.set(Y,Q));let de=Q.get(R);de===void 0&&(de=i.getUniformBlockIndex(Y,R.name),i.uniformBlockBinding(Y,de,de),Q.set(R,de))}function me(R,Y,Q){let _e=c.get(Y).get(R);l[_e]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,Q),l[_e]=Q)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ne=null,ge={},f={},l={},d=new WeakMap,v=[],M=null,m=!1,g=null,T=null,E=null,S=null,A=null,y=null,p=null,b=new tt(0,0,0),F=0,C=!1,N=null,D=null,I=null,H=null,G=null,O.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Te,bindFramebuffer:ze,getBoundFramebuffer:Ce,drawBuffers:De,useProgram:Pe,setBlending:ce,setMaterial:Re,setFlipSided:re,setCullFace:Ie,setLineWidth:be,setPolygonOffset:Ze,setScissorTest:Qe,activeTexture:He,bindTexture:P,unbindTexture:ot,compressedTexImage2D:$e,compressedTexImage3D:pt,texImage2D:z,texImage3D:ae,pixelStorei:fe,getParameter:ee,updateUBOMapping:$,uniformBlockBinding:me,texStorage2D:w,texStorage3D:x,texSubImage2D:he,texSubImage3D:gt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:We,scissor:pe,viewport:K,reset:Fe}}function S1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,h=new Set,f,d=new WeakMap,v=new Set,M=new FinalizationRegistry(w=>v.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):sr("canvas")}function T(w,x,z){let ae=1,ee=We(w);if((ee.width>z||ee.height>z)&&(ae=z/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(ae*ee.width),pe=Math.floor(ae*ee.height);f===void 0&&(f=g(fe,pe));let K=x?g(fe,pe):f;return K.width=fe,K.height=pe,K.getContext("2d").drawImage(w,0,0,fe,pe),Ye("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+pe+")."),K}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function E(w){return w.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,x,z,ae,ee,fe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),z===i.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),x===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),z===i.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),z===i.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let $=fe?$r:ft.getTransfer(ee);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=$===St?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),z===i.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(w,x){let z;return w?x===null||x===ni||x===Us?z=i.DEPTH24_STENCIL8:x===kn?z=i.DEPTH32F_STENCIL8:x===Mr&&(z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===Us?z=i.DEPTH_COMPONENT24:x===kn?z=i.DEPTH_COMPONENT32F:x===Mr&&(z=i.DEPTH_COMPONENT16),z}function b(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==Rt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function F(w){let x=new WeakRef(w);n.get(w).__ref=x,v.add(x),M.register(w,x,x)}function C(w){let x=n.get(w).__ref;x!==void 0&&(v.delete(x),M.unregister(x))}function N(w){I(w.target)}function D(w){H(w.target)}function I(w){w.removeEventListener("dispose",N),C(w),Z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function H(w){w.removeEventListener("dispose",D),C(w),te(w)}function G(){for(let w of v){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):I(x))}v.clear(),h.clear()}function Z(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,ae=d.get(z);if(ae){let ee=ae[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(w),Object.keys(ae).length===0&&d.delete(z)}n.remove(w)}function V(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,ae=d.get(z);delete ae[x.__cacheKey],a.memory.textures--}function te(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&I(z),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(x.__webglFramebuffer[ee]))for(let fe=0;fe<x.__webglFramebuffer[ee].length;fe++)i.deleteFramebuffer(x.__webglFramebuffer[ee][fe]);else i.deleteFramebuffer(x.__webglFramebuffer[ee]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ee])}else{if(Array.isArray(x.__webglFramebuffer))for(let ee=0;ee<x.__webglFramebuffer.length;ee++)i.deleteFramebuffer(x.__webglFramebuffer[ee]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ee=0;ee<x.__webglColorRenderbuffer.length;ee++)x.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ee]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ae=w.textures;for(let ee=0,fe=ae.length;ee<fe;ee++){let pe=n.get(ae[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ae[ee])}n.remove(w)}let W=0;function ne(){W=0}function ge(){return W}function we(w){W=w}function le(){let w=W;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function O(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function X(w,x){let z=n.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let ae=w.image;if(ae===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function ie(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){ce(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function j(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){ce(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function se(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Re(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Te={[ir]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ze={[Lt]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[yu]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Ef]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Ce={[Pf]:i.NEVER,[Iu]:i.ALWAYS,[If]:i.LESS,[Cu]:i.LEQUAL,[Lf]:i.EQUAL,[Pu]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function De(w,x){let z=x.magFilter,ae=x.minFilter;if(x.type===kn&&x.format!==gi&&x.format!==yi&&e.has("OES_texture_float_linear")===!1&&((z!==Lt||ae!==Lt&&ae!==ll)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Lt,ae=ae!==Lt&&ae!==Rt&&x.mipmaps.length>0?ll:Lt),i.texParameteri(w,i.TEXTURE_WRAP_S,Te[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Te[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Te[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ze[z]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ze[ae]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==yu&&x.minFilter!==ti||x.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Pe(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),F(x));let ae=x.source,ee=d.get(ae);ee===void 0&&(ee={},d.set(ae,ee));let fe=O(x);if(fe!==w.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[fe].usedTimes++;let pe=ee[w.__cacheKey];pe!==void 0&&(ee[w.__cacheKey].usedTimes--,pe.usedTimes===0&&V(x)),w.__cacheKey=fe,w.__webglTexture=ee[fe].texture}return z}function J(w,x,z){return Math.floor(Math.floor(w/z)/x)}function ue(w,x,z,ae){let fe=w.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,ae,x.data);else{fe.sort((Fe,R)=>Fe.start-R.start);let pe=0;for(let Fe=1;Fe<fe.length;Fe++){let R=fe[pe],Y=fe[Fe],Q=R.start+R.count,de=J(Y.start,x.width,4),_e=J(R.start,x.width,4);Y.start<=Q+1&&de===_e&&J(Y.start+Y.count-1,x.width,4)===de?R.count=Math.max(R.count,Y.start+Y.count-R.start):(++pe,fe[pe]=Y)}fe.length=pe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Fe=0,R=fe.length;Fe<R;Fe++){let Y=fe[Fe],Q=Math.floor(Y.start/4),de=Math.ceil(Y.count/4),_e=Q%x.width,ye=Math.floor(Q/x.width),Ge=de,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,_e,ye,Ge,oe,z,ae,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function ce(w,x,z){let ae=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=i.TEXTURE_3D);let ee=Pe(w,x),fe=x.source;t.bindTexture(ae,w.__webglTexture,i.TEXTURE0+z);let pe=n.get(fe);if(fe.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let oe=ft.getPrimaries(ft.workingColorSpace),nt=x.colorSpace===Hn?null:ft.getPrimaries(x.colorSpace),ke=x.colorSpace===Hn||oe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=T(x.image,!1,s.maxTextureSize);$=Ve(x,$);let me=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),R=y(x.internalFormat,me,Fe,x.normalized,x.colorSpace,x.isVideoTexture);De(ae,x);let Y,Q=x.mipmaps,de=x.isVideoTexture!==!0,_e=pe.__version===void 0||ee===!0,ye=fe.dataReady,Ge=b(x,$);if(x.isDepthTexture)R=p(x.format===yi,x.type),_e&&(de?t.texStorage2D(i.TEXTURE_2D,1,R,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,R,$.width,$.height,0,me,Fe,null));else if(x.isDataTexture)if(Q.length>0){de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,R,Q[0].width,Q[0].height);for(let oe=0,nt=Q.length;oe<nt;oe++)Y=Q[oe],de?ye&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Fe,Y.data):t.texImage2D(i.TEXTURE_2D,oe,R,Y.width,Y.height,0,me,Fe,Y.data);x.generateMipmaps=!1}else de?(_e&&t.texStorage2D(i.TEXTURE_2D,Ge,R,$.width,$.height),ye&&ue(x,$,me,Fe)):t.texImage2D(i.TEXTURE_2D,0,R,$.width,$.height,0,me,Fe,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,R,Q[0].width,Q[0].height,$.depth);for(let oe=0,nt=Q.length;oe<nt;oe++)if(Y=Q[oe],x.format!==_n)if(me!==null)if(de){if(ye)if(x.layerUpdates.size>0){let ke=zu(Y.width,Y.height,x.format,x.type);for(let ve of x.layerUpdates){let it=Y.data.subarray(ve*ke/Y.data.BYTES_PER_ELEMENT,(ve+1)*ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ve,Y.width,Y.height,1,me,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,me,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,R,Y.width,Y.height,$.depth,0,Y.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Y.width,Y.height,$.depth,me,Fe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,R,Y.width,Y.height,$.depth,0,me,Fe,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,R,Q[0].width,Q[0].height);for(let oe=0,nt=Q.length;oe<nt;oe++)Y=Q[oe],x.format!==_n?me!==null?de?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,R,Y.width,Y.height,0,Y.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ye&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Y.width,Y.height,me,Fe,Y.data):t.texImage2D(i.TEXTURE_2D,oe,R,Y.width,Y.height,0,me,Fe,Y.data)}else if(x.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,R,$.width,$.height,$.depth),ye)if(x.layerUpdates.size>0){let oe=zu($.width,$.height,x.format,x.type);for(let nt of x.layerUpdates){let ke=$.data.subarray(nt*oe/$.data.BYTES_PER_ELEMENT,(nt+1)*oe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,$.width,$.height,1,me,Fe,ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,me,Fe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,$.width,$.height,$.depth,0,me,Fe,$.data);else if(x.isData3DTexture)de?(_e&&t.texStorage3D(i.TEXTURE_3D,Ge,R,$.width,$.height,$.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,me,Fe,$.data)):t.texImage3D(i.TEXTURE_3D,0,R,$.width,$.height,$.depth,0,me,Fe,$.data);else if(x.isFramebufferTexture){if(_e)if(de)t.texStorage2D(i.TEXTURE_2D,Ge,R,$.width,$.height);else{let oe=$.width,nt=$.height;for(let ke=0;ke<Ge;ke++)t.texImage2D(i.TEXTURE_2D,ke,R,oe,nt,0,me,Fe,null),oe>>=1,nt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let oe=i.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==oe){oe.appendChild($),h.add(x),oe.onpaint=it=>{let Pt=it.changedElements;for(let wn of h)Pt.includes(wn.image)&&(wn.needsUpdate=!0)},oe.requestPaint();return}let nt;try{nt=oe.getElementImageDefaultSize($)}catch(it){if(it.name!=="InvalidStateError")throw it;oe.requestPaint();return}let ke=Math.ceil(nt.width),ve=Math.ceil(nt.height);if(ke===0||ve===0)return;(_e||w.__width!==ke||w.__height!==ve)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ke,w.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ke,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(de&&_e){let oe=We(Q[0]);t.texStorage2D(i.TEXTURE_2D,Ge,R,oe.width,oe.height)}for(let oe=0,nt=Q.length;oe<nt;oe++)Y=Q[oe],de?ye&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,me,Fe,Y):t.texImage2D(i.TEXTURE_2D,oe,R,me,Fe,Y);x.generateMipmaps=!1}else if(de){if(_e){let oe=We($);t.texStorage2D(i.TEXTURE_2D,Ge,R,oe.width,oe.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Fe,$)}else t.texImage2D(i.TEXTURE_2D,0,R,me,Fe,$);E(x)&&x.mipmapsAutoUpdate===!0&&S(ae),pe.__version=fe.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Re(w,x,z){if(x.image.length!==6)return;let ae=Pe(w,x),ee=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let fe=n.get(ee);if(ee.version!==fe.__version||ae===!0){t.activeTexture(i.TEXTURE0+z);let pe=ft.getPrimaries(ft.workingColorSpace),K=x.colorSpace===Hn?null:ft.getPrimaries(x.colorSpace),$=x.colorSpace===Hn||pe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let me=x.isCompressedTexture||x.image[0].isCompressedTexture,Fe=x.image[0]&&x.image[0].isDataTexture,R=[];for(let ve=0;ve<6;ve++)!me&&!Fe?R[ve]=T(x.image[ve],!0,s.maxCubemapSize):R[ve]=Fe?x.image[ve].image:x.image[ve],R[ve]=Ve(x,R[ve]);let Y=R[0],Q=r.convert(x.format,x.colorSpace),de=r.convert(x.type),_e=y(x.internalFormat,Q,de,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,Ge=fe.__version===void 0||ae===!0,oe=ee.dataReady,nt=b(x,Y);De(i.TEXTURE_CUBE_MAP,x);let ke;if(x.isDepthTexture){if(_e=p(x.format===yi,x.type),Ge)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_e,Y.width,Y.height,0,Q,de,null)}else if(me){ye&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,_e,Y.width,Y.height);for(let ve=0;ve<6;ve++){ke=R[ve].mipmaps;for(let it=0;it<ke.length;it++){let Pt=ke[it];x.format!==_n?Q!==null?ye?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Pt.width,Pt.height,Q,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,_e,Pt.width,Pt.height,0,Pt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Pt.width,Pt.height,Q,de,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,_e,Pt.width,Pt.height,0,Q,de,Pt.data)}}}else{if(ke=x.mipmaps,ye&&Ge){ke.length>0&&nt++;let ve=We(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,_e,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Fe){ye?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,R[ve].width,R[ve].height,Q,de,R[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_e,R[ve].width,R[ve].height,0,Q,de,R[ve].data);for(let it=0;it<ke.length;it++){let wn=ke[it].image[ve].image;ye?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,wn.width,wn.height,Q,de,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,_e,wn.width,wn.height,0,Q,de,wn.data)}}else{ye?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Q,de,R[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,_e,Q,de,R[ve]);for(let it=0;it<ke.length;it++){let Pt=ke[it];ye?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,Q,de,Pt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,_e,Q,de,Pt.image[ve])}}}E(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function re(w,x,z,ae,ee,fe){let pe=r.convert(z.format,z.colorSpace),K=r.convert(z.type),$=y(z.internalFormat,pe,K,z.normalized,z.colorSpace),me=n.get(x),Fe=n.get(z);if(Fe.__renderTarget=x,!me.__hasExternalTextures){let R=Math.max(1,x.width>>fe),Y=Math.max(1,x.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,$,R,Y,x.depth,0,pe,K,null):t.texImage2D(ee,fe,$,R,Y,0,pe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Fe.__webglTexture,0,pt(x)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Fe.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let ae=x.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,fe=p(x.stencilBuffer,ee),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),fe,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),fe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,fe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,w)}else{let ae=x.textures;for(let ee=0;ee<ae.length;ee++){let fe=ae[ee],pe=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),$=y(fe.internalFormat,pe,K,fe.normalized,fe.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,x,z){let ae=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(x.depthTexture);ee.__renderTarget=x;let fe=ae?x.depthTexture.image[0]:x.depthTexture.image;(!ee.__webglTexture||fe.width!==x.width||fe.height!==x.height)&&(fe.width=x.width,fe.height=x.height,x.depthTexture.needsUpdate=!0),ae?se(x.depthTexture,0):X(x.depthTexture,0);let pe=ee.__webglTexture,K=pt(x),$=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,me=x.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===gi)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,pe,0);else if(x.depthTexture.format===yi)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,$,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,me,$,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let ae=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ae){let ee=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),x.__depthDisposeCallback=ee}x.__boundDepthTexture=ae}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let ae=0;ae<6;ae++)be(x.__webglFramebuffer[ae],w,ae);else w.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],w,0):be(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]===void 0)x.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ie(x.__webglDepthbuffer[ae],w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=x.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ie(x.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(w,x,z){let ae=n.get(w);x!==void 0&&re(ae.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ze(w)}function He(w){let x=w.texture,z=n.get(w),ae=n.get(x);w.addEventListener("dispose",D),F(w);let ee=w.textures,fe=w.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=x.version,a.memory.textures++),fe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[K][$]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pe)for(let K=0,$=ee.length;K<$;K++){let me=n.get(ee[K]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&he(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let $=ee[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let me=r.convert($.format,$.colorSpace),Fe=r.convert($.type),R=y($.internalFormat,me,Fe,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),Y=pt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),De(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[K][$],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else re(z.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,$=ee.length;K<$;K++){let me=ee[K],Fe=n.get(me),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,Fe.__webglTexture),De(R,me),re(z.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+K,R,0),E(me)&&S(R)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ae.__webglTexture),De(K,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[$],w,x,i.COLOR_ATTACHMENT0,K,$);else re(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,K,0);E(x)?S(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ze(w)}function P(w){let x=w.textures;for(let z=0,ae=x.length;z<ae;z++){let ee=x[z];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let fe=A(w),pe=n.get(ee).__webglTexture;t.bindTexture(fe,pe),S(fe),t.unbindTexture()}}}let ot=[];function $e(w){if(w.samples>0){if(he(w)===!1){let x=w.textures,z=w.width,ae=w.height,ee=i.COLOR_BUFFER_BIT,fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(w),K=x.length>1;if(K)for(let me=0;me<x.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<x.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Fe=n.get(x[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,z,ae,0,0,z,ae,ee,i.NEAREST),l===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ot.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<x.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Fe=n.get(x[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pt(w){return Math.min(s.maxSamples,w.samples)}function he(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Ve(w,x){let z=w.colorSpace,ae=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==As&&z!==Hn&&(ft.getTransfer(z)===St?(ae!==_n||ee!==Ln)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",z)),x}function We(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=ne,this.getTextureUnits=ge,this.setTextureUnits=we,this.setTexture2D=X,this.setTexture2DArray=ie,this.setTexture3D=j,this.setTextureCube=se,this.rebindTextures=Qe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=he,this.dispose=G}function b1(i,e){function t(n,s=Hn){let r,a=ft.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Eu)return i.RGB;if(n===_n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Au)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===_a||n===ya||n===Ma||n===Sa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===vl||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===Ml||n===Sl||n===bl||n===ba||n===wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sl)return r.COMPRESSED_R11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===kl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Gl||n===wa||n===Wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:w1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null,M=typeof XRWebGLBinding<"u",m=new $u,g={},T=t.getContextAttributes(),E=null,S=null,A=[],y=[],p=new xe,b=null,F=null,C=new un;C.viewport=new ht;let N=new un;N.viewport=new ht;let D=[C,N],I=new ol,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=A[O];return X===void 0&&(X=new cr,A[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=A[O];return X===void 0&&(X=new cr,A[O]=X),X.getGripSpace()},this.getHand=function(O){let X=A[O];return X===void 0&&(X=new cr,A[O]=X),X.getHandSpace()};function Z(O){let X=y.indexOf(O.inputSource);if(X===-1)return;let ie=A[X];ie!==void 0&&(ie.update(O.inputSource,O.frame,c||a),ie.dispatchEvent({type:O.type,data:O.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",te);for(let O=0;O<A.length;O++){let X=y[O];X!==null&&(y[O]=null,A[O].disconnect(X))}H=null,G=null,m.reset();for(let O in g)delete g[O];if(e.setRenderTarget(E),d=null,f=null,h=null,s=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),F!==null){let O=F.camera;O.fov=F.fov,O.zoom=F.zoom,O.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,j=null,se=null;T.depth&&(se=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=T.stencil?yi:gi,j=T.stencil?Us:ni);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new zt(f.textureWidth,f.textureHeight,{format:_n,type:Ln,depthTexture:new zi(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new zt(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(O){for(let X=0;X<O.removed.length;X++){let ie=O.removed[X],j=y.indexOf(ie);j>=0&&(y[j]=null,A[j].disconnect(ie))}for(let X=0;X<O.added.length;X++){let ie=O.added[X],j=y.indexOf(ie);if(j===-1){for(let Te=0;Te<A.length;Te++)if(Te>=y.length){y.push(ie),j=Te;break}else if(y[Te]===null){y[Te]=ie,j=Te;break}if(j===-1)break}let se=A[j];se&&se.connect(ie)}}function W(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,ie=O.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),I.near=N.near=C.near=X,I.far=N.far=C.far=ie,(H!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,G=I.far),I.layers.mask=O.layers.mask|6,C.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let j=O.parent,se=I.cameras;W(I,j);for(let Te=0;Te<se.length;Te++)W(se[Te],j);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&O.isPerspectiveCamera&&(F={camera:O,fov:O.fov,zoom:O.zoom}),ne(O,I,j)};function ne(O,X,ie){ie===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(ie.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Uo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(O){return g[O]};let ge=null;function we(O,X){if(u=X.getViewerPose(c||a),v=X,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let j=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,j=!0);for(let Ce=0;Ce<ie.length;Ce++){let De=ie[Ce],Pe=null;if(d!==null)Pe=d.getViewport(De);else{let ue=h.getViewSubImage(f,De);Pe=ue.viewport,Ce===0&&(e.setRenderTargetTextures(S,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(S))}let J=D[Ce];J===void 0&&(J=new un,J.layers.enable(Ce),J.viewport=new ht,D[Ce]=J),J.matrix.fromArray(De.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(De.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ce===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),j===!0&&I.cameras.push(J)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let Ce=h.getDepthInformation(ie[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(se&&se.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Ce=0;Ce<ie.length;Ce++){let De=ie[Ce].camera;if(De){let Pe=g[De];Pe||(Pe=new ra,g[De]=Pe);let J=h.getCameraImage(De);Pe.sourceTexture=J}}}}for(let ie=0;ie<A.length;ie++){let j=y[ie],se=A[ie];j!==null&&se!==void 0&&se.update(j,X,c||a)}ge&&ge(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),v=null}let le=new md;le.setAnimationLoop(we),this.setAnimationLoop=function(O){ge=O},this.dispose=function(){}}},E1=new At,Td=new et;Td.set(-1,0,0,0,1,0,0,0,1);function A1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,T,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let T=e.get(g),E=T.envMap,S=T.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,T,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,T){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R1(i,e,t,n){let s={},r={};function a(T,E){let S=E.program;n.uniformBlockBinding(T,S,s[T.id])}function o(T,E){let S=s[T.id];S===void 0&&(v(T),S=l(T),s[T.id]=S,T.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(T,A);let y=e.render.frame;r[T.id]!==y&&(c(T),r[T.id]=y)}function l(T){let E=i.createBuffer(),S=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(T){let E=s[T.id],S=T.uniforms,A=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,p=S.length;y<p;y++){let b=S[y];if(Array.isArray(b))for(let F=0,C=b.length;F<C;F++)u(b[F],y,F,A);else u(b,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,E,S,A){if(f(T,E,S,A)===!0){let y=T.__offset,p=T.value;if(Array.isArray(p)){let b=0;for(let F=0;F<p.length;F++){let C=p[F],N=M(C,!0);h(C,T.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,T.__data)}}function h(T,E,S){typeof T=="number"||typeof T=="boolean"?E[S]=T:T.isMatrix3?(E[S]=T.elements[0],E[S+1]=T.elements[1],E[S+2]=T.elements[2],E[S+3]=0,E[S+4]=T.elements[3],E[S+5]=T.elements[4],E[S+6]=T.elements[5],E[S+7]=0,E[S+8]=T.elements[6],E[S+9]=T.elements[7],E[S+10]=T.elements[8],E[S+11]=0):ArrayBuffer.isView(T)?E.set(T.subarray(0,E.length-S),S):T.toArray(E,S)}function f(T,E,S,A){let y=T.value,p=E+"_"+S;if(Array.isArray(y)){A[p]===void 0&&(A[p]=[]);let b=A[p],F=!1;for(let C=0;C<y.length;C++)d(y[C],b,C)===!0&&(F=!0);return F}return d(y,A,p)}function d(T,E,S){if(E[S]===void 0)return typeof T=="number"||typeof T=="boolean"?E[S]=T:ArrayBuffer.isView(T)?E[S]=T.slice():E[S]=T.clone(),!0;{let A=E[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return E[S]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function v(T){let E=T.uniforms,S=0,A=16;for(let p=0,b=E.length;p<b;p++){let F=Array.isArray(E[p])?E[p]:[E[p]];for(let C=0,N=F.length;C<N;C++){let D=F[C],I=Array.isArray(D.value)?D.value:[D.value],H=Array.isArray(E[p])||Array.isArray(D.value),G=S;for(let V=0,te=I.length;V<te;V++){let W=I[V],ne=M(W,H),ge=S%A,we=ge%ne.boundary,le=ge+we;S+=we,le!==0&&A-le<ne.storage&&(S+=A-le),V===0&&(G=S),S+=ne.storage}let Z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Z((S-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let y=S%A;return y>0&&(S+=A-y),T.__size=S,T.__cache={},this}function M(T,E){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=16,S.storage=48):T.isMatrix4?(S.boundary=16,S.storage=64):T.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(S.boundary=16,S.storage=T.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",T),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(T){let E=T.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function P1(){return Mi===null&&(Mi=new hr(C1,16,16,ms,Dn),Mi.name="DFG_LUT",Mi.minFilter=Rt,Mi.magFilter=Rt,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Jl=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=d,m=new Set([pl,dl,fl]),g=new Set([Ln,ni,Mr,Us,ul,hl]),T=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,p=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,D=null,I=null,H=null,G=null;this._outputColorSpace=Kt;let Z=0,V=0,te=null,W=-1,ne=null,ge=new ht,we=new ht,le=null,O=new tt(0),X=0,ie=t.width,j=t.height,se=1,Te=null,ze=null,Ce=new ht(0,0,ie,j),De=new ht(0,0,ie,j),Pe=!1,J=new Rs,ue=new zo,ce=!1,Re=!1,re=new At,Ie=new U,be=new ht,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function He(){return te===null?se:1}let P=n;function ot(_,L){return t.getContext(_,L)}let $e,pt,he,gt,Ve,We,w,x,z,ae,ee,fe,pe,K,$,me,Fe,R,Y,Q,de,_e,ye;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ve,!1),P===null){let L="webgl2";if(P=ot(L,_),P===null)throw ot(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(_){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Xe("WebGLRenderer: "+_.message),_}function Ge(){$e=new Hv(P),$e.init(),de=new b1(P,$e),pt=new Pv(P,$e,e,de),he=new M1(P,$e),pt.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),I=P.createFramebuffer(),H=P.createFramebuffer(),G=P.createFramebuffer(),gt=new Wv(P),Ve=new o1,We=new S1(P,$e,he,Ve,pt,de,gt),w=new kv(C),x=new G0(P),_e=new Rv(P,x),z=new Vv(P,x,gt,_e),ae=new Xv(P,z,x,_e,gt),R=new qv(P,pt,We),$=new Iv(Ve),ee=new a1(C,w,$e,pt,_e,$),fe=new A1(C,Ve),pe=new c1,K=new m1($e),Fe=new Av(C,w,he,ae,v,l),me=new y1(C,ae,pt),ye=new R1(P,gt,pt,he),Y=new Cv(P,$e,gt),Q=new Gv(P,$e,gt),gt.programs=ee.programs,C.capabilities=pt,C.extensions=$e,C.properties=Ve,C.renderLists=pe,C.shadowMap=me,C.state=he,C.info=gt}M!==Ln&&(F=new Zv(M,t.width,t.height,o,s,r));let oe=new Ku(C,P);this.xr=oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=$e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(_){_===void 0||_===se||(se=_,this.setSize(ie,j,!1))},this.getSize=function(_){return _.set(ie,j)},this.setSize=function(_,L,q=!0){if(oe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=_,j=L,t.width=Math.floor(_*se),t.height=Math.floor(L*se),q===!0&&(t.style.width=_+"px",t.style.height=L+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(ie*se,j*se).floor()},this.setDrawingBufferSize=function(_,L,q){ie=_,j=L,se=q,t.width=Math.floor(_*q),t.height=Math.floor(L*q),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(M===Ln){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ge)},this.getViewport=function(_){return _.copy(Ce)},this.setViewport=function(_,L,q,B){_.isVector4?Ce.set(_.x,_.y,_.z,_.w):Ce.set(_,L,q,B),he.viewport(ge.copy(Ce).multiplyScalar(He()).round())},this.getScissor=function(_){return _.copy(De)},this.setScissor=function(_,L,q,B){_.isVector4?De.set(_.x,_.y,_.z,_.w):De.set(_,L,q,B),he.scissor(we.copy(De).multiplyScalar(He()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(_){he.setScissorTest(Pe=_)},this.setOpaqueSort=function(_){Te=_},this.setTransparentSort=function(_){ze=_},this.getClearColor=function(_){return _.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,q=!0){let B=0;if(_){let k=!1;if(te!==null){let Se=te.texture.format;k=m.has(Se)}if(k){let Se=te.texture.type,Ne=g.has(Se),Me=Fe.getClearColor(),Ee=Fe.getClearAlpha(),Ue=Me.r,Oe=Me.g,Je=Me.b;Ne?(T[0]=Ue,T[1]=Oe,T[2]=Je,T[3]=Ee,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=Ue,E[1]=Oe,E[2]=Je,E[3]=Ee,P.clearBufferiv(P.COLOR,0,E))}else B|=P.COLOR_BUFFER_BIT}L&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),D=_},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),F!==null&&F.dispose(),Fe.dispose(),pe.dispose(),K.dispose(),We.dispose(),Ve.dispose(),w.dispose(),ae.dispose(),z.dispose(),_e.dispose(),ye.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Dt),oe.removeEventListener("sessionend",ct),$t.stop()};function nt(_){_.preventDefault(),Du("WebGLRenderer: Context Lost."),N=!0}function ke(){Du("WebGLRenderer: Context Restored."),N=!1;let _=gt.autoReset,L=me.enabled,q=me.autoUpdate,B=me.needsUpdate,k=me.type;Ge(),gt.autoReset=_,me.enabled=L,me.autoUpdate=q,me.needsUpdate=B,me.type=k}function ve(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function it(_){let L=_.target;L.removeEventListener("dispose",it),Pt(L)}function Pt(_){wn(_),Ve.remove(_)}function wn(_){let L=Ve.get(_).programs;L!==void 0&&(L.forEach(function(q){ee.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,q,B,k,Se){L===null&&(L=Ze);let Ne=k.isMesh&&k.matrixWorld.determinantAffine()<0,Me=Tn(_,L,q,B,k);he.setMaterial(B,Ne);let Ee=q.index,Ue=1;if(B.wireframe===!0){if(Ee=z.getWireframeAttribute(q),Ee===void 0)return;Ue=2}let Oe=q.drawRange,Je=q.attributes.position,Le=Oe.start*Ue,Ke=(Oe.start+Oe.count)*Ue;Se!==null&&(Le=Math.max(Le,Se.start*Ue),Ke=Math.min(Ke,(Se.start+Se.count)*Ue)),Ee!==null?(Le=Math.max(Le,0),Ke=Math.min(Ke,Ee.count)):Je!=null&&(Le=Math.max(Le,0),Ke=Math.min(Ke,Je.count));let bt=Ke-Le;if(bt<0||bt===1/0)return;_e.setup(k,B,Me,q,Ee);let dt,xt=Y;if(Ee!==null&&(dt=x.get(Ee),xt=Q,xt.setIndex(dt)),k.isMesh)B.wireframe===!0?(he.setLineWidth(B.wireframeLinewidth*He()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(k.isLine){let tn=B.linewidth;tn===void 0&&(tn=1),he.setLineWidth(tn*He()),k.isLineSegments?xt.setMode(P.LINES):k.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else k.isPoints?xt.setMode(P.POINTS):k.isSprite&&xt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if($e.get("WEBGL_multi_draw"))xt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let tn=k._multiDrawStarts,Be=k._multiDrawCounts,cn=k._multiDrawCount,_t=Ee?x.get(Ee).bytesPerElement:1,xs=Ve.get(B).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)xs.setValue(P,"_gl_DrawID",nn),xt.render(tn[nn]/_t,Be[nn])}else if(k.isInstancedMesh)xt.renderInstances(Le,bt,k.count);else if(q.isInstancedBufferGeometry){let tn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Be=Math.min(q.instanceCount,tn);xt.renderInstances(Le,bt,Be)}else xt.render(Le,bt)};function je(_,L,q,B){D!==null&&_.isNodeMaterial&&D.setObject(B,_),ce===!0&&$.setState(_,q,!1),_.transparent===!0&&_.side===Pn&&_.forceSinglePass===!1?(_.side=fn,_.needsUpdate=!0,Pi(_,L,B),_.side=ds,_.needsUpdate=!0,Pi(_,L,B),_.side=Pn):Pi(_,L,B)}this.compile=function(_,L,q=null){q===null&&(q=_),D!==null&&D.renderStart(_,L,q),y=K.get(q),y.init(L),b.push(y),q.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),_!==q&&_.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Re=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Re),ce===!0&&$.setGlobalState(this.clippingPlanes,L),D!==null&&me.render(y.state.shadowsArray,q,L);let B=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Se=k.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let Me=Se[Ne];je(Me,q,L,k),B.add(Me)}else je(Se,q,L,k),B.add(Se)}),y=b.pop(),D!==null&&D.renderEnd(),B},this.compileAsync=function(_,L,q=null){let B=this.compile(_,L,q);return new Promise(k=>{function Se(){if(B.forEach(function(Ne){let Ee=Ve.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&B.delete(Ne)}),B.size===0){k(_);return}setTimeout(Se,10)}$e.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let lt=null;function mn(_){lt&&lt(_)}function Dt(){$t.stop()}function ct(){$t.start()}let $t=new md;$t.setAnimationLoop(mn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(_){lt=_,oe.setAnimationLoop(_),_===null?$t.stop():$t.start()},oe.addEventListener("sessionstart",Dt),oe.addEventListener("sessionend",ct),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(_,L);let q=oe.enabled===!0&&oe.isPresenting===!0,B=F!==null&&(te===null||q)&&F.begin(C,te);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(L),L=oe.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,L,te),y=K.get(_,b.length),y.init(L),y.state.textureUnits=We.getTextureUnits(),b.push(y),re.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ue.setFromArrayCamera(L):J.setFromProjectionMatrix(re,Bn,L.reversedDepth),Re=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Re),A=pe.get(_,p.length),A.init(),p.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&Yn(Ne,L,-1/0,C.sortObjects)}Yn(_,L,0,C.sortObjects),A.finish(),D!==null&&D.updateLights(y.state.lightsArray),C.sortObjects===!0&&A.sort(Te,ze),Qe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Qe&&Fe.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),ce===!0&&$.beginShadows();let k=y.state.shadowsArray;if(me.render(k,_,L),ce===!0&&$.endShadows(),(B&&F.hasRenderPass())===!1){let Ne=A.opaque,Me=A.transmissive;if(y.setupLights(),L.isArrayCamera){let Ee=L.cameras;if(Me.length>0)for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Je=Ee[Ue];st(Ne,Me,_,Je)}Qe&&Fe.render(_);for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Je=Ee[Ue];jt(A,_,Je,Je.viewport)}}else Me.length>0&&st(Ne,Me,_,L),Qe&&Fe.render(_),jt(A,_,L)}te!==null&&V===0&&(We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te)),B&&F.end(C),_.isScene===!0&&_.onAfterRender(C,_,L),_e.resetDefaultState(),W=-1,ne=null,b.pop(),b.length>0?(y=b[b.length-1],We.setTextureUnits(y.state.textureUnits),ce===!0&&$.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,D!==null&&D.renderEnd()};function Yn(_,L,q,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)y.pushLight(_),_.castShadow&&y.pushShadow(_);else if(_.isSprite){let Ne=L.isArrayCamera?ue:J;if(!_.frustumCulled||_.intersectsFrustum(Ne)){B&&be.setFromMatrixPosition(_.matrixWorld).applyMatrix4(re);let Me=ae.update(_),Ee=_.material;Ee.visible&&A.push(_,Me,Ee,q,be.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let Ne=L.isArrayCamera?ue:J;if(!_.frustumCulled||_.intersectsFrustum(Ne)){let Me=ae.update(_),Ee=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),be.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),be.copy(Me.boundingSphere.center)),be.applyMatrix4(_.matrixWorld).applyMatrix4(re)),Array.isArray(Ee)){let Ue=Me.groups;for(let Oe=0,Je=Ue.length;Oe<Je;Oe++){let Le=Ue[Oe],Ke=Ee[Le.materialIndex];Ke&&Ke.visible&&A.push(_,Me,Ke,q,be.z,Le,L)}}else Ee.visible&&A.push(_,Me,Ee,q,be.z,null,L)}}}let Se=_.children;for(let Ne=0,Me=Se.length;Ne<Me;Ne++)Yn(Se[Ne],L,q,B)}function jt(_,L,q,B){let{opaque:k,transmissive:Se,transparent:Ne}=_;y.setupLightsView(q),ce===!0&&$.setGlobalState(C.clippingPlanes,q),B&&he.viewport(ge.copy(B)),k.length>0&&wt(k,L,q),Se.length>0&&wt(Se,L,q),Ne.length>0&&wt(Ne,L,q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function st(_,L,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[B.id]===void 0){let Le=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[B.id]=new zt(1,1,{generateMipmaps:!0,type:Le?Dn:Ln,minFilter:ti,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=y.state.transmissionRenderTarget[B.id],Ne=B.viewport||ge;Se.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(O),X=C.getClearAlpha(),X<1&&C.setClearColor(16777215,.5),C.clear(),Qe&&Fe.render(q);let Oe=C.toneMapping;C.toneMapping=zn;let Je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),y.setupLightsView(B),ce===!0&&$.setGlobalState(C.clippingPlanes,B),wt(_,q,B),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ke=0,bt=L.length;Ke<bt;Ke++){let dt=L[Ke],{object:xt,geometry:tn,material:Be,group:cn}=dt;if(Be.side===Pn&&xt.layers.test(B.layers)){let _t=Be.side;Be.side=fn,Be.needsUpdate=!0,ji(xt,q,B,tn,Be,cn),Be.side=_t,Be.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}C.setRenderTarget(Me,Ee,Ue),C.setClearColor(O,X),Je!==void 0&&(B.viewport=Je),C.toneMapping=Oe}function wt(_,L,q){let B=L.isScene===!0?L.overrideMaterial:null;for(let k=0,Se=_.length;k<Se;k++){let Ne=_[k],{object:Me,geometry:Ee,group:Ue}=Ne,Oe=Ne.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),Me.layers.test(q.layers)&&ji(Me,L,q,Ee,Oe,Ue)}}function ji(_,L,q,B,k,Se){D!==null&&k.isNodeMaterial&&D.setObject(_,k),_.onBeforeRender(C,L,q,B,k,Se),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(C,L,q,B,_,Se),k.transparent===!0&&k.side===Pn&&k.forceSinglePass===!1?(k.side=fn,k.needsUpdate=!0,C.renderBufferDirect(q,L,B,k,_,Se),k.side=ds,k.needsUpdate=!0,C.renderBufferDirect(q,L,B,k,_,Se),k.side=Pn):C.renderBufferDirect(q,L,B,k,_,Se),_.onAfterRender(C,L,q,B,k,Se)}function es(_){let L=0;for(let q of _)q.texture!==null&&L++;return L}function Pi(_,L,q){L.isScene!==!0&&(L=Ze);let B=Ve.get(_),k=y.state.lights,Se=y.state.shadowsArray,Ne=k.state.version,Me=ee.getParameters(_,k.state,Se,L,q,y.state.lightProbeGridArray),Ee=ee.getProgramCacheKey(Me),Ue=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=w.get(_.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",it),Ue=new Map,B.programs=Ue,B.programVariants=new Map);let Je=Ue.get(Ee);if(Je!==void 0){if(B.currentProgram===Je&&B.lightsStateVersion===Ne)return gn(_,Me),Je}else Me.uniforms=ee.getUniforms(_),D!==null&&_.isNodeMaterial&&D.build(_,q,Me),_.onBeforeCompile(Me,C),Je=ee.acquireProgram(Me,Ee),Ue.set(Ee,Je),B.uniforms=Me.uniforms;let Le=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Le.clippingPlanes=$.uniform),gn(_,Me),B.needsLights=ci(_),B.lightsStateVersion=Ne,B.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.sunLights.value=k.state.sun,Le.sunLightShadows.value=k.state.sunShadow,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.sunShadowMatrix.value=k.state.sunShadowMatrix,Le.sunShadowCascade.value=k.state.sunShadowCascade,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=es(y.state.lightProbeGridArray),B.currentProgram=Je,B.uniformsList=null,Je}function Xa(_,L,q,B,k){let Se=Ve.get(_),Ne=Se.currentProgram.id+","+B+","+k,Me=Se.programVariants.get(Ne);return Me===void 0?(Me=Pi(_,L,q),Se.programVariants.set(Ne,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=B,Se.toneMapping=k),Me}function en(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=br.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function gn(_,L){let q=Ve.get(_);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Tn(_,L,q,B,k){L.isScene!==!0&&(L=Ze),We.resetTextureUnits();let Se=L.fog,Ne=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,Me=te===null?C.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ft.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ue=w.get(B.envMap||Ne,Ee),Oe=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Je=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Le=!!q.morphAttributes.position,Ke=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color,dt=zn;B.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=C.toneMapping);let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tn=xt!==void 0?xt.length:0,Be=Ve.get(B),cn=y.state.lights;if(ce===!0&&(Re===!0||_!==ne)){let Tt=_===ne&&B.id===W;$.setState(B,_,Tt)}let _t=!1,xs=!1;B.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==cn.state.version||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Ue||B.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==$.numPlanes||Be.numIntersection!==$.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==Je||Be.morphTargets!==Le||Be.morphNormals!==Ke||Be.morphColors!==bt||Be.morphTargetsCount!==tn||Be.numLightProbeGrids!==es(y.state.lightProbeGridArray)?_t=!0:(Be.outputColorSpace!==Me||Be.toneMapping!==dt)&&(xs=!0):(_t=!0,Be.__version=B.version);let nn=Be.currentProgram;(_t===!0||xs===!0)&&(nn=xs===!0?Xa(B,L,k,Me,dt):Pi(B,L,k),D&&B.isNodeMaterial&&D.onUpdateProgram(B,nn,Be));let Ya=!1,ts=!1,_s=!1,mt=nn.getUniforms(),Yt=Be.uniforms;if(he.useProgram(nn.program)&&(Ya=!0,ts=!0,_s=!0),B.id!==W&&(W=B.id,ts=!0),Ya||ne!==_){he.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(P,"projectionMatrix",_.projectionMatrix),mt.setValue(P,"viewMatrix",_.matrixWorldInverse);let Ht=mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(P,Ie.setFromMatrixPosition(_.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&mt.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),ne!==_&&(ne=_,ts=!0,_s=!0)}if(Be.needsLights&&(cn.state.sunShadowMap.length>0&&mt.setValue(P,"sunShadowMap",cn.state.sunShadowMap,We),cn.state.directionalShadowMap.length>0&&mt.setValue(P,"directionalShadowMap",cn.state.directionalShadowMap,We),cn.state.spotShadowMap.length>0&&mt.setValue(P,"spotShadowMap",cn.state.spotShadowMap,We),cn.state.pointShadowMap.length>0&&mt.setValue(P,"pointShadowMap",cn.state.pointShadowMap,We)),k.isSkinnedMesh){mt.setOptional(P,k,"bindMatrix"),mt.setOptional(P,k,"bindMatrixInverse");let Tt=k.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),mt.setValue(P,"boneTexture",Tt.boneTexture,We))}k.isBatchedMesh&&(mt.setOptional(P,k,"batchingTexture"),mt.setValue(P,"batchingTexture",k._matricesTexture,We),mt.setOptional(P,k,"batchingIdTexture"),mt.setValue(P,"batchingIdTexture",k._indirectTexture,We),mt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(P,"batchingColorTexture",k._colorsTexture,We));let Zn=q.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&R.update(k,q,nn),(ts||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,mt.setValue(P,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Yt.envMapIntensity.value=L.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=P1()),ts){if(mt.setValue(P,"toneMappingExposure",C.toneMappingExposure),Be.needsLights&&Fn(Yt,_s),Se&&B.fog===!0&&fe.refreshFogUniforms(Yt,Se),fe.refreshMaterialUniforms(Yt,B,se,j,y.state.transmissionRenderTarget[_.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Tt=S,Ht=0;for(let hi of y.state.lightProbeGridArray)hi.texture!==null&&(Tt.textures[Ht]=hi.texture,Tt.min[Ht]=hi.boundingBox.min,Tt.max[Ht]=hi.boundingBox.max,Tt.resolution[Ht]=hi.resolution,Tt.intensity[Ht]=hi.intensity,Ht++);for(let hi in Tt)Tt[hi].length=Ht;Yt.probesSH.value=Tt.textures,Yt.probesMin.value=Tt.min,Yt.probesMax.value=Tt.max,Yt.probesResolution.value=Tt.resolution,Yt.probesIntensity.value=Tt.intensity}br.upload(P,en(Be),Yt,We)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(br.upload(P,en(Be),Yt,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&mt.setValue(P,"center",k.center),mt.setValue(P,"modelViewMatrix",k.modelViewMatrix),mt.setValue(P,"normalMatrix",k.normalMatrix),mt.setValue(P,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Tt=B.uniformsGroups;for(let Ht=0,hi=Tt.length;Ht<hi;Ht++){let bh=Tt[Ht];ye.update(bh,nn),ye.bind(bh,nn)}}return nn}function Fn(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function ci(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(_,L,q){let B=Ve.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ve.get(_.texture).__webglTexture=L,Ve.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let q=Ve.get(_);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,q=0){te=_,Z=L,V=q;let B=null,k=!1,Se=!1;if(_){let Me=Ve.get(_);if(Me.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,Me.__webglFramebuffer),ge.copy(_.viewport),we.copy(_.scissor),le=_.scissorTest,he.viewport(ge),he.scissor(we),he.setScissorTest(le),W=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(_);else if(Me.__hasExternalTextures)We.rebindTextures(_,Ve.get(_.texture).__webglTexture,Ve.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Oe=_.depthTexture;if(Me.__boundDepthTexture!==Oe){if(Oe!==null&&Ve.has(Oe)&&(_.width!==Oe.image.width||_.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Ue=Ve.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?B=Ue[L][q]:B=Ue[L],k=!0):_.samples>0&&We.useMultisampledRTT(_)===!1?B=Ve.get(_).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[q]:B=Ue,ge.copy(_.viewport),we.copy(_.scissor),le=_.scissorTest}else ge.copy(Ce).multiplyScalar(se).round(),we.copy(De).multiplyScalar(se).round(),le=Pe;if(q!==0&&(B=I),he.bindFramebuffer(P.FRAMEBUFFER,B)&&he.drawBuffers(_,B),he.viewport(ge),he.scissor(we),he.setScissorTest(le),k){let Me=Ve.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,q)}else if(Se){let Me=L;for(let Ee=0;Ee<_.textures.length;Ee++){let Ue=Ve.get(_.textures[Ee]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,q,Me)}}else if(_!==null&&q!==0){let Me=Ve.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,q)}W=-1};function ui(_){let L=Ve.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=pt.textureFormatReadable(_.format),L.__typeReadable=pt.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,q,B,k,Se,Ne,Me=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ue=he.getBoundFramebuffer(P.READ_FRAMEBUFFER);he.bindFramebuffer(P.READ_FRAMEBUFFER,Ee);try{let Oe=_.textures[Me],Je=Oe.format,Le=Oe.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me);let Ke=ui(Oe);if(Ke.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&q>=0&&q<=_.height-k&&P.readPixels(L,q,B,k,de.convert(Je),de.convert(Le),Se)}finally{he.bindFramebuffer(P.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(_,L,q,B,k,Se,Ne,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(L>=0&&L<=_.width-B&&q>=0&&q<=_.height-k){let Ue=he.getBoundFramebuffer(P.READ_FRAMEBUFFER);he.bindFramebuffer(P.READ_FRAMEBUFFER,Ee);let Oe=_.textures[Me],Je=Oe.format,Le=Oe.type;_.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Me);let Ke=ui(Oe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,bt),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),P.readPixels(L,q,B,k,de.convert(Je),de.convert(Le),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(P.READ_FRAMEBUFFER,Ue);let dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bf(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,bt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(bt),P.deleteSync(dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,q=0){let B=Math.pow(2,-q),k=Math.floor(_.image.width*B),Se=Math.floor(_.image.height*B),Ne=L!==null?L.x:0,Me=L!==null?L.y:0;We.setTexture2D(_,0),he.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,Ne,Me,k,Se),he.unbindTexture()},this.copyTextureToTexture=function(_,L,q=null,B=null,k=0,Se=0){let Ne,Me,Ee,Ue,Oe,Je,Le,Ke,bt,dt=_.isCompressedTexture?_.mipmaps[Se]:_.image;if(q!==null)Ne=q.max.x-q.min.x,Me=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,Oe=q.min.y,Je=q.isBox3?q.min.z:0;else{let mt=Math.pow(2,-k);Ne=Math.floor(_.width*mt),Me=Math.floor(_.height*mt),_.isDataArrayTexture?Ee=dt.depth:_.isData3DTexture?Ee=Math.floor(dt.depth*mt):Ee=1,Ue=0,Oe=0,Je=0}B!==null?(Le=B.x,Ke=B.y,bt=B.z):(Le=0,Ke=0,bt=0);let xt=de.convert(L.format),tn=de.convert(L.type),Be;L.isData3DTexture?(We.setTexture3D(L,0),Be=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),Be=P.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),Be=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let cn=he.getParameter(P.UNPACK_ROW_LENGTH),_t=he.getParameter(P.UNPACK_IMAGE_HEIGHT),xs=he.getParameter(P.UNPACK_SKIP_PIXELS),nn=he.getParameter(P.UNPACK_SKIP_ROWS),Ya=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,dt.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dt.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Ue),he.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),he.pixelStorei(P.UNPACK_SKIP_IMAGES,Je);let ts=_.isDataArrayTexture||_.isData3DTexture,_s=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let mt=Ve.get(_),Yt=Ve.get(L),Zn=Ve.get(mt.__renderTarget),Tt=Ve.get(Yt.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,Zn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)ts&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(_).__webglTexture,k,Je+Ht),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,Se,bt+Ht)),P.blitFramebuffer(Ue,Oe,Ue+Ne,Oe+Me,Le,Ke,Le+Ne,Ke+Me,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Ve.has(_)){let mt=Ve.get(_),Yt=Ve.get(L);he.bindFramebuffer(P.READ_FRAMEBUFFER,H),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,G);for(let Zn=0;Zn<Ee;Zn++)ts?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,k,Je+Zn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,k),_s?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,Se,bt+Zn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,Se),k!==0?P.blitFramebuffer(Ue,Oe,Ue+Ne,Oe+Me,Le,Ke,Le+Ne,Ke+Me,P.COLOR_BUFFER_BIT,P.NEAREST):_s?P.copyTexSubImage3D(Be,Se,Le,Ke,bt+Zn,Ue,Oe,Ne,Me):P.copyTexSubImage2D(Be,Se,Le,Ke,Ue,Oe,Ne,Me);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _s?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Be,Se,Le,Ke,bt,Ne,Me,Ee,xt,tn,dt.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(Be,Se,Le,Ke,bt,dt.width,dt.height,Ee,xt,dt.data):P.texSubImage3D(Be,Se,Le,Ke,bt,Ne,Me,Ee,xt,tn,dt):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Se,Le,Ke,Ne,Me,xt,tn,dt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Se,Le,Ke,dt.width,dt.height,xt,dt.data):P.texSubImage2D(P.TEXTURE_2D,Se,Le,Ke,Ne,Me,xt,tn,dt);he.pixelStorei(P.UNPACK_ROW_LENGTH,cn),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_t),he.pixelStorei(P.UNPACK_SKIP_PIXELS,xs),he.pixelStorei(P.UNPACK_SKIP_ROWS,nn),he.pixelStorei(P.UNPACK_SKIP_IMAGES,Ya),Se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&P.generateMipmap(Be),he.unbindTexture()},this.initRenderTarget=function(_){Ve.get(_).__webglFramebuffer===void 0&&We.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?We.setTextureCube(_,0):_.isData3DTexture?We.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?We.setTexture2DArray(_,0):We.setTexture2D(_,0),he.unbindTexture()},this.resetState=function(){Z=0,V=0,te=null,he.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var i2=Math.PI*2,Vn=6,bi=`
vec3 iron(float t){t=clamp(t,0.,1.)*5.;
 vec3 c=mix(vec3(.0012,.0008,.006),vec3(.030,.006,.150),clamp(t,0.,1.));
 c=mix(c,vec3(.270,.010,.290),clamp(t-1.,0.,1.));c=mix(c,vec3(.840,.085,.075),clamp(t-2.,0.,1.));
 c=mix(c,vec3(1.,.430,.030),clamp(t-3.,0.,1.));return mix(c,vec3(1.,.930,.720),clamp(t-4.,0.,1.));}
`,ii=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
uniform highp sampler3D uNz;
/* noise read from a small block of random numbers: one lookup instead of eight sums */
vec3 nzp(vec3 p){vec3 i=floor(p),f=p-i;return (i+f*f*(3.-2.*f)+.5)/32.;}
float vn(vec3 p){return textureLod(uNz,nzp(p),0.).r;}
vec3 vn3(vec3 p){return textureLod(uNz,nzp(p),0.).gba*2.-1.;}
vec3 swirl(vec3 p){const float e=.35;vec3 dx=vec3(e,0,0),dy=vec3(0,e,0),dz=vec3(0,0,e);
 vec3 x0=vn3(p-dx),x1=vn3(p+dx),y0=vn3(p-dy),y1=vn3(p+dy),z0=vn3(p-dz),z1=vn3(p+dz);
 return vec3((y1.z-y0.z)-(z1.y-z0.y),(z1.x-z0.x)-(x1.z-x0.z),(x1.y-x0.y)-(y1.x-y0.x))/(2.*e);}
`,wi=`
uniform vec3 uBurst;uniform float uBt;uniform vec3 uRayO[${Vn}];uniform vec3 uRayD[${Vn}];uniform float uRayS[${Vn}];uniform float uReach,uHot;
vec3 shove(vec3 p,out float hit){vec3 o=vec3(0.);hit=0.;if(uHot<.02)return o;
 for(int i=0;i<${Vn};i++){float s=uRayS[i];if(s<.01)continue;vec3 v=p-uRayO[i];vec3 q=v-uRayD[i]*dot(v,uRayD[i]);float d=length(q);float k=smoothstep(uReach*(.55+.45*s),0.,d)*s;o+=q/max(d,.05)*k;hit=max(hit,k);}
 if(uBt<2.6){vec3 v=p-uBurst;float d=length(v);float ring=exp(-pow((d-uBt*6.5)/(.55+uBt*.5),2.))*exp(-uBt*1.25);o+=v/max(d,.1)*ring*1.9+vec3(0.,ring*.8,0.);hit=max(hit,min(1.,ring*1.7));}
 return o;}
/* body heat left behind by the pointer, softer and wider than the push */
float warmth(vec3 p){float t=0.;if(uHot<.02)return 0.;for(int i=0;i<${Vn};i++){float s=uRayS[i];if(s<.01)continue;vec3 v=p-uRayO[i];vec3 q=v-uRayD[i]*dot(v,uRayD[i]);t+=s*exp(-dot(q,q)*1.5);}
 if(uBt<2.6){float d=length(p-uBurst);t+=exp(-pow((d-uBt*6.5)/(.6+uBt*.5),2.))*exp(-uBt*1.2)*1.4;}return min(t,1.6);}
`,Ju=`
uniform float uSolid;
float solidAt(vec3 p){float b=0.;if(uBt<2.6){float d=length(p-uBurst);b=exp(-pow((d-uBt*6.5)/(.7+uBt*.5),2.))*exp(-uBt*1.1)*1.7;}
 return uSolid*1.62-(vn(p*1.1)*.22+clamp(p.y/6.,0.,1.)*.30+clamp(p.x/12.+.5,0.,1.)*.66)-b;}
`;var Zt={bpm:68,bar:3.5294117647058822,arr:[0,4,8,12,16,20,24,28,32,36,40,44],end:180,kick:[[7.059,.5],[8.824,.6],[10.588,.55],[11.471,.5],[12.353,.65],[12.794,.6],[13.235,.8],[14.118,1],[15.662,1],[16.324,1],[17.647,1],[19.191,1],[19.853,1],[21.176,1],[22.721,1],[23.382,1],[24.485,.6],[24.706,1],[26.25,1],[26.912,1],[28.235,1],[29.779,1],[30.441,1],[31.765,1],[33.309,1],[33.971,1],[35.294,1],[36.838,1],[37.5,1],[38.603,.6],[38.824,1],[40.368,1],[41.029,1],[42.353,1],[44.559,1],[45.882,1],[48.088,1],[49.412,1],[51.618,1],[52.941,1],[55.147,1],[56.471,1],[58.676,1],[60,1],[62.206,1],[63.529,1],[65.735,1],[67.059,1],[69.265,1],[70.588,1],[72.132,1],[72.794,1],[74.118,1],[75.662,1],[76.324,1],[77.647,1],[79.191,1],[79.853,1],[80.956,.6],[81.176,1],[83.382,1],[84.706,1],[86.25,1],[86.912,1],[88.235,1],[89.779,1],[90.441,1],[91.765,1],[93.309,1],[93.971,1],[95.074,.6],[95.294,1],[97.5,1],[112.941,1],[114.485,1],[115.147,1],[116.471,1],[118.015,1],[118.676,1],[120,1],[121.544,1],[122.206,1],[123.529,1],[125.074,1],[125.735,1],[127.059,1],[129.265,1],[130.588,1],[132.794,1],[134.118,1],[135.662,1],[136.324,1],[137.647,1],[139.853,1],[141.176,1],[143.382,1],[144.706,1],[146.912,1],[148.235,1],[149.779,1],[150.441,1],[151.765,1],[153.971,1],[155.294,1],[156.838,1],[157.5,1],[158.824,1],[160.368,1],[161.029,1],[162.353,1],[163.897,1],[164.559,1],[165.662,.6],[165.882,1],[167.426,1],[168.088,1],[169.412,1]],snare:[[15,1],[16.765,1],[18.529,1],[20.294,1],[20.846,.25],[22.059,1],[23.824,1],[25.588,1],[27.353,1],[29.118,1],[30.882,1],[32.647,1],[34.412,1],[34.963,.25],[36.176,1],[37.941,1],[39.706,1],[41.471,1],[43.235,1],[45,1],[46.765,1],[48.529,1],[50.294,1],[52.059,1],[53.824,1],[55.588,1],[57.353,1],[59.118,1],[60.882,1],[62.647,1],[64.412,1],[66.176,1],[67.941,1],[69.706,1],[71.471,1],[73.235,1],[75,1],[76.765,1],[77.316,.25],[78.529,1],[80.294,1],[82.059,1],[83.824,1],[85.588,1],[87.353,1],[89.118,1],[90.882,1],[91.434,.25],[92.647,1],[94.412,1],[96.176,1],[113.824,1],[115.588,1],[117.353,1],[119.118,1],[119.669,.25],[120.882,1],[122.647,1],[124.412,1],[126.176,1],[127.941,1],[129.706,1],[131.471,1],[133.235,1],[133.787,.25],[135,1],[136.765,1],[138.529,1],[140.294,1],[142.059,1],[143.824,1],[145.588,1],[147.353,1],[147.904,.25],[149.118,1],[150.882,1],[152.647,1],[154.412,1],[156.176,1],[157.941,1],[159.706,1],[161.471,1],[162.022,.25],[163.235,1],[165,1],[166.765,1],[169.412,.8]],hat:[14.1176,14.5588,15.4412,15.8824,16.3235,17.2059,17.6471,18.0882,18.9706,19.1176,19.2647,19.4118,19.8529,20.7353,21.1765,21.6176,22.5,22.9412,23.3824,24.2647,24.7059,25.1471,26.0294,26.4706,26.9118,28.2353,28.6765,29.5588,30,30.4412,31.3235,31.7647,32.2059,33.0882,33.2353,33.3824,33.5294,33.9706,34.8529,35.2941,35.7353,36.6176,37.0588,37.5,38.3824,38.8235,39.2647,40.1471,40.5882,41.0294,42.7941,43.6765,44.5588,45.4412,46.3235,47.2059,47.3529,47.5,48.0882,48.9706,49.8529,50.7353,51.6176,52.5,53.3824,54.2647,55.1471,56.9118,57.7941,58.6765,59.5588,60.4412,61.3235,61.4706,61.6176,62.2059,63.0882,63.9706,64.8529,65.7353,66.6176,67.5,68.3824,69.2647,70.5882,71.0294,71.9118,72.3529,72.7941,73.6765,74.1176,74.5588,75.4412,75.5882,75.7353,75.8824,76.3235,77.2059,77.6471,78.0882,78.9706,79.4118,79.8529,80.7353,81.1765,81.6176,82.5,82.9412,83.3824,84.7059,85.1471,86.0294,86.4706,86.9118,87.7941,88.2353,88.6765,89.5588,89.7059,89.8529,90,90.4412,91.3235,91.7647,92.2059,93.0882,93.5294,93.9706,94.8529,95.2941,95.7353,96.6176,97.0588,97.5,113.3824,114.2647,115.1471,116.0294,116.9118,117.7941,117.9412,118.0882,118.6765,119.5588,120.4412,121.3235,122.2059,123.0882,123.9706,124.8529,125.7353,127.5,128.3824,129.2647,130.1471,131.0294,131.9118,132.0588,132.2059,132.7941,133.6765,134.5588,135.4412,136.3235,137.2059,138.0882,138.9706,139.8529,141.6176,142.5,143.3824,144.2647,145.1471,146.0294,146.1765,146.3235,146.9118,147.7941,148.6765,149.5588,150.4412,151.3235,152.2059,153.0882,153.9706,155.2941,155.7353,156.6176,157.0588,157.5,158.3824,158.8235,159.2647,160.1471,160.2941,160.4412,160.5882,161.0294,161.9118,162.3529,162.7941,163.6765,164.1176,164.5588,165.4412,165.8824,166.3235,167.2059,167.6471,168.0882],section:[.0585,.0694,.084,.1504,.3545,.3324,.3263,.3264,.3367,.326,.3196,.321,.3231,.3068,.2997,.2947,.3212,.3075,.3004,.296,.3318,.3199,.3136,.3001,.3374,.3222,.3172,.3017,.2343,.1588,.2179,.2159,.3433,.3276,.3254,.3267,.3328,.3195,.3163,.3152,.3427,.3301,.3262,.3285,.3797,.3601,.3596,.3565,.3112,.1484,.0297]};var Ad={muzigal:[[[[[-.1928,-.1609],[-.1845,-.2228],[-.1716,-.2807],[-.1534,-.334],[-.1331,-.3754],[-.1081,-.4127],[-.0782,-.4456],[-.0434,-.4743],[-.0019,-.5],[-.1271,-.5],[-.1544,-.4734],[-.1797,-.4364],[-.1979,-.3932],[-.2105,-.3383],[-.2105,-.1629],[-.2022,-.102],[-.1968,-.102]]],[[[-.1726,-.102],[.1279,-.4416],[.1795,-.5],[.0628,-.5],[.0221,-.4758],[-.0089,-.4536],[-.0375,-.4294],[-.0636,-.403],[-.0871,-.3743],[-.1082,-.3434],[-.1268,-.3104],[-.1432,-.2754],[-.1574,-.2385],[-.1721,-.1921],[-.1928,-.102]]],[[[-.3515,.5],[-.2365,.5],[-.2365,-.5],[-.3515,-.5]]],[[[-.2085,-.1],[-.2085,-.0596],[-.2085,.5],[-.1772,.473],[-.1307,.4258],[-.0961,.3854],[-.067,.3449],[-.0441,.3045],[-.0304,.2708],[-.0217,.2371],[-.0185,.2034],[-.0217,.1629],[-.0327,.1225],[-.051,.082],[-.0761,.0416],[-.1016,.0079],[-.137,-.0326],[-.1772,-.073]]],[[[-.1477,-.0596],[-.0959,-.0191],[-.0577,.0146],[-.0186,.0551],[.0076,.0888],[.0274,.1225],[.0404,.1562],[.0462,.1899],[.0456,.2169],[.0384,.2506],[.024,.2843],[.0028,.318],[-.0246,.3517],[-.0577,.3854],[-.1041,.4258],[-.1665,.473],[-.2085,.5],[-.1467,.473],[-.055,.4258],[.0132,.3854],[.0707,.3449],[.1093,.3112],[.1384,.2775],[.1575,.2438],[.1639,.2236],[.1661,.2101],[.1665,.1966],[.1639,.1764],[.1575,.1562],[.1473,.136],[.1221,.1022],[.0791,.0618],[.0236,.0213],[-.043,-.0191],[-.1328,-.0663],[-.2085,-.1]]],[[[-.1037,-.0596],[-.0143,-.0191],[.0516,.0146],[.1191,.0551],[.1643,.0888],[.1985,.1225],[.2134,.1427],[.2209,.1562],[.2285,.1764],[.231,.1899],[.23,.2169],[.2264,.2303],[.2174,.2506],[.1926,.2843],[.1561,.318],[.1088,.3517],[.0516,.3854],[-.0284,.4258],[-.136,.473],[-.2085,.5],[-.1163,.473],[.0207,.4258],[.1226,.3854],[.2084,.3449],[.266,.3112],[.3095,.2775],[.3285,.2573],[.338,.2438],[.3476,.2236],[.3508,.2101],[.3515,.1966],[.3476,.1764],[.338,.1562],[.3228,.136],[.3095,.1225],[.2852,.1022],[.2556,.082],[.221,.0618],[.1381,.0213],[.0387,-.0191],[-.0955,-.0663],[-.2085,-.1],[-.1701,-.0865]]]]],vayuvega:[[[[[-.625,.5],[-.35,.5],[-.119,-.06],[.35,.5],[.625,.5],[-.2125,-.5]]]],[[[[-.2615,.5],[-.1115,.5],[-.0379,.3215],[.1116,.5],[.2616,.5],[-.0889,.0815]]]]],kanti:[[[[[.0904,-.0386],[.1259,-.0696],[.1684,-.1135],[.2091,-.1626],[.2563,-.2274],[.302,-.2984],[.3387,-.3624],[.374,-.4308],[.4061,-.5],[.1189,-.5],[.0721,-.3915],[.031,-.3069],[-.0051,-.2412],[-.0951,-.0877],[-.0083,-.0542],[.0646,-.0193]]],[[[-.7024,-.5],[-.6622,-.3315],[-.6265,-.1997],[-.5872,-.0682],[-.5508,.0443],[-.5116,.1565],[-.4695,.2682],[-.4246,.3796],[-.3729,.5],[-.1706,.5],[-.2554,.2355],[-.3292,-.0229],[-.389,-.2612],[-.4401,-.5]]],[[[-.2847,-.075],[-.2298,.0058],[-.2029,.0364],[-.0765,.1467],[-.0051,.2026],[.1139,.2871],[.2122,.36],[.3902,.5],[.7024,.5],[.5173,.3455],[.333,.2007],[.2311,.1251],[.147,.0656],[.1055,.0385],[.0637,.0142],[.0078,-.0141],[-.0616,-.0436],[-.1296,-.0675],[-.171,-.0766],[-.2281,-.0793]]]]],noolu:[[[[[.1527,-.2031],[.123,-.254],[.0942,-.295],[.057,-.3392],[.0224,-.3735],[-.0206,-.4091],[-.0594,-.4353],[-.0995,-.4573],[-.1475,-.4774],[-.1962,-.4913],[-.238,-.498],[-.2862,-.4999],[-.3267,-.4962],[-.366,-.4878],[-.4036,-.4746],[-.4393,-.4569],[-.478,-.4307],[-.513,-.3989],[-.5398,-.3674],[-.5669,-.3262],[-.5863,-.2875],[-.602,-.246],[-.6154,-.1947],[-.6233,-.1408],[-.6257,-.0931],[-.624,-.0445],[-.6168,.0128],[-.6063,.0617],[-.5919,.11],[-.5737,.1573],[-.5479,.2105],[-.5221,.254],[-.4882,.3015],[-.4616,.3331],[-.4333,.3625],[-.4034,.3894],[-.3721,.4137],[-.3397,.4353],[-.3064,.4539],[-.2723,.4696],[-.2308,.4841],[-.196,.4927],[-.1542,.4987],[-.1197,.5],[-.0858,.4979],[-.0526,.4926],[-.0204,.4839],[.0106,.472],[.042,.4558],[.0025,.4287],[-.0289,.4418],[-.0634,.4514],[-.0992,.4566],[-.1298,.4575],[-.1609,.4555],[-.1985,.4489],[-.2361,.4381],[-.2734,.423],[-.3099,.4039],[-.3396,.385],[-.3683,.3634],[-.4013,.3344],[-.4273,.3078],[-.4518,.2791],[-.4746,.2485],[-.4995,.2097],[-.5215,.1688],[-.5404,.1263],[-.5561,.0826],[-.5665,.0455],[-.5757,7e-4],[-.5814,-.0442],[-.5833,-.0886],[-.5821,-.125],[-.5773,-.1675],[-.5689,-.2085],[-.5591,-.2411],[-.5442,-.278],[-.526,-.3123],[-.5047,-.3436],[-.4804,-.3716],[-.4534,-.396],[-.4291,-.4134],[-.4031,-.428],[-.3703,-.4418],[-.3416,-.4501],[-.312,-.4553],[-.2816,-.4575],[-.2507,-.4567],[-.2195,-.4527],[-.1881,-.4458],[-.1506,-.4335],[-.1196,-.4201],[-.0892,-.4039],[-.0537,-.3809],[-.0252,-.3589],[.0022,-.3344],[.0282,-.3078],[.071,-.2548],[.0924,-.2229],[.1117,-.1895],[.129,-.1548],[.1441,-.1191],[.1569,-.0826],[.1674,-.0455],[.1766,-7e-4],[.1822,.0442],[.1842,.0886],[.1825,.1322],[.177,.1745],[.168,.2151],[.1554,.2537],[.142,.2846],[.1789,.3053],[.2028,.246],[.2177,.1871],[.2254,.125],[.2259,.0607],[.2176,-.0128],[.2028,-.0779],[.181,-.1417]]],[[[.5479,-.2105],[.5221,-.254],[.4933,-.295],[.4616,-.3331],[.4274,-.3681],[.391,-.3995],[.3528,-.427],[.3131,-.4505],[.2723,-.4696],[.2308,-.4841],[.189,-.4941],[.1473,-.4992],[.1061,-.4996],[.0658,-.4951],[.0268,-.4859],[-.0106,-.472],[-.042,-.4558],[-.0025,-.4287],[.0233,-.4398],[.0459,-.4471],[.0752,-.4536],[.0992,-.4566],[.1484,-.4567],[.2048,-.4474],[.2486,-.4335],[.2978,-.4107],[.3454,-.3809],[.3905,-.3445],[.4323,-.3022],[.4702,-.2548],[.5072,-.1963],[.5345,-.1406],[.5584,-.0752],[.5731,-.0156],[.5814,.0442],[.5829,.1105],[.5784,.1606],[.5689,.2085],[.5569,.2474],[.5385,.2898],[.5157,.3283],[.4888,.3626],[.4627,.3882],[.4291,.4134],[.3978,.4306],[.3589,.4455],[.318,.4545],[.2755,.4576],[.232,.4547],[.1881,.4458],[.1443,.4311],[.1013,.4107],[.0654,.3889],[.0252,.3589],[-.0075,.3293],[-.0431,.2908],[-.071,.2548],[-.1004,.2097],[-.1258,.1618],[-.1441,.1191],[-.1614,.0678],[-.1753,.0082],[-.1822,-.0442],[-.1842,-.0959],[-.1811,-.1464],[-.173,-.195],[-.16,-.2411],[-.142,-.2846],[-.1789,-.3053],[-.1955,-.2671],[-.2072,-.2317],[-.2162,-.1947],[-.2225,-.1564],[-.2259,-.1171],[-.2264,-.0769],[-.2233,-.0281],[-.2176,.0128],[-.2092,.0536],[-.1954,.102],[-.181,.1417],[-.1641,.1804],[-.1447,.2179],[-.123,.254],[-.0992,.2883],[-.0734,.3207],[-.0457,.351],[-.0104,.3842],[.027,.4137],[.0594,.4353],[.0928,.4539],[.1337,.4723],[.1683,.4841],[.2101,.4941],[.2449,.4987],[.2862,.4999],[.32,.4971],[.3595,.4895],[.3975,.4771],[.4276,.4633],[.4563,.4464],[.4884,.4222],[.513,.3989],[.5398,.3674],[.5596,.3385],[.5802,.3007],[.5946,.2671],[.6084,.2244],[.6168,.1871],[.6233,.1408],[.6257,.0931],[.6245,.0526],[.6194,.0036],[.612,-.0373],[.5995,-.086],[.5862,-.1259],[.5703,-.165]]],[[[-.0498,.3843],[-.0834,.3497],[-.1242,.3544],[-.1647,.3509],[-.2106,.3382],[-.2517,.319],[-.2872,.2962],[-.3213,.2683],[-.3571,.2314],[-.3861,.1944],[-.4149,.1488],[-.439,.1],[-.4579,.049],[-.4701,.0028],[-.4782,-.0492],[-.4803,-.1002],[-.4763,-.149],[-.4664,-.1946],[-.4565,-.2227],[-.4441,-.2486],[-.4294,-.2722],[-.4125,-.2931],[-.3935,-.3112],[-.3727,-.3263],[-.3463,-.34],[-.3221,-.3481],[-.2968,-.3529],[-.2705,-.3544],[-.2435,-.3524],[-.2115,-.3457],[-.1839,-.3364],[-.1565,-.3239],[-.1295,-.3083],[-.0989,-.2863],[-.0737,-.2644],[-.0497,-.24],[-.0096,-.1895],[.0243,-.1328],[.0511,-.0719],[.0639,-.0317],[.0722,.003],[.0778,.0377],[.081,.0778],[.0805,.1168],[.0772,.149],[.0712,.1798],[.0612,.2128],[.093,.2461],[.107,.2081],[.1166,.1682],[.1221,.126],[.1233,.0822],[.1204,.0373],[.1118,-.0145],[.1,-.0598],[.0842,-.1042],[.0678,-.1412],[.0487,-.1769],[.0273,-.2108],[-5e-4,-.2478],[-.0264,-.277],[-.054,-.3035],[-.0829,-.3271],[-.113,-.3475],[-.1439,-.3646],[-.1754,-.3781],[-.2071,-.3881],[-.2387,-.3943],[-.2699,-.3967],[-.3005,-.3952],[-.3301,-.39],[-.3584,-.381],[-.3852,-.3683],[-.4102,-.3521],[-.4332,-.3325],[-.4539,-.3097],[-.4722,-.284],[-.4879,-.2554],[-.5008,-.2245],[-.5107,-.1913],[-.5177,-.1563],[-.5216,-.1199],[-.5225,-.0822],[-.5202,-.0438],[-.5148,-.0049],[-.508,.0275],[-.4971,.0662],[-.4834,.1042],[-.4669,.1412],[-.4478,.1769],[-.4264,.2108],[-.4028,.2427],[-.3772,.2723],[-.3499,.2993],[-.3211,.3234],[-.2912,.3443],[-.2604,.362],[-.229,.3761],[-.1974,.3867],[-.1605,.3943],[-.119,.3966],[-.0837,.3931]]],[[[.0498,-.3843],[.0834,-.3497],[.1242,-.3544],[.1647,-.3509],[.206,-.3399],[.2517,-.319],[.2916,-.293],[.3254,-.2644],[.3571,-.2314],[.3861,-.1944],[.4149,-.1488],[.439,-.1],[.4579,-.049],[.4701,-.0028],[.4782,.0492],[.4803,.1002],[.4763,.149],[.4664,.1946],[.4546,.2271],[.4418,.2527],[.4267,.2758],[.4095,.2963],[.3868,.3166],[.3654,.3307],[.3423,.3416],[.318,.3492],[.2924,.3534],[.266,.3543],[.2389,.3517],[.2115,.3457],[.1839,.3364],[.1565,.3239],[.1251,.3054],[.0989,.2863],[.0536,.2443],[.013,.1944],[-.0066,.1644],[-.0243,.1328],[-.0511,.0719],[-.0639,.0317],[-.0722,-.003],[-.0778,-.0377],[-.081,-.0778],[-.0805,-.1168],[-.0772,-.149],[-.0712,-.1798],[-.0612,-.2128],[-.093,-.2461],[-.107,-.2081],[-.1166,-.1682],[-.1221,-.126],[-.1233,-.0822],[-.1204,-.0373],[-.1132,.0081],[-.1019,.0533],[-.0842,.1042],[-.0678,.1412],[-.0487,.1769],[-.0235,.2163],[5e-4,.2478],[.0264,.277],[.054,.3035],[.0829,.3271],[.113,.3475],[.1439,.3646],[.1754,.3781],[.2071,.3881],[.2387,.3943],[.2699,.3967],[.3005,.3952],[.3301,.39],[.3584,.381],[.3852,.3683],[.4102,.3521],[.4332,.3325],[.4539,.3097],[.4722,.284],[.4879,.2554],[.5008,.2245],[.5107,.1913],[.5177,.1563],[.5216,.1199],[.5225,.0822],[.5202,.0438],[.5159,.0114],[.508,-.0275],[.4971,-.0662],[.4834,-.1042],[.4669,-.1412],[.4478,-.1769],[.4264,-.2108],[.4028,-.2427],[.3772,-.2723],[.3499,-.2993],[.3211,-.3234],[.2912,-.3443],[.2604,-.362],[.2238,-.3781],[.1921,-.3881],[.1605,-.3943],[.1241,-.3967],[.0837,-.3931]]],[[[-.0085,.4202],[-.0396,.3938],[-.0605,.4006],[-.0859,.406],[-.1335,.4089],[-.1824,.4029],[-.2098,.3958],[-.2372,.3861],[-.2857,.3621],[-.3272,.3342],[-.3713,.2959],[-.4075,.2566],[-.4438,.207],[-.4749,.153],[-.5,.0957],[-.5186,.0363],[-.5303,-.0239],[-.5348,-.0835],[-.5321,-.1414],[-.5222,-.1961],[-.5096,-.2359],[-.4956,-.2675],[-.4788,-.2965],[-.4557,-.3268],[-.4333,-.3493],[-.4086,-.3685],[-.3772,-.3864],[-.3485,-.3977],[-.3183,-.4051],[-.287,-.4087],[-.2495,-.4079],[-.2167,-.4029],[-.1783,-.3923],[-.1456,-.379],[-.1135,-.3621],[-.0821,-.3417],[-.0519,-.318],[-.0231,-.2913],[.004,-.2617],[.0291,-.2297],[.0521,-.1954],[.0726,-.1592],[.0905,-.1215],[.1056,-.0826],[.1195,-.0363],[.1292,.0105],[.1341,.0505],[.1357,.0966],[.133,.1414],[.1271,.1783],[.1164,.2192],[.1026,.2547],[.1317,.2776],[.1489,.2355],[.1627,.1842],[.1697,.1366],[.1718,.0802],[.1675,.0223],[.1569,-.0359],[.1427,-.0864],[.1209,-.1427],[.101,-.1833],[.0781,-.2222],[.0526,-.259],[.0246,-.2932],[-.0055,-.3246],[-.0374,-.3529],[-.071,-.3778],[-.1057,-.3991],[-.1414,-.4165],[-.1777,-.4299],[-.2141,-.4392],[-.2504,-.4442],[-.2862,-.445],[-.3212,-.4415],[-.355,-.4337],[-.3873,-.4218],[-.4178,-.4057],[-.4463,-.3858],[-.4723,-.3622],[-.4957,-.335],[-.5162,-.3047],[-.5337,-.2714],[-.548,-.2355],[-.5589,-.1973],[-.5664,-.1573],[-.5703,-.1157],[-.5707,-.073],[-.5675,-.0296],[-.5607,.0141],[-.5505,.0577],[-.5369,.1007],[-.52,.1427],[-.5001,.1833],[-.4772,.2222],[-.4517,.259],[-.4238,.2932],[-.3937,.3246],[-.3562,.3573],[-.3224,.3817],[-.2875,.4023],[-.2517,.4191],[-.2093,.4335],[-.1729,.4414],[-.1307,.4452],[-.1011,.4443],[-.0665,.4394],[-.0386,.432]]],[[[.0085,-.4202],[.0396,-.3938],[.0605,-.4006],[.0859,-.406],[.1335,-.4089],[.1824,-.4029],[.2098,-.3958],[.2372,-.3861],[.2857,-.3621],[.3272,-.3342],[.3666,-.3005],[.4075,-.2566],[.4438,-.207],[.4749,-.153],[.5,-.0957],[.5186,-.0363],[.5303,.0239],[.5348,.0835],[.5321,.1414],[.5222,.1961],[.5117,.2304],[.4956,.2675],[.4788,.2965],[.4592,.3227],[.4372,.3458],[.4128,.3656],[.3819,.3841],[.3534,.3961],[.3183,.4051],[.287,.4087],[.2549,.4083],[.2167,.4029],[.1838,.3941],[.1511,.3815],[.1135,.3621],[.0821,.3417],[.0519,.318],[.0231,.2913],[-.004,.2617],[-.0291,.2297],[-.0521,.1954],[-.0726,.1592],[-.0905,.1215],[-.1056,.0826],[-.1195,.0363],[-.1292,-.0105],[-.1346,-.0571],[-.1357,-.0966],[-.1336,-.1351],[-.1271,-.1783],[-.1164,-.2192],[-.1026,-.2547],[-.1317,-.2776],[-.1489,-.2355],[-.1627,-.1842],[-.1697,-.1366],[-.1718,-.0802],[-.1675,-.0223],[-.1569,.0359],[-.1403,.0935],[-.1209,.1427],[-.101,.1833],[-.0781,.2222],[-.0526,.259],[-.0246,.2932],[.0055,.3246],[.0374,.3529],[.071,.3778],[.1057,.3991],[.1414,.4165],[.1777,.4299],[.2141,.4392],[.2504,.4442],[.2862,.445],[.3212,.4415],[.355,.4337],[.3873,.4218],[.4178,.4057],[.4463,.3858],[.4723,.3622],[.4957,.335],[.5162,.3047],[.5337,.2714],[.548,.2355],[.5589,.1973],[.5664,.1573],[.5703,.1157],[.5707,.073],[.5675,.0296],[.5607,-.0141],[.5505,-.0577],[.5369,-.1007],[.52,-.1427],[.5001,-.1833],[.4772,-.2222],[.4472,-.2649],[.4189,-.2987],[.3885,-.3296],[.3562,-.3573],[.3224,-.3817],[.2875,-.4023],[.2457,-.4215],[.2093,-.4335],[.1668,-.4423],[.1307,-.4452],[.1011,-.4443],[.0665,-.4394],[.0386,-.432]]]]]};var Jt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gn=(i,e,t)=>i+(e-i)*t,Ca=Math.PI/180,Wi=(i,e,t)=>(t=Jt((t-i)/(e-i)),t*t*(3-2*t)),ec={type:1e3/1360,poster1:900/1260,poster2:900/1260,photo:4/3,build:1200/940,word:1500/520,chip:400/600,home:1.6},Ra={muzigal:{mat:0,pat:1,chips:5,small:1200/520,flut:1,rad:.05,sets:[["#ffb21a","#9a7bf0","#ff4a2e","#fff1dc","#4a1056"],["#9a7bf0","#2b0b3a","#ffb21a","#fff1dc","#2b0b3a"],["#ff4a2e","#ffb21a","#2b0b3a","#fff1dc","#fff1dc"],["#2b0b3a","#9a7bf0","#ff4a2e","#ffb21a","#ffb21a"]],wide:{field:[-2,3.6,5.5,-1.5,-1.3,4.9],mark:[-2.05,3.75,2.7,.7],type:[-5.75,3.35,3,-4,-.5],word:[2.75,5.3,4.4,2,.1],build:[6.2,5.05,2.6,4,-.6],poster1:[4.75,2.55,2.4,3.5,.35],poster2:[6.75,2.2,2.2,7,0],photo:[1.75,2.55,4.2,-2,.55],small:[3.55,.3,2.3,-6,1.1],home:[-5.55,1.05,2.3,3,.5],chips:i=>[-3.75+i*.93,1.12,.9,-1.2,.95]},tall:{field:[-.6,9.1,9.6,-2,-1.3,6.2],mark:[-.6,9.3,3.4,.8],type:[-3.2,3.9,4,-4,-.4],word:[1.9,5.65,6.4,2,.4],build:[3.6,12.2,4.2,4,-.5],poster1:[3.4,1.7,3.5,4,.3],poster2:[.4,.9,3.2,-3,.1],photo:[2.2,8.6,5.6,3,.2],small:[-3,.2,4,-7,1],home:[-3.3,12.4,4.4,-3,.2],chips:i=>[-3.9+i*1.75,6.95,1.65,-1,.9]}},vayuvega:{mat:1,pat:2,chips:4,small:1200/760,flut:.7,rad:.012,sets:[["#ff3b2f","#0d0b0a","#0d0b0a","#ede6da","#0d0b0a"],["#0d0b0a","#ff3b2f","#4a403a","#ede6da","#ff3b2f"],["#ede6da","#0d0b0a","#ff3b2f","#0d0b0a","#ff3b2f"],["#0d0b0a","#ede6da","#ff3b2f","#4a403a","#ff3b2f"]],wide:{field:[2,3.5,6.3,0,-1.3,4.9],mark:[2.1,3.5,3,.9],type:[-5.4,3.6,3,0,-.3],poster1:[-2.95,3.5,2.7,-2,.3],poster2:[6.15,3.55,2.75,2,-.2],photo:[-1.05,1.55,3.6,1.5,.7],word:[4.55,.62,4,0,.8],build:[-.55,5.25,2.7,-2,-.3],small:[6.6,5.6,2.2,3,.3],home:[-4.35,1.05,2.3,0,.8],chips:i=>[1.55+i*.95+.9,5.85-i*.2,.9,-9,.5]},tall:{field:[.4,8.9,10,0,-1.3,7],mark:[.4,9.2,4.2,.9],type:[-3.4,3.7,4.1,0,-.3],poster1:[.9,3.2,3.9,2,.2],poster2:[4.4,3.9,3.6,3,-.1],photo:[-2.3,12.6,5.2,-2,.1],word:[1.6,6,6.8,0,.7],build:[3.6,12.4,4.4,3,0],small:[-3.7,6.4,3.3,-2,.4],home:[2.9,.6,4.4,0,.6],chips:i=>[-4.2+i*1.55,.35,1.45,-9,.5]}},kanti:{mat:2,pat:3,chips:6,small:520/1020,flut:.55,rad:.09,sets:[["#f2a100","#17120a","#17120a","#e6e3dc","#f3f0e8"],["#b4101c","#e6e3dc","#e6e3dc","#101114","#e6e3dc"],["#0f5a3c","#e6e3dc","#17120a","#f2a100","#f2a100"],["#e6e3dc","#101114","#4d6f8f","#b4101c","#b4101c"]],wide:{field:[3,3.5,6.4,1.5,-1.3,4.8],mark:[3.05,3.65,2.5,.9],photo:[-.95,3.95,4.6,-2,.2],type:[6.3,3.1,2.7,5,.2],poster1:[-5.2,3.5,2.75,-4,.15],poster2:[-3.2,4.1,2.45,-2,-.05],word:[4.6,.72,3.8,1.5,.8],build:[.55,5.85,2.3,3,-.5],small:[5,5.2,.92,13,.7],home:[-4.75,1.15,2.3,-3,.8],chips:i=>{let e=(-46+i*18.4)*Ca;return[-.85+Math.sin(e)*2.5,-.55+Math.cos(e)*2.3,.98,-e/Ca,.9+i*.02]}},tall:{field:[.3,9.2,10,1,-1.3,6.6],mark:[.3,9.4,3.6,.9],photo:[-1.3,5.2,6.6,-2,.2],type:[3.8,4.4,3.7,5,0],poster1:[-3.6,1.5,3.5,-4,.1],poster2:[-.4,1.4,3.3,1,-.1],word:[1.6,7,6.4,1.5,.6],build:[-3.3,12.6,4.2,-3,-.2],small:[4.7,7.6,1.4,12,.8],home:[3.2,.3,4,2,.5],chips:i=>{let e=(-50+i*20)*Ca;return[2.6+Math.sin(e)*3.2,9.8+Math.cos(e)*3,1.5,-e/Ca,.4+i*.02]}}},noolu:{mat:3,pat:4,chips:5,small:1200/620,flut:1.35,rad:.03,line:1,sets:[["#b1c3c7","#15233a","#b81f2f","#f3f6f7","#b81f2f"],["#15233a","#f3f6f7","#b81f2f","#e0a03a","#e0a03a"],["#b81f2f","#f3f6f7","#e0a03a","#15233a","#f3f6f7"],["#e0a03a","#15233a","#b81f2f","#f3f6f7","#f3f6f7"]],wide:{field:[-.2,3.2,5.5,0,-1.3,4.7],mark:[-.2,3.35,2.3,.9],poster2:[-5.75,3.35,2.8,-2,-.1],type:[-3.55,3,2.65,2.5,.3],photo:[4,3.45,4.1,-2,.2],poster1:[6.5,2.9,2.5,3,-.2],word:[2.3,.78,4,1,.7],build:[2.55,5.45,2.4,-4,-.3],small:[5.5,.72,2.3,-4,.8],home:[-5.35,1,2.3,3,.6],chips:i=>[-3+i*1.12,4.78+.055*Math.pow(i-2.4,2),1,(i-2.4)*-2.2,.7]},tall:{field:[0,8.6,9.8,0,-1.3,6.6],mark:[0,8.9,3.3,.9],poster2:[-3.6,3.4,3.8,-3,0],type:[3.7,3.7,3.7,3,0],photo:[.7,5.4,5.8,-2,.2],poster1:[.2,1.4,3.3,1,.1],word:[-1.2,6.9,5.4,1,.5],build:[3.7,6.9,3.6,4,.3],small:[-3.4,.4,3.8,-5,.6],home:[3.4,.2,4,2,.5],chips:i=>[-4+i*2,12.5+.1*Math.pow(i-2,2),1.8,(i-2)*-2.4,.7]}}},tc=["plan","sign","field","type","word","build","poster1","poster2","photo","small","home","chip0","chip1","chip2","chip3","chip4","chip5"],D1={plan:[0,2.5],sign:[0,3],field:[3,0],photo:[3,0],word:[3,1],type:[3,1],poster1:[3,1.75],chip0:[3,1.75],chip1:[3,1.9],chip2:[3,2.05],poster2:[3,2.5],chip3:[3,2.5],chip4:[3,2.65],chip5:[3,2.8],build:[3,3],small:[3,3],home:[3,3.45],flips:[1,1.75,3]},N1={plan:[0,.9],sign:[0,1.15],field:[3,0],photo:[3,.1],word:[3,.35],type:[3,.3],poster1:[3,.45],chip0:[3,.5],chip1:[3,.57],chip2:[3,.64],chip3:[3,.71],chip4:[3,.78],chip5:[3,.85],poster2:[3,.6],build:[3,.7],small:[3,.95],home:[3,1.1],flips:[.7]},U1={muzigal:{c:["#5d1768","#ffb21a","#9a7bf0","#ff4a2e","#fff1dc"],t:["#fff1dc","#2b0b3a","#2b0b3a","#fff1dc","#5d1768"],say:["#ff4a2e","#fff1dc","#ffb21a"]},vayuvega:{c:["#0d0b0a","#ff3b2f","#ede6da","#4a403a"],t:["#ede6da","#0d0b0a","#0d0b0a","#ede6da"],say:["#ede6da","#0d0b0a","#ff3b2f"]},kanti:{c:["#f2a100","#4d6f8f","#b4101c","#0f5a3c","#e6e3dc","#101114"],t:["#17120a","#f3f0e8","#f3f0e8","#f3f0e8","#17120a","#f3f0e8"],say:["#e6e3dc","#b4101c","#ffffff"]},noolu:{c:["#15233a","#b81f2f","#b1c3c7","#e0a03a","#f3f6f7"],t:["#f3f6f7","#f3f6f7","#15233a","#15233a","#15233a"],say:["#b1c3c7","#15233a","#f3f6f7"]}},F1=(i,e)=>i<0?Math.pow(Jt(1+i/e),2.4):1+.055*Math.exp(-i*5.5)*Math.sin(i*15),Rd=`
uniform vec3 uCa[4],uCb[4];uniform float uPat,uWipe,uHits;uniform vec2 uWo;
float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
vec3 waves(vec2 q,vec3 c[4],float aa){ // plucked strings, each one swinging in more parts than the last
 vec3 o=c[0];for(int k=0;k<4;k++){float n=float(k)+1.,sw=(1.25-.23*float(k))*(.62+.38*cos(uTime*(1.3+.5*float(k))+uKick.y*0.)+uKick.x*.35),x0=-.75;
  float per=5.2,qx=q.x-x0,cell=floor(qx/per+.5);qx-=cell*per;float s=sin(3.14159*n*(q.y/5.2+.5));float w=sw*1.55*sign(s)*pow(abs(s),.92);
  float in_=smoothstep(aa,-aa,abs(qx-w*.5)-abs(w)*.5);o=mix(o,k==0?c[1]:k==1?c[2]:k==2?c[3]:c[1]*.55,in_);}
 float qx=q.x+.75;qx-=floor(qx/5.2+.5)*5.2;return mix(o,c[3],smoothstep(.035+aa,.035,abs(qx)));}
vec3 lanes(vec2 q,vec3 c[4],float aa){ // one lean for every edge
 float k=q.x<0.?1.12*-q.x:.84*q.x;float y=q.y-k+uTime*.35+uHits*.62;float f=fract(y/1.24),g=aa/1.24;float b=smoothstep(0.,g,f)*smoothstep(.5+g,.5,f);float id=mod(floor(y/1.24),7.);return mix(c[0],id<1.?c[3]:id<2.?c[2]:c[1],b);}
vec3 zebra(vec2 q,vec3 c[4],float aa){ // straight tube lights in a curved panel
 vec2 p=q;float t=uTime*.32+uHits*.5;float bul=exp(-pow((p.y-.25)/1.35,2.));float x=p.x+.62*sin(p.x*.75+t)*bul+.34*sin(p.y*1.35+t*1.3)*(1.-bul)+.07*p.x*p.y;
 float f=abs(fract(x/.78)-.5);float w=aa*1.7+1e-4;return mix(c[0],c[1],smoothstep(.27+w,.27-w,f));}
vec3 draft(vec2 q,vec3 c[4],float aa){ // a weaving draft: over two, under two
 vec2 g=(q+vec2(20.,20.))/.21;vec2 i=floor(g);float row=i.y+floor(uTime*3.2+uHits*4.);float b=mod(floor(i.x/10.),2.);float yy=abs(mod(row,28.)-14.);float d=mod(i.x+(b<1.?yy:-yy)+280.,4.);
 float on=step(d,1.5);vec2 f=fract(g)-.5;float th=.5+.5*cos((on>.5?f.x:f.y)*3.1416);vec3 col=on>.5?(mod(floor(i.x/10.),5.)<1.?c[2]:c[1]):c[0];return col*(.80+.24*th);}
vec3 plate(vec2 q,vec3 c[4],float aa){vec2 g=q/.74;vec2 i=floor(g),f=(fract(g)-.5)*.74;float o=mod(i.x+i.y,2.);float d=o<1.?length(f)-.115:abs(f.x)+abs(f.y)-.135;float h=smoothstep(aa,-aa,d);float bev=smoothstep(.035,0.,abs(d-.012))*clamp(dot(normalize(f+1e-4),vec2(.6,-.8)),-1.,1.);return mix(c[0],c[1]*.62,h)+c[0]*bev*.35;}
vec3 pattern(vec2 q,vec3 c[4],float aa){return uPat<1.5?waves(q,c,aa):uPat<2.5?lanes(q,c,aa):uPat<3.5?zebra(q,c,aa):uPat<4.5?draft(q,c,aa):plate(q,c,aa);}
`,Cd=`
float strip(vec3 r,vec3 d,float w,float l){vec3 u=normalize(cross(d,vec3(0.,1.,0.)));float a=dot(r,u),b=r.y-d.y;return smoothstep(w,w*.2,abs(a))*smoothstep(l,l*.5,abs(b))*step(0.,dot(r,d));}
/* the lights in the room, as a shiny thing sees them */
vec3 room(vec3 R){return strip(R,normalize(vec3(-.62,.40,.66)),.17,.75)*vec3(1.,.97,.92)*1.5+strip(R,normalize(vec3(.30,.75,.58)),.10,.5)*vec3(1.,.95,.9)*1.1+strip(R,normalize(vec3(.88,.12,.38)),.10,.9)*vec3(1.,.48,.12)*1.1+strip(R,normalize(vec3(-.95,.0,.25)),.12,.9)*vec3(.55,.22,1.)*.9+smoothstep(-.4,1.,R.y)*vec3(.10,.095,.12);}
`,O1=`
uniform float uAct,uLand,uOut,uN,uTall,uTyAr,uTyPx,uPix,uGust;uniform vec4 uV;uniform vec3 uEdge,uPt;uniform float uBd[7];uniform vec3 uCol[6],uTx[6],uSay[3];uniform sampler2D uLab,uTy;varying vec3 vW;
/* the gust that turns the page. each brand is torn its own way: a wave, a lean, a bend, a step, a slot */
float front(vec2 s,vec2 q){float e=uPat<1.5?.055*sin(q.y*2.1+uTime*.7):uPat<2.5?.10-.34*abs(s.y-.55):uPat<3.5?.06*sin(q.y*1.3+s.x*3.)+.022*sin(q.y*3.4):uPat<4.5?.034*(mod(floor(q.y/.42),2.)*2.-1.):.05*step(.5,fract(q.y/1.48));return s.x+e+(vn(vec3(q*.8,uTime*.5))-.5)*.09;}
float lean(float i,float v){if(i<.5||i>uN-.5)return 0.;
 if(uPat<1.5)return .026*(1.+uKick.x*1.3)*sin(3.14159*(i+1.)*v)*cos(uTime*(1.3+.33*i)+i*1.7);
 if(uPat<2.5)return (v-.5)*(uTall>.5?.05:.11);
 if(uPat<3.5)return .030*sin(v*4.4+i*1.1+uTime*.5)+.010*sin(v*9.+i*2.+uTime*.3);
 if(uPat<4.5)return (mod(floor(v*(uTall>.5?16.:22.))+i,2.)-.5)*.030;
 return .026*smoothstep(.03,.0,abs(v-.5)-.15);}
vec3 colours(vec2 q,vec2 s,float aa){
 float eh=uEdge.y-uEdge.x,u=uTall>.5?(uEdge.y-s.y)/eh:(s.x-uEdge.z)/(1.-uEdge.z),v=uTall>.5?s.x:(s.y-uEdge.x)/eh,len=uTall>.5?eh*uV.w:uV.z*(1.-uEdge.z),hi=uTall>.5?uV.z:eh*uV.w;
 int id=0;float dl=9.,dr=9.;for(int i=1;i<6;i++){if(float(i)>uN-.5)break;float dd=(u-uBd[i]-lean(float(i),v))*len;if(dd>0.){id=i;dl=dd;}else dr=min(dr,-dd);}
 vec3 c=uCol[id];if(id>0){c*=1.-.40*exp(-dl*4.6);c=mix(uCol[id-1],c,smoothstep(-aa,aa,dl));}c+=c*.16*exp(-dr*16.);
 // what each one is made of
 if(uPat<1.5)c=mix(c,vec3(1.,.88,.72),smoothstep(.026+aa,.018,min(dl,dr))*step(min(dl,dr),1.));
 else if(uPat<2.5)c*=.94+.13*vn(vec3(q.x*.5-uTime*1.6,q.y*13.,2.));
 else if(uPat<3.5){float k=q.x*.32+.30*sin(q.y*.7+uTime*.4)+.10*sin(q.y*1.9);float st=smoothstep(.10,.02,abs(fract(k)-.5));c+=(c*.55+.05)*st*.62;}
 else if(uPat<4.5){vec2 g=q/(uTall>.5?.13:.085);float on=mod(floor(g.x)+floor(g.y),2.);c*=.82+.26*cos(((on>.5?fract(g.x):fract(g.y))-.5)*3.1416);}
 else c*=.90+.20*vn(vec3(q.x*1.6,q.y*70.,1.));
 float a=uBd[id],b=uBd[id+1],lw=uTall>.5?min(uV.z*.40,((b-a)*len-.3)*3.2):min(3.1,(b-a)*len*.84);
 vec2 l=uTall>.5?vec2(v*hi-.55,(b-u)*len-.22):vec2((u-a-lean(float(id),.09))*len-.20,v*hi-.55);l/=vec2(lw,lw/3.765);
 if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)c=mix(c,uTx[id],texture2D(uLab,vec2(l.x,1.-(float(id)+1.-l.y)/6.)).r*smoothstep(.35,.8,lw));
 return c;}
vec3 saying(vec2 q,vec2 s,float aa,float pk){
 vec2 c0=uV.xy+(vec2(uEdge.z+1.,uEdge.x+uEdge.y)*.5-.5)*uV.zw,sz=vec2((1.-uEdge.z)*uV.z*.96,(uEdge.y-uEdge.x)*uV.w*.88);float w=min(sz.x,sz.y*uTyAr);vec2 box=vec2(w,w/uTyAr);vec2 t=(q-c0)/box+.5;
 if(uPat>1.5&&uPat<2.5)t.x-=(t.y-.5)*(.03+.10*min(uGust,1.)+.05*pk);
 float un=90./uTyPx*w;vec2 o=max(vec2(0.),max(-t,t-1.));float far=length(o*box);vec2 e=clamp(t,.002,.998),dd=texture2D(uTy,e).rg*2.-1.;
 // quiet, until something comes near
 float wv=.5+.5*sin(t.x*5.2+t.y*2.4-uTime*1.6);float hv=clamp(.06+.52*wv*wv+pk*1.15+uKick.x*.30,0.,1.);float d=mix(dd.x,dd.y,hv)*un-far;
 vec3 B=uSay[0],F=uSay[1],H=uSay[2],bg=B;float in_=smoothstep(-aa,aa,d);
 if(uPat<1.5){float k=smoothstep(.17,.11,abs(fract(-d*2.4-uTime*.8)-.5))*exp(d*2.2)*step(d,0.);bg=mix(B,H,k*(.35+.65*pk+uKick.x*.4));}
 else if(uPat<2.5){float row=vn(vec3(q.y*6.,3.,uTime*.5)),off=(.03+.16*row)*(1.+pk+uGust);float tr=0.;for(int i=1;i<5;i++){vec2 g=texture2D(uTy,clamp(e+vec2(off*float(i)*.25,0.),.002,.998)).rg*2.-1.;tr=max(tr,smoothstep(0.,.02,mix(g.x,g.y,hv))*(1.-float(i)*.2));}bg=mix(B,H,tr*smoothstep(.40,.62,vn(vec3(q.x*.4+uTime*1.8,q.y*9.,7.))));}
 else if(uPat>4.5){B*=.93+.14*vn(vec3(q.x*1.6,q.y*70.,1.));bg=B*(1.-.45*exp(min(d,0.)*9.));}
 else if(uPat>3.5){vec2 g=q/.10;float on=mod(floor(g.x)+floor(g.y),2.);bg*=.86+.20*cos(((on>.5?fract(g.x):fract(g.y))-.5)*3.1416);}
 else bg*=1.-.30*exp(min(d,0.)*7.);
 vec3 f=F;
 if(uPat>2.5&&uPat<3.5){float h=clamp(d/.30,0.,1.);float k=q.x*.42+(1.-h)*(1.-h)*.65+.12*sin(q.y*1.3)-uTime*.16;f=F*(.62+.55*h);f+=H*smoothstep(.13,.05,abs(fract(k)-.5))*(.30+.35*h);f+=H*.30*smoothstep(.05,.0,abs(d-.035));}
 else if(uPat>3.5&&uPat<4.5){vec2 g=q/.055;f*=.80+.34*cos((fract(g.x+floor(g.y)*.5)-.5)*3.1416);float st=smoothstep(.020+aa,.013,abs(d-.085))*step(.32,fract((q.x*.8+q.y*1.1)*3.4));f=mix(f,H,st);}
 else if(uPat>4.5){vec2 px=vec2(2./uTyPx,2.*uTyAr/uTyPx);float gx=texture2D(uTy,e+vec2(px.x,0.)).g-texture2D(uTy,e-vec2(px.x,0.)).g,gy=texture2D(uTy,e+vec2(0.,px.y)).g-texture2D(uTy,e-vec2(0.,px.y)).g;float be=smoothstep(.11,.03,d);vec2 n=vec2(gx,gy)/max(length(vec2(gx,gy)),1e-3);f=F*(.86+.16*vn(vec3(q.x*1.2,q.y*60.,5.)))*(1.+be*dot(n,vec2(.5,-.75)));}
 return mix(bg,f,in_);}
vec3 layer(float i,vec2 q,vec2 s,float pk){vec2 p=q;
 if(i<.5){vec2 v=q-uPt.xy;p-=v/max(length(v),.1)*pk*.55;vec3 c=pattern(p,uCb,uPix);if(uWipe<90.){float n=vn(vec3(q*.7,uTime*.6))+.5*vn(vec3(q*2.1,uTime*.8+4.));float r=length(q-uWo)-uWipe+(n-.75)*1.7;c=mix(pattern(p,uCa,uPix),c,smoothstep(.10,-.10,r));c=mix(c,iron(.80)*1.4,smoothstep(.9,0.,abs(r+.25))*.8);}return c;}
 return i<1.5?colours(q,s,uPix):saying(q,s,uPix,pk);}
void main(){
 vec2 q=vW.xy,s=(q-uV.xy)/uV.zw+.5;if(s.y<uEdge.x-.13||s.y>uEdge.y+.10)discard;
 float n1=vn(vec3(q*.5,uTime*.16)),n2=vn(vec3(q*1.8,uTime*.3)),w=(n1-.5)*1.15+(n2-.5)*.36;
 float d=min((s.y-uEdge.x)*uV.w+w*.62,(uEdge.y-s.y)*uV.w+w*.40);if(uEdge.z>0.)d=min(d,(s.x-uEdge.z)*uV.z+w*.6);
 if(uLand<90.)d=min(d,uLand-length(q-uWo)+w*1.3);if(uOut>0.)d=min(d,(front(s,q)-(uOut*1.45-.22))*uV.z*.6);
 if(d<-1.3)discard;float a=smoothstep(0.,.11,d);
 vec2 pv=q-uPt.xy;float pk=exp(-dot(pv,pv)*(uTall>.5?.22:.42))*uPt.z;
 float i=min(floor(uAct),2.),f=clamp(uAct,0.,3.)-i,al=1.,rim=0.;vec3 c;
 if(f<.001)c=layer(i,q,s,pk);
 else{float g=front(s,q)-(f*1.45-.22),k=smoothstep(.010,-.010,g);rim=exp(-abs(g)*24.);if(i>1.5){al=1.-k;c=k>.999?vec3(0.):layer(i,q,s,pk);}else c=k>.999?layer(i+1.,q,s,pk):k<.001?layer(i,q,s,pk):mix(layer(i,q,s,pk),layer(i+1.,q,s,pk),k);}
 // the edge of the picture is where it is still burning
 float ed=smoothstep(.62,.0,d);c*=1.+uKick.x*.05;c=mix(c,iron(.50+.34*n2+.20*uKick.x)*(1.05+.5*n1),ed*ed*.92);
 vec3 o=c*a*al+iron(.84)*1.35*rim*a+iron(.44)*exp(min(d,0.)*3.4)*(1.-a)*(.26+.3*uKick.x)*al;
 gl_FragColor=vec4(o,a*al);}`;function Pd(i,e){let t=new Fi,n=new xn(1,1,40,28),s={},r=new hr(new Uint8Array([20,12,26,255]),1,1);r.needsUpdate=!0;let a=`
uniform vec2 uSz;uniform float uCurl,uFl,uSeed,uOut,uBill;uniform float uTime;uniform vec3 uKick;varying vec2 vQ;varying vec3 vN,vW;varying float vS;
${ii}${wi}
const float M=.55;
vec3 cloth(vec2 q){ // bent round an upright roll by the wind, then flapping from the edge that is held
 float s=q.x+uSz.x*.5,k=uCurl;float x=abs(k)>1e-3?sin(k*s)/k:s,z=abs(k)>1e-3?(1.-cos(k*s))/k:0.;x-=uSz.x*.5;
 float a=uFl*(.012+.018*uSz.x)*(.35+.65*smoothstep(0.,uSz.x,s));float ph=q.x*1.15-uTime*2.1+uSeed;
 z+=a*(sin(ph+q.y*.55)+.45*sin(ph*1.9+q.y*1.3+1.7))*(1.+uKick.x*1.2)+uBill*(1.-pow(abs(q.x/uSz.x*2.),2.))*(1.-pow(abs(q.y/uSz.y*2.),2.));return vec3(x,q.y+a*.25*sin(ph*.8),z);}
void main(){vec2 q=position.xy*(uSz+2.*M);const float e=.05;vec3 p=cloth(q),dx=cloth(q+vec2(e,0.))-p,dy=cloth(q+vec2(0.,e))-p;vN=normalize(mat3(modelMatrix)*normalize(cross(dx,dy)));
 vec4 w=modelMatrix*vec4(p,1.);float h;vec3 v=shove(w.xyz,h);w.z-=length(v)*.34*step(.001,uFl);vS=h;vW=w.xyz;vQ=q;gl_Position=projectionMatrix*viewMatrix*w;}`,o=`
uniform sampler2D uTex;uniform vec4 uCrop;uniform float uFilm,uMat,uDim,uHeat,uRad,uFade,uReveal,uFeather,uSeed,uOut,uTime,uHasT,uFlat;uniform vec2 uSz;uniform vec3 uKick;varying vec2 vQ;varying vec3 vN,vW;varying float vS;
${bi}${ii}${wi}${Rd}${Cd}
void main(){
 vec2 q=vQ;vec2 wob=(vec2(vn(vec3(vW.xy*.55,uTime*.2+uSeed)),vn(vec3(vW.xy*.5+9.,uTime*.17+uSeed)))-.5)*.05*uFlat;
 float d=bx(q+wob,uSz*.5-uRad)-uRad;float aa=max(fwidth(d),.004);
 float ins=smoothstep(uFeather+aa,-uFeather-aa,d);
 float rv=1.,rim=0.;if(uReveal<90.){float n=vn(vec3(vW.xy*.8,uTime*.5+uSeed))+.5*vn(vec3(vW.xy*2.3,uTime*.7));float r=length(vW.xy-uWo)-uReveal+(n-.75)*1.5;rv=smoothstep(.10,-.10,r);rim=smoothstep(-1.5,-.02,r)*rv;}
 vec2 uv=q/uSz+.5;vec3 c;float ta=1.;
 if(uPat>.5){c=pattern(q,uCb,aa);if(uWipe<90.){float n=vn(vec3(vW.xy*.7,uTime*.6))+.5*vn(vec3(vW.xy*2.1,uTime*.8+4.));float r=length(vW.xy-uWo)-uWipe+(n-.75)*1.7;vec3 o=pattern(q,uCa,aa);float k=smoothstep(.10,-.10,r);c=mix(o,c,k);rim=max(rim,smoothstep(1.3,0.,abs(r+.35))*.9);}}
 else{vec4 t=texture2D(uTex,clamp(uv,.0015,.9985)*uCrop.xy+uCrop.zw);ta=mix(1.,t.a,uHasT);c=mix(t.rgb,pow(t.rgb,vec3(2.2)),uFilm);}
 ins*=ta*rv;
 vec3 N=normalize(vN);vec3 V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;
 // what the sheet is made of
 float gl=0.,df=1.;vec3 nn=N;
 if(uMat<.5){gl=.045;}else if(uMat<1.5){gl=.12;}
 else if(uMat<2.5){gl=.34;nn=normalize(N+vec3((vn(vec3(q*60.,1.))-.5)*.05,(vn(vec3(q*60.,5.))-.5)*.05,0.));}
 else if(uMat<3.5){vec2 g=q*46.;float ov=mod(floor(g.x)+floor(g.y),2.);vec2 f=fract(g)-.5;nn=normalize(N+vec3(ov<1.?f.x:0.,ov<1.?0.:f.y,0.)*.42);gl=.015;}
 else{float br=vn(vec3(q.x*2.,q.y*90.,3.))-.5;nn=normalize(N+vec3(0.,br*.20,0.));gl=.30;}
 float L=dot(nn,normalize(vec3(-.42,.46,.78)));df=mix(1.,.36+.82*max(L,0.),.88)+.10*max(dot(nn,normalize(vec3(.9,.1,.42))),0.);
 vec3 R=reflect(-V,nn);float fr=pow(1.-max(dot(nn,V),0.),4.);vec3 col=c*df+room(R)*(gl+fr*.35)*(uMat>3.5?.6+c*.5:vec3(1.));
 col*=(1.+uKick.x*.05)*(1.-uDim);
 // hot where it has just been moved, and always a little at the edge the wind reaches
 float lum=dot(c,vec3(.3,.55,.15));float n=vn(vec3(vW.xy*.9,uTime*.35+uSeed));float ed=smoothstep(.30,0.,-d);
 float h=clamp(uHeat*1.35-(uv.x*.30+n*.30),0.,1.);h=max(h,smoothstep(.06,.5,warmth(vW))*.85);vec3 th=iron(.26+.52*lum+.24*h+ed*.10)*(.42+1.1*h);col=mix(col,th,smoothstep(0.,.75,h));
 col+=iron(.64+.16*n)*ed*ed*(.10+.30*uKick.x+.8*uHeat)*(1.-uFade*0.)*uFlat;col=mix(col,iron(.80)*1.5,clamp(rim,0.,1.)*.85);
 // outside: its shadow on whatever hangs behind, and the warm air round it
 float sh=exp(-pow(max(bx(q-vec2(.07,-.12),uSz*.5-uRad)-uRad,0.)/.26,1.35))*.62*uFlat;float glow=exp(-max(d,0.)*5.5)*(.10+.22*uKick.x+.9*uHeat)*uFlat;
 float fin=smoothstep(M_,M_-.22,d);sh*=fin*min(rv,ta);glow*=fin*rv*ta;
 float a=max(ins,sh*(1.-ins));gl_FragColor=vec4((col*ins+iron(.46)*glow*(1.-ins))*uFade,a*uFade);}`.replaceAll("M_",".55"),l={blending:Hi,blendSrc:Vi,blendDst:In,blendSrcAlpha:Ns,blendDstAlpha:In,transparent:!0,depthTest:!1,depthWrite:!1,side:Pn,extensions:{derivatives:!0}},c=()=>Array.from({length:4},()=>new tt),u=new Nt({vertexShader:a,fragmentShader:o,...l});tc.forEach((le,O)=>{let X=u.clone();X.uniforms={uSz:{value:new xe(1,1)},uCurl:{value:0},uFl:{value:0},uBill:{value:0},uSeed:{value:O*2.7},uOut:{value:0},uTex:{value:r},uHasT:{value:0},uCrop:{value:new ht(1,1,0,0)},uFilm:{value:0},uMat:{value:0},uHeat:{value:0},uRad:{value:.05},uFade:{value:1},uReveal:{value:99},uFeather:{value:0},uFlat:{value:1},uDim:{value:0},uCa:{value:c()},uCb:{value:c()},uPat:{value:0},uWipe:{value:99},uHits:{value:0},uWo:{value:new xe},...i};let ie=new Ft(n,X);ie.frustumCulled=!1,ie.visible=!1,t.add(ie),s[le]={o:ie,u:X.uniforms,r:Math.sin(O*91.7)*.5+.5,r2:Math.sin(O*37.3+2)*.5+.5,name:le}});let h=le=>Array.from({length:le},()=>new tt),f={uAct:{value:0},uLand:{value:99},uOut:{value:0},uN:{value:5},uTall:{value:0},uTyAr:{value:2.5},uTyPx:{value:1120},uPix:{value:.01},uV:{value:new ht(0,2.5,14,8)},uEdge:{value:new U(.27,.9,0)},uPt:{value:new U},uBd:{value:new Float32Array(7)},uCol:{value:h(6)},uTx:{value:h(6)},uSay:{value:h(3)},uLab:{value:r},uTy:{value:r},uCa:{value:c()},uCb:{value:c()},uPat:{value:1},uWipe:{value:99},uHits:{value:0},uWo:{value:new xe},...i},d=new Ft(new xn(1,1),new Nt({uniforms:f,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:bi+ii+Rd.replace("uniform vec3 uCa","uniform float uTime;uniform vec3 uKick;uniform vec3 uCa")+O1,...l}));d.frustumCulled=!1,d.visible=!1,d.renderOrder=1.9,d.position.z=-1.3,t.add(d);let v=new Nt({uniforms:{uM1:{value:new tt},uM2:{value:new tt},uMat:{value:0},uHeat:{value:0},uFade:{value:1},...i},vertexShader:"attribute float part;varying vec3 vN,vW,vL;varying float vP;void main(){vP=part;vL=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 uM1,uM2,uKick;uniform float uMat,uHeat,uFade,uTime;varying vec3 vN,vW,vL;varying float vP;${bi}${ii}${wi}${Cd}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;vec3 c=vP>.5?uM2:uM1;float gl=.10,face=abs(N.z);vec3 n=N;
 if(uMat<.5)gl=.20;else if(uMat<1.5)gl=.16;else if(uMat<2.5){gl=.55;n=normalize(N+(vec3(vn(vec3(vL.xy*140.,1.)),vn(vec3(vL.xy*140.,7.)),0.)-.5)*.018);}
 else if(uMat<3.5){float tw=sin((vL.x+vL.y*.6)*150.);n=normalize(N+vec3(.35,.25,0.)*tw*.55);gl=.03;}else{n=normalize(N+vec3(0.,(vn(vec3(vL.x*6.,vL.y*220.,2.))-.5)*.30,0.));gl=.50;}
 float k=max(dot(n,normalize(vec3(-.45,.55,.70))),0.),b=max(dot(n,normalize(vec3(-.9,-.1,.2))),0.),w=max(dot(n,normalize(vec3(.92,.15,.2))),0.);
 vec3 R=reflect(-V,n);float fr=pow(1.-max(dot(n,V),0.),4.);float side=1.-smoothstep(.80,.97,abs(N.z));vec3 col=c*(.30+.66*k)+c*vec3(.55,.3,1.)*b*.4+c*vec3(1.,.6,.3)*w*.55+min(room(R),vec3(1.1))*(gl*mix(.16,.75,side)+fr*.25)*(uMat>1.5&&uMat<2.5||uMat>3.5?.4+c:vec3(1.));col*=mix(1.,.80,side*step(.25,dot(c,vec3(.33))));
 float h=clamp(uHeat+uKick.x*.10+smoothstep(.06,.5,warmth(vW))*.6,0.,1.);col=mix(col,iron(.45+.5*h)*(.5+1.3*h),smoothstep(.05,.9,h));gl_FragColor=vec4(col*uFade,uFade);}`,blending:ki,side:Pn}),M={},m=.17;for(let le in Ra){let O=[],X=[],ie=[];Ad[le].forEach((Te,ze)=>Te.forEach(Ce=>{let De=ue=>ue.map(([ce,Re])=>new xe(ce,Re)),Pe=new pr(De(Ce[0]));Ce.slice(1).forEach(ue=>Pe.holes.push(new Cs(De(ue))));let J=new da(Pe,{depth:m,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelOffset:-.01,bevelSegments:3,curveSegments:1});J.translate(0,0,-m/2),O.push(J.attributes.position.array),X.push(J.attributes.normal.array),ie.push(new Float32Array(J.attributes.position.count).fill(ze))}));let j=Te=>{let ze=new Float32Array(Te.reduce((De,Pe)=>De+Pe.length,0)),Ce=0;for(let De of Te)ze.set(De,Ce),Ce+=De.length;return ze},se=new hn;se.setAttribute("position",new Vt(j(O),3)),se.setAttribute("normal",new Vt(j(X),3)),se.setAttribute("part",new Vt(j(ie),1)),M[le]=se}let g=new Ft(M.muzigal,v);g.frustumCulled=!1,g.visible=!1,g.renderOrder=3.4;let T=new _i;T.add(g);let E={uP:{value:new tt("#b81f2f")},uGo:{value:0},uFade:{value:1},...i},S=new Ft(new xn(1,1,260,1),new Nt({uniforms:E,vertexShader:"uniform float uTime;uniform vec3 uKick;varying vec2 vU;void main(){vU=uv;float x=(uv.x-.5)*26.;float y=5.90-.62*(1.-pow(x/11.,2.)*.55)+.05*sin(x*1.1-uTime*1.6)+uKick.x*.09*sin(x*3.4-uTime*9.);vec3 p=vec3(x,y+(uv.y-.5)*.085,.74);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform vec3 uP;uniform float uGo,uFade;varying vec2 vU;void main(){if(vU.x>uGo)discard;float a=smoothstep(0.,.25,vU.y)*smoothstep(1.,.75,vU.y);float t=.62+.5*abs(sin((vU.x*620.+vU.y*2.6)));gl_FragColor=vec4(uP*t*a,a)*uFade;}",...l}));S.frustumCulled=!1,S.visible=!1,S.renderOrder=2.95,t.add(S);let A={},y={key:null,show:0,glow:new tt(0,0,0),mk:new ht(0,0,0,1),pick:-1,big:null,over:-1,act:-1},p=new tt,b=[1,1,1,1,1,1],F={},C=-1.3,N=9,D=0,I=0,H=le=>le.short?[.235,.895,.4]:le.w/le.h<.8?[.372,.905,0]:[Math.max(.285,222/le.H),.895,0];function G(le){let[O,X,ie]=H(le),j=le.w/le.h<.8;return{b:le.y+(Math.max(0,O)-.5)*le.h,t:le.y+(X-.5)*le.h,x:le.x+ie*le.w/2,w:le.w*(1-ie),tall:j,get cy(){return(this.b+this.t)/2},get h(){return this.t-this.b}}}function Z(le,O){let X=G(O),ie=X.tall?Ra[le].tall:Ra[le].wide,j=ie.mark,se=V(ie,X,{x:j[0],y:j[1],w:j[2],h:j[2],r:0,z:j[3]});return X.tall?[[0,X.cy+.5,.9,Math.min(6.2,X.h*.42)],[0,X.cy+.3,1.2,X.h*.3],[X.w*1.5,X.cy,.9,4],[se.x,se.y,se.z,se.h]]:[[X.x-X.w*.17,X.cy,.9,X.h*.69],[X.x,X.cy+X.h*.1,1.2,X.h*.5],[X.w*1.2,X.cy,.9,3],[se.x,se.y,se.z,se.h]]}function V(le,O,X){return O.tall?{...X,x:O.x+X.x*.96,y:O.b+O.h*.125+X.y*O.h*.87/13.6,w:X.w*.9,h:X.h*.9}:{...X,x:O.x+X.x*O.w/14.6,y:O.cy+(X.y-3.02)*O.h/6.5,w:X.w*O.h/6.15,h:X.h*O.h/6.15}}let te=(le,O,X,ie)=>{if(X==="plan")return ie.tall?null:{x:ie.x+ie.w*.275,y:ie.cy+ie.h*.06,w:ie.h*.92,h:ie.h*.92/ec.build,r:-.045,z:.25};if(X==="sign")return ie.tall?{x:ie.x+.3,y:ie.b+ie.h*.115,w:ie.w*.72,h:ie.w*.72/ec.word,r:.03,z:.6}:{x:ie.x+ie.w*.155,y:ie.b+ie.h*.2,w:ie.h*.78,h:ie.h*.78/ec.word,r:.035,z:.75};let j=X.startsWith("chip")?O.chips(+X[4]):O[X];if(!j||!j[2])return null;let se=X==="field"?j[5]:j[2]/(X==="small"?le.small:ec[X.startsWith("chip")?"chip":X]);return V(O,ie,{x:j[0],y:j[1],w:j[2],h:se,r:j[3]*-Ca,z:j[4]})};function W({key:le,act:O,sl:X,from:ie,back:j,on:se,dir:Te,ride:ze,time:Ce,dt:De,view:Pe,media:J,look:ue,ray:ce,live:Re}){let re=Ra[le],Ie=G(Pe),be=Ie.tall,Ze=be?re.tall:re.wide,Qe=ze?D1:N1,He=A[le]||{},P=U1[le];y.key!==le&&(y.key=le,g.geometry=M[le],y.pick=-1,y.big=null,tc.map(lt=>[lt,te(re,Ze,lt,Ie)]).filter(lt=>lt[1]).sort((lt,mn)=>lt[1].z-mn[1].z).forEach(([lt],mn)=>{s[lt].ro=lt==="field"?2:2.1+mn*.05}));let ot=Math.round(O),$e=Math.max(j,se);ot!==y.act&&(y.act=ot,y.pick=-1,y.big=null),N=Re?0:N+De;let pt=je=>{let lt=(je-ce.origin.z)/ce.direction.z;return[ce.origin.x+ce.direction.x*lt,ce.origin.y+ce.direction.y*lt]},he=(Pe.d-C)/Pe.d,gt=Pe.w*he,Ve=Pe.h*he,We=Pe.x*he,w=Pe.cy+(Pe.y-Pe.cy)*he,x=N>1.6||ze,z=f.uPt.value,ae=x?[We+(Ie.x-Pe.x)+Math.sin(Ce*(ze?1.8:.62))*Ie.w*.4,w+(Ie.cy-Pe.y)*he+Math.sin(Ce*(ze?2.4:.87)+1)*Ie.h*.26]:pt(C),ee=1-Math.exp(-De*(x?3:14));z.x+=(ae[0]-z.x)*ee,z.y+=(ae[1]-z.y)*ee,z.z+=((x?.72:1)-z.z)*ee;let fe=X[0],pe=0,K=0;for(let je of Qe.flips)fe>=je&&(pe++,K=je);if(!ze&&fe>9){let je=Math.floor((fe-9)/6);pe+=je+1,K=9+je*6}let $=re.sets.length,me=re.sets[pe%$],Fe=re.sets[(pe+$-1)%$],R=fe-K,Y=H(Pe),Q=f,de=Jt(j*1.55);if(d.visible=O<2.999&&de<.999,d.visible){d.position.set(We,w,C),d.scale.set(gt*1.25,Ve*1.25,1),Q.uV.value.set(We,w,gt,Ve),Q.uEdge.value.set(...Y),Q.uTall.value=be?1:0,Q.uPix.value=Ve/Pe.px*.85,Q.uAct.value=O,Q.uOut.value=de,Q.uPat.value=re.pat;let je=Z(le,Pe)[Math.min(3,Math.round(O))];Q.uWo.value.set(je[0]*he,je[1]),Q.uLand.value=ie<1.5?.2+Math.pow(Jt(ie/(ze?.55:.8)),.8)*(Math.hypot(gt,Ve)*.75+2):99,me.slice(0,4).forEach((st,wt)=>Q.uCb.value[wt].set(st)),Fe.slice(0,4).forEach((st,wt)=>Q.uCa.value[wt].set(st)),Q.uWipe.value=pe&&R<1.2?Math.pow(Jt(R/.5),.75)*(Math.hypot(gt,Ve)*.75+2):99,Q.uHits.value=pe-(pe?Math.exp(-R*5):0);let lt=P.c.length;Q.uN.value=lt,P.c.forEach((st,wt)=>{Q.uCol.value[wt].set(st),Q.uTx.value[wt].set(P.t[wt])}),P.say.forEach((st,wt)=>Q.uSay.value[wt].set(st));let mn=be?(w+(Y[1]-.5)*Ve-z.y)/((Y[1]-Y[0])*Ve):((z.x-We)/gt+.5-Y[2])/(1-Y[2]),Dt=Q.uBd.value,ct=0;for(let st=1;st<lt;st++)mn>Dt[st]&&(ct=st);if(ze){let st=[0,1,1.75,2.5,3,3.5];ct=0,st.forEach((wt,ji)=>{X[1]>=wt&&ji<lt&&(ct=ji)})}y.over=ct;let $t=0;for(let st=0;st<lt;st++){let wt=y.pick>=0?y.pick===st?1:1e-4:ct===st?ze?3.4:2.5:1;b[st]+=(wt-b[st])*(1-Math.exp(-De*(ze?13:7))),$t+=b[st]}let Yn=0;for(let st=0;st<7;st++)Dt[st]=st>=lt?1:Yn/$t,st<lt&&(Yn+=b[st]);Q.uLab.value=He.names||r;let jt=be?He.sayT:He.sayW;Q.uTy.value=jt||r,Q.uTyAr.value=be?640/760:1120/440,Q.uTyPx.value=be?640:1120}let _e=Z(le,Pe),ye=Math.min(2,Math.floor(O)),Ge=O-ye,oe=Wi(.05,.95,Ge),nt=_e[ye],ke=_e[ye+1],ve=[0,1,2,3].map(je=>Gn(nt[je],ke[je],oe));if(ye===2&&(ve=_e[3].slice(),ve[0]-=(1-oe)*Ie.w*1.3),ye===1&&(ve=_e[1].slice(),ve[0]+=Math.pow(Ge,1.6)*Ie.w*1.5),y.mk.set(...ve),g.visible=$e<.16&&!(ye===2&&Ge<.02)&&O!==2,g.visible){let je=0;for(let jt of[0,...Qe.flips])fe>=jt&&O<.6&&(je+=jt?1-Math.pow(1-Jt((fe-jt)/.85),3):0);if(!ze&&fe>9&&O<.6&&(je+=Math.floor((fe-9)/6)+1-Math.pow(1-Jt(R/1.4),3)),ze&&ot===1){let jt=0,st=0;for(let wt of[0,1,1.75,2.5,3])X[1]>=wt&&(jt++,st=wt);je+=jt*.5-.5*Math.pow(1-Jt((X[1]-st)/.8),3)}let lt=1+.16*Math.exp(-Math.max(0,ie)*3.2)*Math.cos(ie*9)+i.uKick.value.x*.05,mn=Jt(z.x-ve[0],-5,5)/5;g.position.set(ve[0],ve[1],ve[2]),g.scale.setScalar(ve[3]*lt),g.rotation.set(Jt((ve[1]-z.y)/6,-.5,.5)*.5,je*Math.PI*2+mn*(ot===0?1.15:.5)*Wi(.3,1.4,ie),0);let Dt=v.uniforms,ct=ot===1?P.t[y.pick>=0?y.pick:y.over]:me[4],$t=ot===1?ct:le==="vayuvega"?me[0]==="#ede6da"?"#0d0b0a":"#ede6da":me[4];Dt.uMat.value=re.mat;let Yn=1-Math.exp(-De*10);ot===1?(Dt.uM1.value.lerp(p.set(ct),Yn),Dt.uM2.value.lerp(p.set($t),Yn)):(Dt.uM1.value.set(ct),Dt.uM2.value.set($t)),Dt.uHeat.value=Math.max(1.1*Math.exp(-Math.max(ie,0)*2.6),$e*6,ye===2?(1-Ge)*.8:0),Dt.uFade.value=1-Wi(.1,.16,$e)}let it=null,Pt=-1,wn=y.big?1:0;y.dim=(y.dim||0)+(wn-(y.dim||0))*(1-Math.exp(-De*7));for(let je of tc){let lt=s[je],mn=te(re,Ze,je,Ie),Dt=lt.o,ct=lt.u;if(!mn){Dt.visible=!1;continue}let[$t,Yn]=Qe[je],jt=je==="field",st=je==="home",wt=je.startsWith("chip");if(wt&&+je[4]>=re.chips){Dt.visible=!1;continue}let ji=ze?.62:.8,es=X[$t]-Yn,Pi=$t?Math.max(3-O,se):Math.max(O,j);if(es<-ji||Pi>.999){Dt.visible=!1,F[je]=0;continue}let Xa=F1(es,ji),en=1-Xa,{x:gn,y:Tn,z:Fn,w:ci,h:ui}=mn,_=mn.r,L=0,q=0;re.own?(wt||je==="small"?Tn-=en*7:je==="poster1"||je==="home"||je==="plan"?gn+=en*12:je==="poster2"||je==="sign"?Tn+=en*9:gn-=en*12,Fn+=en*1.5):(gn+=en*(-7-5*lt.r),Tn+=en*((lt.r2-.5)*7),Fn+=en*(6+3*lt.r),_+=en*(lt.r-.5)*2.6,L=-en*1.1,q=en*(lt.r2-.5)*1.4);let B=st&&Te>0&&se>0?0:Jt(Pi*2.1-Jt((mn.x+7)/14)*.75-lt.r*.2);if(B*=B,gn+=B*19,Tn+=B*(lt.r2-.25)*8,Fn+=B*5,_+=B*(lt.r-.5)*3,L+=B*1.3,ot===3&&$t===3&&!jt&&Re&&!y.big&&Pi<.02&&es>.3){let[Oe,Je]=pt(Fn),Le=Math.cos(-_),Ke=Math.sin(-_),bt=Oe-gn,dt=Je-Tn;Math.abs(bt*Le-dt*Ke)<ci/2&&Math.abs(bt*Ke+dt*Le)<ui/2&&lt.ro>Pt&&(Pt=lt.ro,it=je)}let k=F[je]||(F[je]={a:0,b:0}),Se=1-Math.exp(-De*9);if(k.a+=((y.lifted===je&&!y.big?1:0)-k.a)*Se,k.b+=((y.big===je?1:0)-k.b)*(1-Math.exp(-De*7)),k.a>.001&&(Fn+=k.a*.9,_*=1-k.a*.8,ci*=1+k.a*.07,ui*=1+k.a*.07),k.b>.001){let Je=(Pe.d-2.4)/Pe.d,Le=Math.min(Ie.w*.88/ci,Ie.h*.94/ui)*Je,Ke=k.b;gn=Gn(gn,Ie.x*Je,Ke),Tn=Gn(Tn,Pe.cy+(Ie.cy-Pe.cy)*Je,Ke),Fn=Gn(Fn,2.4,Ke),ci*=Gn(1,Le,Ke),ui*=Gn(1,Le,Ke),_*=1-Ke}Dt.renderOrder=k.b>.02?3.3:lt.ro;let Ne=re.rad,Me=0,Ee=re.flut*(1+(1-Jt(Xa))*2+B*3)*(1-k.b*.8),Ue=0;if(st&&Te>0&&se>0&&(Ue=Wi(0,.86,se),gn=Gn(gn,0,Ue),Tn=Gn(Tn,2.86,Ue),Fn=Gn(Fn,1.4,Ue),ci=Gn(ci,9.12,Ue),ui=Gn(ui,5.7,Ue),_*=1-Ue,Ne=Gn(Ne,.42,Ue),Me=.08*Ue,Ee*=1-Ue),Dt.visible=!(B>.995),!!Dt.visible)if(Dt.position.set(gn,Tn,Fn),Dt.rotation.set(q,L,_),ct.uSz.value.set(ci,ui),ct.uCurl.value=re.own?0:-(en*1.05+B*.5)/Math.max(.8,ci*.32)*(en<0?.5:1),ct.uFl.value=Ee*(jt?.4:1),ct.uBill.value=re.own?0:-i.uKick.value.x*.1,ct.uOut.value=B,ct.uMat.value=st?0:jt&&re.mat===2?2:je==="photo"?0:re.mat,ct.uRad.value=Ne,ct.uFeather.value=Me,ct.uFlat.value=1-Ue,ct.uHeat.value=Math.max(es<0?1:Math.exp(-es*(ze?2.4:2)),Jt(B*1.6))*(st?1-Ue:1),ct.uFade.value=1-Wi(.75,1,B),ct.uDim.value=y.dim*(1-k.b)*.72,jt){let Oe=Math.max(0,X[3]),Je=[0,1,2.5].filter(dt=>Oe>=dt).length+1,Le=re.sets[Je%$],Ke=re.sets[(Je+$-1)%$],bt=Oe-[0,0,1,2.5][Je];ct.uPat.value=re.pat,Le.slice(0,4).forEach((dt,xt)=>ct.uCb.value[xt].set(dt)),Ke.slice(0,4).forEach((dt,xt)=>ct.uCa.value[xt].set(dt)),ct.uWo.value.set(gn,Tn),ct.uReveal.value=99,ct.uWipe.value=ze&&Je>1&&bt<1.2?Math.pow(Jt(bt/.5),.75)*8:99,ct.uHits.value=Je}else if(st){let Oe=e[J];ct.uTex.value=Oe.tex||r,ct.uFilm.value=Oe.tex&&Oe.tex===Oe.vt?1:0,ct.uCrop.value.copy(Oe.crop),ct.uHasT.value=0}else{let Oe=wt?He.chips:He[je==="plan"?"build":je==="sign"?"word":je];ct.uTex.value=Oe||r,ct.uHasT.value=Oe?1:0,wt&&ct.uCrop.value.set(1/re.chips,1,+je[4]/re.chips,0)}}return y.lifted=it,(y.big||y.dim>.3)&&(g.visible=g.visible&&y.dim<.3),S.visible=!!re.line&&!be&&O>2.5&&se<.7,S.visible&&(E.uGo.value=Jt((X[3]+.6)/1.2)*1.01,E.uFade.value=(1-Wi(.1,.6,se))*(1-y.dim*.7)*Wi(2.6,3,O)),y.glow.set(me[0]).multiplyScalar((1-Jt($e*1.25))*(O>2?.9:.35)*(.1+.1*i.uKick.value.x)*Wi(0,.5,ie)),y.show=1-Wi(.1,.16,$e),t.visible=!0,y}function ne(le){let O=j=>{let se=(j-le.origin.z)/le.direction.z;return[le.origin.x+le.direction.x*se,le.origin.y+le.direction.y*se]};if(y.act===1){let[j,se]=O(C),Te=f.uV.value,ze=f.uEdge.value,Ce=[(j-Te.x)/Te.z+.5,(se-Te.y)/Te.w+.5];if(Ce[1]<ze.x||Ce[1]>ze.y)return"";f.uPt.value.x=j,f.uPt.value.y=se;let De=f.uTall.value?(ze.y-Ce[1])/(ze.y-ze.x):(Ce[0]-ze.z)/(1-ze.z),Pe=f.uBd.value,J=0;for(let ue=1;ue<f.uN.value;ue++)De>Pe[ue]&&(J=ue);return y.pick=y.pick>=0?-1:J,"colour"}if(y.act!==3)return"";if(y.big)return y.big=null,"piece";let X=null,ie=0;for(let j of tc){let se=s[j],Te=se.o;if(!Te.visible||j==="field"||j==="home"||j==="plan"||j==="sign")continue;let[ze,Ce]=O(Te.position.z),De=Math.cos(-Te.rotation.z),Pe=Math.sin(-Te.rotation.z),J=ze-Te.position.x,ue=Ce-Te.position.y,ce=se.u.uSz.value;Math.abs(J*De-ue*Pe)<ce.x/2&&Math.abs(J*Pe+ue*De)<ce.y/2&&se.ro>ie&&(ie=se.ro,X=j)}return X&&(y.big=X),X?"piece":""}let ge=()=>{t.visible=g.visible=d.visible=!1,y.show=0,y.key=null,y.act=-1,y.big=null,y.pick=-1,y.dim=0,y.glow.setRGB(0,0,0)};ge();function we(le,O,X){let ie=M[le],j=ie.attributes.position.array,se=ie.attributes.normal.array,Te=ie.attributes.part.array,ze=j.length/9,Ce=new Float64Array(ze),De=0;for(let Ie=0;Ie<ze;Ie++){let be=Ie*9,Ze=j[be+3]-j[be],Qe=j[be+4]-j[be+1],He=j[be+5]-j[be+2],P=j[be+6]-j[be],ot=j[be+7]-j[be+1],$e=j[be+8]-j[be+2];De+=Math.hypot(Qe*$e-He*ot,He*P-Ze*$e,Ze*ot-Qe*P),Ce[Ie]=De}let Pe=Ra[le].sets[0],J=new tt(Pe[4]).convertLinearToSRGB(),ue=new tt(le==="vayuvega"?"#ede6da":Pe[4]).convertLinearToSRGB(),ce=[],Re=7,re=()=>(Re=Re*16807%2147483647)/2147483647;for(let Ie=0;Ie<O;Ie++){let be=re()*De,Ze=0,Qe=ze-1;for(;Ze<Qe;){let gt=Ze+Qe>>1;Ce[gt]<be?Ze=gt+1:Qe=gt}let He=Ze*9,P=re(),ot=re();P+ot>1&&(P=1-P,ot=1-ot);let $e=j[He]+P*(j[He+3]-j[He])+ot*(j[He+6]-j[He]),pt=j[He+1]+P*(j[He+4]-j[He+1])+ot*(j[He+7]-j[He+1]),he=j[He+2]+P*(j[He+5]-j[He+2])+ot*(j[He+8]-j[He+2]);ce.push([$e,pt,he,se[He],se[He+1],se[He+2],Te[Ze*3]?ue:J,Math.floor((pt+.8)*24)*64+($e+1)*20+re()*90])}return ce.sort((Ie,be)=>Ie[7]-be[7]),ce}return{root:t,solo:T,mark:g,update:W,hide:ge,points:we,spots:Z,tap:ne,S:y,tex:A}}var Pa=matchMedia("(hover:none)").matches;function Id({to:i,count:e,steps:t}){let n=S=>document.getElementById(S),s=n("tour"),r=n("tour-h"),a=n("tour-p"),o=n("tour-n"),l=n("tour-ok"),c=[{light:"next",on:"step",h:"Press Next.",p:Pa?"Each press takes you one step on. Swiping up does the same.":"Each press takes you one step on. Scrolling and the arrow keys do the same."},{at:1,on:"point",h:Pa?"Touch the drums.":"Move over the drums.",p:"Wherever you point, you see their heat, like a thermal camera."},{at:1,on:"gust",h:Pa?"Now tap anywhere.":"Now click anywhere.",p:"That sends a gust of wind through it."},{at:1,light:"trail",on:"trail",h:`Every project goes in ${t} steps.`,p:"The business, then a brand for it: logo, colours, lettering, and all of it in use. Last comes the website. Press any step to go straight there."},{at:3,on:"colour",h:Pa?"Touch a colour.":"Point at a colour.",p:Pa?"It opens up. Tap it and it fills the screen. Tap again to go back.":"It opens up. Click it and it fills the screen. Click again to go back."},{light:"play",on:"play",h:"Rather just watch?",p:"Press Play and it travels by itself, with music. Press it again to stop."},{light:"help",h:"That\u2019s all of it.",p:"This button brings the tour back whenever you want it."}],u=-1,h=0,f=0,d=S=>{document.querySelectorAll(".lit").forEach(A=>A.classList.remove("lit")),S&&n(S).classList.add("lit")};function v(S){clearTimeout(h),h=0,u=S,f=0;let A=c[S];document.body.classList.add("touring"),s.hidden=!1,s.classList.remove("did"),r.textContent=A.h,a.textContent=A.p,o.textContent=`${S+1} of ${c.length}`,l.textContent=S===c.length-1?"Look around":S===0?"Go on":"Got it",d(A.light),A.at!==void 0&&i(A.at)}function M(){clearTimeout(h),h=0,u=-1,s.hidden=!0,d(),document.body.classList.remove("touring")}let m=()=>u>=0;function g(){u===0&&i(1),u+1<c.length?v(u+1):M()}function T(S,A=1){if(!(u<0||h||c[u].on!==S)&&(f+=A,!(f<1))){if(s.classList.add("did"),S==="play"){h=setTimeout(M,900);return}h=setTimeout(()=>v(u+1),S==="step"?250:S==="colour"?2600:1500)}}l.addEventListener("click",g),n("tour-x").addEventListener("click",M),addEventListener("keydown",S=>{S.key==="Escape"&&m()&&M()});let E=()=>{i(0),v(0),r.focus({preventScroll:!0})};return document.querySelectorAll("[data-tour]").forEach(S=>S.addEventListener("click",E)),{did:T,on:m,start:E,close:M,show:v}}var Nn=Uint8Array,Er=Uint16Array,B1=Int32Array,Ld=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Dd=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),z1=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Nd=function(i,e){for(var t=new Er(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new B1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Ud=Nd(Ld,2),Fd=Ud.b,k1=Ud.r;Fd[28]=258,k1[258]=28;var Od=Nd(Dd,0),H1=Od.b,h2=Od.r,eh=new Er(32768);for(yt=0;yt<32768;++yt)qi=(yt&43690)>>1|(yt&21845)<<1,qi=(qi&52428)>>2|(qi&13107)<<2,qi=(qi&61680)>>4|(qi&3855)<<4,eh[yt]=((qi&65280)>>8|(qi&255)<<8)>>1;var qi,yt,Ia=(function(i,e,t){for(var n=i.length,s=0,r=new Er(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Er(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Er(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],h=a[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[eh[h]>>l]=c}else for(o=new Er(n),s=0;s<n;++s)i[s]&&(o[s]=eh[a[i[s]-1]++]>>15-i[s]);return o}),La=new Nn(288);for(yt=0;yt<144;++yt)La[yt]=8;var yt;for(yt=144;yt<256;++yt)La[yt]=9;var yt;for(yt=256;yt<280;++yt)La[yt]=7;var yt;for(yt=280;yt<288;++yt)La[yt]=8;var yt,Bd=new Nn(32);for(yt=0;yt<32;++yt)Bd[yt]=5;var yt;var V1=Ia(La,9,1);var G1=Ia(Bd,5,1),Qu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},si=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},ju=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},W1=function(i){return(i+7)/8|0},q1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Nn(i.subarray(e,t))};var X1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ri=function(i,e,t){var n=new Error(e||X1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ri),!t)throw n;return n},Y1=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,v=e.d,M=e.m,m=e.n;if(!s||u&&!d)return o?new Nn(0):t.subarray(0,e.b||0);o&&(t=new Nn(s*3));var g=function(Ce){var De=t.length;if(Ce>De){var Pe=new Nn(Math.max(De*2,Ce));Pe.set(t),t=Pe}};do{if(!d){u=si(i,h,1);var T=si(i,h+1,3);if(h+=3,T)if(T==1)d=V1,v=G1,M=9,m=5;else if(T==2){var y=si(i,h,31)+257,p=si(i,h+10,15)+4,b=y+si(i,h+5,31)+1;h+=14;for(var F=new Nn(b),C=new Nn(19),N=0;N<p;++N)C[z1[N]]=si(i,h+N*3,7);h+=p*3;for(var D=Qu(C),I=(1<<D)-1,H=Ia(C,D,1),N=0;N<b;){var G=H[si(i,h,I)];h+=G&15;var E=G>>4;if(E<16)F[N++]=E;else{var Z=0,V=0;for(E==16?(V=3+si(i,h,3),h+=2,Z=F[N-1]):E==17?(V=3+si(i,h,7),h+=3):E==18&&(V=11+si(i,h,127),h+=7);V--;)F[N++]=Z}}var te=F.subarray(0,y),W=F.subarray(y);M=Qu(te),m=Qu(W),d=Ia(te,M,1),v=Ia(W,m,1)}else ri(1);else{var E=W1(h)+4,S=i[E-4]|i[E-3]<<8,A=E+S;if(A>s){l&&ri(0);break}c&&g(f+S),t.set(i.subarray(E,Math.min(A,E+t.length-f)),f),e.b=f+=S,e.p=h=A*8,e.f=u;continue}if(h>a){l&&ri(0);break}}c&&g(f+131072);for(var ne=(1<<M)-1,ge=(1<<m)-1,we=h;;we=h){var Z=d[ju(i,h)&ne],le=Z>>4;if(h+=Z&15,h>a){l&&ri(0);break}if(Z||ri(2),le<256)t[f++]=le;else if(le==256){we=h,d=null;break}else{var O=le-254;if(le>264){var N=le-257,X=Ld[N];O=si(i,h,(1<<X)-1)+Fd[N],h+=X}var ie=v[ju(i,h)&ge],j=ie>>4;ie||ri(3),h+=ie&15;var W=H1[j];if(j>3){var X=Dd[j];W+=ju(i,h)&(1<<X)-1,h+=X}if(h>a){l&&ri(0);break}c&&g(f+131072);var se=f+O;if(f<W){var Te=r-W,ze=Math.min(W,se);for(Te+f<0&&ri(3);f<ze;++f)t[f]=n[Te+f]}for(;f<se;++f)t[f]=t[f-W]}}e.l=d,e.p=we,e.b=f,e.f=u,d&&(u=1,e.m=M,e.d=v,e.n=m)}while(!u&&(c||f<t.length));return f!=t.length&&o?q1(t,0,f):t.subarray(0,f)};var Z1=new Nn(0);var $1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ri(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},K1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function zd(i,e){var t=$1(i),n=i.length-t-8,s=K1(i);return(n<0||s>n*1032)&&ri(6,"invalid gzip data"),Y1(i.subarray(t,-8),{i:2},e&&e.out||new Nn(s),e&&e.dictionary)}var J1=typeof TextDecoder<"u"&&new TextDecoder,Q1=0;try{J1.decode(Z1,{stream:!0}),Q1=1}catch{}var Qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Bs=(i,e,t)=>i+(e-i)*t,Ti=(i,e,t)=>(t=Qt((t-i)/(e-i)),t*t*(3-2*t)),ai=matchMedia("(prefers-reduced-motion:reduce)").matches,oc=Math.min(innerWidth,innerHeight)<620,j1=[["muzigal","drums"],["vayuvega","sun"],["kanti","car"],["noolu","sofa"]],e_=["logo","colours","lettering","use"],lc=[{id:"top",kind:"slab",src:"gali",word:0,rad:.031},...j1.flatMap(([i,e],t)=>[{id:i,key:i,kind:"bin",src:e,word:t+1},...e_.map((n,s)=>({id:`${i}-${n}`,key:i,kind:"brand",act:s,word:t+1})),{id:`${i}-site`,key:i,kind:"screen",word:t+1,media:i}]),{id:"contact",kind:"sea",word:6,rad:.036}],t_={top:0,muzigal:1,"muzigal-site":2,vayuvega:3,"vayuvega-site":4,kanti:5,"kanti-site":6,noolu:7,"noolu-site":8,none:9,"none-site":10},n_=lc.map((i,e)=>e===lc.length-2?10:i.kind==="brand"?11:t_[i.id]);{let i=36*Zt.bar,e=44*Zt.bar,t=n=>n>=e?n-(e-i):n;for(let n of["kick","snare"])Zt[n]=Zt[n].filter(([s])=>s<i-.01||s>=e-.01).map(([s,r])=>[t(s),r]);Zt.end-=e-i}{let i=4;Zt.arr=lc.map(e=>{if(e.id==="top")return 0;if(e.kind==="sea")return i;let t=e.kind==="brand"?i+2+e.act:e.kind==="screen"?i+6:i;return e.kind==="screen"&&(i+=8),t})}var Ki={obj:{p:[0,2.4,13.6],t:[0,2.5,0],f:34},screen:{p:[0,2.2,17.3],t:[0,1.95,1.4],f:34},top:{p:[0,2.05,13.6],t:[0,1.42,0],f:36},sea:{p:[0,2.7,12.6],t:[0,2.9,0],f:38},machine:{p:[0,4.3,14.4],t:[0,2.85,0],f:34}},th=i=>i.id==="top"?Ki.top:i.id==="none"?Ki.machine:i.kind==="screen"?Ki.screen:i.kind==="sea"?Ki.sea:Ki.obj,Ot={w:9.12,h:5.7,y:2.86,z:1.4},gc=-5.6,cc=document.getElementById("stage"),kt;try{kt=new Jl({canvas:cc,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch(i){throw document.body.classList.add("flat","ready"),i}kt.autoClear=!1;kt.toneMapping=zn;kt.outputColorSpace=As;var Br=new _i,_2=new _i,Ut=new un(34,1,.1,120),Nr={type:Dn,format:_n,minFilter:Rt,magFilter:Rt,depthBuffer:!1},gs=new zt(8,8,{...Nr,depthBuffer:!0,samples:0}),Oa=6,Pr=[],Ir=[];for(let i=0;i<Oa;i++)Pr.push(new zt(8,8,Nr)),Ir.push(new zt(8,8,Nr));var i_=(()=>{let e=new Uint8Array(131072),t=1;for(let s=0;s<e.length;s++){t=Math.imul(t^t>>>15,2246822519)+1831565813|0;let r=Math.imul(t^t>>>13,3266489917);e[s]=(r^r>>>16)&255}let n=new or(e,32,32,32);return n.format=_n,n.minFilter=n.magFilter=Rt,n.wrapS=n.wrapT=n.wrapR=ir,n.unpackAlignment=1,n.needsUpdate=!0,n})(),vt={uNz:{value:i_},uHot:{value:0},uTime:{value:0},uGust:{value:0},uKick:{value:new U},uMir:{value:0},uRayO:{value:Array.from({length:Vn},()=>new U(0,0,50))},uRayD:{value:Array.from({length:Vn},()=>new U(0,0,-1))},uRayS:{value:new Float32Array(Vn)},uReach:{value:.85},uBurst:{value:new U},uBt:{value:9},uSolid:{value:0}},Ct={uT:{value:0},uStyle:{value:0},uAk:{value:0},uBk:{value:0},uTexA:{value:null},uTexB:{value:null},uCropA:{value:new ht(1,1,0,0)},uCropB:{value:new ht(1,1,0,0)},uRadA:{value:.02},uRadB:{value:.02},uPx:{value:1},uSolidB:{value:0},uSea:{value:0},uHeat:{value:0},uScr:{value:0},uIn:{value:1},uFa:{value:0},uFb:{value:0},uMkA:{value:new ht(0,0,0,1)},uMkB:{value:new ht(0,0,0,1)},...vt},s_=`
uniform float uTime,uT,uAk,uBk,uRadA,uRadB,uSolidB;uniform int uStyle;uniform vec4 uMkA,uMkB;
attribute vec3 bpos;attribute vec4 anor,bnor;attribute vec4 acol,bcol;
${ii}${wi}${Ju}
uniform float uMir,uGust;uniform vec3 uKick;
const float PI=3.14159265;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float ease(float x){return x*x*x*(x*(x*6.-15.)+10.);}
vec3 rotY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
float lag(float T,float d,float s){return clamp(T*(1.+s)-d*s,0.,1.);}
vec3 ember(vec4 r){float u=fract(r.y+uTime*(.010+.013*r.z));return vec3(-13.+26.*u,2.3+4.9*r.z+sin(u*9.+r.w*6.)*.55,-3.+6.*r.w);}
float KC,FS;vec3 PH;float HT,RS;
/* the opening: solid letters of heat. the wind works loose beads off them and carries them away to the right */
uniform float uIn;
vec3 slab(vec3 a,vec4 r){float core=acol.r;float f=vn(vec3(a.x*.55-uTime*.35,a.y*.7+uTime*.12,uTime*.16))*.65+vn(vec3(a.x*1.6-uTime*.7,a.y*1.5,uTime*.3))*.35;HT=.16+core*.42+(f-.42)*.95+uKick.x*.22;
 float lee=smoothstep(-6.,6.4,a.x+vn(a*1.3)*3.);float loose=step(r.x,.05+.22*lee*lee);float u=fract(r.y*7.+uTime*(.045+.05*r.z)*(1.+uGust));float d=clamp((u-.30)/.70,0.,1.)*loose;
 vec3 q=a;q.x+=d*d*(5.+9.*r.w)+d*1.2;q.y+=d*(sin(a.x*1.3+uTime*1.1+r.z*5.)*.5+.7*r.z+.2)+d*d*1.1;q.z+=d*(r.w-.5)*2.6;q+=swirl(vec3(q.xy*.42-vec2(uTime*.35,0.),uTime*.16+r.z))*d*1.15;
 float g=clamp((uIn*1.75-(a.x+6.2)/12.4*.62-r.x*.34)/.79,0.,1.),b=1.-g;b=b*b*b;
 q+=vec3(-b*(15.+9.*r.w),b*(sin(a.x*.8+r.z*6.+uTime*1.3)*2.1+(r.w-.4)*3.4+b*1.6),b*(r.z-.35)*7.);q+=swirl(vec3(q.xy*.34-vec2(uTime*.3,0.),r.z+uTime*.12))*b*1.9;
 HT=mix(HT,.95-.75*d,smoothstep(0.,.10,d));float whole=smoothstep(.45,1.,(uIn*1.75-(a.x+6.2)/12.4*.62-.30)/.79)*(1.-smoothstep(.0,.12,uT));HT=mix(HT,.40+.42*r.y,smoothstep(0.,.35,b));RS=1.-smoothstep(.72,1.,d)*.95;RS*=mix(1.,smoothstep(0.,.08,u),loose);RS*=mix(1.,smoothstep(.015,.12,d),whole);return q;}
vec3 place(out float K,out float flight){KC=-1.;HT=0.;FS=.95;
 float id=float(gl_VertexID);vec4 r=vec4(h11(id+.5),h11(id*1.37+7.1),h11(id*2.11+3.7),h11(id*.73+11.3));
 vec3 a=position*12.*uMkA.w+uMkA.xyz,b=bpos*12.*uMkB.w+uMkB.xyz;RS=1.;if(uAk>2.5)a=slab(a,r);if(uBk>1.5)b=ember(r);
 vec3 p;float T=uT,k,e,m;
 if(uStyle==0){ // vortex: the letters unwind into a column of air and come down as a drum kit
  k=lag(T,r.x*.45+.55*clamp(1.-a.y/3.6,0.,1.),.9);e=ease(k);m=sin(PI*k);
  p=rotY(mix(a,b,e),TAU_*e);float hh=pow(r.y,.8)*6.4,arm=floor(r.z*6.)/6.*TAU_;float fr=.35+hh*.62+.5*r.w*r.w,fa=arm+hh*1.15+TAU_*1.6*e+(r.x-.5)*.8;vec3 fun=vec3(cos(fa)*fr,.15+hh,sin(fa)*fr*.9);p=mix(p,fun,smoothstep(0.,1.,m)*.94);p+=swirl(p*.5+uTime*.1)*m*.16;
 }else if(uStyle==1){ // the drums are struck: rings leap off the skins, then everything flies at the glass
  k=lag(T,r.x*.25+.75*clamp(length(b.xy-vec2(0.,2.95))/5.4,0.,1.),1.1);e=ease(k);m=sin(PI*k);
  float hit=smoothstep(0.,.12,T)*(1.-smoothstep(.12,.5,T));vec3 q=a;q.y+=hit*(.55+.45*sin(length(a.xz-vec2(0.,.6))*9.-T*70.))*(.5+r.y)*1.3;
  p=mix(q,b,e);p+=swirl(p*.4)*m*1.1;p.z+=m*(1.5+2.*r.z);p.y+=m*(r.w-.3)*1.6;
 }else if(uStyle==2){ // a galaxy winds up into a sun
  k=lag(T,length(a.xy-vec2(0.,2.95))/5.4*.7+.3*r.x,.8);e=ease(k);m=sin(PI*k);vec3 c=vec3(0.,2.7,0.);
  p=mix(a,b,e)-c;p.y*=1.-m*.82;p=rotY(p,TAU_*2.*e);p.xz*=1.+m*(.4+1.5*r.y*r.y);p.y+=p.x*m*.38;p+=c;
 }else if(uStyle==3){ // it flares
  vec3 c=vec3(0.,2.7,0.);vec3 d=normalize(a-c+1e-4);k=lag(T,r.x*.5+.5*(1.-(d.y*.5+.5)),.7);e=ease(k);m=sin(PI*k);
  p=mix(a+d*(1.-pow(1.-k,3.))*(1.2+4.*r.y*r.y),b,e);p+=swirl(p*.45+3.)*m*.9;
 }else if(uStyle==4){ // the picture melts, lies on the floor, and a car stands up out of it
  float ra=sqrt(r.x)*4.7,an=r.y*TAU_;vec3 q=vec3(cos(an)*ra*1.15,.03+.05*r.z+.05*sin(ra*4.-uTime*3.),sin(an)*ra*.62+.2);
  float k1=lag(clamp(T/.52,0.,1.),.35*r.w+.65*(1.-clamp((a.y-.1)/5.7,0.,1.))*.9+.2*vn(vec3(a.x*1.6,0.,0.)),1.1);
  float k2=lag(clamp((T-.42)/.58,0.,1.),clamp(b.y/2.5,0.,1.)*.8+.2*r.z,1.2);
  vec3 f=mix(a,q,k1*k1);f.x=mix(a.x,q.x,smoothstep(.55,1.,k1));f.z=mix(a.z,q.z,smoothstep(.35,1.,k1));
  p=mix(f,b,ease(k2));p.y+=sin(PI*k2)*.35*r.x;k=max(k1*.5,k2);m=sin(PI*clamp(k1,0.,1.))*(1.-k2)+sin(PI*k2);e=ease(k2);
 }else if(uStyle==5){ // paint peels off front to back
  k=lag(T,clamp(.5-a.x/7.,0.,1.)*.8+.2*r.x,1.3);e=ease(k);m=sin(PI*k);
  p=mix(a,b,e);float an=m*(2.6+1.6*r.y);p.y+=m*(1.3+1.6*sin(an));p.z+=m*(1.2+1.8*cos(an));p.x-=m*2.2*r.z;p+=swirl(p*.5)*m*.5;
 }else if(uStyle==6){ // threads: the picture is pulled into yarn, and the yarn is woven into a sofa
  float n=26.,th=floor(r.x*n),s=r.y;float x=(s*2.-1.)*10.5;vec3 q=vec3(x+sin(uTime*.6+th)*.3,1.1+th/n*3.6+.42*sin(x*.85+th*.42+T*9.),1.4+1.25*cos(x*.7+th*.61+T*7.));
  float k1=lag(clamp(T/.5,0.,1.),.7*abs(a.x)/4.6+.3*r.z,.8),k2=lag(clamp((T-.4)/.6,0.,1.),clamp(b.x/8.+.5,0.,1.)*.85+.15*r.w,1.5);
  p=mix(mix(a,q,ease(k1)),b,ease(k2));p.y+=sin(PI*k2)*.6;vec2 yn=vec2(cos(r.w*6.283),sin(r.w*6.283))*(.05+.045*r.z);p.yz+=yn*(1.-ease(k2));m=max(sin(PI*k1),sin(PI*k2))*.8;k=k2;e=ease(k2);KC=clamp(k1*1.4-.3,0.,1.);FS=2.1;
 }else if(uStyle==7){ // and unravels
  k=lag(T,clamp(a.x/8.+.5,0.,1.)*.8+.2*r.x,1.2);e=ease(k);m=sin(PI*k);
  float th=floor(r.y*30.);p=mix(a,b,e);p.y+=m*(.8+.7*sin(p.x*1.6+th*.7+T*8.));p.z+=m*(1.3+.9*cos(p.x*1.3+th));
 }else if(uStyle==8){ // the machine: travels one axis at a time into a solid block, then cuts the block down
  vec3 g=vec3(56.,30.,54.);float i=mod(id*7919.,g.x*g.y*g.z);vec3 c=vec3(mod(i,g.x),mod(floor(i/g.x),g.y),floor(i/(g.x*g.y)));vec3 q=(c/(g-1.)-vec3(.5,0.,.5))*vec3(6.9,3.0,5.0)+vec3(0.,.12,.1);
  float t1=clamp(T/.5,0.,1.),dl=r.x*.18;vec3 f=a;f.z=mix(a.z,q.z,ease(clamp((t1-dl)/.28,0.,1.)));f.x=mix(a.x,q.x,ease(clamp((t1-.24-dl)/.28,0.,1.)));f.y=mix(a.y,q.y,ease(clamp((t1-.5-dl)/.28,0.,1.)));
  float cut=clamp((T-.5)/.5,0.,1.),k2=clamp((cut*1.9-(1.-c.y/(g.y-1.))*.75-(c.x/(g.x-1.))*.25)/.75,0.,1.);
  p=mix(f,b,ease(k2));float ch=sin(PI*k2);vec3 d=normalize(vec3(r.y-.5,.75+r.z*.6,r.w-.35));p+=d*ch*(.4+2.6*r.w*r.w);p=k2>0.?p+swirl(p*.6)*ch*.35:p;m=max(ch*.45,smoothstep(.1,.6,t1)*(1.-k2));k=k2;e=ease(k2);KC=smoothstep(.2,.9,t1);FS=2.7;
 }else if(uStyle==9){
  k=lag(T,clamp(a.y/3.,0.,1.)*-.5+.6+.3*r.x,1.);e=ease(k);m=sin(PI*k);
  p=mix(a,b,e);p.y+=m*(1.+2.*r.y);p=mix(p,vec3(p.x*(1.+.5*m),p.y,p.z+2.*m*r.z),1.);p+=swirl(p*.45+7.)*m*.8;
 }else if(uStyle==11){ // a gust takes the mark and lays it down as a website
  k=lag(T,clamp(.5-a.x/6.,0.,1.)*.55+.45*r.x,1.1);e=ease(k);m=sin(PI*k);p=mix(a,b,e);p+=swirl(p*.42+vec3(-uTime*.4,0.,r.z))*m*1.5;p.x+=m*(1.4+3.2*r.y*r.y);p.z+=m*(1.+2.4*r.w);p.y+=m*(r.z-.35)*1.8;FS=1.3;
 }else{ // the last picture lets go and becomes a sea
  k=lag(T,(1.-clamp(a.y/5.8,0.,1.))*.2+.55*(1.-clamp(a.x/9.+.5,0.,1.))+.25*r.x,1.2);m=sin(PI*k);e=k*k;
  p=vec3(mix(a.x,b.x,ease(k)),mix(a.y,b.y,e),mix(a.z,b.z,ease(k)));p.y+=smoothstep(.75,.95,k)*(1.-smoothstep(.95,1.,k))*.4*r.y;e=ease(k);
 }
 K=e;flight=clamp(m,0.,1.);
 if(r.x>.994&&uStyle<10)p=mix(p,vec3((r.y-.5)*7.,1.+r.z*4.,8.5+r.w*2.2),m*.9);
 PH=p;float h;vec3 s=shove(p,h);float loose=mix(1.,.55,step(.5,uAk*(1.-T)+uBk*T));p+=(s*(1.05+.7*r.x)+swirl(p*1.4+uTime*.4)*h*.35+vec3(0.,h*.3*r.y,0.))*loose;

 return p;
}
`.replaceAll("TAU_","6.2831853"),r_=new Nt({uniforms:Ct,vertexShader:`
${s_}
uniform float uPx,uHeat,uScr;uniform sampler2D uTexA,uTexB;uniform vec4 uCropA,uCropB;
varying vec3 vC,vN,vP;varying float vF,vH,vD;
uniform float uFa,uFb;
vec3 tex(sampler2D t,vec3 p,vec4 c){vec2 u=vec2(p.x/${Ot.w.toFixed(3)}+.5,(p.y-${Ot.y.toFixed(3)})/${Ot.h.toFixed(3)}+.5);return texture2D(t,u*c.xy+c.zw).rgb;}
void main(){
 float K,fl;vec3 p=place(K,fl);
 vec3 ca=pow(acol.rgb,vec3(2.2)),cb=pow(bcol.rgb,vec3(2.2));
 if(uAk>.5&&uAk<1.5){ca=tex(uTexA,position*12.,uCropA);ca=mix(ca,pow(ca,vec3(2.2)),uFa);}if(uBk>.5&&uBk<1.5){cb=tex(uTexB,bpos*12.,uCropB);cb=mix(cb,pow(cb,vec3(2.2)),uFb);}
 if(uAk>2.5)ca=vec3(.03,.02,.05);
 vC=mix(ca,cb,KC<0.?smoothstep(.15,.85,K):KC);
 vN=normalize(mix(anor.xyz,bnor.xyz,K)+1e-4);vF=fl;
 float id=float(gl_VertexID),rr=h11(id*3.17+1.3);
 // moving air is hot: beads glow while they fly and cool as they settle
 vH=fl*(.26+.60*rr*rr)+warmth(p)*.62*(.6+.4*rr)+uKick.x*.10*(1.-fl);
 if(uAk>2.5)vH=mix(HT,vH,smoothstep(0.,.30,uT))+warmth(p)*.5;
 if(uBk>1.5)vH=mix(vH,.40+.42*rr,K);
 float rad=mix(uRadA,uRadB,K)*(1.+FS*fl)*(1.+uKick.x*.22*rr)*mix(RS,1.,K);if(uBk>1.5)rad*=mix(1.,step(h11(id+.5),.0045),smoothstep(.25,.92,K));
 float sd=solidAt(PH);rad*=1.-smoothstep(-.03,.05,sd);vH+=smoothstep(-.42,-.02,sd)*step(.001,uSolid)*.75;
 rad*=mix(1.,smoothstep(.10,.45,warmth(p)),uScr);
 vP=p;if(uMir>.5)p.y=-p.y;
 vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=max(rad*uPx/-mv.z,0.);vD=gl_PointSize;
 if(rad<.0005)gl_Position=vec4(2.,2.,2.,1.);else if(gl_PointSize<1.4){vH*=1.;gl_PointSize=1.4;}
}`,fragmentShader:`
uniform float uMir,uSea;varying vec3 vC,vN,vP;varying float vF,vH,vD;
${bi}
float strip(vec3 r,vec3 d,float w,float l){vec3 u=normalize(cross(d,vec3(0.,1.,0.)));float a=dot(r,u),b=r.y-d.y;return smoothstep(w,w*.35,abs(a))*smoothstep(l,l*.6,abs(b))*step(0.,dot(r,d));}
void main(){
 vec2 c=gl_PointCoord*2.-1.;float r2=dot(c,c);if(r2>1.)discard;
 vec3 nv=vec3(c.x,-c.y,sqrt(1.-r2));vec3 n=normalize((vec4(nv,0.)*viewMatrix).xyz);if(uMir>.5)n.y=-n.y;
 vec3 s=normalize(mix(n,n+vN*1.2,1.-vF));vec3 V=normalize(cameraPosition-vP);if(uMir>.5)V.y=-V.y;vec3 R=reflect(-V,n);
 float key=max(dot(s,normalize(vec3(-.55,.62,.56))),0.),rimL=max(dot(s,normalize(vec3(-.8,.15,-.58))),0.),kick=max(dot(s,normalize(vec3(.86,.22,-.30))),0.);
 vec3 col=vC*(vec3(.030,.026,.048)+vec3(.95,.93,1.)*key*1.05+vec3(.36,.10,1.)*rimL*1.1+vec3(1.,.34,.05)*kick*1.0);
 float big=smoothstep(2.,5.,vD);
 col+=(strip(R,normalize(vec3(-.62,.45,.62)),.16,.7)*vec3(.9,.92,1.)*1.6+strip(R,normalize(vec3(.8,.2,-.2)),.2,.8)*vec3(1.,.4,.08)*1.2)*big*(1.-smoothstep(.1,.5,vH)*.8)*(.25+.75*pow(1.-max(dot(n,V),0.),2.));
 float h=clamp(vH,0.,1.2)*mix(1.,.76,smoothstep(7.,22.,vD));vec3 e=iron(h*(.72+.28*nv.z));col=mix(col,col*.10,smoothstep(.08,.45,h));col+=e*(.34+1.75*h*h)*smoothstep(.02,.3,h);
 if(uMir>.5)col*=exp(-vP.y*.55);col*=mix(1.,smoothstep(-3.3,1.6,vP.z)*mix(.07,1.,smoothstep(7.4,2.6,vP.z)),uSea);
 gl_FragColor=vec4(col,1.);
}`}),uc=new hn;uc.boundingSphere=new Bi(new U,1e4);var vc=new ta(uc,r_);vc.frustumCulled=!1;vc.renderOrder=4;Br.add(vc);var nh=i=>Math.round(Qt(i/12,-1,1)*32767);function mh(i){let e=new Int16Array(90112*3),t=new Int8Array(90112*4),n=new Uint8Array(90112*4);for(let s=0;s<90112;s++){let r=i(s);e[s*3]=nh(r[0]),e[s*3+1]=nh(r[1]),e[s*3+2]=nh(r[2]),t[s*4]=r[3]*127,t[s*4+1]=r[4]*127,t[s*4+2]=r[5]*127,n.set([r[6],r[7],r[8],255],s*4)}return lp(e,t,n)}var lp=(i,e,t)=>({p:new Vt(i,3,!0),n:new Vt(e,4,!0),c:new Vt(t,4,!0)});async function a_(i){let e=await fetch(`a/${i}.webp`);if(!e.ok)throw new Error(i);return(await e.arrayBuffer()).slice(4096)}async function ih(i){let e=zd(new Uint8Array(await a_(i+"-pak"))),t=new Int16Array(90112*3),n=new Int8Array(90112*4),s=new Uint8Array(90112*4).fill(255),r=new Int8Array(e.buffer,e.byteOffset,e.length);for(let a=0;a<3;a++){let o=0,l=0,c=0,u=a*90112,h=(3+a)*90112,f=(6+a)*90112,d=(9+a)*90112;for(let v=0;v<90112;v++){let M=e[u+v]|e[h+v]<<8;o+=M>>>1^-(M&1),t[v*3+a]=o<<3,l+=r[f+v],n[v*4+a]=l*4.09,c+=r[d+v],s[v*4+a]=c<<2|c>>4}}return lp(t,n,s)}function kd(i,e){let t=0,n=0;for(let s=1;s<e;s*=2){let r=1&i/2,a=1&(i^r);a||(r&&(t=s-1-t,n=s-1-n),[t,n]=[n,t]),t+=s*r,n+=s*a,i=Math.floor(i/4)}return[t,n]}var Lr=380,Ba=237;function o_(){let i=[];for(let n=0;n<512*512&&i.length<90112;n++){let[s,r]=kd(n,512);if(s<Lr&&r<Ba&&i.push(s,r),i.length>=90112*2)break}let t=[];for(let n=0;n<512*512;n++){let[s,r]=kd(n,512);s<Lr&&r<Ba&&t.push([s,r])}return mh(n=>{let[s,r]=t[n%t.length];return[((s+.5)/Lr-.5)*Ot.w,Ot.y+((r+.5)/Ba-.5)*Ot.h,Ot.z,0,0,1,255,255,255]})}var l_=()=>mh(t=>{let n=t%416,s=Math.floor(t/416),r=Math.sin(t*12.9898)*43758.5453,a=r-Math.floor(r);return[(n/416-.5)*23.6+a*.05,.52,(s/216-.5)*12.2+3,0,1,0,10,6,20]}),cp=`
uniform float uTime,uWind;uniform vec3 uKick;uniform float uPlume;
float fb(vec3 p){return vn(p)*.55+vn(p*2.03+7.)*.28+vn(p*4.1-3.)*.17;}
/* hot air drifting right, as a thermal camera sees it */
float haze(vec2 w){vec2 q=vec2(w.x*.17-uWind,w.y*.36);float a=fb(vec3(q,uTime*.05));float b=fb(vec3(q*1.7+vec2(a*1.6,a*.7),uTime*.08+4.));
 float band=exp(-pow((w.y-2.6-sin(w.x*.21+uTime*.15)*.8)/3.3,2.));float core=exp(-dot(w-vec2(.0,2.5),w-vec2(.0,2.5))*.030);
 return smoothstep(.36,.86,b)*band*(.16+.50*core*uPlume)*(1.+uKick.x*.45);}
`,up=`
/* edges are never ruler straight: warm air bends them a little, all the time */
vec2 bend(vec2 w){return vec2(vn(vec3(w.x*.45,w.y*.62,uTime*.20))-.5,vn(vec3(w.x*.50+7.,w.y*.45,uTime*.17+3.))-.5)*.15;}
/* d is the distance to the edge in texels, positive inside */
float ink(float d,float k){return smoothstep(-15.*k,13.*k,d);}
`,c_=`float gali(vec2 q){const float k=10.4/12.2;vec2 u=vec2(q.x*k/16.+.5,(q.y-1.827)*k/3.5+.5);vec2 o=max(vec2(0.),max(-u,u-1.));float far=length(o*vec2(2048.,448.));u=clamp(u,vec2(.001,.006),vec2(.999,.994));return (texture2D(uWords,vec2(u.x,1.-(1.-u.y)/7.)).r*255.-128.)/1.6/k-far;}
float there(float x){return smoothstep(.45,1.,(uIn*1.75-(x+6.2)/12.4*.62-.30)/.79)*(1.-smoothstep(.02,.16,uT));}
vec3 heatOf(vec2 q,float d){float f=vn(vec3(q.x*.55-uTime*.35,q.y*.7+uTime*.12,uTime*.16))*.65+vn(vec3(q.x*1.6-uTime*.7,q.y*1.5,uTime*.3))*.35;float T=.37+.31*smoothstep(-6.,50.,d)+(f-.42)*.80+uKick.x*.20;T=clamp(max(T,.36+.27*smoothstep(-4.,22.,d)),.36,.98);return iron(T)*(.50+.62*T);}
`,Ha=new gr().load("a/type.webp");Ha.colorSpace=Hn;Ha.generateMipmaps=!1;Ha.minFilter=Ha.magFilter=Rt;var hp=new zt(128,80,{...Nr,generateMipmaps:!0,minFilter:ti}),Yi={uTex:{value:null},uCrop:{value:new ht(1,1,0,0)},uShow:{value:0},uFilm:{value:0}},Sn={uWords:{value:Ha},uA:{value:0},uB:{value:1},uM:{value:0},uAmp:{value:1},uLift:{value:5.35},uWide:{value:16},uWind:{value:0},uPlume:{value:1},uSpill:{value:hp.texture},uRes:{value:new xe(1,1)},...Yi,uIn:Ct.uIn,uT:Ct.uT,uName:{value:0},uGl:{value:new tt(0,0,0)},...vt},nc=3,fp=[[30,0]];for(let i=0;i<=28;i++){let e=Math.PI/2*i/28;fp.push([gc+nc-Math.sin(e)*nc,nc-Math.cos(e)*nc])}fp.push([gc,40]);var u_=(i,e,t,n,s,r=0)=>{let a=new Ft(new xn(i,e));return a.position.set(t,n,s),a.rotation.x=r,a.frustumCulled=!1,a},dp=u_(160,90,0,15,gc),pp="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";dp.material=new Nt({uniforms:Sn,depthWrite:!1,extensions:{derivatives:!0},vertexShader:pp,fragmentShader:`varying vec3 vW;uniform sampler2D uWords,uSpill;uniform float uShow;uniform vec3 uGl;uniform float uA,uB,uM,uAmp,uLift,uWide,uGust;${bi}${ii}${wi}${cp}${up}
/* distance to the edge of a word, in texels, positive inside */
float word(float i,vec2 w){vec2 u=vec2(w.x/uWide+.5,(w.y-uLift)/(uWide*.21875)+.5);vec2 o=max(vec2(0.),max(-u,u-1.));float far=length(o*vec2(2048.,448.));u=clamp(u,vec2(.001,.006),vec2(.999,.994));return (texture2D(uWords,vec2(u.x,1.-(i+1.-u.y)/7.)).r*255.-128.)/1.6-far;}
void main(){
 vec2 w=vW.xy;float base=haze(w);float warm=warmth(vW);float mid=sin(3.14159*uM);
 // a gust shears the old name off to the right, breaks it up, and the next one settles out of it
 float n0=vn(vec3(w.x*.55-uWind*3.,w.y*1.1,uTime*.25)),n1=vn(vec3(w*2.1,uTime*.4)),row=vn(vec3(3.,w.y*1.5,uTime*.7));
 vec2 q=w+bend(w);q.x-=mid*(2.6*n0+1.8*row-1.2);q.y+=mid*(n1-.5)*1.6;q.x-=uGust*(row-.5)*.22;
 float t=smoothstep(.12,.88,uM+(n0-.5)*.35*mid);float d=mix(word(uA,q),word(uB,q),t)+mid*((n1-.5)*70.-6.);
 // heat inside the slabs: cold rims, hot hearts, slow clouds moving with the wind
 float f=.4,f2=.5;if(d>-170.){f=fb(vec3(q.x*.42-uWind*2.2,q.y*.75,uTime*.13));f2=vn(vec3(q.x*1.3-uWind*4.,q.y*1.9,uTime*.21+5.));}float heart=smoothstep(0.,46.,d);
 float T=.43+.27*heart+(f-.45)*.95+(f2-.5)*.30+uKick.x*.20+warm*.35+mid*.15;T=clamp(T,.36,1.05);
 float ik=ink(d+5.,1.)*uAmp;
 // what a thermal camera shows around something hot: the air next to it, dragged downwind
 float dl=mix(word(uA,q-vec2(.42+.5*n0,.05)),word(uB,q-vec2(.42+.5*n0,.05)),t);float halo=exp(min(max(d,dl),0.)*.034)*(.17+.16*f)*uAmp;
 vec3 air=iron(base+warm*.42*(.55+.45*n1)+halo*.62)*(.30+.9*base)+vec3(.0012,.0008,.0030);
 vec3 hot=iron(T*(.74+.26*smoothstep(-6.,40.,d)))*(.46+.56*T);
 vec3 c=mix(air,hot,ik);
 // a lit screen lights the wall behind it, in its own colours
 if(uShow>.01){vec2 r=vec2(vW.x/${(Ot.w*1.34).toFixed(3)}+.5,(vW.y-${Ot.y.toFixed(3)})/${(Ot.h*1.34).toFixed(3)}+.5),o=max(vec2(0.),max(-r,r-1.))*vec2(${(Ot.w*1.34).toFixed(2)},${(Ot.h*1.34).toFixed(2)});float fa=exp(-dot(o,o)*.10-length(o)*.28);c+=(textureLod(uSpill,clamp(r,.12,.88),3.6).rgb*.62+textureLod(uSpill,vec2(.5),6.).rgb*.38)*fa*(.11+.08*f)*uShow;}
 c+=uGl*(.55+.9*f)*exp(-dot(w-vec2(0.,3.),w-vec2(0.,3.))*.0085);
 c*=mix(.30,1.,smoothstep(-8.,1.5,vW.y));gl_FragColor=vec4(c,1.);}`});var mp=new _i,gh=new zt(8,8,Nr);mp.add(dp);var Wa=new Ft(new xn(22,11),new Nt({uniforms:{uWords:Sn.uWords,uIn:Ct.uIn,uT:Ct.uT,...vt},transparent:!0,depthWrite:!1,depthTest:!1,blending:Hi,blendSrc:Vi,blendDst:In,vertexShader:pp,fragmentShader:`varying vec3 vW;uniform sampler2D uWords;uniform float uIn,uT,uTime;uniform vec3 uKick;${bi}${ii}${wi}${up}${c_}
void main(){vec2 w=vW.xy;float lee=smoothstep(-1.5,6.4,w.x);vec2 q=w+bend(w);float d=gali(q);
 // downwind the edge is already going
 d-=lee*lee*max(0.,vn(vec3(w.x*1.1-uTime*.8,w.y*2.3,uTime*.3))-.45)*20.;
 float a=ink(d,1.15)*there(w.x),wm=warmth(vW);vec3 c=heatOf(q,d)+iron(.8)*wm*.18;
 float drag=max(gali(q-vec2(.5+.4*lee,.04)),d);vec3 glow=iron(.42)*exp(min(drag,0.)*.030)*.34*there(w.x);
 gl_FragColor=vec4(c*a+glow*(1.-a),a);}`}));Wa.position.set(0,2.2,.74);Wa.frustumCulled=!1;Wa.renderOrder=3;Br.add(Wa);var Ei={uWind:Sn.uWind,uPlume:Sn.uPlume,uRes:Sn.uRes,uGlow:{value:null},uMv:{value:null},uMc:{value:new xe},uHasMv:{value:0},uP0:{value:null},uP1:{value:null},uPm:{value:0},uTh:{value:null},uHasTh:{value:0},...vt},Ri=new Ft(new xn(1,1),new Nt({uniforms:Ei,transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,blending:Hi,blendSrc:Vi,blendDst:In,vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uP0,uP1,uTh,uMv,uGlow;uniform vec2 uMc,uRes;uniform float uPm,uHasTh,uHasMv;varying vec2 vU;varying vec3 vW;${bi}${ii}${wi}${Ju}${cp}
float mv(float row){vec2 q=vec2(clamp(vU.x,.004,.996),clamp(1.-vU.y,.006,.994));return texture2D(uMv,vec2((uMc.x+q.x)/4.,1.-(row+q.y)/6.)).r*255.-128.;}
void main(){
 // the edge of the change is made of the same round beads the object is built from
 float s=solidAt(vW);if(s<0.)discard;vec2 cl=vW.xy*17.;cl.x+=.5*mod(floor(cl.y),2.);vec2 id=floor(cl);float g=s*2.4-h13(vec3(id,3.))*.55;if(length(fract(cl)-.5)>g+.06)discard;
 vec2 d=vec2(0.);if(uHasMv>.5)d=vec2(mv(uMc.y*2.),-mv(uMc.y*2.+1.))*(60./127.)/vec2(1600.,900.);
 vec4 a=texture2D(uP0,vU-d*uPm),b=texture2D(uP1,vU+d*(1.-uPm));vec4 c=mix(a,b,uPm);
 // colours are stored multiplied by their own coverage: undo that before changing colour space, or every edge gets a dark outline
 vec3 col=c.a>.004?pow(clamp(c.rgb/c.a,0.,1.),vec3(2.2))*c.a*1.06:vec3(0.);
 // the hot wall behind it bleeds round the edge, as it does through a real lens
 vec2 px=1./uRes,su=gl_FragCoord.xy*px;float o=0.;for(int i=0;i<8;i++){float an=float(i)*.7854;vec2 q=vec2(cos(an),sin(an));o+=texture2D(uP0,vU-d*uPm+q*vec2(.0044,.0078)).a;}
 float rim=clamp(1.-o/8.,0.,1.);col+=texture2D(uGlow,su).rgb*(rim*1.5+.05)*c.a;
 float hz=haze(vW.xy*vec2(1.,1.15)+vec2(3.7,.8));col+=iron(hz*.85)*hz*.55*c.a*smoothstep(4.2,.2,vW.y);
 // point at it and you see it through the thermal camera
 float w=smoothstep(.12,.75,warmth(vW));if(w>.001){float t=uHasTh>.5?texture2D(uTh,vU-d*uPm).r:dot(c.rgb,vec3(.35,.5,.15));t=t*.86+.10;vec3 th=iron(t)*(.35+1.5*t*t);col=mix(col,th*c.a,w);}
 col+=iron(.55+uKick.x*.3)*uKick.x*.05*c.a;
 float edge=smoothstep(.36,.02,s);if(edge>.001){float t=uHasTh>.5?texture2D(uTh,vU-d*uPm).r:dot(c.rgb,vec3(.35,.5,.15));t=.20+t*.62+edge*.16;col=mix(col,iron(t)*(.3+1.1*t)*c.a*c.a,edge*.9);}gl_FragColor=vec4(col,c.a);}`}));Ri.frustumCulled=!1;Ri.renderOrder=3;Ri.visible=!1;Br.add(Ri);var Wn={muzigal:{img:"a/muzigal.webp",ar:2},vayuvega:{vid:"a/vayuvega.mp4",img:"a/vayuvega.webp",ar:1.6},kanti:{vid:"a/kanti.mp4",img:"a/kanti.webp",ar:1.6},noolu:{vid:"a/noolu.mp4",img:"a/noolu.webp",ar:1.6}},Hd=i=>{let e=Ot.w/Ot.h;return i>e?new ht(e/i,1,(1-e/i)/2,0):new ht(1,i/e,0,1-i/e)};for(let i in Wn){let e=Wn[i];if(e.tex=new gr().load(e.img,t=>{e.crop.copy(Hd(t.image.width/t.image.height))}),e.tex.colorSpace=Kt,e.crop=Hd(e.ar),e.still=e.tex,e.vid&&!ai){let t=document.createElement("video");Object.assign(t,{src:e.vid,muted:!0,loop:!0,playsInline:!0,preload:"none",crossOrigin:"anonymous"}),e.el=t,t.addEventListener("playing",()=>{if(e.vt||(e.vt=new na(t),e.vt.colorSpace=Kt),e.tex===e.vt)return;let n=()=>{e.vt.needsUpdate=!0,e.tex=e.vt};t.requestVideoFrameCallback?t.requestVideoFrameCallback(()=>requestAnimationFrame(n)):setTimeout(n,120)})}}var Va=new Ft(new xn(Ot.w,Ot.h),new Nt({uniforms:{...Yi,...vt},transparent:!0,depthWrite:!1,blending:Hi,blendSrc:Vi,blendDst:In,blendSrcAlpha:Ns,blendDstAlpha:In,vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uTex;uniform vec4 uCrop;uniform float uShow,uFilm;varying vec2 vU;varying vec3 vW;${bi}${ii}${wi}
void main(){vec2 cell=(floor(vU*vec2(${Lr}.,${Ba}.))+.5)/vec2(${Lr}.,${Ba}.);float m=uShow*1.5-(length(cell-.5)*.75+h13(vec3(cell*91.,1.))*.35);if(m<0.)discard;
vec3 c=texture2D(uTex,vU*uCrop.xy+uCrop.zw).rgb;c=mix(c,pow(c,vec3(2.2)),uFilm);float edge=smoothstep(.10,0.,m);c+=iron(.7)*edge*2.;vec2 h=vec2(${(Ot.w/2).toFixed(3)},${(Ot.h/2).toFixed(3)}),b=abs(vU-.5)*h*2.-h+.42;float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.42;float k=smoothstep(0.,-.16,sd);gl_FragColor=vec4(c*k,k);}`}));Va.position.set(0,Ot.y,Ot.z+.06);Va.renderOrder=5;Br.add(Va);var vh=new Ft(new hn().setAttribute("position",new Vt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)));vh.frustumCulled=!1;var gp=new _i;gp.add(vh);var h_=new Ls,f_="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",zr=(i,e)=>new Nt({vertexShader:f_,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1}),ic=zr(`uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);
 vec3 a=texture2D(t,u+px*vec2(-1.,-1.)).rgb,b=texture2D(t,u+px*vec2(1.,-1.)).rgb,d=texture2D(t,u+px*vec2(-1.,1.)).rgb,e=texture2D(t,u+px*vec2(1.,1.)).rgb,m=texture2D(t,u).rgb;
 if(first>.5){a/=1.+max(a.r,max(a.g,a.b));b/=1.+max(b.r,max(b.g,b.b));d/=1.+max(d.r,max(d.g,d.b));e/=1.+max(e.r,max(e.g,e.b));m/=1.+max(m.r,max(m.g,m.b));c=(a+b+d+e)*.125+m*.5;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.50,.80,l)*1.7;}else c=(a+b+d+e)*.125+m*.5;gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new xe},first:{value:0}}),Da=zr("uniform sampler2D t,s;uniform vec2 px;uniform float k;void main(){vec3 c=(texture2D(t,u+px*vec2(-1.,0.)).rgb+texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u+px*vec2(0.,-1.)).rgb)*2.+texture2D(t,u+px*vec2(-1.,-1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,1.)).rgb;gl_FragColor=vec4(texture2D(s,u).rgb+c/12.*k,1.);}",{t:{value:null},s:{value:null},px:{value:new xe},k:{value:1}}),Os=zr(`uniform sampler2D t,b;uniform float pz,jx;uniform float time,spl,bl,ar;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 x){x*=1.02;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=(u-.5)*vec2(1.,1./ar);float q=dot(d,d);vec2 o=d*(spl*.005+q*.003);vec2 v=.5+(u-.5)*(1.-pz)+vec2(jx,0.);vec4 mid=texture2D(t,v);float flat_=1.-mid.a;vec2 o2=o*mid.a+(u-.5)*pz*.16;vec3 c=vec3(texture2D(t,v+o2).r,mid.g,texture2D(t,v-o2).b);vec3 g=texture2D(b,v).rgb*bl;vec3 keep=c+g*.35;c+=g;c*=1.-smoothstep(.10,.55,q)*.55;
 c=mix(film(c*.80),keep,flat_);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+fract(time)*91.)-.5)*.028;gl_FragColor=vec4(c,1.);}`,{t:{value:gs.texture},b:{value:Ir[0].texture},time:{value:0},spl:{value:0},bl:{value:.95},ar:{value:1},pz:{value:0},jx:{value:0}}),sc=zr("uniform sampler2D t;uniform vec4 cr;uniform float film;void main(){vec3 c=vec3(0.);for(int i=0;i<16;i++){vec2 o=(vec2(float(i%4),float(i/4))-1.5)/4./vec2(128.,80.);c+=texture2D(t,(u+o)*cr.xy+cr.zw).rgb;}c/=16.;gl_FragColor=vec4(mix(c,pow(c,vec3(2.2)),film),1.);}",{t:{value:null},cr:{value:new ht(1,1,0,0)},film:{value:0}}),d_=zr("uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}",{t:{value:gh.texture}}),xh=new zt(8,8,{...Nr,depthBuffer:!0,samples:4}),vp=zr("uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{t:{value:xh.texture}});Object.assign(vp,{transparent:!0,blending:Hi,blendSrc:Vi,blendDst:In,blendSrcAlpha:Ns,blendDstAlpha:In});var Ar=(i,e)=>{vh.material=i,kt.setRenderTarget(e),kt.render(gp,h_)},rt=lc,p_=o_(),Ur=!1,hc=-1;rt.forEach(i=>{i.kind==="screen"&&(i.data=p_,i.rad=Ot.w/Lr*.56),i.kind==="sea"&&(i.data=l_()),i.kind==="bin"&&(i.rad=.019)});var dn=Pd(vt,Wn);Br.add(dn.root);rt.forEach(i=>{if(i.kind!=="brand")return;if(i.act){i.data=rt[rt.indexOf(i)-i.act].data,i.rad=.017;return}let e=dn.points(i.key,90112);i.data=mh(t=>{let n=e[t];return[n[0],n[1],n[2],n[3],n[4],n[5],n[6].r*255,n[6].g*255,n[6].b*255]}),i.rad=.017});var _h={drums:[-9,-6,-3,0,3,6,9],sun:[-9,-6,-3,0,3,6,9],car:[-9,-6,-3,0,3,6,9],sofa:[-9,-6,-3,0,3,6,9],machine:[-9,-6,-3,0,3,6,9]},m_=["sofa","sun","car","machine","drums"],fc=(i,e=!0)=>new Promise(t=>{new vr().setOptions({imageOrientation:"flipY",premultiplyAlpha:"premultiply"}).load(i,n=>{let s=new Gt(n);s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=e,s.minFilter=e?ti:Rt,s.needsUpdate=!0,t(s)},void 0,()=>t(null))}),dc=()=>new Promise(i=>{let e=performance.now(),t=()=>Mt||performance.now()-xc<260&&performance.now()-e<2500?setTimeout(t,90):setTimeout(i,40);t()}),Fr=i=>(i&&kt.initTexture(i),i);async function Vd(i){let e=(_h[i.src]||[0]).length;i.pl={a:[],t:null,m:null};let t=(e-1)/2,[n,s]=await Promise.all([fc(`p/${i.src}/${t}.webp`),m_.includes(i.src)?fc(`p/${i.src}/t.webp`):null]);await dc(),i.pl.a[t]=Fr(n),i.pl.t=Fr(s),i.ready=!!n}var Gd=(i,e)=>new Promise(t=>{new vr().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none"}).load(i,n=>{let s=new Gt(n);s.flipY=!1,s.colorSpace=e?Hn:Kt,s.generateMipmaps=e!=="field",s.minFilter=e==="field"?Rt:ti,s.anisotropy=4,s.needsUpdate=!0,t(s)},void 0,()=>t(null))});async function xp(i){if(i.art)return i.art;let e=dn.tex[i.key]={};return i.art=(async()=>{for(let[t,n,s]of[["build","build"],["word","word"],["names","names","plain"],...innerWidth/innerHeight<.8?[["sayT","say-t","field"],["sayW","say-w","field"]]:[["sayW","say-w","field"],["sayT","say-t","field"]]]){let r=await Gd(`b/${i.key}/${s||!oc?"":"s/"}${n}.webp`,s);await dc(),e[t]=Fr(r)}for(let t of["chips","type","photo","poster1","poster2","small"]){let n=await Gd(`b/${i.key}/${oc?"s/":""}${t}.webp`);await dc(),e[t]=Fr(n)}})()}var Wd=new Set;async function _p(i){if(Wd.has(i))return;Wd.add(i);let e=(_h[i.src]||[0]).length,t=(e-1)/2;if(!i.ready||e<2||oc||ai)return;let n=Fr(await fc(`p/${i.src}/m.webp`,!1));for(let s of Array.from({length:e},(r,a)=>a).filter(r=>r!==t).sort((r,a)=>Math.abs(r-t)-Math.abs(a-t))){let r=await fc(`p/${i.src}/${s}.webp`);await dc(),i.pl.a[s]=Fr(r)}i.pl.m=n}var g_=(async()=>{rt[0].data=await ih("gali"),F_(),rt[1].data=await ih("drums"),hc=-1;let i=rt.filter(t=>t.kind==="bin");await Vd(i[0]);let e=rt.filter(t=>t.kind==="brand"&&!t.act);(async()=>{for(let t=[...e];t.length;)t.sort((n,s)=>Math.abs(rt.indexOf(n)-qe)-Math.abs(rt.indexOf(s)-qe)),await xp(t.shift())})(),await Promise.all(i.map(Vd));for(let t of i)t.data||(t.data=await ih(t.src),hc=-1);(async()=>{for(let t=[...i];t.length;){if(t.sort((n,s)=>Math.abs(rt.indexOf(n)-qe)-Math.abs(rt.indexOf(s)-qe)),Math.abs(rt.indexOf(t[0])-qe)>1.6){await new Promise(n=>setTimeout(n,400));continue}await _p(t.shift())}})()})(),pn=new ma,bn=new xe(0,0),vs=new xe(0,0),pc=0,Qi=!1,sh=0,xc=0;addEventListener("pointermove",i=>{if(!i.clientX&&!i.clientY)return;let e=i.clientX/innerWidth*2-1,t=1-i.clientY/innerHeight*2;pc=Math.min(1,pc+Math.hypot(e-bn.x,t-bn.y)*3.2),bn.set(e,t),Qi=!0,xc=performance.now(),i.target.closest("a,button,#tour")||kr.did("point",.035)},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{Qi=!1});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>{e.pointerType!=="mouse"&&(Qi=!1)},{passive:!0});addEventListener("pointerdown",i=>{if(i.target.closest("a,button,#tour"))return;kr.did("gust"),bn.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),pn.setFromCamera(bn,Ut);let e=(.8-pn.ray.origin.z)/pn.ray.direction.z;vt.uBurst.value.copy(pn.ray.origin).addScaledVector(pn.ray.direction,e),vt.uBurst.value.y=Math.max(.2,vt.uBurst.value.y),vt.uBt.value=0});addEventListener("click",i=>{if(i.target.closest("a,button,#tour")||Mt||Xt<0)return;bn.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),pn.setFromCamera(bn,Ut);let e=dn.tap(pn.ray);e&&kr.did(e)});function v_(i){vt.uBt.value+=i,sh+=i;let e=vt.uRayO.value,t=vt.uRayD.value,n=vt.uRayS.value;for(let r=0;r<Vn;r++)n[r]*=Math.exp(-i*(r?1.5:2.2));if(sh>.08){sh=0;for(let r=Vn-1;r>0;r--)e[r].copy(e[r-1]),t[r].copy(t[r-1]),n[r]=n[r-1]}pn.setFromCamera(bn,Ut),e[0].copy(pn.ray.origin),t[0].copy(pn.ray.direction),n[0]=Qi?Math.max(n[0],Qt(pc),.42):0,pc*=Math.exp(-i*4.5);let s=vt.uBt.value<2.6?1:0;for(let r=0;r<Vn;r++)s+=n[r];vt.uHot.value=s}var Mn=new Audio;Mn.src="a/beat.mp3";Mn.preload="none";Mn.loop=!1;var lh=document.getElementById("play"),li=!1,oi=!1,qa=i=>{if(li=i,lh.setAttribute("aria-pressed",i),lh.querySelector("b").textContent=i?"Pause":"Play",document.body.classList.toggle("playing",i),i){kr.did("play"),oi=!0,Mt=null,(Mn.ended||Mn.currentTime>Zt.end-1)&&(Mn.currentTime=0);let e=Math.round(qe),t=Zt.arr[e]*Zt.bar,n=(Zt.arr[e+1]||99)*Zt.bar-1.2;(Mn.currentTime<t-.05||Mn.currentTime>n)&&(Mn.currentTime=t),Ai.k.i=Ai.s.i=0,za=Mn.currentTime,ch=performance.now(),Mn.play().catch(()=>qa(!1))}else Mn.pause(),bs=Math.max(bs,6),oi&&(oi=!1,Xn(Math.round(qe)));_c()};lh.addEventListener("click",()=>qa(!li));Mn.addEventListener("ended",()=>qa(!1));var x_=Zt.bar/4,yp=.018,qd=i=>({list:i,i:0,age:9,amp:0}),Ai={k:qd(Zt.kick.map(([i,e])=>[i+.005,e])),s:qd(Zt.snare.map(([i,e])=>[i+.03,e]))},za=0,ch=0,Ga=-1,Ji=0,uh=0;function __(i){if(!li)return;let e=Mn.currentTime,t=za+(i-ch)/1e3;ch=i,za=Math.abs(e-t)>.09?e:t+(e-t)*.06,Ga=(za+yp)/x_}function Xd(i,e,t){for(i.age+=t,i.i&&i.list[i.i-1]&&i.list[i.i-1][0]>e+.3&&(i.i=0);i.i<i.list.length&&i.list[i.i][0]<=e;){let n=e-i.list[i.i][0];n<.12&&(i.age=n,i.amp=i.list[i.i][1]),i.i++}return i.amp*Math.exp(-i.age*6.5)}function y_(i,e){__(e);let t=0,n=0;if(li){let s=za+yp;t=Xd(Ai.k,s,i),n=Xd(Ai.s,s,i)}else Ai.k.age+=i,t=Ai.k.amp*Math.exp(-Ai.k.age*6.5);vt.uKick.value.set(t,Ai.k.age,Ai.k.amp),Ji*=Math.exp(-i*7.5),uh=n}var M_={bin:1.5,brand:1.25,screen:1,sea:2.5},S_=i=>Bs(1-Math.pow(1-i,1.8),Math.pow(i,1.8),i);function b_(){let i=Zt.arr,e=0;for(;e<i.length-1&&Ga>=i[e+1]*4;)e++;if(e===i.length-1)return e;let t=e?M_[rt[e+1].kind]:3,n=Qt((Ga-(i[e+1]*4-t))/t);return e+(n>=1?1:S_(n))}var Xt=-1,zs=-9,yh=1,Zi=[-9,-9,-9,-9],yn={x:0,y:2.5,cy:2.5,w:14,h:8.3,d:13.6,px:900,short:!1};function w_(i){let e=Math.round(qe),t=rt[e],n=t.kind==="brand",s=li&&oi,r=n?e-t.act:-1;if(Xt>=0&&(qe<Xt-.985||qe>Xt+3.985||n&&r!==Xt)&&(Xt=-1,zs=-9),Xt<0&&n&&(s?Ga>=Zt.arr[e]*4:Math.abs(qe-e)<.02)&&(Xt=r,zs=0,Zi.fill(-9),Zi[t.act]=0,Ji=Math.max(Ji,.8)),!(Xt<0)){zs<0&&(zs=0),zs+=i/.5,yh=qe>=Xt+1.5?1:-1;for(let a=0;a<4;a++){let o=Math.abs(qe-Xt-a);s?Zi[a]=Ga-Zt.arr[Xt+a]*4:o>.75?Zi[a]=-9:Zi[a]>-9?Zi[a]+=i/.5:o<.5&&(Zi[a]=-.8)}}}var ka=0,qe=0,Un=1,on=1,Yd=0,Or=0,Rr=i=>new U(...i),Xi=new U,rc=new U,Zd=new U,T_=new U(0,1,0);function E_(i){if(hc===i)return;let e=rt[i].data,t=(rt[i+1]||rt[i]).data||e;if(e){hc=i;for(let[n,s]of[["position",e.p],["bpos",t.p],["anor",e.n],["bnor",t.n],["acol",e.c],["bcol",t.c]])uc.setAttribute(n,s);uc.setDrawRange(0,90112)}}var A_=rt.findIndex(i=>i.id==="kanti"),$d=i=>i.kind==="screen"?1:i.kind==="sea"?2:i.kind==="slab"?3:0;function hh(i,e){if(window.__light)return;let t=Math.min(rt.length-2,Math.floor(qe)),n=qe-t,s=rt[t],r=rt[t+1];E_(t);let a=Qt((n-.14)/.72),o=Math.min(1.6,Math.abs(Or)*1.4);vt.uTime.value=i,vt.uGust.value=o,Yd+=e*(.055+o*.35),Sn.uWind.value=Yd,Ct.uT.value=a,Ct.uIn.value=ai?1:Math.min(1,ka),Ct.uStyle.value=n_[t],Ct.uAk.value=$d(s),Ct.uBk.value=$d(r),Ct.uRadA.value=s.rad,Ct.uRadB.value=r.rad,Ct.uMkA.value.set(0,0,0,1),Ct.uMkB.value.set(0,0,0,1),Wa.visible=t===0&&a<.2;let l=D=>Wn[D].tex===Wn[D].vt?1:0;s.media&&(Ct.uFa.value=l(s.media),Ct.uTexA.value=Wn[s.media].tex,Ct.uCropA.value.copy(Wn[s.media].crop)),r.media&&(Ct.uFb.value=l(r.media),Ct.uTexB.value=Wn[r.media].tex,Ct.uCropB.value.copy(Wn[r.media].crop));let c=n<.5?s:r,u=Math.min(n,1-n),h=Un/on,f=th(s),d=th(r),v=Ti(.06,.94,n),M=Math.sin(Math.PI*v),m=D=>D===Ki.screen?Math.max(1,(h<.8?1.14:1.52)/h):D===Ki.top?Math.max(1,1.74/h):Math.max(1,Math.pow(1.45/h,h<.8&&D===Ki.obj?.96:.92)),g=s.kind==="brand"&&r.kind==="brand"?0:t%2?-1:1;Xi.lerpVectors(Rr(f.p),Rr(d.p),v),rc.lerpVectors(Rr(f.t),Rr(d.t),v);let T=Bs(m(f),m(d),v),E=vs.x*-.14;Xi.sub(rc).multiplyScalar(T*(1+(g?.1:0)*M)*(1-vt.uKick.value.x*.006)).applyAxisAngle(T_,g*M*(ai?0:.42)+E),Xi.y+=(g?M:0)*(t%3===0?1.5:-.5)+vs.y*-.22,Xi.add(rc),Xi.y=Math.max(Xi.y,.5);{let D=Ki.obj,I=Math.hypot(D.p[0]-D.t[0],D.p[1]-D.t[1],D.p[2]-D.t[2])*m(D),H=2*I*Math.tan(D.f*Math.PI/360);yn.h=H,yn.w=H*h,yn.d=I,yn.short=on<520&&h>1.3,yn.x=yn.short?-yn.w*Math.min(.18,(h-1.3)*.3):0,yn.cy=D.t[1],yn.y=D.t[1]-(h<.8?H*.1:0),yn.px=cc.height,yn.H=on}s.kind==="brand"&&Ct.uMkA.value.set(...dn.spots(s.key,yn)[s.act]),r.kind==="brand"&&Ct.uMkB.value.set(...dn.spots(r.key,yn)[r.act]);let S=Xt>=0?dn.update({key:rt[Xt].key,act:Qt(qe-Xt,0,3),sl:Zi,from:zs,back:Math.max(0,Xt-qe),on:Math.max(0,qe-Xt-3),dir:yh,ride:li&&oi,time:i,dt:e,view:yn,media:rt[Xt+4].media,look:vs,ray:pn.ray,live:Qi&&performance.now()-xc<4e3}):(dn.hide(),dn.S);if(Ut.position.copy(Xi),Ut.up.set(g*M*(ai?0:.07),1,0),Ut.lookAt(rc),Ut.fov=Bs(f.f,d.f,v)+(g?M:0)*5,h<.8)Ut.setViewOffset(Un,on,Un*.055*(1-Ti(.25,.75,Math.abs(qe-A_))),on*(.1-.03*Ti(rt.length-2,rt.length-1,qe)),Un,on);else if(on<520&&h>1.3)Ut.setViewOffset(Un,on,-Un*Math.min(.18,(h-1.3)*.3)*Ti(.2,.8,qe),0,Un,on);else{let D=I=>I.kind==="bin"&&I.id!=="none"?.034:0;Ut.setViewOffset(Un,on,0,on*Bs(D(s),D(r),v),Un,on)}Ut.updateProjectionMatrix(),Ut.updateMatrixWorld();for(let D of rt)D.ready&&(D.in=Math.min(1,(D.in||0)+(D===c?e/.8:1)));let A=c.pl,y=c.ready&&u<.2?(1-Ti(.045,.185,u))*Ti(0,1,c.in||0):0;if(vt.uSolid.value=y,Ri.visible=y>.001,Ri.visible){let D=th(c),I=_h[c.src]||[0],H=I.length<2?0:Qt((E*180/Math.PI-I[0])/(I[I.length-1]-I[0]))*(I.length-1),G=Math.floor(H),Z=Math.min(I.length-1,G+1),V=H-G,te=(I.length-1)/2;A.m||(G=Z=te,V=0),Ei.uP0.value=A.a[G],Ei.uP1.value=A.a[Z],Ei.uPm.value=V,Ei.uGlow.value=Ir[1].texture,Ei.uMv.value=A.m,Ei.uHasMv.value=A.m&&Z>G?1:0,Ei.uMc.value.set(G%4,Math.floor(G/4)),Ei.uTh.value=A.t,Ei.uHasTh.value=A.t?1:0;let W=Rr(D.p),ne=Rr(D.t),ge=W.distanceTo(ne),we=2*ge*Math.tan(D.f*Math.PI/360);Zd.copy(Xi).sub(ne).normalize(),Ri.position.copy(ne),Ri.scale.set(we*16/9,we,1),Ri.up.copy(Ut.up),Ri.lookAt(Zd.add(ne))}Va.visible=!!c.media&&u<.2;let p=Va.visible?1-Ti(.05,.185,u):0;if(Yi.uShow.value=p,Ct.uScr.value=Math.max(Ti(.6,1,p),S.show),Sn.uGl.value.copy(S.glow),c.media){let D=Wn[c.media];Yi.uTex.value=D.tex,Yi.uFilm.value=l(c.media),Yi.uCrop.value.copy(D.crop)}for(let D in Wn){let I=Wn[D];if(!I.el)continue;let H=s.media===D||r.media===D;H&&I.el.paused&&Ur&&I.el.play().catch(()=>{}),!H&&!I.el.paused&&I.el.pause()}let b=s.word===r.word;Sn.uA.value=s.word,Sn.uB.value=r.word,Sn.uM.value=b?0:Ti(.14,.9,n);let F=D=>D.kind==="slab"||D.kind==="screen"||D.kind==="brand"?0:1;Sn.uAmp.value=Bs(F(s),F(r),Ti(.1,.9,n)),Sn.uPlume.value=Bs(s.kind==="screen"||s.kind==="brand"?.6:1,r.kind==="screen"||r.kind==="brand"?.6:1,v),Sn.uWide.value=Math.min(16,2*(Xi.z-gc)*Math.tan(Ut.fov*Math.PI/360)*h*(h<.8?.86:1)),Ct.uPx.value=gs.height/Math.tan(Ut.fov*Math.PI/360),p>.01&&(sc.uniforms.t.value=Yi.uTex.value,sc.uniforms.cr.value.copy(Yi.uCrop.value),sc.uniforms.film.value=Yi.uFilm.value,Ar(sc,hp)),vc.visible=!((y>.999||p>.999||S.show>.999)&&vt.uBt.value>2.6),kt.setRenderTarget(gh),kt.render(mp,Ut),kt.setRenderTarget(gs),kt.clear(),Ar(d_,gs),kt.setRenderTarget(gs),kt.render(Br,Ut),dn.mark.visible&&(kt.setRenderTarget(xh),kt.setClearColor(0,0),kt.clear(),kt.render(dn.solo,Ut),Ar(vp,gs));for(let D=0;D<Oa;D++){let I=D?Pr[D-1]:gs;ic.uniforms.t.value=I.texture,ic.uniforms.px.value.set(1/I.width,1/I.height),ic.uniforms.first.value=D?0:1,Ar(ic,Pr[D])}let C=Pr[Oa-1];for(let D=Oa-2;D>=0;D--)Da.uniforms.t.value=C.texture,Da.uniforms.s.value=Pr[D].texture,Da.uniforms.px.value.set(1/C.width,1/C.height),Da.uniforms.k.value=.92,Ar(Da,Ir[D]),C=Ir[D];Os.uniforms.time.value=i,Os.uniforms.spl.value=Math.min(1,o*.8)+vt.uKick.value.x*.25,Os.uniforms.ar.value=h;let N=ai?0:vt.uKick.value.x;Os.uniforms.pz.value=ai?0:N*.016+Ji*.05,Os.uniforms.jx.value=ai?0:uh*.0035*Math.sin(Ai.s.age*90),Os.uniforms.spl.value+=uh*.8+Ji*.8,Ar(Os,null)}var $i=1;function Dr(){Un=innerWidth,on=innerHeight;let i=Math.min(devicePixelRatio||1,oc?1.6:1.5,Math.max(.9,Math.sqrt(175e4/(Un*on))))*$i;kt.setPixelRatio(i),kt.setSize(Un,on,!1);let e=cc.width,t=cc.height;gs.setSize(e,t),gh.setSize(e>>1,t>>1),xh.setSize(e,t),Sn.uRes.value.set(e,t);for(let n=0;n<Oa;n++){let s=2<<n;Pr[n].setSize(Math.max(1,e/s|0),Math.max(1,t/s|0)),Ir[n].setSize(Math.max(1,e/s|0),Math.max(1,t/s|0))}Ut.aspect=Un/on}var Mp=[...document.querySelectorAll(".beat")],R_=Mp.map(i=>({el:i,l:[...i.querySelectorAll(".w")],b:[...i.querySelectorAll(".say h1,.say h2,.say p")],v:-9})),Ci=[],Kd=0,Jd=-1,rh=0,Na=-60,ac=0,Qd=1,jd=0,ah=0,ep=0,tp=!0,Sp=()=>{Ci=Mp.map(i=>i.offsetTop)},np=()=>{let i=scrollY,e=0;for(;e<Ci.length-2&&i>=Ci[e+1];)e++;return Qt(e+(i-Ci[e])/(Ci[e+1]-Ci[e]),0,rt.length-1)};function bp(){R_.forEach((t,n)=>{let s=qe-n,r=Math.abs(s)<.3;if(r!==t.on&&(t.on=r,t.el.classList.toggle("on",r),r||t.el.classList.remove("live")),!r||s===t.v)return;t.v=s,t.el.classList.toggle("live",Math.abs(s)<.12);let a=t.l.length;t.l.forEach((o,l)=>{let c=l/Math.max(1,a-1),u=1-Qt((s+.28-c*.1)/.15),h=Qt((s-.1-c*.07)/.13),f=-u*u*u+h*h*h;o.style.setProperty("--x",f.toFixed(4))}),t.b.forEach(o=>{let l=o.querySelector(".w");l&&o.style.setProperty("--x",l.style.getPropertyValue("--x"))})});let i=Math.round(qe),e=rt[i].word;if(e!==Jd){Jd=e,document.querySelectorAll("nav [data-w]").forEach(s=>s.toggleAttribute("aria-current",+s.dataset.w===e));let t=document.querySelector("nav [aria-current]"),n=t&&t.parentNode;n&&n.scrollWidth>n.clientWidth&&n.scrollTo({left:t.offsetLeft-n.offsetLeft-n.clientWidth*.3,behavior:ai?"auto":"smooth"})}}var C_=i=>i.kind==="brand"?["Logo","Colours","Lettering","In use"][i.act]:i.kind==="bin"?"Business":"Website",wp=document.getElementById("back"),Tp=document.getElementById("next"),P_=document.getElementById("whereto"),ip=document.getElementById("trail"),I_=i=>i.kind==="sea"?"say hello":i.kind==="bin"?i.id[0].toUpperCase()+i.id.slice(1):i.kind==="brand"?["its logo","its colours","its lettering","all in use"][i.act]:"its website",sp=-1,rp="";function _c(){let i=oi?Math.round(qe):qn;if(i===sp)return;sp=i;let e=rt[i],t=rt[i+1];wp.disabled=!i,Tp.querySelector("b").textContent=t?"Next:":"Start again",P_.textContent=t?I_(t):"";let n=e.key||"";n!==rp&&(rp=n,ip.replaceChildren(...n?rt.map((s,r)=>[s,r]).filter(([s])=>s.key===n).map(([s,r])=>{let a=document.createElement("button");return a.type="button",a.textContent=C_(s),a.dataset.k=r,a.addEventListener("click",()=>{kr.did("trail"),Xn(r)}),a}):[]));for(let s of ip.children)s.toggleAttribute("aria-current",+s.dataset.k===i)}var Mh=i=>{Mt&&Mt.t/Mt.T<.2||(li&&qa(!1),Xn(qn+i))};wp.addEventListener("click",()=>Mh(-1));Tp.addEventListener("click",()=>{if(qn===yc&&!Mt){Xn(0);return}Mh(1),kr.did("step")});var kr=Id({to:i=>{li&&qa(!1),Xn(i)},steps:"six"}),yc=rt.length-1,Ua=.4,ap=i=>i*i*i-i*i*i*i/2,L_=i=>i<Ua?2*Ua*ap(i/Ua):1-2*(1-Ua)*ap((1-i)/(1-Ua)),Ep=0,qn=0,Mt=null,op=0,ks=0,oh=0,fh=0,Ap=0,Rp=0,Cr=!0,dh=0,Fa=0,Sh=!1,D_=i=>{let e=Math.min(yc-1,Math.floor(i));return Ci[e]+(Ci[e+1]-Ci[e])*(i-e)},mc=i=>{scrollTo({top:D_(i),behavior:"instant"}),dh=scrollY};function Xn(i){if(i=Qt(i,0,yc),i===qn&&!Mt&&Math.abs(qe-i)<.001&&Math.abs(scrollY-Ci[i])<2)return;oi=!1;let e=Math.abs(i-qe);qn=i,Fa=0,Mt={a:qe,b:i,t:0,T:ai?1:e<1.02?(rt[Math.round(qe)].act!==void 0&&rt[i].act!==void 0?820:1e3)*Math.max(.55,e):Qt(760+e*130,1050,1800),v:ai?0:Ep},_c()}function N_(i,e){let t=Math.abs(i),n=e-op,s=n>170,r=oh&&Math.sign(i)!==oh&&t>3,a=t*16/Qt(n,14,170),o=a>ks*1.7+9;(s||r)&&(ks=0);let l=s||r||o;return fh=l?t:fh+t,ks=ks?ks*.7+(s?t:a)*.3:s?t*.2:a,oh=Math.sign(i),op=e,{isNew:l,flip:r}}addEventListener("wheel",i=>{if(!Ur||i.ctrlKey||Math.abs(i.deltaX)>Math.abs(i.deltaY)||!i.deltaY)return;i.preventDefault();let e=i.timeStamp,t=i.deltaY*(i.deltaMode===1?32:i.deltaMode===2?innerHeight:1),n=Math.sign(t),{isNew:s,flip:r}=N_(t,e);if(s&&(Cr=!0),Mt){(r&&Cr||s&&Mt.t/Mt.T>.38)&&Xn(qn+n),Cr=!1;return}(Cr&&fh>3||!Cr&&e-Ap>380&&ks>Rp*.8&&Math.abs(t)>=4)&&(Cr=!1,Xn((oi?Math.round(qe):qn)+n))},{passive:!1});var Cp=0,ph=!0;addEventListener("touchstart",i=>{Cp=i.touches[0].clientY,ph=i.touches.length>1,Sh=!0},{passive:!0});addEventListener("touchmove",i=>{if(ph||Mt&&Mt.t/Mt.T<.3||!Ur)return;let e=Cp-i.touches[0].clientY;Math.abs(e)<26||(ph=!0,Xn((oi?Math.round(qe):qn)+Math.sign(e)))},{passive:!0});for(let i of["touchend","touchcancel"])addEventListener(i,()=>{Sh=!1},{passive:!0});addEventListener("keydown",i=>{if(!Ur||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.target.closest("button,a"),t=i.key,n=t==="ArrowDown"||t==="ArrowRight"||t==="PageDown"||t===" "&&!e&&!i.shiftKey?1:t==="ArrowUp"||t==="ArrowLeft"||t==="PageUp"||t===" "&&!e&&i.shiftKey?-1:0;t==="Home"||t==="End"?(i.preventDefault(),Xn(t==="Home"?0:yc)):n&&(i.preventDefault(),Mh(n))});function Pp(i){if(requestAnimationFrame(Pp),window.__hold)return;let e=i-Kd,t=Qt(e,1,50),n=t/1e3;Kd=i;let s=qe;if(y_(n,i),ka<1&&(ka=qe>.3?1:ka+n/1.6),li&&oi){let r=b_(),a=qe;qe=Math.abs(r-qe)>.7?qe+(r-qe)*(1-Math.exp(-n*14)):r,qe%1===0&&a%1!==0&&(Ji=1),qn=Math.round(qe),_c(),mc(qe)}else if(Mt){Mt.t+=t;let r=Qt(Mt.t/Mt.T);{let a=Mt.b-Mt.a,o=Qt(Mt.v*Mt.T,-2.6*Math.abs(a),2.6*Math.abs(a));qe=Math.abs(o)>.05?Mt.a+a*r*r*(3-2*r)+o*r*(1-r)*(1-r):Bs(Mt.a,Mt.b,L_(r))}r>=1&&(qe=Mt.b,Mt=null,Ji=Math.max(Ji,.45),Ap=performance.now(),Rp=ks),mc(qe)}else Math.abs(scrollY-dh)>1.5?(dh=scrollY,Fa=i):Fa&&i-Fa>170&&!Sh&&Xn(Math.round(np())),Fa&&!Mt&&(qe+=(np()-qe)*(1-Math.exp(-n*9)));if(Ep=(qe-s)/t,Or+=((qe-s)/n-Or)*(1-Math.exp(-n*9)),vs.x+=((Qi?bn.x:0)-vs.x)*(1-Math.exp(-n*11)),vs.y+=((Qi?bn.y:0)-vs.y)*(1-Math.exp(-n*11)),v_(n),w_(n),hh(i/1e3,n),bp(),jd<2&&e<400&&++Na>0&&(rh+=e,Na===(tp?12:36))){tp=!1;let r=rh/Na;rh=Na=0,ac?(r>ac*.88&&($i=Qd,jd++,Na=-240,Dr()),ac=0):$i<1&&r<17?++ah===6&&ep<2&&(ep++,ah=0,$i=1,Dr()):r>21&&$i>.5&&(ah=0,ac=r,Qd=$i,$i=Math.max(.5,$i*Qt(Math.sqrt(15/r),.55,.84)),Dr())}}var U_=()=>{Dr(),Sp(),Mt||mc(qe)};function F_(){Ur||(Ur=!0,history.scrollRestoration="manual",document.body.classList.add("ready"),Dr(),Sp(),qn=Math.max(0,rt.findIndex(i=>"#"+i.id===location.hash)),qe=qn,mc(qe),_c(),requestAnimationFrame(Pp))}addEventListener("resize",U_);document.querySelectorAll("[data-go]").forEach(i=>i.addEventListener("click",e=>{let t=rt.findIndex(n=>n.id===i.dataset.go);t<0||(e.preventDefault(),Xn(t))}));window.__shot=async(i,e=3,t,n,s=1)=>{window.__hold=!0,ka=s,await g_;for(let a of rt)a.in=1,a.kind==="bin"&&Math.abs(rt.indexOf(a)-i)<.3&&await _p(a);qe=i,Or=0;let r=window.__s===void 0?-1:rt.findIndex((a,o)=>a.act===0&&i>o-.985&&i<o+3.985);if(Xt=r,r>=0){await xp(rt[r]),zs=window.__from??9;for(let a=0;a<4;a++)Zi[a]=Math.abs(i-r-a)<.75?window.__s:-9;yh=i>=r+1.5?1:-1,window.__ride&&(li=oi=!0)}Ji=window.__punch||0,Dr(),vs.set(window.__lx||0,0),vt.uKick.value.set(n?.8:0,n?.18:9,n?1:0),Ut.updateMatrixWorld(),t?(Qi=!0,xc=performance.now(),bn.set(t[0],t[1])):Qi=!1;for(let a=0;a<(r>=0?14:1);a++)pn.setFromCamera(bn,Ut),hh(e+a*.05,.05);if(t)for(let a=0;a<6;a++)bn.set(t[0]-a*.05,t[1]-a*.01),pn.setFromCamera(bn,Ut),vt.uRayO.value[a].copy(pn.ray.origin),vt.uRayD.value[a].copy(pn.ray.direction),vt.uRayS.value[a]=1-a*.14;else vt.uRayS.value.fill(0);return t&&t[2]!==void 0?(vt.uBurst.value.set(0,2,.8),vt.uBt.value=t[2]):vt.uBt.value=9,Math.abs(i%1-.5)<.4&&(Or=.5),hh(e,.016),bp(),kt.info.render.triangles};window.__info=()=>({P:qe,step:qn,moving:!!Mt,vel:Or,quality:$i,playing:li,scene:[dn.S.act,dn.S.pick,dn.S.big,dn.S.lifted]});window.__go=Xn;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
