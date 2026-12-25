var cf=0,lu=1,uf=2;var ga=1,hf=2,yr=3,ms=0,dn=1,Pn=2,Vi=0,Mr=1,cu=2,uu=3,hu=4,Gi=5;var Ns=100,ff=101,df=102,pf=103,mf=104,Us=200,Wi=201,gf=202,vf=203,fu=204,In=205,xf=206,_f=207,yf=208,Mf=209,Sf=210,bf=211,wf=212,Tf=213,Ef=214,Ro=0,Co=1,Po=2,ir=3,Io=4,Lo=5,Do=6,No=7,du=0,Af=1,Rf=2,zn=0,pu=1,mu=2,gu=3,vu=4,xu=5,_u=6,yu=7;var Mu=300,qi=301,gs=302,va=303,xa=304,sr=1e3,pi=1001,Uo=1002,Lt=1003,ul=1004;var Su=1005;var Rt=1006,Cf=1007;var ei=1008;var Ln=1009,bu=1010,wu=1011,Sr=1012,hl=1013,ti=1014,kn=1015,Dn=1016,fl=1017,dl=1018,Fs=1020,Tu=35902,Eu=35899,Au=1021,Ru=1022,yn=1023,gi=1026,yi=1027,Cu=1028,pl=1029,vs=1030,ml=1031;var gl=1033,_a=33776,ya=33777,Ma=33778,Sa=33779,vl=35840,xl=35841,_l=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,wl=37488,Tl=37489,ba=37490,El=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Hl=36492,Vl=36494,Gl=36495,Wl=36283,ql=36284,wa=36285,Xl=36286;var Zr=2300,Fo=2301,Eo=2302,Kc=2303,Jc=2400,Qc=2401,jc=2402;var Pf=3200;var Pu=0,If=1,Hn="",Kt="srgb",Rs="srgb-linear",$r="linear",St="srgb";var Ao=7680;var Lf=519,Df=512,Nf=513,Uf=514,Iu=515,Ff=516,Of=517,Lu=518,Du=519,Bf=35044;var Nu="300 es",Bn=2e3,Kr=2001;function Np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=rr("canvas");return i.style.display="block",i}var Ah={},ar=null;function Uu(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=kf(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=kf(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mi(...i){let e=i.join(" ");e in Ah||(Ah[e]=!0,Ye(...i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vf={[Ro]:Ro,[Po]:Do,[Io]:Io,[ir]:Lo,[Co]:Co,[Do]:Po,[No]:No,[Lo]:ir},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,Oo=180/Math.PI;function br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Op(i,e){return(i%e+e)%e}function wc(i,e,t){return(1-t)*i+t*e}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||l!==h||c!==d||u!==m){let v=l*h+c*d+u*m+f*M;v<0&&(h=-h,d=-d,m=-m,M=-M,v=-v);let g=1-o;if(v<.9995){let T=Math.acos(v),E=Math.sin(T);g=Math.sin(g*T)/E,o=Math.sin(o*T)/E,l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+M*o}else{l=l*g+h*o,c=c*g+d*o,u=u*g+m*o,f=f*g+M*o;let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new U,Rh=new xi,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],M=s[0],v=s[3],g=s[6],T=s[1],E=s[4],b=s[7],P=s[2],y=s[5],p=s[8];return r[0]=a*M+o*T+l*P,r[3]=a*v+o*E+l*y,r[6]=a*g+o*b+l*p,r[1]=c*M+u*T+f*P,r[4]=c*v+u*E+f*y,r[7]=c*g+u*b+f*p,r[2]=h*M+d*T+m*P,r[5]=h*v+d*E+m*y,r[8]=h*g+d*b+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=f*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new et,Ch=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var ft=kp();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=rr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hp=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Vp=0,Rc=new U,Gt=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=Rt,a=ei,o=yn,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=br(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Mu;Gt.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],M=l[2],v=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(m+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(d+1)/2,P=(g+1)/2,y=(u+h)/4,p=(f+M)/4,S=(m+v)/4;return E>b&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=y/n,r=p/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=S/r),this.set(n,s,r,t),this}let T=Math.sqrt((v-m)*(v-m)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(v-m)/T,this.y=(f-M)/T,this.z=(h-u)/T,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lr=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var At=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,m,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,M,v)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,M,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=m,g[11]=M,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,m=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,m=c*u,M=c*f;t[0]=h+M*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,m=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,m=o*u,M=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-M*f}else if(e.order==="XZY"){let h=a*l,d=a*c,m=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Wp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ss.crossVectors(n,En),ss.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ss.crossVectors(n,En)),ss.normalize(),Ka.crossVectors(En,ss),s[0]=ss.x,s[4]=Ka.x,s[8]=En.x,s[1]=ss.y,s[5]=Ka.y,s[9]=En.y,s[2]=ss.z,s[6]=Ka.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],M=n[6],v=n[10],g=n[14],T=n[3],E=n[7],b=n[11],P=n[15],y=s[0],p=s[4],S=s[8],D=s[12],A=s[1],N=s[5],q=s[9],R=s[13],F=s[2],V=s[6],Z=s[10],H=s[14],ee=s[3],G=s[7],se=s[11],pe=s[15];return r[0]=a*y+o*A+l*F+c*ee,r[4]=a*p+o*N+l*V+c*G,r[8]=a*S+o*q+l*Z+c*se,r[12]=a*D+o*R+l*H+c*pe,r[1]=u*y+f*A+h*F+d*ee,r[5]=u*p+f*N+h*V+d*G,r[9]=u*S+f*q+h*Z+d*se,r[13]=u*D+f*R+h*H+d*pe,r[2]=m*y+M*A+v*F+g*ee,r[6]=m*p+M*N+v*V+g*G,r[10]=m*S+M*q+v*Z+g*se,r[14]=m*D+M*R+v*H+g*pe,r[3]=T*y+E*A+b*F+P*ee,r[7]=T*p+E*N+b*V+P*G,r[11]=T*S+E*q+b*Z+P*se,r[15]=T*D+E*R+b*H+P*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],M=e[7],v=e[11],g=e[15],T=l*d-c*h,E=o*d-c*f,b=o*h-l*f,P=a*d-c*u,y=a*h-l*u,p=a*f-o*u;return t*(M*T-v*E+g*b)-n*(m*T-v*P+g*y)+s*(m*E-M*P+g*p)-r*(m*b-M*y+v*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],M=e[13],v=e[14],g=e[15],T=t*o-n*a,E=t*l-s*a,b=t*c-r*a,P=n*l-s*o,y=n*c-r*o,p=s*c-r*l,S=u*M-f*m,D=u*v-h*m,A=u*g-d*m,N=f*v-h*M,q=f*g-d*M,R=h*g-d*v,F=T*R-E*q+b*N+P*A-y*D+p*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*R-l*q+c*N)*V,e[1]=(s*q-n*R-r*N)*V,e[2]=(M*p-v*y+g*P)*V,e[3]=(h*y-f*p-d*P)*V,e[4]=(l*A-a*R-c*D)*V,e[5]=(t*R-s*A+r*D)*V,e[6]=(v*b-m*p-g*E)*V,e[7]=(u*p-h*b+d*E)*V,e[8]=(a*q-o*A+c*S)*V,e[9]=(n*A-t*q-r*S)*V,e[10]=(m*y-M*b+g*T)*V,e[11]=(f*b-u*y-d*T)*V,e[12]=(o*D-a*N-l*S)*V,e[13]=(t*N-n*D+s*S)*V,e[14]=(M*E-m*P-v*T)*V,e[15]=(u*P-f*E+h*T)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,M=a*u,v=a*f,g=o*f,T=l*c,E=l*u,b=l*f,P=n.x,y=n.y,p=n.z;return s[0]=(1-(M+g))*P,s[1]=(d+b)*P,s[2]=(m-E)*P,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(h+g))*y,s[6]=(v+T)*y,s[7]=0,s[8]=(m+E)*p,s[9]=(v-T)*p,s[10]=(1-(h+M))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,u=1/o,f=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Kr)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Bn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Kr)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new U,Zn=new At,Gp=new U(0,0,0),Wp=new U(1,1,1),ss=new U,Ka=new U,En=new U,Ih=new At,Lh=new xi,cs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qp=0,Dh=new U,Ws=new xi,Di=new At,Ja=new U,Hr=new U,Xp=new U,Yp=new xi,Nh=new U(1,0,0),Uh=new U(0,1,0),Fh=new U(0,0,1),Oh={type:"added"},Zp={type:"removed"},qs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0,jn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new cs,n=new xi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new et}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Hr,Ja,this.up):Di.lookAt(Ja,Hr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Di),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),qs.child=e,this.dispatchEvent(qs),qs.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,Xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=e}};jn.DEFAULT_UP=new U(0,1,0);var Bi=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let v=t.getJointPose(M,n),g=this._getHandJoint(c,M);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Op(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lc(a,r,e+1/3),this.g=Lc(a,r,e),this.b=Lc(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return ft.workingToColorSpace(on.copy(this),e),Math.round(ut(on.r*255,0,255))*65536+Math.round(ut(on.g*255,0,255))*256+Math.round(ut(on.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Kt){ft.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Ms),$n.s===0&&($n.h=Ms.h),Ms.s===0&&(Ms.h=$n.h);let n=wc($n.h,Ms.h,t),s=wc($n.s,Ms.s,t),r=wc($n.l,Ms.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new tt;tt.NAMES=Gf;var _i=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new U,Ni=new U,Dc=new U,Ui=new U,Xs=new U,Ys=new U,Bh=new U,Nc=new U,Uc=new U,Fc=new U,Oc=new ht,Bc=new ht,zc=new ht,Qr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),Ni.subVectors(n,t),Dc.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Ni),l=Kn.dot(Dc),c=Ni.dot(Ni),u=Ni.dot(Dc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(zc,r.z),a}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),Ni.subVectors(e,t),Kn.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Kn.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),Ys.subVectors(r,n),Nc.subVectors(e,n);let l=Xs.dot(Nc),c=Ys.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Uc.subVectors(e,s);let u=Xs.dot(Uc),f=Ys.dot(Uc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Xs,a);Fc.subVectors(e,r);let d=Xs.dot(Fc),m=Ys.dot(Fc);if(m>=0&&d<=m)return t.copy(r);let M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ys,o);let v=u*m-d*f;if(v<=0&&f-u>=0&&d-m>=0)return Bh.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector(Bh,o);let g=1/(v+M+h);return a=M*g,o=h*g,t.copy(n).addScaledVector(Xs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},us=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),ja.subVectors(this.max,Vr),Zs.subVectors(e.a,Vr),$s.subVectors(e.b,Vr),Ks.subVectors(e.c,Vr),!kc(Kp,Zs,$s,Ks,ja)))return!1;rs.subVectors($s,Zs),as.subVectors(Ks,$s),Ss.subVectors(Zs,Ks);let t=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ss.z,Ss.y,rs.z,0,-rs.x,as.z,0,-as.x,Ss.z,0,-Ss.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ss.y,Ss.x,0];return kc(t,Zs,$s,Ks,ja)?(eo.crossVectors(rs,as),t=[eo.x,eo.y,eo.z],kc(t,Zs,$s,Ks,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new U,new U,new U,new U,new U,new U,new U,new U],Jn=new U,Qa=new us,Zs=new U,$s=new U,Ks=new U,rs=new U,as=new U,Ss=new U,Vr=new U,ja=new U,eo=new U,ws=new U,Kp=[1,0,0,0,1,0,0,0,1];function kc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),u=n.dot(ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Bt=new U,to=new me,Jp=0,Vt=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zp(e,this.array)}};var jr=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xn=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qp=new us,Gr=new U,Hc=new U,ki=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Hc)),this.expandByPoint(Gr.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,On=new At,Vc=new jn,Js=new U,An=new us,Wr=new us,fi=new U,no=new U,io=new U,fn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Np(e)?ea:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,An.min),io.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(An.min,Wr.min),io.addVectors(An.max,Wr.max),An.expandByPoint(no),An.expandByPoint(io)):(An.expandByPoint(Wr.min),An.expandByPoint(Wr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)fi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fi.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),fi.add(Js)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;let u=new U,f=new U,h=new U,d=new me,m=new me,M=new me,v=new U,g=new U;function T(D,A,N){c[D]=c[A]=c[N]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,N),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,A),M.fromBufferAttribute(r,N),f.sub(u),h.sub(u),m.sub(d),M.sub(d);let q=1/(m.x*M.y-M.x*m.y);isFinite(q)&&(v.copy(f).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(q),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(q),o[D].add(v),o[A].add(v),o[N].add(v),l[D].add(g),l[A].add(g),l[N].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,A=E.length;D<A;++D){let N=E[D],q=N.start,R=N.count;for(let F=q,V=Math.min(e.count,q+R);F<V;F+=3)T(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new U,P=new U,y=new U,p=new U;function S(D){y.fromBufferAttribute(s,D),p.copy(y);let A=o[D];b.copy(A),b.sub(y.multiplyScalar(y.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),P.crossVectors(p,A);let q=P.dot(l[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,q)}for(let D=0,A=n.count;D<A;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,f=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),M=e.getX(h+1),v=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,v),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fi.fromBufferAttribute(e,t),fi.normalize(),e.setXYZ(t,fi.x,fi.y,fi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,m=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)h[m++]=c[d++]}return new Vt(h,u,f)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new U,e0=new U,t0=new et,Qn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n0=0,hs=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Mr,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=In,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new U,Wc=new U,so=new U,ro=new U,hr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),o=ro.dot(this.direction),l=-ro.dot(so),c=ro.lengthSq(),u=Math.abs(1-a*a),f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){let M=1/u;f*=M,h*=M,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wc).addScaledVector(so,h),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,M=t.y-a.y,v=t.z-a.z,g=n.x-a.x,T=n.y-a.y,E=n.z-a.z,b=Math.abs(l),P=Math.abs(c),y=Math.abs(u),p,S,D,A,N,q,R,F,V,Z,H,ee;if(b>=P&&b>=y?(D=l,q=f,V=m,ee=g,l>=0?(p=c,S=u,A=h,N=d,R=M,F=v,Z=T,H=E):(p=u,S=c,A=d,N=h,R=v,F=M,Z=E,H=T)):P>=y?(D=c,q=h,V=M,ee=T,c>=0?(p=u,S=l,A=d,N=f,R=v,F=m,Z=E,H=g):(p=l,S=u,A=f,N=d,R=m,F=v,Z=g,H=E)):(D=u,q=d,V=v,ee=E,u>=0?(p=l,S=c,A=f,N=h,R=m,F=M,Z=g,H=T):(p=c,S=l,A=h,N=f,R=M,F=m,Z=T,H=g)),D===0)return null;let G=p/D,se=S/D,pe=1/D,Te=A-G*q,ae=N-se*q,O=R-G*V,X=F-se*V,ne=Z-G*ee,j=H-se*ee,ie=ne*X-j*O,we=Te*j-ae*ne,ze=O*ae-X*Te;if(s){if(ie<0||we<0||ze<0)return null}else if((ie<0||we<0||ze<0)&&(ie>0||we>0||ze>0))return null;let Ce=ie+we+ze;if(Ce===0)return null;let De=pe*(ie*q+we*V+ze*ee);return(Ce>0?De<0:De>0)?null:this.at(De/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ko=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zh=new At,Ts=new hr,ao=new ki,kh=new U,oo=new U,lo=new U,co=new U,Hh=new U,Vh=new U,Gh=new U,uo=new me,ho=new me,fo=new me,qc=new ht,po=new ht,Wh=new U,mo=new U,Ft=class extends jn{constructor(e=new fn,t=new ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){po.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(qc.fromBufferAttribute(a[c],t),o?po.addScaledVector(qc,f):po.addScaledVector(qc.sub(n),f))}n.add(po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(ao.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ao,kh)===null||Ts.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(zh.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){let v=h[m],g=a[v.materialIndex],T=Math.max(v.start,d.start),E=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let b=T,P=E;b<P;b+=3){let y=o.getX(b),p=o.getX(b+1),S=o.getX(b+2);s=go(this,g,e,n,c,u,f,y,p,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let v=m,g=M;v<g;v+=3){let T=o.getX(v),E=o.getX(v+1),b=o.getX(v+2);s=go(this,a,e,n,c,u,f,T,E,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){let v=h[m],g=a[v.materialIndex],T=Math.max(v.start,d.start),E=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let b=T,P=E;b<P;b+=3){let y=b,p=b+1,S=b+2;s=go(this,g,e,n,c,u,f,y,p,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let v=m,g=M;v<g;v+=3){let T=v,E=v+1,b=v+2;s=go(this,a,e,n,c,u,f,T,E,b),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function i0(i,e,t,n,s,r,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,oo),i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",c,co);let u=i0(i,e,t,n,oo,lo,co,Wh);if(u){let f=new U;Qr.getBarycoord(Wh,oo,lo,co,f),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",c,fo),u.uv=new me().addScaledVector(uo,f.x).addScaledVector(ho,f.y).addScaledVector(fo,f.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",c,fo),u.uv1=new me().addScaledVector(uo,f.x).addScaledVector(ho,f.y).addScaledVector(fo,f.z)),a&&(i.getVertexAttribute("normal",o,Hh),i.getVertexAttribute("normal",l,Vh),i.getVertexAttribute("normal",c,Gh),u.normal=new U().addScaledVector(Hh,f.x).addScaledVector(Vh,f.y).addScaledVector(Gh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Qr.getNormal(oo,lo,co,h.normal),u.face=h,u.barycoord=f}return u}var fr=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,u=Lt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new ki,s0=new me(.5,.5),vo=new U,Cs=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],M=r[9],v=r[10],g=r[11],T=r[12],E=r[13],b=r[14],P=r[15];if(s[0].setComponents(c-a,d-u,g-m,P-T).normalize(),s[1].setComponents(c+a,d+u,g+m,P+T).normalize(),s[2].setComponents(c+o,d+f,g+M,P+E).normalize(),s[3].setComponents(c-o,d-f,g-M,P-E).normalize(),n)s[4].setComponents(l,h,v,b).normalize(),s[5].setComponents(c-l,d-h,g-v,P-b).normalize();else if(s[4].setComponents(c-l,d-h,g-v,P-b).normalize(),t===Bn)s[5].setComponents(c+l,d+h,g+v,P+b).normalize();else if(t===Kr)s[5].setComponents(l,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=s0.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new At,Ho=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vo=class extends hs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xh=new At,eu=new hr,xo=new ki,_o=new U,ta=class extends jn{constructor(e=new fn,t=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,e.ray.intersectsSphere(xo)===!1)return;Xh.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Xh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,M=d;m<M;m++){let v=c.getX(m);_o.fromBufferAttribute(f,v),Yh(_o,v,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,M=d;m<M;m++)_o.fromBufferAttribute(f,m),Yh(_o,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(i,e,t,n,s,r,a){let o=eu.distanceSqToPoint(i);if(o<t){let l=new U;eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends Gt{constructor(e,t,n,s,r=Rt,a=Rt,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ia=class extends Gt{constructor(e=[],t=qi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Hi=class extends Gt{constructor(e,t,n=ti,s,r,a,o=Lt,l=Lt,c,u=gi,f=1){if(u!==gi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends Hi{constructor(e,t=ti,n=qi,s,r,a=Lt,o=Lt,l,c=gi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dr=class i extends fn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xn(c,3)),this.setAttribute("normal",new xn(u,3)),this.setAttribute("uv",new xn(f,2));function m(M,v,g,T,E,b,P,y,p,S,D){let A=b/p,N=P/S,q=b/2,R=P/2,F=y/2,V=p+1,Z=S+1,H=0,ee=0,G=new U;for(let se=0;se<Z;se++){let pe=se*N-R;for(let Te=0;Te<V;Te++){let ae=Te*A-q;G[M]=ae*T,G[v]=pe*E,G[g]=F,c.push(G.x,G.y,G.z),G[M]=0,G[v]=0,G[g]=y>0?1:-1,u.push(G.x,G.y,G.z),f.push(Te/p),f.push(1-se/S),H+=1}}for(let se=0;se<S;se++)for(let pe=0;pe<p;pe++){let Te=h+pe+V*se,ae=h+pe+V*(se+1),O=h+(pe+1)+V*(se+1),X=h+(pe+1)+V*se;l.push(Te,ae,X),l.push(ae,O,X),ee+=6}o.addGroup(d,ee,D),d+=ee,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new At;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends pr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Zh=new U,$h=new U,Xc=new Ou,Yc=new Ou,Zc=new Ou,Wo=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:($h.subVectors(s[0],s[1]).add(s[0]),c=$h);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(u),d);M<1e-4&&(M=1),m<1e-4&&(m=M),v<1e-4&&(v=M),Xc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,M,v),Yc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,M,v),Zc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,M,v)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Yc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Zc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Xc.calc(l),Yc.calc(l),Zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function r0(i,e){let t=1-i;return t*t*e}function a0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function Xr(i,e,t,n){return r0(i,e)+a0(i,t)+o0(i,n)}function l0(i,e){let t=1-i;return t*t*t*e}function c0(i,e){let t=1-i;return 3*t*t*i*e}function u0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function Yr(i,e,t,n,s){return l0(i,e)+c0(i,t)+u0(i,n)+h0(i,s)}var aa=class extends Rn{constructor(e=new me,t=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Rn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(e,s.x,r.x,a.x,o.x),Yr(e,s.y,r.y,a.y,o.y),Yr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Rn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Rn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Rn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Rn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(e,s.x,r.x,a.x),Xr(e,s.y,r.y,a.y),Xr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Kh(o,l.x,c.x,u.x,f.x),Kh(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Wo,CubicBezierCurve:aa,CubicBezierCurve3:qo,EllipseCurve:pr,LineCurve:oa,LineCurve3:Xo,QuadraticBezierCurve:la,QuadraticBezierCurve3:Yo,SplineCurve:ca}),Zo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new tu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new me(e,t),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new me(e,t),new me(n,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new pr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mr=class extends Ps{constructor(e){super(e),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function f0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Wf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=v0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return ua(r,a,t,o,l,c,0),a}function Wf(i,e,t,n,s){let r;if(s===R0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Jh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Jh(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(fa(r),r=r.next),r}function Is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gr(t,t.next)||It(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&S0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?p0(i,n,s,r):d0(i)){e.push(l.i,i.i,c.i),fa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=m0(Is(i),e),ua(i,e,t,n,s,r,2)):a===2&&g0(i,e,t,n,s,r):ua(Is(i),e,t,n,s,r,1);break}}}function d0(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&qr(s,o,r,l,a,c,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function p0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),M=Math.max(o,l,c),v=Math.max(u,f,h),g=nu(d,m,e,t,n),T=nu(M,v,e,t,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=g&&b&&b.z<=T;){if(E.x>=d&&E.x<=M&&E.y>=m&&E.y<=v&&E!==s&&E!==a&&qr(o,u,l,f,c,h,E.x,E.y)&&It(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=d&&b.x<=M&&b.y>=m&&b.y<=v&&b!==s&&b!==a&&qr(o,u,l,f,c,h,b.x,b.y)&&It(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=M&&E.y>=m&&E.y<=v&&E!==s&&E!==a&&qr(o,u,l,f,c,h,E.x,E.y)&&It(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=T;){if(b.x>=d&&b.x<=M&&b.y>=m&&b.y<=v&&b!==s&&b!==a&&qr(o,u,l,f,c,h,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function m0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gr(n,s)&&Xf(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return Is(t)}function g0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T0(a,o)){let l=Yf(a,o);a=Is(a,a.next),l=Is(l,l.next),ua(a,e,t,n,s,r,0),ua(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function v0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(w0(c))}s.sort(x0);for(let r=0;r<s.length;r++)t=_0(s[r],t);return t}function x0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function _0(i,e){let t=y0(i,e);if(!t)return e;let n=Yf(t,i);return Is(n,n.next),Is(t,t.next)}function y0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&M0(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function M0(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function S0(i,e,t,n){let s=i;do s.z===0&&(s.z=nu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function nu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function w0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&qf(i,e,t,n,s,r,a,o)}function T0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!E0(i,e)&&(ha(i,e)&&ha(e,i)&&A0(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||gr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Xf(i,e,t,n){let s=Mo(It(i,e,t)),r=Mo(It(i,e,n)),a=Mo(It(t,n,i)),o=Mo(It(t,n,e));return!!(s!==r&&a!==o||s===0&&yo(i,t,e)||r===0&&yo(i,n,e)||a===0&&yo(t,i,n)||o===0&&yo(t,e,n))}function yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Mo(i){return i>0?1:i<0?-1:0}function E0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function A0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yf(i,e){let t=iu(i.i,i.x,i.y),n=iu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jh(i,e,t,n){let s=iu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function iu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var su=class{static triangulate(e,t,n=2){return f0(e,t,n)}},As=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qh(e),jh(n,e);let a=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,jh(n,t[l]);let o=su.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var da=class i extends fn{constructor(e=new mr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xn(s,3)),this.setAttribute("uv",new xn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:C0,E,b=!1,P,y,p,S;if(g){E=g.getSpacedPoints(u),b=!0,h=!1;let J=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,J),y=new U,p=new U,S=new U}h||(v=0,d=0,m=0,M=0);let D=o.extractPoints(c),A=D.shape,N=D.holes;!As.isClockWise(A)&&(A=A.reverse());for(let J=0,ue=N.length;J<ue;J++){let ce=N[J];As.isClockWise(ce)&&(N[J]=ce.reverse())}function R(J){let ce=10000000000000001e-36,Re=J[0];for(let re=1;re<=J.length;re++){let Ie=re%J.length,be=J[Ie],Ze=be.x-Re.x,Qe=be.y-Re.y,He=Ze*Ze+Qe*Qe,I=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Re.x),Math.abs(Re.y)),ot=ce*I*I;if(He<=ot){J.splice(Ie,1),re--;continue}Re=be}}R(A),N.forEach(R);let F=N.length,V=A;for(let J=0;J<F;J++){let ue=N[J];A=A.concat(ue)}function Z(J,ue,ce){return ue||Xe("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ue,ce)}let H=A.length;function ee(J,ue,ce){let Re,re,Ie,be=J.x-ue.x,Ze=J.y-ue.y,Qe=ce.x-J.x,He=ce.y-J.y,I=be*be+Ze*Ze,ot=be*He-Ze*Qe;if(Math.abs(ot)>Number.EPSILON){let $e=Math.sqrt(I),pt=Math.sqrt(Qe*Qe+He*He),he=ue.x-Ze/$e,gt=ue.y+be/$e,Ve=ce.x-He/pt,We=ce.y+Qe/pt,w=((Ve-he)*He-(We-gt)*Qe)/(be*He-Ze*Qe);Re=he+be*w-J.x,re=gt+Ze*w-J.y;let x=Re*Re+re*re;if(x<=2)return new me(Re,re);Ie=Math.sqrt(x/2)}else{let $e=!1;be>Number.EPSILON?Qe>Number.EPSILON&&($e=!0):be<-Number.EPSILON?Qe<-Number.EPSILON&&($e=!0):Math.sign(Ze)===Math.sign(He)&&($e=!0),$e?(Re=-Ze,re=be,Ie=Math.sqrt(I)):(Re=be,re=Ze,Ie=Math.sqrt(I/2))}return new me(Re/Ie,re/Ie)}let G=[];for(let J=0,ue=V.length,ce=ue-1,Re=J+1;J<ue;J++,ce++,Re++)ce===ue&&(ce=0),Re===ue&&(Re=0),G[J]=ee(V[J],V[ce],V[Re]);let se=[],pe,Te=G.concat();for(let J=0,ue=F;J<ue;J++){let ce=N[J];pe=[];for(let Re=0,re=ce.length,Ie=re-1,be=Re+1;Re<re;Re++,Ie++,be++)Ie===re&&(Ie=0),be===re&&(be=0),pe[Re]=ee(ce[Re],ce[Ie],ce[be]);se.push(pe),Te=Te.concat(pe)}let ae;if(v===0)ae=As.triangulateShape(V,N);else{let J=[],ue=[];for(let ce=0;ce<v;ce++){let Re=ce/v,re=d*Math.cos(Re*Math.PI/2),Ie=m*Math.sin(Re*Math.PI/2)+M;for(let be=0,Ze=V.length;be<Ze;be++){let Qe=Z(V[be],G[be],Ie);we(Qe.x,Qe.y,-re),Re===0&&J.push(Qe)}for(let be=0,Ze=F;be<Ze;be++){let Qe=N[be];pe=se[be];let He=[];for(let I=0,ot=Qe.length;I<ot;I++){let $e=Z(Qe[I],pe[I],Ie);we($e.x,$e.y,-re),Re===0&&He.push($e)}Re===0&&ue.push(He)}}ae=As.triangulateShape(J,ue)}let O=ae.length,X=m+M;for(let J=0;J<H;J++){let ue=h?Z(A[J],Te[J],X):A[J];b?(p.copy(P.normals[0]).multiplyScalar(ue.x),y.copy(P.binormals[0]).multiplyScalar(ue.y),S.copy(E[0]).add(p).add(y),we(S.x,S.y,S.z)):we(ue.x,ue.y,0)}for(let J=1;J<=u;J++)for(let ue=0;ue<H;ue++){let ce=h?Z(A[ue],Te[ue],X):A[ue];b?(p.copy(P.normals[J]).multiplyScalar(ce.x),y.copy(P.binormals[J]).multiplyScalar(ce.y),S.copy(E[J]).add(p).add(y),we(S.x,S.y,S.z)):we(ce.x,ce.y,f/u*J)}for(let J=v-1;J>=0;J--){let ue=J/v,ce=d*Math.cos(ue*Math.PI/2),Re=m*Math.sin(ue*Math.PI/2)+M;for(let re=0,Ie=V.length;re<Ie;re++){let be=Z(V[re],G[re],Re);we(be.x,be.y,f+ce)}for(let re=0,Ie=N.length;re<Ie;re++){let be=N[re];pe=se[re];for(let Ze=0,Qe=be.length;Ze<Qe;Ze++){let He=Z(be[Ze],pe[Ze],Re);b?we(He.x,He.y+E[u-1].y,E[u-1].x+ce):we(He.x,He.y,f+ce)}}}ne(),j();function ne(){let J=s.length/3;if(h){let ue=0,ce=H*ue;for(let Re=0;Re<O;Re++){let re=ae[Re];ze(re[2]+ce,re[1]+ce,re[0]+ce)}ue=u+v*2,ce=H*ue;for(let Re=0;Re<O;Re++){let re=ae[Re];ze(re[0]+ce,re[1]+ce,re[2]+ce)}}else{for(let ue=0;ue<O;ue++){let ce=ae[ue];ze(ce[2],ce[1],ce[0])}for(let ue=0;ue<O;ue++){let ce=ae[ue];ze(ce[0]+H*u,ce[1]+H*u,ce[2]+H*u)}}n.addGroup(J,s.length/3-J,0)}function j(){let J=s.length/3,ue=0;ie(V,ue),ue+=V.length;for(let ce=0,Re=N.length;ce<Re;ce++){let re=N[ce];ie(re,ue),ue+=re.length}n.addGroup(J,s.length/3-J,1)}function ie(J,ue){let ce=J.length;for(;--ce>=0;){let Re=ce,re=ce-1;re<0&&(re=J.length-1);for(let Ie=0,be=u+v*2;Ie<be;Ie++){let Ze=H*Ie,Qe=H*(Ie+1),He=ue+Re+Ze,I=ue+re+Ze,ot=ue+re+Qe,$e=ue+Re+Qe;Ce(He,I,ot,$e)}}}function we(J,ue,ce){l.push(J),l.push(ue),l.push(ce)}function ze(J,ue,ce){De(J),De(ue),De(ce);let Re=s.length/3,re=T.generateTopUV(n,s,Re-3,Re-2,Re-1);Pe(re[0]),Pe(re[1]),Pe(re[2])}function Ce(J,ue,ce,Re){De(J),De(ue),De(Re),De(ue),De(ce),De(Re);let re=s.length/3,Ie=T.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Pe(Ie[0]),Pe(Ie[1]),Pe(Ie[3]),Pe(Ie[1]),Pe(Ie[2]),Pe(Ie[3])}function De(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function Pe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new tu[s.type]().fromJSON(s)),new i(n,e.options)}},C0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],M=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-f),new me(h,1-m),new me(M,1-g)]:[new me(o,1-l),new me(u,1-f),new me(d,1-m),new me(v,1-g)]}};function P0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _n=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],M=[],v=[];for(let g=0;g<u;g++){let T=g*h-a;for(let E=0;E<c;E++){let b=E*f-r;m.push(b,-T,0),M.push(0,0,1),v.push(E/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let T=0;T<o;T++){let E=T+c*g,b=T+c*(g+1),P=T+1+c*(g+1),y=T+1+c*g;d.push(E,b,y),d.push(b,P,y)}this.setIndex(d),this.setAttribute("position",new xn(m,3)),this.setAttribute("normal",new xn(M,3)),this.setAttribute("uv",new xn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ef(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Zf={clone:Os,merge:ln},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ko=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case jc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case jc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),M=m*m,v=M*m,g=-h*v+2*h*M-h*m,T=(1+h)*v+(-1.5-2*h)*M+(-.5+h)*m+1,E=(-1-d)*v+(1.5+d)*M+.5*m,b=d*v-d*M;for(let P=0;P!==o;++P)r[P]=g*a[u+P]+T*a[c+P]+E*a[l+P]+b*a[f+P];return r}},jo=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},el=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(n-t)/(s-t),M=1-m;for(let v=0;v!==o;++v)r[v]=a[c+v]*M+a[l+v]*m;return r}let h=o*2,d=e-1;for(let m=0;m!==o;++m){let M=a[c+m],v=a[l+m],g=d*h+m*2,T=f[g],E=f[g+1],b=e*h+m*2,P=u[b],y=u[b+1],p=U0(n,t,T,P,s);r[m]=$f(p,M,E,y,v)}return r}};function $f(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function N0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function U0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=$f(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=N0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),So(e.settings)&&(n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case Fo:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;So(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;So(this.settings)&&(nf(this.settings.inTangents,e),nf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Fp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let m=0;m!==n;++m){let M=t[f+m];if(M!==t[h+m]||M!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Fo;var ds=class extends Cn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Zr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="number";var sl=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)xi.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Cn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Zr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="vector";var ls={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(sf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function sf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new al,Ls=class{constructor(e){this.manager=e!==void 0?e:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,ol=class extends Ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ls.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=js.get(a);f===void 0&&(f=[],js.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=rr("img");function l(){u(),t&&t(this);let f=js.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}js.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),ls.remove(`image:${e}`);let h=js.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onError&&m.onError(f)}js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ls.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vr=class extends Ls{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new ol(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var bo=new U,wo=new xi,di=new U,Ds=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,wo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bo,wo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new U,rf=new me,af=new me,hn=class extends Ds{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,t){return this.getViewBounds(e,rf,af),t.subVectors(af,rf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ll=class extends Ds{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $c=new WeakMap,xr=class extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ls.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{$c.has(a)===!0?(s&&s($c.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),$c.set(l,c),ls.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ls.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=-90,tr=1,_r=class extends jn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new hn(er,tr,e,t);r.layers=this.layers,this.add(r);let a=new hn(er,tr,e,t);a.layers=this.layers,this.add(a);let o=new hn(er,tr,e,t);o.layers=this.layers,this.add(o);let l=new hn(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new hn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},cl=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",F0=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",O0="[^"+zu.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",ku),z0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),V0=new RegExp("^"+B0+z0+k0+H0+"$"),G0=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],ru=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(t.objectIndex)||To.includes(s)||To.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ru;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var of=new At,ma=class{constructor(e,t,n=0,s=1/0){this.ray=new hr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(lf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)au(e[s],this,n,t);return n.sort(lf),n}};function lf(i,e){return i.distance-e.distance}function au(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)au(r[a],e,t,!0)}}var ou=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hu(i,e,t,n){let s=W0(n);switch(t){case Au:return i*e;case Cu:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Ru:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case Sl:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case ba:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(i){switch(i){case Ln:case bu:return{byteLength:1,components:1};case Sr:case wu:case Dn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case ti:case hl:case kn:return{byteLength:4,components:1};case Tu:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function X0(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let m=1;m<h.length;m++){let M=h[d],v=h[m];v.start<=M.start+M.count+1?M.count=Math.max(M.count,v.start+v.count-M.start):(++d,h[d]=v)}h.length=d+1;for(let m=0,M=h.length;m<M;m++){let v=h[m];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ANISOTROPY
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Wm=`uniform sampler2D dfgLUT;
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
}`,qm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,_v=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:$0,alphamap_pars_fragment:K0,alphatest_fragment:J0,alphatest_pars_fragment:Q0,aomap_fragment:j0,aomap_pars_fragment:em,batching_pars_vertex:tm,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:am,bumpmap_pars_fragment:om,clipping_planes_fragment:lm,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:um,clipping_planes_vertex:hm,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,defaultnormal_vertex:vm,displacementmap_pars_vertex:xm,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Tm,envmap_pars_fragment:Em,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Rm,fog_vertex:Cm,fog_pars_vertex:Pm,fog_fragment:Im,fog_pars_fragment:Lm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Wm,lights_fragment_begin:qm,lights_fragment_maps:Xm,lights_fragment_end:Ym,lightprobes_pars_fragment:Zm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Qm,map_fragment:jm,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:ug,normal_fragment_maps:hg,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:_g,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:zg,transmission_fragment:kg,transmission_pars_fragment:Hg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:qg,background_vert:Xg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:$g,cube_vert:Kg,cube_frag:Jg,depth_vert:Qg,depth_frag:jg,distance_vert:ev,distance_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:sv,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:ov,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:_v,points_vert:yv,points_frag:Mv,shadow_vert:Sv,shadow_frag:bv,sprite_vert:wv,sprite_frag:Tv},Aa=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dr(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new Ft(s,r),o=t.minFilter;return t.minFilter===ei&&(t.minFilter=Rt),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Ft(new dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jl(i,e,t){return new Aa(i,{minFilter:ei,generateMipmaps:e,type:Dn,colorSpace:Rs,depthBuffer:t})}function Tr(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:dn,blending:Vi,depthTest:!1,depthWrite:!1})}function Jf(i){return Tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(i){return Tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ev=256,jf=256,Av=512,Wu=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yl(6/r),16),Ev),o=Math.min(2*a,jf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jl(a,!1,!1),n.texture.minFilter=Rt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Rv());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yl(s),jf),Av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Rv(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Si={basic:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ln([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ln([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ln([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ln([Ae.points,Ae.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ln([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ln([Ae.common,Ae.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ln([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ln([Ae.sprite,Ae.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ln([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ln([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Si.physical={uniforms:ln([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Zl={r:0,b:0,g:0},Cv=new At,_d=new et;_d.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e,t,n,s,r){let a=new tt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,m=null;function M(P){let y=P.isScene===!0?P.background:null;if(y&&y.isTexture){let p=y.mapping;(p===qi||p===gs||p===va||p===xa)&&P.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=v(P):y=e.get(y)}return y}function v(P){let y=P.background,p=d.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(P,p));let S=P.backgroundBlurriness;if(p.texture!==y||p.version!==y.pmremVersion||p.blurriness!==S){let D=y.image;if(!(D&&(y.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Wu(i)),p.renderTarget=m.fromTexture(y,S,p.renderTarget),p.texture!==y&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),y.addEventListener("dispose",p.onTextureDispose),p.texture=y),p.version=y.pmremVersion,p.blurriness=S}return p.renderTarget.texture}function g(P){let y=!1,p=M(P);p===null?E(a,o):p&&p.isColor&&(E(p,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(P,y){let p=M(y);p&&p.isCubeTexture?(c===void 0&&(c=new Ft(new dr(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Os(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(y.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=ft.getTransfer(p.colorSpace)!==St,(u!==p||f!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ft(new _n(2,2),new Nt({name:"BackgroundMaterial",uniforms:Os(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(p.colorSpace)!==St,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function E(P,y){P.getRGB(Zl,Bu(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(P,y=1){a.set(P),o=y,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,E(a,o)},render:g,addToRenderList:T,dispose:b}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,q,R,F,V){let Z=!1,H=f(N,F,R,q);r!==H&&(r=H,c(r.object)),Z=d(N,F,R,V),Z&&m(N,F,R,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(N,q,R,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,q,R,F){let V=F.wireframe===!0,Z=n[q.id];Z===void 0&&(Z={},n[q.id]=Z);let H=N.isInstancedMesh===!0?N.id:0,ee=Z[H];ee===void 0&&(ee={},Z[H]=ee);let G=ee[R.id];G===void 0&&(G={},ee[R.id]=G);let se=G[V];return se===void 0&&(se=h(l()),G[V]=se),se}function h(N){let q=[],R=[],F=[];for(let V=0;V<t;V++)q[V]=0,R[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:R,attributeDivisors:F,object:N,attributes:{},index:null}}function d(N,q,R,F){let V=r.attributes,Z=q.attributes,H=0,ee=R.getAttributes();for(let G in ee)if(ee[G].location>=0){let pe=V[G],Te=Z[G];if(Te===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),pe===void 0||pe.attribute!==Te||Te&&pe.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function m(N,q,R,F){let V={},Z=q.attributes,H=0,ee=R.getAttributes();for(let G in ee)if(ee[G].location>=0){let pe=Z[G];pe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let Te={};Te.attribute=pe,pe&&pe.data&&(Te.data=pe.data),V[G]=Te,H++}r.attributes=V,r.attributesNum=H,r.index=F}function M(){let N=r.newAttributes;for(let q=0,R=N.length;q<R;q++)N[q]=0}function v(N){g(N,0)}function g(N,q){let R=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;R[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),V[N]!==q&&(i.vertexAttribDivisor(N,q),V[N]=q)}function T(){let N=r.newAttributes,q=r.enabledAttributes;for(let R=0,F=q.length;R<F;R++)q[R]!==N[R]&&(i.disableVertexAttribArray(R),q[R]=0)}function E(N,q,R,F,V,Z,H){H===!0?i.vertexAttribIPointer(N,q,R,V,Z):i.vertexAttribPointer(N,q,R,F,V,Z)}function b(N,q,R,F){M();let V=F.attributes,Z=R.getAttributes(),H=q.defaultAttributeValues;for(let ee in Z){let G=Z[ee];if(G.location>=0){let se=V[ee];if(se===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),se!==void 0){let pe=se.normalized,Te=se.itemSize,ae=e.get(se);if(ae===void 0)continue;let O=ae.buffer,X=ae.type,ne=ae.bytesPerElement,j=X===i.INT||X===i.UNSIGNED_INT||se.gpuType===hl;if(se.isInterleavedBufferAttribute){let ie=se.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,ze=se.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)g(G.location+Ce,ie.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)v(G.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Ce=0;Ce<G.locationSize;Ce++)E(G.location+Ce,Te/G.locationSize,X,pe,we*ne,(ze+Te/G.locationSize*Ce)*ne,j)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<G.locationSize;ie++)g(G.location+ie,se.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<G.locationSize;ie++)v(G.location+ie);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ie=0;ie<G.locationSize;ie++)E(G.location+ie,Te/G.locationSize,X,pe,Te*ne,Te/G.locationSize*ie*ne,j)}}else if(H!==void 0){let pe=H[ee];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(G.location,pe);break;case 3:i.vertexAttrib3fv(G.location,pe);break;case 4:i.vertexAttrib4fv(G.location,pe);break;default:i.vertexAttrib1fv(G.location,pe)}}}}T()}function P(){D();for(let N in n){let q=n[N];for(let R in q){let F=q[R];for(let V in F){let Z=F[V];for(let H in Z)u(Z[H].object),delete Z[H];delete F[V]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let q=n[N.id];for(let R in q){let F=q[R];for(let V in F){let Z=F[V];for(let H in Z)u(Z[H].object),delete Z[H];delete F[V]}}delete n[N.id]}function p(N){for(let q in n){let R=n[q];for(let F in R){let V=R[F];if(V[N.id]===void 0)continue;let Z=V[N.id];for(let H in Z)u(Z[H].object),delete Z[H];delete V[N.id]}}}function S(N){for(let q in n){let R=n[q],F=N.isInstancedMesh===!0?N.id:0,V=R[F];if(V!==void 0){for(let Z in V){let H=V[Z];for(let ee in H)u(H[ee].object),delete H[ee];delete V[Z]}delete R[F],Object.keys(R).length===0&&delete n[q]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:v,disableUnusedAttributes:T}}function Lv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==yn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let S=p===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==kn&&!S&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:b,maxSamples:P,samples:y}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let m=f.clippingPlanes,M=f.clipIntersection,v=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!v)r?u(null):c();else{let T=r?0:n,E=T*4,b=g.clippingState||null;l.value=b,b=u(m,h,E,d);for(let P=0;P!==E;++P)b[P]=t[P];g.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){let M=f!==null?f.length:0,v=null;if(M!==0){if(v=l.value,m!==!0||v===null){let g=d+M*4,T=h.matrixWorldInverse;o.getNormalMatrix(T),(v===null||v.length<g)&&(v=new Float32Array(g));for(let E=0,b=d;E!==M;++E,b+=4)a.copy(f[E]).applyMatrix4(T,o),a.normal.toArray(v,b),v[b+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}var ed=256,Uv=3,Fv=20,yd=256,Md=16,Ov=3,Bv=new U,zv=new tt,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Bv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(zv));let v=new _r(n,s,u);return v.position.copy(o),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ed,Yl(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===gs?this._setSize(e.image.length===0?ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jl(e,!1,!1),n=Math.log2(e)-Uv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Hv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Md);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ov)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function kv(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Hv(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function Vv(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fv}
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
	`)}function Gv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===va||d===xa)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let M=new Aa(m.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===va||d===xa,M=d===qi||d===gs;if(m||M){let v=t.get(h),g=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ql(i)),v=m?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let T=h.image;return m&&T&&T.height>0||M&&T&&l(T)?(n===null&&(n=new Ql(i)),v=m?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h,d){return d===va?h.mapping=qi:d===xa&&(h.mapping=gs),h}function l(h){let d=0,m=6;for(let M=0;M<m;M++)h[M]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function qv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let v in M)e.update(M[v],i.ARRAY_BUFFER)}function f(m){let M=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let T=M!==null?M.count:v.count-1,E=v.count>=65535?ea:jr,b=new E(Math.ceil(T/3)*6,1),P=b.array;if(M!==null){let p=M.array;g=M.version;for(let S=0,D=0;S<T;S+=3){let A=p[S+0],N=p[S+1],q=p[S+2];P[D++]=A,P[D++]=N,P[D++]=N,P[D++]=q,P[D++]=q,P[D++]=A}}else{g=v.version;for(let p=0,S=0;p<T;p+=3){let D=p+0,A=p+1,N=p+2;P[S++]=D,P[S++]=A,P[S++]=A,P[S++]=N,P[S++]=N,P[S++]=D}}b.version=g;let y=r.get(m);y&&e.remove(y),r.set(m,b)}function h(m){let M=r.get(m);if(M){let v=m.index;v!==null&&M.version<v.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Xv(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let M=0;for(let v=0;v<d;v++)M+=h[v];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zv(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),M===!0&&(E=3);let b=o.attributes.position.count*E,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*P*4*f),p=new Jr(y,b,P,f);p.type=kn,p.needsUpdate=!0;let S=E*4;for(let A=0;A<f;A++){let N=v[A],q=g[A],R=T[A],F=b*P*4*A;for(let V=0;V<N.count;V++){let Z=V*S;d===!0&&(s.fromBufferAttribute(N,V),y[F+Z+0]=s.x,y[F+Z+1]=s.y,y[F+Z+2]=s.z,y[F+Z+3]=0),m===!0&&(s.fromBufferAttribute(q,V),y[F+Z+4]=s.x,y[F+Z+5]=s.y,y[F+Z+6]=s.z,y[F+Z+7]=0),M===!0&&(s.fromBufferAttribute(R,V),y[F+Z+8]=s.x,y[F+Z+9]=s.y,y[F+Z+10]=s.z,y[F+Z+11]=R.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new me(b,P)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $v(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Kv={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[vu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Jv(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new fn;u.setAttribute("position",new xn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xn([0,2,0,0,2,0],2));let f=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ft(u,f),d=new ll(-1,1,1,-1,0,1),m=null,M=null,v=!1,g,T=null,E=[],b=!1,P=performance.now();this.setSize=function(y,p){a.setSize(y,p),o!==null&&o.setSize(y,p),l!==null&&l.setSize(y,p);for(let S=0;S<E.length;S++){let D=E[S];D.setSize&&D.setSize(y,p)}},this.setEffects=function(y){E=y,b=E.length>0&&E[0].isRenderPass===!0;let p=a.width,S=a.height;E.length>0&&o===null&&(o=new zt(p,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(p,S,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Hi(p,S),r===!0&&(c.format=yi,c.type=Fs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(p,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,p){if(v||y.toneMapping===zn&&E.length===0)return!1;if(T=p,p!==null){let S=p.width,D=p.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return b===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=zn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=g,v=!0;let p=performance.now(),S=(p-P)/1e3;P=p;let D=a,A=o;for(let N=0;N<E.length;N++){let q=E[N];q.enabled!==!1&&(q.render(y,A,D,S),q.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(m!==y.outputColorSpace||M!==y.toneMapping){m=y.outputColorSpace,M=y.toneMapping,f.defines={},ft.getTransfer(m)===St&&(f.defines.SRGB_TRANSFER="");let N=Kv[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,y.setRenderTarget(T),y.render(h,d),T=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Sd=new Gt,bd=new Hi(1,1),wd=new sa(1),Td=new Jr,Ed=new lr,Ad=new ia,td=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),qt(t,n)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),qt(t,n)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),qt(t,n)}}function rx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(bd):r=Sd,t.setTexture2D(e||r,s)}function px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ed,s)}function mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(wd):r=Ad,t.setTextureCube(e||r,s)}function gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Td,s)}function vx(i){switch(i){case 5126:return Qv;case 35664:return jv;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ax;case 35668:case 35672:return ox;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return ux;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function xx(i,e){i.uniform1fv(this.addr,e)}function _x(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function yx(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function Mx(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function Sx(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bx(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tx(i,e){i.uniform1iv(this.addr,e)}function Ex(i,e){i.uniform2iv(this.addr,e)}function Ax(i,e){i.uniform3iv(this.addr,e)}function Rx(i,e){i.uniform4iv(this.addr,e)}function Cx(i,e){i.uniform1uiv(this.addr,e)}function Px(i,e){i.uniform2uiv(this.addr,e)}function Ix(i,e){i.uniform3uiv(this.addr,e)}function Lx(i,e){i.uniform4uiv(this.addr,e)}function Dx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tc(bd):a=Sd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Nx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ed,r[a])}function Ux(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tc(wd):a=Ad;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Fx(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Td,r[a])}function Ox(i){switch(i){case 5126:return xx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}var qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vx(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ox(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function ad(i,e){i.seq.push(e),i.map[e.id]=e}function Bx(i,e,t){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(t,c===void 0?new qu(o,i,e):new Xu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Yu(o),ad(t,f)),t=f}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Bx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zx=37297,kx=0;function Hx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ld=new et;function Vx(i){ft._getMatrix(ld,ft.workingColorSpace,i);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hx(i.getShaderSource(e),o)}else return r}function Gx(i,e){let t=Vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wx={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[vu]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[xu]:"Custom"};function qx(i,e){let t=Wx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new U;function Xx(){ft.getLuminanceCoefficients($l);let i=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function Zx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ea(i){return i!==""}function ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(Kx,Jx)}function Jx(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Qx,jx)}function jx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var e1={[ga]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function t1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n1={[gs]:"ENVMAP_MODE_REFRACTION"};function i1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s1={[du]:"ENVMAP_BLENDING_MULTIPLY",[Af]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};function r1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=i1(t),f=r1(t),h=Yx(t),d=Zx(r),m=s.createProgram(),M,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(M=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?at.tonemapping_pars_fragment:"",t.toneMapping!==zn?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Gx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=Zu(a),a=ud(a,t),a=hd(a,t),o=Zu(o),o=ud(o,t),o=hd(o,t),a=fd(a),o=fd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let T=g+M+a,E=g+v+o,b=od(s,s.VERTEX_SHADER,T),P=od(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,P),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",q=s.getShaderInfoLog(b)||"",R=s.getShaderInfoLog(P)||"",F=N.trim(),V=q.trim(),Z=R.trim(),H=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,P);else{let G=cd(s,b,"vertex"),se=cd(s,P,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+G+`
`+se)}else F!==""?Ye("WebGLProgram: Program Info Log:",F):(V===""||Z==="")&&(ee=!1);ee&&(A.diagnostics={runnable:H,programLog:F,vertexShader:{log:V,prefix:M},fragmentShader:{log:Z,prefix:v}})}s.deleteShader(b),s.deleteShader(P),p=new wr(s,m),S=$x(s,m)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,zx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=P,this}var o1=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function l1(i){return i===vs||i===ba||i===wa}function c1(i,e,t,n,s,r){let a=new cr,o=new $u,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,S,D,A,N,q){let R=A.fog,F=N.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||V,Z),ee=h[p.type],G=n.precision;p.precision!==null&&(G=n.getMaxPrecision(p.precision),G!==p.precision&&Ye("WebGLProgram.getParameters:",p.precision,"not supported, using",G,"instead."));let se=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=se!==void 0?se.length:0,Te=0;F.morphAttributes.position!==void 0&&(Te=1),F.morphAttributes.normal!==void 0&&(Te=2),F.morphAttributes.color!==void 0&&(Te=3);let ae,O,X,ne;if(ee){let xe=Si[ee];ae=xe.vertexShader,O=xe.fragmentShader}else{ae=p.vertexShader,O=p.fragmentShader;let xe=o.getVertexShaderStage(p),it=o.getFragmentShaderStage(p);o.update(p,xe,it),X=xe.id,ne=it.id}let j=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=N.isInstancedMesh===!0,ze=N.isBatchedMesh===!0,Ce=!!p.map,De=!!p.matcap,Pe=!!H,J=Pe&&H.isPMREMTexture===!0,ue=!!p.aoMap,ce=!!p.lightMap,Re=!!p.bumpMap&&p.wireframe===!1,re=!!p.normalMap,Ie=!!p.displacementMap,be=!!p.emissiveMap,Ze=!!p.metalnessMap,Qe=!!p.roughnessMap,He=p.anisotropy>0,I=p.clearcoat>0,ot=p.diffuseRoughness>0,$e=p.dispersion>0,pt=p.retroreflectivity>0,he=p.iridescence>0,gt=p.sheen>0,Ve=p.transmission>0,We=He&&!!p.anisotropyMap,w=I&&!!p.clearcoatMap,x=I&&!!p.clearcoatNormalMap,z=I&&!!p.clearcoatRoughnessMap,oe=ot&&!!p.diffuseRoughnessMap,te=he&&!!p.iridescenceMap,fe=he&&!!p.iridescenceThicknessMap,ge=gt&&!!p.sheenColorMap,K=gt&&!!p.sheenRoughnessMap,$=!!p.specularMap,ve=!!p.specularColorMap,Fe=!!p.specularIntensityMap,C=Ve&&!!p.transmissionMap,Y=Ve&&!!p.thicknessMap,Q=!!p.gradientMap,de=!!p.alphaMap,_e=p.alphaTest>0,ye=!!p.alphaHash,Ge=!!p.extensions,le=zn;p.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(le=i.toneMapping);let nt=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ke={shaderID:ee,shaderType:p.type,shaderName:p.name,vertexShader:ae,fragmentShader:O,defines:p.defines,customVertexShaderID:X,customFragmentShaderID:ne,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:G,batching:ze,batchingColor:ze&&N._colorsTexture!==null,instancing:we,instancingColor:we&&N.instanceColor!==null,instancingMorph:we&&N.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ce,matcap:De,envMap:Pe,envMapMode:Pe&&H.mapping,envMapPMREM:J,envMapMaxLod:J?nt.length-1:null,envMapSize:J?nt[0].width:null,aoMap:ue,lightMap:ce,bumpMap:Re,normalMap:re,displacementMap:Ie,emissiveMap:be,normalMapObjectSpace:re&&p.normalMapType===If,normalMapTangentSpace:re&&p.normalMapType===Pu,packedNormalMap:re&&p.normalMapType===Pu&&l1(p.normalMap.format),metalnessMap:Ze,roughnessMap:Qe,anisotropy:He,anisotropyMap:We,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:ot,diffuseRoughnessMap:oe,dispersion:$e,retroreflection:pt,iridescence:he,iridescenceMap:te,iridescenceThicknessMap:fe,sheen:gt,sheenColorMap:ge,sheenRoughnessMap:K,specularMap:$,specularColorMap:ve,specularIntensityMap:Fe,transmission:Ve,transmissionMap:C,thicknessMap:Y,gradientMap:Q,opaque:p.transparent===!1&&p.blending===Mr&&p.alphaToCoverage===!1,alphaMap:de,alphaTest:_e,alphaHash:ye,combine:p.combine,mapUv:Ce&&d(p.map.channel),aoMapUv:ue&&d(p.aoMap.channel),lightMapUv:ce&&d(p.lightMap.channel),bumpMapUv:Re&&d(p.bumpMap.channel),normalMapUv:re&&d(p.normalMap.channel),displacementMapUv:Ie&&d(p.displacementMap.channel),emissiveMapUv:be&&d(p.emissiveMap.channel),metalnessMapUv:Ze&&d(p.metalnessMap.channel),roughnessMapUv:Qe&&d(p.roughnessMap.channel),anisotropyMapUv:We&&d(p.anisotropyMap.channel),clearcoatMapUv:w&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:te&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(p.sheenRoughnessMap.channel),specularMapUv:$&&d(p.specularMap.channel),specularColorMapUv:ve&&d(p.specularColorMap.channel),specularIntensityMapUv:Fe&&d(p.specularIntensityMap.channel),transmissionMapUv:C&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:de&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(re||He),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ce||de),fog:!!R,useFog:p.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&re===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Ce&&p.map.isVideoTexture===!0&&ft.getTransfer(p.map.colorSpace)===St,decodeVideoTextureEmissive:be&&p.emissiveMap.isVideoTexture===!0&&ft.getTransfer(p.emissiveMap.colorSpace)===St,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pn,flipSided:p.side===dn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&p.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function M(p){let S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)S.push(D),S.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(v(S,p),g(S,p)),S.push(p.customProgramCacheKey),S.join()}function v(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function g(p,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function T(p){let S=h[p.type],D;if(S){let A=Si[S];D=Zf.clone(A.uniforms)}else D=p.uniforms;return D}function E(p,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new a1(i,S,p,s),c.push(D),u.set(S,D)),D}function b(p){if(--p.usedTimes===0){let S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:T,acquireProgram:E,releaseProgram:b,releaseShaderCache:P,programs:c,dispose:y}}function u1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function h1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,M,v,g){let T=i[e];return T===void 0?(T={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:v,group:g},i[e]=T):(T.id=h.id,T.object=h,T.geometry=d,T.material=m,T.materialVariant=a(h),T.groupOrder=M,T.renderOrder=h.renderOrder,T.z=v,T.group=g),e++,T}function l(h,d,m,M,v,g,T){T.reversedDepth===!0&&(v=-v);let E=o(h,d,m,M,v,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(h,d,m,M,v,g){let T=o(h,d,m,M,v,g);m.transmission>0?n.unshift(T):m.transparent===!0?s.unshift(T):t.unshift(T)}function u(h,d){t.length>1&&t.sort(h||h1),n.length>1&&n.sort(d||pd),s.length>1&&s.sort(d||pd)}function f(){for(let h=e,d=i.length;h<d;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function f1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function p1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m1=0;function g1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v1(i){let e=new d1,t=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new At,a=new At;function o(c){let u=0,f=0,h=0,d=0,m=0,M=0,v=0,g=0,T=0,E=0,b=0,P=0,y=0,p=0,S=0,D=0;c.sort(g1);for(let N=0,q=c.length;N<q;N++){let R=c[N],F=R.color,V=R.intensity,Z=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vs?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=F.r*V,f+=F.g*V,h+=F.b*V;else if(R.isSunLight){let ee=e.get(R);if(ee.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,se=t.get(R);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=se,n.sunShadowMap[m]=H;let pe=G.getViewportCount();for(let Te=0;Te<pe;Te++)n.sunShadowMatrix[M+Te]=G.getMatrix(Te),n.sunShadowCascade[M+Te]=G._cascadeData[Te];M+=pe,m++}n.sun[d]=ee,d++}else if(R.isDirectionalLight){let ee=e.get(R);if(ee.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,se=t.get(R);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,n.directionalShadow[v]=se,n.directionalShadowMap[v]=H,n.directionalShadowMatrix[v]=R.shadow.matrix,P++}n.directional[v]=ee,v++}else if(R.isSpotLight){let ee=e.get(R);ee.position.setFromMatrixPosition(R.matrixWorld),ee.color.copy(F).multiplyScalar(V),ee.distance=Z,ee.coneCos=Math.cos(R.angle),ee.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),ee.decay=R.decay,n.spot[T]=ee;let G=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&D++),n.spotLightMatrix[T]=G.matrix,R.castShadow){let se=t.get(R);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,n.spotShadow[T]=se,n.spotShadowMap[T]=H,p++}T++}else if(R.isRectAreaLight){let ee=e.get(R);ee.color.copy(F).multiplyScalar(V),ee.halfWidth.set(R.width*.5,0,0),ee.halfHeight.set(0,R.height*.5,0),n.rectArea[E]=ee,E++}else if(R.isPointLight){let ee=e.get(R);if(ee.color.copy(R.color).multiplyScalar(R.intensity),ee.distance=R.distance,ee.decay=R.decay,R.castShadow){let G=R.shadow,se=t.get(R);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,se.shadowCameraNear=G.camera.near,se.shadowCameraFar=G.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=ee,g++}else if(R.isHemisphereLight){let ee=e.get(R);ee.skyColor.copy(R.color).multiplyScalar(V),ee.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[b]=ee,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==v||A.pointLength!==g||A.spotLength!==T||A.rectAreaLength!==E||A.hemiLength!==b||A.numSunShadows!==m||A.numDirectionalShadows!==P||A.numPointShadows!==y||A.numSpotShadows!==p||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=v,n.spot.length=T,n.rectArea.length=E,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,A.sunLength=d,A.directionalLength=v,A.pointLength=g,A.spotLength=T,A.rectAreaLength=E,A.hemiLength=b,A.numSunShadows=m,A.numDirectionalShadows=P,A.numPointShadows=y,A.numSpotShadows=p,A.numSpotMaps=S,n.version=m1++)}function l(c,u){let f=0,h=0,d=0,m=0,M=0,v=0,g=u.matrixWorldInverse;for(let T=0,E=c.length;T<E;T++){let b=c[T];if(b.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),h++}else if(b.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let P=n.hemi[v];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function gd(i){let e=new v1(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gd(i),e.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var _1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`,M1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],S1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],vd=new At,Ta=new U,Gu=new U;function b1(i,e,t){let n=new Cs,s=new me,r=new me,a=new ht,o=new Ko,l=new Jo,c={},u=t.maxTextureSize,f={[ms]:dn,[dn]:ms,[Pn]:Pn},h=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:_1,fragmentShader:y1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ft(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let g=this.type;this.render=function(y,p,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===hf&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Vi),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let R=g!==this.type;R&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=y.length;F<V;F++){let Z=y[F],H=Z.shadow;if(H===void 0){Ye("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();s.multiply(ee),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||R===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===yr){if(Z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zt(s.x,s.y,{format:vs,type:Dn,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Hi(s.x,s.y,kn),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=gi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else Z.isPointLight?(H.map=new Aa(s.x),H.map.depthTexture=new sa(s.x,ti)):(H.map=new zt(s.x,s.y),H.map.depthTexture=new Hi(s.x,s.y,ti)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=gi,this.type===ga?(H.map.depthTexture.compareFunction=G?Lu:Iu,H.map.depthTexture.minFilter=Rt,H.map.depthTexture.magFilter=Rt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let se=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,S);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Te=0;Te<se;Te++){let ae=H.getCamera(Te);if(Z.isPointLight){let O=H.camera,X=H.matrix,ne=Z.distance||O.far;ne!==O.far&&(O.far=ne,O.updateProjectionMatrix()),Ta.setFromMatrixPosition(Z.matrixWorld),O.position.copy(Ta),Gu.copy(O.position),Gu.add(M1[Te]),O.up.copy(S1[Te]),O.lookAt(Gu),O.updateMatrixWorld(),X.makeTranslation(-Ta.x,-Ta.y,-Ta.z),vd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(vd,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(H.map),i.clear());let O=H.getViewport(Te);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),q.viewport(a)}n=H.getFrustum(Te),b(p,S,ae,Z,pe,this.type)}H.isPointLightShadow!==!0&&this.type===yr&&T(H,S),H.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(D,A,N)};function T(y,p){let S=e.update(M);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new zt(s.x,s.y,{format:vs,type:Dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,S,h,M,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,S,d,M,null)}function E(y,p,S,D){let A=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let q=A.uuid,R=p.uuid,F=c[q];F===void 0&&(F={},c[q]=F);let V=F[R];V===void 0&&(V=A.clone(),F[R]=V,p.addEventListener("dispose",P)),A=V}if(A.visible=p.visible,A.wireframe=p.wireframe,D===yr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let q=i.properties.get(A);q.light=S}return A}function b(y,p,S,D,A,N){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===yr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let F=e.update(y),V=y.material;if(Array.isArray(V)){let Z=F.groups;for(let H=0,ee=Z.length;H<ee;H++){let G=Z[H],se=V[G.materialIndex];if(se&&se.visible){let pe=E(y,se,D,N);y.onBeforeShadow(i,y,p,S,F,pe,G),i.renderBufferDirect(S,null,F,pe,y,G),y.onAfterShadow(i,y,p,S,F,pe,G)}}}else if(V.visible){let Z=E(y,V,D,N);y.onBeforeShadow(i,y,p,S,F,Z,null),i.renderBufferDirect(S,null,F,Z,y,null),y.onAfterShadow(i,y,p,S,F,Z,null)}}let R=y.children;for(let F=0,V=R.length;F<V;F++)b(R[F],p,S,D,A,N)}function P(y){y.target.removeEventListener("dispose",P);for(let S in c){let D=c[S],A=y.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function w1(i,e){function t(){let C=!1,Y=new ht,Q=null,de=new ht(0,0,0,0);return{setMask:function(_e){Q!==_e&&!C&&(i.colorMask(_e,_e,_e,_e),Q=_e)},setLocked:function(_e){C=_e},setClear:function(_e,ye,Ge,le,nt){nt===!0&&(_e*=le,ye*=le,Ge*=le),Y.set(_e,ye,Ge,le),de.equals(Y)===!1&&(i.clearColor(_e,ye,Ge,le),de.copy(Y))},reset:function(){C=!1,Q=null,de.set(-1,0,0,0)}}}function n(){let C=!1,Y=!1,Q=null,de=null,_e=null;return{setReversed:function(ye){if(Y!==ye){let Ge=e.get("EXT_clip_control");ye?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Y=ye;let le=_e;_e=null,this.setClear(le)}},getReversed:function(){return Y},setTest:function(ye){ye?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ye){Q!==ye&&!C&&(i.depthMask(ye),Q=ye)},setFunc:function(ye){if(Y&&(ye=Vf[ye]),de!==ye){switch(ye){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ye}},setLocked:function(ye){C=ye},setClear:function(ye){_e!==ye&&(_e=ye,Y&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,Q=null,de=null,_e=null,Y=!1}}}function s(){let C=!1,Y=null,Q=null,de=null,_e=null,ye=null,Ge=null,le=null,nt=null;return{setTest:function(ke){C||(ke?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(ke){Y!==ke&&!C&&(i.stencilMask(ke),Y=ke)},setFunc:function(ke,xe,it){(Q!==ke||de!==xe||_e!==it)&&(i.stencilFunc(ke,xe,it),Q=ke,de=xe,_e=it)},setOp:function(ke,xe,it){(ye!==ke||Ge!==xe||le!==it)&&(i.stencilOp(ke,xe,it),ye=ke,Ge=xe,le=it)},setLocked:function(ke){C=ke},setClear:function(ke){nt!==ke&&(i.clearStencil(ke),nt=ke)},reset:function(){C=!1,Y=null,Q=null,de=null,_e=null,ye=null,Ge=null,le=null,nt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,m=[],M=null,v=!1,g=null,T=null,E=null,b=null,P=null,y=null,p=null,S=new tt(0,0,0),D=0,A=!1,N=null,q=null,R=null,F=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=ee>=2);let se=null,pe={},Te=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),O=new ht().fromArray(Te),X=new ht().fromArray(ae);function ne(C,Y,Q,de){let _e=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<Q;Ge++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Y+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ye}let j={};j[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ir),re(!1),Ie(lu),ie(i.CULL_FACE),ce(Vi);function ie(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function we(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function ze(C,Y){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Y&&h[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),h[i.DRAW_FRAMEBUFFER]=Y,h[i.READ_FRAMEBUFFER]=Y,!0):h[C]===Y?!1:(i.bindFramebuffer(C,Y),h[C]=Y,!0)}function Ce(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function De(C,Y){let Q=m,de=!1;if(C){Q=d.get(Y),Q===void 0&&(Q=[],d.set(Y,Q));let _e=C.textures;if(Q.length!==_e.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ge=_e.length;ye<Ge;ye++)Q[ye]=i.COLOR_ATTACHMENT0+ye;Q.length=_e.length,de=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,de=!0);de&&i.drawBuffers(Q)}function Pe(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let J={[Ns]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};J[pf]=i.MIN,J[mf]=i.MAX;let ue={[Us]:i.ZERO,[Wi]:i.ONE,[gf]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[yf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[In]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(C,Y,Q,de,_e,ye,Ge,le,nt,ke){if(C===Vi){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),C!==Gi){if(C!==g||ke!==A){if((T!==Ns||P!==Ns)&&(i.blendEquation(i.FUNC_ADD),T=Ns,P=Ns),ke)switch(C){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",C);break}else switch(C){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",C);break}E=null,b=null,y=null,p=null,S.set(0,0,0),D=0,g=C,A=ke}return}_e=_e||Y,ye=ye||Q,Ge=Ge||de,(Y!==T||_e!==P)&&(i.blendEquationSeparate(J[Y],J[_e]),T=Y,P=_e),(Q!==E||de!==b||ye!==y||Ge!==p)&&(i.blendFuncSeparate(ue[Q],ue[de],ue[ye],ue[Ge]),E=Q,b=de,y=ye,p=Ge),(le.equals(S)===!1||nt!==D)&&(i.blendColor(le.r,le.g,le.b,nt),S.copy(le),D=nt),g=C,A=!1}function Re(C,Y){C.side===Pn?we(i.CULL_FACE):ie(i.CULL_FACE);let Q=C.side===dn;Y&&(Q=!Q),re(Q),C.blending===Mr&&C.transparent===!1?ce(Vi):ce(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let de=C.stencilWrite;o.setTest(de),de&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ze(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Ie(C){C!==cf?(ie(i.CULL_FACE),C!==q&&(C===lu?i.cullFace(i.BACK):C===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),q=C}function be(C){C!==R&&(H&&i.lineWidth(C),R=C)}function Ze(C,Y,Q){C?(ie(i.POLYGON_OFFSET_FILL),(F!==Y||V!==Q)&&(F=Y,V=Q,a.getReversed()&&(Y=-Y,Q=-Q),i.polygonOffset(Y,Q))):we(i.POLYGON_OFFSET_FILL)}function Qe(C){C?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function He(C){C===void 0&&(C=i.TEXTURE0+Z-1),se!==C&&(i.activeTexture(C),se=C)}function I(C,Y,Q){Q===void 0&&(se===null?Q=i.TEXTURE0+Z-1:Q=se);let de=pe[Q];de===void 0&&(de={type:void 0,texture:void 0},pe[Q]=de),(de.type!==C||de.texture!==Y)&&(se!==Q&&(i.activeTexture(Q),se=Q),i.bindTexture(C,Y||j[C]),de.type=C,de.texture=Y)}function ot(){let C=pe[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(C){Xe("WebGLState:",C)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(C){Xe("WebGLState:",C)}}function he(){try{i.texSubImage2D(...arguments)}catch(C){Xe("WebGLState:",C)}}function gt(){try{i.texSubImage3D(...arguments)}catch(C){Xe("WebGLState:",C)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Xe("WebGLState:",C)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Xe("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Xe("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Xe("WebGLState:",C)}}function z(){try{i.texImage2D(...arguments)}catch(C){Xe("WebGLState:",C)}}function oe(){try{i.texImage3D(...arguments)}catch(C){Xe("WebGLState:",C)}}function te(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function fe(C,Y){f[C]!==Y&&(i.pixelStorei(C,Y),f[C]=Y)}function ge(C){O.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),O.copy(C))}function K(C){X.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),X.copy(C))}function $(C,Y){let Q=c.get(Y);Q===void 0&&(Q=new WeakMap,c.set(Y,Q));let de=Q.get(C);de===void 0&&(de=i.getUniformBlockIndex(Y,C.name),i.uniformBlockBinding(Y,de,de),Q.set(C,de))}function ve(C,Y,Q){let _e=c.get(Y).get(C);l[_e]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,Q),l[_e]=Q)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},se=null,pe={},h={},l={},d=new WeakMap,m=[],M=null,v=!1,g=null,T=null,E=null,b=null,P=null,y=null,p=null,S=new tt(0,0,0),D=0,A=!1,N=null,q=null,R=null,F=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:ze,getBoundFramebuffer:Ce,drawBuffers:De,useProgram:Pe,setBlending:ce,setMaterial:Re,setFlipSided:re,setCullFace:Ie,setLineWidth:be,setPolygonOffset:Ze,setScissorTest:Qe,activeTexture:He,bindTexture:I,unbindTexture:ot,compressedTexImage2D:$e,compressedTexImage3D:pt,texImage2D:z,texImage3D:oe,pixelStorei:fe,getParameter:te,updateUBOMapping:$,uniformBlockBinding:ve,texStorage2D:w,texStorage3D:x,texSubImage2D:he,texSubImage3D:gt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:We,scissor:ge,viewport:K,reset:Fe}}function T1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,f=new Set,h,d=new WeakMap,m=new Set,M=new FinalizationRegistry(w=>m.delete(w)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return v?new OffscreenCanvas(w,x):rr("canvas")}function T(w,x,z){let oe=1,te=We(w);if((te.width>z||te.height>z)&&(oe=z/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(oe*te.width),ge=Math.floor(oe*te.height);h===void 0&&(h=g(fe,ge));let K=x?g(fe,ge):h;return K.width=fe,K.height=ge,K.getContext("2d").drawImage(w,0,0,fe,ge),Ye("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+fe+"x"+ge+")."),K}else return"data"in w&&Ye("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function E(w){return w.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,x,z,oe,te,fe=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;oe&&(ge=e.get("EXT_texture_norm16"),ge||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&ge&&(K=ge.R16_EXT),z===i.SHORT&&ge&&(K=ge.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),x===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&ge&&(K=ge.RG16_EXT),z===i.SHORT&&ge&&(K=ge.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&ge&&(K=ge.RGB16_EXT),z===i.SHORT&&ge&&(K=ge.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let $=fe?$r:ft.getTransfer(te);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=$===St?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ge&&(K=ge.RGBA16_EXT),z===i.SHORT&&ge&&(K=ge.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function p(w,x){let z;return w?x===null||x===ti||x===Fs?z=i.DEPTH24_STENCIL8:x===kn?z=i.DEPTH32F_STENCIL8:x===Sr&&(z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===Fs?z=i.DEPTH_COMPONENT24:x===kn?z=i.DEPTH_COMPONENT32F:x===Sr&&(z=i.DEPTH_COMPONENT16),z}function S(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==Rt?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);n.get(w).__ref=x,m.add(x),M.register(w,x,x)}function A(w){let x=n.get(w).__ref;x!==void 0&&(m.delete(x),M.unregister(x))}function N(w){R(w.target)}function q(w){F(w.target)}function R(w){w.removeEventListener("dispose",N),A(w),Z(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function F(w){w.removeEventListener("dispose",q),A(w),ee(w)}function V(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?F(x):R(x))}m.clear(),f.clear()}function Z(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,oe=d.get(z);if(oe){let te=oe[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(w),Object.keys(oe).length===0&&d.delete(z)}n.remove(w)}function H(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,oe=d.get(z);delete oe[x.__cacheKey],a.memory.textures--}function ee(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&R(z),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let fe=0;fe<x.__webglFramebuffer[te].length;fe++)i.deleteFramebuffer(x.__webglFramebuffer[te][fe]);else i.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)i.deleteFramebuffer(x.__webglFramebuffer[te]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let oe=w.textures;for(let te=0,fe=oe.length;te<fe;te++){let ge=n.get(oe[te]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(oe[te])}n.remove(w)}let G=0;function se(){G=0}function pe(){return G}function Te(w){G=w}function ae(){let w=G;return w>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function O(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function X(w,x){let z=n.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let oe=w.image;if(oe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function ne(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){ce(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function j(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){ce(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function ie(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Re(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let we={[sr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},ze={[Lt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Su]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[Cf]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ce={[Df]:i.NEVER,[Du]:i.ALWAYS,[Nf]:i.LESS,[Iu]:i.LEQUAL,[Uf]:i.EQUAL,[Lu]:i.GEQUAL,[Ff]:i.GREATER,[Of]:i.NOTEQUAL};function De(w,x){let z=x.magFilter,oe=x.minFilter;if(x.type===kn&&x.format!==gi&&x.format!==yi&&e.has("OES_texture_float_linear")===!1&&((z!==Lt||oe!==Lt&&oe!==ul)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Lt,oe=oe!==Lt&&oe!==Rt&&x.mipmaps.length>0?ul:Lt),i.texParameteri(w,i.TEXTURE_WRAP_S,we[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,we[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,we[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ze[z]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ze[oe]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==Su&&x.minFilter!==ei||x.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Pe(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),D(x));let oe=x.source,te=d.get(oe);te===void 0&&(te={},d.set(oe,te));let fe=O(x);if(fe!==w.__cacheKey){te[fe]===void 0&&(te[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[fe].usedTimes++;let ge=te[w.__cacheKey];ge!==void 0&&(te[w.__cacheKey].usedTimes--,ge.usedTimes===0&&H(x)),w.__cacheKey=fe,w.__webglTexture=te[fe].texture}return z}function J(w,x,z){return Math.floor(Math.floor(w/z)/x)}function ue(w,x,z,oe){let fe=w.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,oe,x.data);else{fe.sort((Fe,C)=>Fe.start-C.start);let ge=0;for(let Fe=1;Fe<fe.length;Fe++){let C=fe[ge],Y=fe[Fe],Q=C.start+C.count,de=J(Y.start,x.width,4),_e=J(C.start,x.width,4);Y.start<=Q+1&&de===_e&&J(Y.start+Y.count-1,x.width,4)===de?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++ge,fe[ge]=Y)}fe.length=ge+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Fe=0,C=fe.length;Fe<C;Fe++){let Y=fe[Fe],Q=Math.floor(Y.start/4),de=Math.ceil(Y.count/4),_e=Q%x.width,ye=Math.floor(Q/x.width),Ge=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,_e,ye,Ge,le,z,oe,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ce(w,x,z){let oe=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(oe=i.TEXTURE_3D);let te=Pe(w,x),fe=x.source;t.bindTexture(oe,w.__webglTexture,i.TEXTURE0+z);let ge=n.get(fe);if(fe.version!==ge.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let le=ft.getPrimaries(ft.workingColorSpace),nt=x.colorSpace===Hn?null:ft.getPrimaries(x.colorSpace),ke=x.colorSpace===Hn||le===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=T(x.image,!1,s.maxTextureSize);$=Ve(x,$);let ve=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),C=y(x.internalFormat,ve,Fe,x.normalized,x.colorSpace,x.isVideoTexture);De(oe,x);let Y,Q=x.mipmaps,de=x.isVideoTexture!==!0,_e=ge.__version===void 0||te===!0,ye=fe.dataReady,Ge=S(x,$);if(x.isDepthTexture)C=p(x.format===yi,x.type),_e&&(de?t.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,ve,Fe,null));else if(x.isDataTexture)if(Q.length>0){de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,C,Q[0].width,Q[0].height);for(let le=0,nt=Q.length;le<nt;le++)Y=Q[le],de?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,ve,Fe,Y.data):t.texImage2D(i.TEXTURE_2D,le,C,Y.width,Y.height,0,ve,Fe,Y.data);x.generateMipmaps=!1}else de?(_e&&t.texStorage2D(i.TEXTURE_2D,Ge,C,$.width,$.height),ye&&ue(x,$,ve,Fe)):t.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,ve,Fe,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,Q[0].width,Q[0].height,$.depth);for(let le=0,nt=Q.length;le<nt;le++)if(Y=Q[le],x.format!==yn)if(ve!==null)if(de){if(ye)if(x.layerUpdates.size>0){let ke=Hu(Y.width,Y.height,x.format,x.type);for(let xe of x.layerUpdates){let it=Y.data.subarray(xe*ke/Y.data.BYTES_PER_ELEMENT,(xe+1)*ke/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,xe,Y.width,Y.height,1,ve,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,$.depth,ve,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,C,Y.width,Y.height,$.depth,0,Y.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,Y.width,Y.height,$.depth,ve,Fe,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,C,Y.width,Y.height,$.depth,0,ve,Fe,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&_e&&t.texStorage2D(i.TEXTURE_2D,Ge,C,Q[0].width,Q[0].height);for(let le=0,nt=Q.length;le<nt;le++)Y=Q[le],x.format!==yn?ve!==null?de?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,ve,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,le,C,Y.width,Y.height,0,Y.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Y.width,Y.height,ve,Fe,Y.data):t.texImage2D(i.TEXTURE_2D,le,C,Y.width,Y.height,0,ve,Fe,Y.data)}else if(x.isDataArrayTexture)if(de){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,C,$.width,$.height,$.depth),ye)if(x.layerUpdates.size>0){let le=Hu($.width,$.height,x.format,x.type);for(let nt of x.layerUpdates){let ke=$.data.subarray(nt*le/$.data.BYTES_PER_ELEMENT,(nt+1)*le/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,$.width,$.height,1,ve,Fe,ke)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ve,Fe,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,ve,Fe,$.data);else if(x.isData3DTexture)de?(_e&&t.texStorage3D(i.TEXTURE_3D,Ge,C,$.width,$.height,$.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ve,Fe,$.data)):t.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,ve,Fe,$.data);else if(x.isFramebufferTexture){if(_e)if(de)t.texStorage2D(i.TEXTURE_2D,Ge,C,$.width,$.height);else{let le=$.width,nt=$.height;for(let ke=0;ke<Ge;ke++)t.texImage2D(i.TEXTURE_2D,ke,C,le,nt,0,ve,Fe,null),le>>=1,nt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==le){le.appendChild($),f.add(x),le.onpaint=it=>{let Pt=it.changedElements;for(let wn of f)Pt.includes(wn.image)&&(wn.needsUpdate=!0)},le.requestPaint();return}let nt;try{nt=le.getElementImageDefaultSize($)}catch(it){if(it.name!=="InvalidStateError")throw it;le.requestPaint();return}let ke=Math.ceil(nt.width),xe=Math.ceil(nt.height);if(ke===0||xe===0)return;(_e||w.__width!==ke||w.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ke,w.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:ke,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(de&&_e){let le=We(Q[0]);t.texStorage2D(i.TEXTURE_2D,Ge,C,le.width,le.height)}for(let le=0,nt=Q.length;le<nt;le++)Y=Q[le],de?ye&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,Fe,Y):t.texImage2D(i.TEXTURE_2D,le,C,ve,Fe,Y);x.generateMipmaps=!1}else if(de){if(_e){let le=We($);t.texStorage2D(i.TEXTURE_2D,Ge,C,le.width,le.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Fe,$)}else t.texImage2D(i.TEXTURE_2D,0,C,ve,Fe,$);E(x)&&x.mipmapsAutoUpdate===!0&&b(oe),ge.__version=fe.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Re(w,x,z){if(x.image.length!==6)return;let oe=Pe(w,x),te=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let fe=n.get(te);if(te.version!==fe.__version||oe===!0){t.activeTexture(i.TEXTURE0+z);let ge=ft.getPrimaries(ft.workingColorSpace),K=x.colorSpace===Hn?null:ft.getPrimaries(x.colorSpace),$=x.colorSpace===Hn||ge===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ve=x.isCompressedTexture||x.image[0].isCompressedTexture,Fe=x.image[0]&&x.image[0].isDataTexture,C=[];for(let xe=0;xe<6;xe++)!ve&&!Fe?C[xe]=T(x.image[xe],!0,s.maxCubemapSize):C[xe]=Fe?x.image[xe].image:x.image[xe],C[xe]=Ve(x,C[xe]);let Y=C[0],Q=r.convert(x.format,x.colorSpace),de=r.convert(x.type),_e=y(x.internalFormat,Q,de,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,Ge=fe.__version===void 0||oe===!0,le=te.dataReady,nt=S(x,Y);De(i.TEXTURE_CUBE_MAP,x);let ke;if(x.isDepthTexture){if(_e=p(x.format===yi,x.type),Ge)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Y.width,Y.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,Y.width,Y.height,0,Q,de,null)}else if(ve){ye&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,_e,Y.width,Y.height);for(let xe=0;xe<6;xe++){ke=C[xe].mipmaps;for(let it=0;it<ke.length;it++){let Pt=ke[it];x.format!==yn?Q!==null?ye?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Pt.width,Pt.height,Q,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,_e,Pt.width,Pt.height,0,Pt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,0,0,Pt.width,Pt.height,Q,de,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it,_e,Pt.width,Pt.height,0,Q,de,Pt.data)}}}else{if(ke=x.mipmaps,ye&&Ge){ke.length>0&&nt++;let xe=We(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,_e,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Fe){ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,C[xe].width,C[xe].height,Q,de,C[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,C[xe].width,C[xe].height,0,Q,de,C[xe].data);for(let it=0;it<ke.length;it++){let wn=ke[it].image[xe].image;ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,wn.width,wn.height,Q,de,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,_e,wn.width,wn.height,0,Q,de,wn.data)}}else{ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Q,de,C[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,_e,Q,de,C[xe]);for(let it=0;it<ke.length;it++){let Pt=ke[it];ye?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,0,0,Q,de,Pt.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,it+1,_e,Q,de,Pt.image[xe])}}}E(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),fe.__version=te.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function re(w,x,z,oe,te,fe){let ge=r.convert(z.format,z.colorSpace),K=r.convert(z.type),$=y(z.internalFormat,ge,K,z.normalized,z.colorSpace),ve=n.get(x),Fe=n.get(z);if(Fe.__renderTarget=x,!ve.__hasExternalTextures){let C=Math.max(1,x.width>>fe),Y=Math.max(1,x.height>>fe);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,fe,$,C,Y,x.depth,0,ge,K,null):t.texImage2D(te,fe,$,C,Y,0,ge,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,te,Fe.__webglTexture,0,pt(x)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,te,Fe.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let oe=x.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,fe=p(x.stencilBuffer,te),ge=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),fe,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),fe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,fe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,w)}else{let oe=x.textures;for(let te=0;te<oe.length;te++){let fe=oe[te],ge=r.convert(fe.format,fe.colorSpace),K=r.convert(fe.type),$=y(fe.internalFormat,ge,K,fe.normalized,fe.colorSpace);he(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(x),$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,x,z){let oe=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(x.depthTexture);te.__renderTarget=x;let fe=oe?x.depthTexture.image[0]:x.depthTexture.image;(!te.__webglTexture||fe.width!==x.width||fe.height!==x.height)&&(fe.width=x.width,fe.height=x.height,x.depthTexture.needsUpdate=!0),oe?ie(x.depthTexture,0):X(x.depthTexture,0);let ge=te.__webglTexture,K=pt(x),$=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ve=x.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===gi)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,$,ge,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ve,$,ge,0);else if(x.depthTexture.format===yi)he(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,$,ge,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ve,$,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let oe=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),oe){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=oe}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let oe=0;oe<6;oe++)be(x.__webglFramebuffer[oe],w,oe);else w.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],w,0):be(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[oe]),x.__webglDepthbuffer[oe]===void 0)x.__webglDepthbuffer[oe]=i.createRenderbuffer(),Ie(x.__webglDepthbuffer[oe],w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=x.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ie(x.__webglDepthbuffer,w,!1);else{let te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(w,x,z){let oe=n.get(w);x!==void 0&&re(oe.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ze(w)}function He(w){let x=w.texture,z=n.get(w),oe=n.get(x);w.addEventListener("dispose",q),D(w);let te=w.textures,fe=w.isWebGLCubeRenderTarget===!0,ge=te.length>1;if(ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=x.version,a.memory.textures++),fe){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[K][$]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let K=0,$=te.length;K<$;K++){let ve=n.get(te[K]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&he(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let $=te[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let ve=r.convert($.format,$.colorSpace),Fe=r.convert($.type),C=y($.internalFormat,ve,Fe,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),Y=pt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),De(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[K][$],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else re(z.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let K=0,$=te.length;K<$;K++){let ve=te[K],Fe=n.get(ve),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Fe.__webglTexture),De(C,ve),re(z.__webglFramebuffer,w,ve,i.COLOR_ATTACHMENT0+K,C,0),E(ve)&&b(C)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),De(K,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)re(z.__webglFramebuffer[$],w,x,i.COLOR_ATTACHMENT0,K,$);else re(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,K,0);E(x)?b(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ze(w)}function I(w){let x=w.textures;for(let z=0,oe=x.length;z<oe;z++){let te=x[z];if(E(te)&&te.mipmapsAutoUpdate===!0){let fe=P(w),ge=n.get(te).__webglTexture;t.bindTexture(fe,ge),b(fe),t.unbindTexture()}}}let ot=[];function $e(w){if(w.samples>0){if(he(w)===!1){let x=w.textures,z=w.width,oe=w.height,te=i.COLOR_BUFFER_BIT,fe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),K=x.length>1;if(K)for(let ve=0;ve<x.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ve=0;ve<x.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ve]);let Fe=n.get(x[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,z,oe,0,0,z,oe,te,i.NEAREST),l===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ot.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ve=0;ve<x.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ve]);let Fe=n.get(x[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pt(w){return Math.min(s.maxSamples,w.samples)}function he(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function gt(w){let x=a.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Ve(w,x){let z=w.colorSpace,oe=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Rs&&z!==Hn&&(ft.getTransfer(z)===St?(oe!==yn||te!==Ln)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",z)),x}function We(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=se,this.getTextureUnits=pe,this.setTextureUnits=Te,this.setTexture2D=X,this.setTexture2DArray=ne,this.setTexture3D=j,this.setTextureCube=ie,this.rebindTextures=Qe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=he,this.dispose=V}function E1(i,e){function t(n,s=Hn){let r,a=ft.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bu)return i.BYTE;if(n===wu)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Ru)return i.RGB;if(n===yn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===_a||n===ya||n===Ma||n===Sa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===xl||n===_l||n===yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===ba||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Vl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ql||n===wa||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:A1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null,M=typeof XRWebGLBinding<"u",v=new Ju,g={},T=t.getContextAttributes(),E=null,b=null,P=[],y=[],p=new me,S=null,D=null,A=new hn;A.viewport=new ht;let N=new hn;N.viewport=new ht;let q=[A,N],R=new cl,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=P[O];return X===void 0&&(X=new ur,P[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=P[O];return X===void 0&&(X=new ur,P[O]=X),X.getGripSpace()},this.getHand=function(O){let X=P[O];return X===void 0&&(X=new ur,P[O]=X),X.getHandSpace()};function Z(O){let X=y.indexOf(O.inputSource);if(X===-1)return;let ne=P[X];ne!==void 0&&(ne.update(O.inputSource,O.frame,c||a),ne.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ee);for(let O=0;O<P.length;O++){let X=y[O];X!==null&&(y[O]=null,P[O].disconnect(X))}F=null,V=null,v.reset();for(let O in g)delete g[O];if(e.setRenderTarget(E),d=null,h=null,f=null,s=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),D!==null){let O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ee),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,j=null,ie=null;T.depth&&(ie=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=T.stencil?yi:gi,j=T.stencil?Fs:ti);let we={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(we),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new zt(h.textureWidth,h.textureHeight,{format:yn,type:Ln,depthTexture:new Hi(h.textureWidth,h.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new zt(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ee(O){for(let X=0;X<O.removed.length;X++){let ne=O.removed[X],j=y.indexOf(ne);j>=0&&(y[j]=null,P[j].disconnect(ne))}for(let X=0;X<O.added.length;X++){let ne=O.added[X],j=y.indexOf(ne);if(j===-1){for(let we=0;we<P.length;we++)if(we>=y.length){y.push(ne),j=we;break}else if(y[we]===null){y[we]=ne,j=we;break}if(j===-1)break}let ie=P[j];ie&&ie.connect(ne)}}function G(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let X=O.near,ne=O.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),R.near=N.near=A.near=X,R.far=N.far=A.far=ne,(F!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,V=R.far),R.layers.mask=O.layers.mask|6,A.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;let j=O.parent,ie=R.cameras;G(R,j);for(let we=0;we<ie.length;we++)G(ie[we],j);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),se(O,R,j)};function se(O,X,ne){ne===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(ne.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Oo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(O){return g[O]};let pe=null;function Te(O,X){if(u=X.getViewerPose(c||a),m=X,u!==null){let ne=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let j=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let Ce=0;Ce<ne.length;Ce++){let De=ne[Ce],Pe=null;if(d!==null)Pe=d.getViewport(De);else{let ue=f.getViewSubImage(h,De);Pe=ue.viewport,Ce===0&&(e.setRenderTargetTextures(b,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(b))}let J=q[Ce];J===void 0&&(J=new hn,J.layers.enable(Ce),J.viewport=new ht,q[Ce]=J),J.matrix.fromArray(De.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(De.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Ce===0&&(R.matrix.copy(J.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(J)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Ce=f.getDepthInformation(ne[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(Ce,s.renderState)}if(ie&&ie.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<ne.length;Ce++){let De=ne[Ce].camera;if(De){let Pe=g[De];Pe||(Pe=new ra,g[De]=Pe);let J=f.getCameraImage(De);Pe.sourceTexture=J}}}}for(let ne=0;ne<P.length;ne++){let j=y[ne],ie=P[ne];j!==null&&ie!==void 0&&ie.update(j,X,c||a)}pe&&pe(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let ae=new xd;ae.setAnimationLoop(Te),this.setAnimationLoop=function(O){pe=O},this.dispose=function(){}}},C1=new At,Rd=new et;Rd.set(-1,0,0,0,1,0,0,0,1);function P1(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,Bu(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,T,E,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),f(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),h(v,g),g.isMeshPhysicalMaterial&&d(v,g,b)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),M(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,T,E):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===dn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===dn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let T=e.get(g),E=T.envMap,b=T.envMapRotation;E&&(v.envMap.value=E,v.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Rd),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,T,E){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*T,v.scale.value=E*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function h(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,T){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function M(v,g){let T=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I1(i,e,t,n){let s={},r={};function a(T,E){let b=E.program;n.uniformBlockBinding(T,b,s[T.id])}function o(T,E){let b=s[T.id];b===void 0&&(m(T),b=l(T),s[T.id]=b,T.addEventListener("dispose",v));let P=E.program;n.updateUBOMapping(T,P);let y=e.render.frame;r[T.id]!==y&&(c(T),r[T.id]=y)}function l(T){let E=i.createBuffer(),b=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(T){let E=s[T.id],b=T.uniforms,P=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let y=0,p=b.length;y<p;y++){let S=b[y];if(Array.isArray(S))for(let D=0,A=S.length;D<A;D++)u(S[D],y,D,P);else u(S,y,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,E,b,P){if(h(T,E,b,P)===!0){let y=T.__offset,p=T.value;if(Array.isArray(p)){let S=0;for(let D=0;D<p.length;D++){let A=p[D],N=M(A,!0);f(A,T.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,T.__data)}}function f(T,E,b){typeof T=="number"||typeof T=="boolean"?E[b]=T:T.isMatrix3?(E[b]=T.elements[0],E[b+1]=T.elements[1],E[b+2]=T.elements[2],E[b+3]=0,E[b+4]=T.elements[3],E[b+5]=T.elements[4],E[b+6]=T.elements[5],E[b+7]=0,E[b+8]=T.elements[6],E[b+9]=T.elements[7],E[b+10]=T.elements[8],E[b+11]=0):ArrayBuffer.isView(T)?E.set(T.subarray(0,E.length-b),b):T.toArray(E,b)}function h(T,E,b,P){let y=T.value,p=E+"_"+b;if(Array.isArray(y)){P[p]===void 0&&(P[p]=[]);let S=P[p],D=!1;for(let A=0;A<y.length;A++)d(y[A],S,A)===!0&&(D=!0);return D}return d(y,P,p)}function d(T,E,b){if(E[b]===void 0)return typeof T=="number"||typeof T=="boolean"?E[b]=T:ArrayBuffer.isView(T)?E[b]=T.slice():E[b]=T.clone(),!0;{let P=E[b];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(P.equals(T)===!1)return P.copy(T),!0}}return!1}function m(T){let E=T.uniforms,b=0,P=16;for(let p=0,S=E.length;p<S;p++){let D=Array.isArray(E[p])?E[p]:[E[p]];for(let A=0,N=D.length;A<N;A++){let q=D[A],R=Array.isArray(q.value)?q.value:[q.value],F=Array.isArray(E[p])||Array.isArray(q.value),V=b;for(let H=0,ee=R.length;H<ee;H++){let G=R[H],se=M(G,F),pe=b%P,Te=pe%se.boundary,ae=pe+Te;b+=Te,ae!==0&&P-ae<se.storage&&(b+=P-ae),H===0&&(V=b),b+=se.storage}let Z=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Z((b-V)/Float32Array.BYTES_PER_ELEMENT),q.__offset=V}}let y=b%P;return y>0&&(b+=P-y),T.__size=b,T.__cache={},this}function M(T,E){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",T),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function v(T){let E=T.target;E.removeEventListener("dispose",v),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:g}}var L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function D1(){return Mi===null&&(Mi=new fr(L1,16,16,vs,Dn),Mi.name="DFG_LUT",Mi.minFilter=Rt,Mi.magFilter=Rt,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var jl=class{constructor(e={}){let{canvas:t=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ln}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=d,v=new Set([gl,ml,pl]),g=new Set([Ln,ti,Sr,Fs,fl,dl]),T=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,y=null,p=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,q=null,R=null,F=null,V=null;this._outputColorSpace=Kt;let Z=0,H=0,ee=null,G=-1,se=null,pe=new ht,Te=new ht,ae=null,O=new tt(0),X=0,ne=t.width,j=t.height,ie=1,we=null,ze=null,Ce=new ht(0,0,ne,j),De=new ht(0,0,ne,j),Pe=!1,J=new Cs,ue=new Ho,ce=!1,Re=!1,re=new At,Ie=new U,be=new ht,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function He(){return ee===null?ie:1}let I=n;function ot(_,L){return t.getContext(_,L)}let $e,pt,he,gt,Ve,We,w,x,z,oe,te,fe,ge,K,$,ve,Fe,C,Y,Q,de,_e,ye;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let L="webgl2";if(I=ot(L,_),I===null)throw ot(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(_){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Xe("WebGLRenderer: "+_.message),_}function Ge(){$e=new Wv(I),$e.init(),de=new E1(I,$e),pt=new Dv(I,$e,e,de),he=new w1(I,$e),pt.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),R=I.createFramebuffer(),F=I.createFramebuffer(),V=I.createFramebuffer(),gt=new Yv(I),Ve=new u1,We=new T1(I,$e,he,Ve,pt,de,gt),w=new Gv(A),x=new X0(I),_e=new Iv(I,x),z=new qv(I,x,gt,_e),oe=new $v(I,z,x,_e,gt),C=new Zv(I,pt,We),$=new Nv(Ve),te=new c1(A,w,$e,pt,_e,$),fe=new P1(A,Ve),ge=new f1,K=new x1($e),Fe=new Pv(A,w,he,oe,m,l),ve=new b1(A,oe,pt),ye=new I1(I,gt,pt,he),Y=new Lv(I,$e,gt),Q=new Xv(I,$e,gt),gt.programs=te.programs,A.capabilities=pt,A.extensions=$e,A.properties=Ve,A.renderLists=ge,A.shadowMap=ve,A.state=he,A.info=gt}M!==Ln&&(D=new Jv(M,t.width,t.height,o,s,r));let le=new Qu(A,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let _=$e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(_){_===void 0||_===ie||(ie=_,this.setSize(ne,j,!1))},this.getSize=function(_){return _.set(ne,j)},this.setSize=function(_,L,W=!0){if(le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=_,j=L,t.width=Math.floor(_*ie),t.height=Math.floor(L*ie),W===!0&&(t.style.width=_+"px",t.style.height=L+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(ne*ie,j*ie).floor()},this.setDrawingBufferSize=function(_,L,W){ne=_,j=L,ie=W,t.width=Math.floor(_*W),t.height=Math.floor(L*W),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(M===Ln){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(pe)},this.getViewport=function(_){return _.copy(Ce)},this.setViewport=function(_,L,W,B){_.isVector4?Ce.set(_.x,_.y,_.z,_.w):Ce.set(_,L,W,B),he.viewport(pe.copy(Ce).multiplyScalar(He()).round())},this.getScissor=function(_){return _.copy(De)},this.setScissor=function(_,L,W,B){_.isVector4?De.set(_.x,_.y,_.z,_.w):De.set(_,L,W,B),he.scissor(Te.copy(De).multiplyScalar(He()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(_){he.setScissorTest(Pe=_)},this.setOpaqueSort=function(_){we=_},this.setTransparentSort=function(_){ze=_},this.getClearColor=function(_){return _.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,W=!0){let B=0;if(_){let k=!1;if(ee!==null){let Se=ee.texture.format;k=v.has(Se)}if(k){let Se=ee.texture.type,Ne=g.has(Se),Me=Fe.getClearColor(),Ee=Fe.getClearAlpha(),Ue=Me.r,Oe=Me.g,Je=Me.b;Ne?(T[0]=Ue,T[1]=Oe,T[2]=Je,T[3]=Ee,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=Ue,E[1]=Oe,E[2]=Je,E[3]=Ee,I.clearBufferiv(I.COLOR,0,E))}else B|=I.COLOR_BUFFER_BIT}L&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),q=_},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),D!==null&&D.dispose(),Fe.dispose(),ge.dispose(),K.dispose(),We.dispose(),Ve.dispose(),w.dispose(),oe.dispose(),z.dispose(),_e.dispose(),ye.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Dt),le.removeEventListener("sessionend",ct),$t.stop()};function nt(_){_.preventDefault(),Uu("WebGLRenderer: Context Lost."),N=!0}function ke(){Uu("WebGLRenderer: Context Restored."),N=!1;let _=gt.autoReset,L=ve.enabled,W=ve.autoUpdate,B=ve.needsUpdate,k=ve.type;Ge(),gt.autoReset=_,ve.enabled=L,ve.autoUpdate=W,ve.needsUpdate=B,ve.type=k}function xe(_){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function it(_){let L=_.target;L.removeEventListener("dispose",it),Pt(L)}function Pt(_){wn(_),Ve.remove(_)}function wn(_){let L=Ve.get(_).programs;L!==void 0&&(L.forEach(function(W){te.releaseProgram(W)}),(_.isShaderMaterial||_.isNodeMaterial)&&te.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,W,B,k,Se){L===null&&(L=Ze);let Ne=k.isMesh&&k.matrixWorld.determinantAffine()<0,Me=Tn(_,L,W,B,k);he.setMaterial(B,Ne);let Ee=W.index,Ue=1;if(B.wireframe===!0){if(Ee=z.getWireframeAttribute(W),Ee===void 0)return;Ue=2}let Oe=W.drawRange,Je=W.attributes.position,Le=Oe.start*Ue,Ke=(Oe.start+Oe.count)*Ue;Se!==null&&(Le=Math.max(Le,Se.start*Ue),Ke=Math.min(Ke,(Se.start+Se.count)*Ue)),Ee!==null?(Le=Math.max(Le,0),Ke=Math.min(Ke,Ee.count)):Je!=null&&(Le=Math.max(Le,0),Ke=Math.min(Ke,Je.count));let bt=Ke-Le;if(bt<0||bt===1/0)return;_e.setup(k,B,Me,W,Ee);let dt,xt=Y;if(Ee!==null&&(dt=x.get(Ee),xt=Q,xt.setIndex(dt)),k.isMesh)B.wireframe===!0?(he.setLineWidth(B.wireframeLinewidth*He()),xt.setMode(I.LINES)):xt.setMode(I.TRIANGLES);else if(k.isLine){let sn=B.linewidth;sn===void 0&&(sn=1),he.setLineWidth(sn*He()),k.isLineSegments?xt.setMode(I.LINES):k.isLineLoop?xt.setMode(I.LINE_LOOP):xt.setMode(I.LINE_STRIP)}else k.isPoints?xt.setMode(I.POINTS):k.isSprite&&xt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if($e.get("WEBGL_multi_draw"))xt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let sn=k._multiDrawStarts,Be=k._multiDrawCounts,un=k._multiDrawCount,_t=Ee?x.get(Ee).bytesPerElement:1,_s=Ve.get(B).currentProgram.getUniforms();for(let rn=0;rn<un;rn++)_s.setValue(I,"_gl_DrawID",rn),xt.render(sn[rn]/_t,Be[rn])}else if(k.isInstancedMesh)xt.renderInstances(Le,bt,k.count);else if(W.isInstancedBufferGeometry){let sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Be=Math.min(W.instanceCount,sn);xt.renderInstances(Le,bt,Be)}else xt.render(Le,bt)};function je(_,L,W,B){q!==null&&_.isNodeMaterial&&q.setObject(B,_),ce===!0&&$.setState(_,W,!1),_.transparent===!0&&_.side===Pn&&_.forceSinglePass===!1?(_.side=dn,_.needsUpdate=!0,Li(_,L,B),_.side=ms,_.needsUpdate=!0,Li(_,L,B),_.side=Pn):Li(_,L,B)}this.compile=function(_,L,W=null){W===null&&(W=_),q!==null&&q.renderStart(_,L,W),y=K.get(W),y.init(L),S.push(y),W.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),_!==W&&_.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),q!==null&&q.updateLights(y.state.lightsArray),Re=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Re),ce===!0&&$.setGlobalState(this.clippingPlanes,L),q!==null&&ve.render(y.state.shadowsArray,W,L);let B=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Se=k.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let Me=Se[Ne];je(Me,W,L,k),B.add(Me)}else je(Se,W,L,k),B.add(Se)}),y=S.pop(),q!==null&&q.renderEnd(),B},this.compileAsync=function(_,L,W=null){let B=this.compile(_,L,W);return new Promise(k=>{function Se(){if(B.forEach(function(Ne){let Ee=Ve.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&B.delete(Ne)}),B.size===0){k(_);return}setTimeout(Se,10)}$e.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let lt=null;function gn(_){lt&&lt(_)}function Dt(){$t.stop()}function ct(){$t.start()}let $t=new xd;$t.setAnimationLoop(gn),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(_){lt=_,le.setAnimationLoop(_),_===null?$t.stop():$t.start()},le.addEventListener("sessionstart",Dt),le.addEventListener("sessionend",ct),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;q!==null&&q.renderStart(_,L);let W=le.enabled===!0&&le.isPresenting===!0,B=D!==null&&(ee===null||W)&&D.begin(A,ee);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(L),L=le.getCamera()),_.isScene===!0&&_.onBeforeRender(A,_,L,ee),y=K.get(_,S.length),y.init(L),y.state.textureUnits=We.getTextureUnits(),S.push(y),re.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ue.setFromArrayCamera(L):J.setFromProjectionMatrix(re,Bn,L.reversedDepth),Re=this.localClippingEnabled,ce=$.init(this.clippingPlanes,Re),P=ge.get(_,p.length),P.init(),p.push(P),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();Ne!==null&&Xn(Ne,L,-1/0,A.sortObjects)}Xn(_,L,0,A.sortObjects),P.finish(),q!==null&&q.updateLights(y.state.lightsArray),A.sortObjects===!0&&P.sort(we,ze),Qe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Qe&&Fe.addToRenderList(P,_),this.info.autoReset===!0&&this.info.reset(),ce===!0&&$.beginShadows();let k=y.state.shadowsArray;if(ve.render(k,_,L),ce===!0&&$.endShadows(),(B&&D.hasRenderPass())===!1){let Ne=P.opaque,Me=P.transmissive;if(y.setupLights(),L.isArrayCamera){let Ee=L.cameras;if(Me.length>0)for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Je=Ee[Ue];rt(Ne,Me,_,Je)}Qe&&Fe.render(_);for(let Ue=0,Oe=Ee.length;Ue<Oe;Ue++){let Je=Ee[Ue];tn(P,_,Je,Je.viewport)}}else Me.length>0&&rt(Ne,Me,_,L),Qe&&Fe.render(_),tn(P,_,L)}ee!==null&&H===0&&(We.updateMultisampleRenderTarget(ee),We.updateRenderTargetMipmap(ee)),B&&D.end(A),_.isScene===!0&&_.onAfterRender(A,_,L),_e.resetDefaultState(),G=-1,se=null,S.pop(),S.length>0?(y=S[S.length-1],We.setTextureUnits(y.state.textureUnits),ce===!0&&$.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,q!==null&&q.renderEnd()};function Xn(_,L,W,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)y.pushLight(_),_.castShadow&&y.pushShadow(_);else if(_.isSprite){let Ne=L.isArrayCamera?ue:J;if(!_.frustumCulled||_.intersectsFrustum(Ne)){B&&be.setFromMatrixPosition(_.matrixWorld).applyMatrix4(re);let Me=oe.update(_),Ee=_.material;Ee.visible&&P.push(_,Me,Ee,W,be.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let Ne=L.isArrayCamera?ue:J;if(!_.frustumCulled||_.intersectsFrustum(Ne)){let Me=oe.update(_),Ee=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),be.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),be.copy(Me.boundingSphere.center)),be.applyMatrix4(_.matrixWorld).applyMatrix4(re)),Array.isArray(Ee)){let Ue=Me.groups;for(let Oe=0,Je=Ue.length;Oe<Je;Oe++){let Le=Ue[Oe],Ke=Ee[Le.materialIndex];Ke&&Ke.visible&&P.push(_,Me,Ke,W,be.z,Le,L)}}else Ee.visible&&P.push(_,Me,Ee,W,be.z,null,L)}}}let Se=_.children;for(let Ne=0,Me=Se.length;Ne<Me;Ne++)Xn(Se[Ne],L,W,B)}function tn(_,L,W,B){let{opaque:k,transmissive:Se,transparent:Ne}=_;y.setupLightsView(W),ce===!0&&$.setGlobalState(A.clippingPlanes,W),B&&he.viewport(pe.copy(B)),k.length>0&&wt(k,L,W),Se.length>0&&wt(Se,L,W),Ne.length>0&&wt(Ne,L,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function rt(_,L,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[B.id]===void 0){let Le=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[B.id]=new zt(1,1,{generateMipmaps:!0,type:Le?Dn:Ln,minFilter:ei,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Se=y.state.transmissionRenderTarget[B.id],Ne=B.viewport||pe;Se.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(O),X=A.getClearAlpha(),X<1&&A.setClearColor(16777215,.5),A.clear(),Qe&&Fe.render(W);let Oe=A.toneMapping;A.toneMapping=zn;let Je=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),y.setupLightsView(B),ce===!0&&$.setGlobalState(A.clippingPlanes,B),wt(_,W,B),We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Ke=0,bt=L.length;Ke<bt;Ke++){let dt=L[Ke],{object:xt,geometry:sn,material:Be,group:un}=dt;if(Be.side===Pn&&xt.layers.test(B.layers)){let _t=Be.side;Be.side=dn,Be.needsUpdate=!0,ts(xt,W,B,sn,Be,un),Be.side=_t,Be.needsUpdate=!0,Le=!0}}Le===!0&&(We.updateMultisampleRenderTarget(Se),We.updateRenderTargetMipmap(Se))}A.setRenderTarget(Me,Ee,Ue),A.setClearColor(O,X),Je!==void 0&&(B.viewport=Je),A.toneMapping=Oe}function wt(_,L,W){let B=L.isScene===!0?L.overrideMaterial:null;for(let k=0,Se=_.length;k<Se;k++){let Ne=_[k],{object:Me,geometry:Ee,group:Ue}=Ne,Oe=Ne.material;Oe.allowOverride===!0&&B!==null&&(Oe=B),Me.layers.test(W.layers)&&ts(Me,L,W,Ee,Oe,Ue)}}function ts(_,L,W,B,k,Se){q!==null&&k.isNodeMaterial&&q.setObject(_,k),_.onBeforeRender(A,L,W,B,k,Se),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(A,L,W,B,_,Se),k.transparent===!0&&k.side===Pn&&k.forceSinglePass===!1?(k.side=dn,k.needsUpdate=!0,A.renderBufferDirect(W,L,B,k,_,Se),k.side=ms,k.needsUpdate=!0,A.renderBufferDirect(W,L,B,k,_,Se),k.side=Pn):A.renderBufferDirect(W,L,B,k,_,Se),_.onAfterRender(A,L,W,B,k,Se)}function ns(_){let L=0;for(let W of _)W.texture!==null&&L++;return L}function Li(_,L,W){L.isScene!==!0&&(L=Ze);let B=Ve.get(_),k=y.state.lights,Se=y.state.shadowsArray,Ne=k.state.version,Me=te.getParameters(_,k.state,Se,L,W,y.state.lightProbeGridArray),Ee=te.getProgramCacheKey(Me),Ue=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=w.get(_.envMap||B.environment,Oe),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",it),Ue=new Map,B.programs=Ue,B.programVariants=new Map);let Je=Ue.get(Ee);if(Je!==void 0){if(B.currentProgram===Je&&B.lightsStateVersion===Ne)return vn(_,Me),Je}else Me.uniforms=te.getUniforms(_),q!==null&&_.isNodeMaterial&&q.build(_,W,Me),_.onBeforeCompile(Me,A),Je=te.acquireProgram(Me,Ee),Ue.set(Ee,Je),B.uniforms=Me.uniforms;let Le=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Le.clippingPlanes=$.uniform),vn(_,Me),B.needsLights=ci(_),B.lightsStateVersion=Ne,B.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.sunLights.value=k.state.sun,Le.sunLightShadows.value=k.state.sunShadow,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.sunShadowMatrix.value=k.state.sunShadowMatrix,Le.sunShadowCascade.value=k.state.sunShadowCascade,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=ns(y.state.lightProbeGridArray),B.currentProgram=Je,B.uniformsList=null,Je}function Za(_,L,W,B,k){let Se=Ve.get(_),Ne=Se.currentProgram.id+","+B+","+k,Me=Se.programVariants.get(Ne);return Me===void 0?(Me=Li(_,L,W),Se.programVariants.set(Ne,Me)):(Se.currentProgram=Me,Se.uniformsList=null,Se.outputColorSpace=B,Se.toneMapping=k),Me}function nn(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=wr.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function vn(_,L){let W=Ve.get(_);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Tn(_,L,W,B,k){L.isScene!==!0&&(L=Ze),We.resetTextureUnits();let Se=L.fog,Ne=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,Me=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ft.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ue=w.get(B.envMap||Ne,Ee),Oe=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Le=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color,dt=zn;B.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(dt=A.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,sn=xt!==void 0?xt.length:0,Be=Ve.get(B),un=y.state.lights;if(ce===!0&&(Re===!0||_!==se)){let Tt=_===se&&B.id===G;$.setState(B,_,Tt)}let _t=!1,_s=!1;B.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==un.state.version||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Ue||B.fog===!0&&Be.fog!==Se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==$.numPlanes||Be.numIntersection!==$.numIntersection)||Be.vertexAlphas!==Oe||Be.vertexTangents!==Je||Be.morphTargets!==Le||Be.morphNormals!==Ke||Be.morphColors!==bt||Be.morphTargetsCount!==sn||Be.numLightProbeGrids!==ns(y.state.lightProbeGridArray)?_t=!0:(Be.outputColorSpace!==Me||Be.toneMapping!==dt)&&(_s=!0):(_t=!0,Be.__version=B.version);let rn=Be.currentProgram;(_t===!0||_s===!0)&&(rn=_s===!0?Za(B,L,k,Me,dt):Li(B,L,k),q&&B.isNodeMaterial&&q.onUpdateProgram(B,rn,Be));let $a=!1,is=!1,ys=!1,mt=rn.getUniforms(),Yt=Be.uniforms;if(he.useProgram(rn.program)&&($a=!0,is=!0,ys=!0),B.id!==G&&(G=B.id,is=!0),$a||se!==_){he.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),mt.setValue(I,"projectionMatrix",_.projectionMatrix),mt.setValue(I,"viewMatrix",_.matrixWorldInverse);let Ht=mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(I,Ie.setFromMatrixPosition(_.matrixWorld)),pt.logarithmicDepthBuffer&&mt.setValue(I,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&mt.setValue(I,"isOrthographic",_.isOrthographicCamera===!0),se!==_&&(se=_,is=!0,ys=!0)}if(Be.needsLights&&(un.state.sunShadowMap.length>0&&mt.setValue(I,"sunShadowMap",un.state.sunShadowMap,We),un.state.directionalShadowMap.length>0&&mt.setValue(I,"directionalShadowMap",un.state.directionalShadowMap,We),un.state.spotShadowMap.length>0&&mt.setValue(I,"spotShadowMap",un.state.spotShadowMap,We),un.state.pointShadowMap.length>0&&mt.setValue(I,"pointShadowMap",un.state.pointShadowMap,We)),k.isSkinnedMesh){mt.setOptional(I,k,"bindMatrix"),mt.setOptional(I,k,"bindMatrixInverse");let Tt=k.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),mt.setValue(I,"boneTexture",Tt.boneTexture,We))}k.isBatchedMesh&&(mt.setOptional(I,k,"batchingTexture"),mt.setValue(I,"batchingTexture",k._matricesTexture,We),mt.setOptional(I,k,"batchingIdTexture"),mt.setValue(I,"batchingIdTexture",k._indirectTexture,We),mt.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(I,"batchingColorTexture",k._colorsTexture,We));let Yn=W.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&C.update(k,W,rn),(is||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,mt.setValue(I,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Yt.envMapIntensity.value=L.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=D1()),is){if(mt.setValue(I,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&Fn(Yt,ys),Se&&B.fog===!0&&fe.refreshFogUniforms(Yt,Se),fe.refreshMaterialUniforms(Yt,B,ie,j,y.state.transmissionRenderTarget[_.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Tt=b,Ht=0;for(let hi of y.state.lightProbeGridArray)hi.texture!==null&&(Tt.textures[Ht]=hi.texture,Tt.min[Ht]=hi.boundingBox.min,Tt.max[Ht]=hi.boundingBox.max,Tt.resolution[Ht]=hi.resolution,Tt.intensity[Ht]=hi.intensity,Ht++);for(let hi in Tt)Tt[hi].length=Ht;Yt.probesSH.value=Tt.textures,Yt.probesMin.value=Tt.min,Yt.probesMax.value=Tt.max,Yt.probesResolution.value=Tt.resolution,Yt.probesIntensity.value=Tt.intensity}wr.upload(I,nn(Be),Yt,We)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(wr.upload(I,nn(Be),Yt,We),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&mt.setValue(I,"center",k.center),mt.setValue(I,"modelViewMatrix",k.modelViewMatrix),mt.setValue(I,"normalMatrix",k.normalMatrix),mt.setValue(I,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){let Tt=B.uniformsGroups;for(let Ht=0,hi=Tt.length;Ht<hi;Ht++){let Eh=Tt[Ht];ye.update(Eh,rn),ye.bind(Eh,rn)}}return rn}function Fn(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function ci(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(_,L,W){let B=Ve.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ve.get(_.texture).__webglTexture=L,Ve.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let W=Ve.get(_);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,W=0){ee=_,Z=L,H=W;let B=null,k=!1,Se=!1;if(_){let Me=Ve.get(_);if(Me.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(I.FRAMEBUFFER,Me.__webglFramebuffer),pe.copy(_.viewport),Te.copy(_.scissor),ae=_.scissorTest,he.viewport(pe),he.scissor(Te),he.setScissorTest(ae),G=-1;return}else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(_);else if(Me.__hasExternalTextures)We.rebindTextures(_,Ve.get(_.texture).__webglTexture,Ve.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Oe=_.depthTexture;if(Me.__boundDepthTexture!==Oe){if(Oe!==null&&Ve.has(Oe)&&(_.width!==Oe.image.width||_.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(Se=!0);let Ue=Ve.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?B=Ue[L][W]:B=Ue[L],k=!0):_.samples>0&&We.useMultisampledRTT(_)===!1?B=Ve.get(_).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[W]:B=Ue,pe.copy(_.viewport),Te.copy(_.scissor),ae=_.scissorTest}else pe.copy(Ce).multiplyScalar(ie).round(),Te.copy(De).multiplyScalar(ie).round(),ae=Pe;if(W!==0&&(B=R),he.bindFramebuffer(I.FRAMEBUFFER,B)&&he.drawBuffers(_,B),he.viewport(pe),he.scissor(Te),he.setScissorTest(ae),k){let Me=Ve.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,W)}else if(Se){let Me=L;for(let Ee=0;Ee<_.textures.length;Ee++){let Ue=Ve.get(_.textures[Ee]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ee,Ue.__webglTexture,W,Me)}}else if(_!==null&&W!==0){let Me=Ve.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,W)}G=-1};function ui(_){let L=Ve.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=pt.textureFormatReadable(_.format),L.__typeReadable=pt.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,W,B,k,Se,Ne,Me=0){if(!(_&&_.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ue=he.getBoundFramebuffer(I.READ_FRAMEBUFFER);he.bindFramebuffer(I.READ_FRAMEBUFFER,Ee);try{let Oe=_.textures[Me],Je=Oe.format,Le=Oe.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let Ke=ui(Oe);if(Ke.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&W>=0&&W<=_.height-k&&I.readPixels(L,W,B,k,de.convert(Je),de.convert(Le),Se)}finally{he.bindFramebuffer(I.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(_,L,W,B,k,Se,Ne,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(L>=0&&L<=_.width-B&&W>=0&&W<=_.height-k){let Ue=he.getBoundFramebuffer(I.READ_FRAMEBUFFER);he.bindFramebuffer(I.READ_FRAMEBUFFER,Ee);let Oe=_.textures[Me],Je=Oe.format,Le=Oe.type;_.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let Ke=ui(Oe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),I.readPixels(L,W,B,k,de.convert(Je),de.convert(Le),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(I.READ_FRAMEBUFFER,Ue);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hf(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(bt),I.deleteSync(dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,W=0){let B=Math.pow(2,-W),k=Math.floor(_.image.width*B),Se=Math.floor(_.image.height*B),Ne=L!==null?L.x:0,Me=L!==null?L.y:0;We.setTexture2D(_,0),he.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Ne,Me,k,Se),he.unbindTexture()},this.copyTextureToTexture=function(_,L,W=null,B=null,k=0,Se=0){let Ne,Me,Ee,Ue,Oe,Je,Le,Ke,bt,dt=_.isCompressedTexture?_.mipmaps[Se]:_.image;if(W!==null)Ne=W.max.x-W.min.x,Me=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Oe=W.min.y,Je=W.isBox3?W.min.z:0;else{let mt=Math.pow(2,-k);Ne=Math.floor(_.width*mt),Me=Math.floor(_.height*mt),_.isDataArrayTexture?Ee=dt.depth:_.isData3DTexture?Ee=Math.floor(dt.depth*mt):Ee=1,Ue=0,Oe=0,Je=0}B!==null?(Le=B.x,Ke=B.y,bt=B.z):(Le=0,Ke=0,bt=0);let xt=de.convert(L.format),sn=de.convert(L.type),Be;L.isData3DTexture?(We.setTexture3D(L,0),Be=I.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(We.setTexture2DArray(L,0),Be=I.TEXTURE_2D_ARRAY):(We.setTexture2D(L,0),Be=I.TEXTURE_2D),he.activeTexture(I.TEXTURE0),he.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(I.UNPACK_ALIGNMENT,L.unpackAlignment);let un=he.getParameter(I.UNPACK_ROW_LENGTH),_t=he.getParameter(I.UNPACK_IMAGE_HEIGHT),_s=he.getParameter(I.UNPACK_SKIP_PIXELS),rn=he.getParameter(I.UNPACK_SKIP_ROWS),$a=he.getParameter(I.UNPACK_SKIP_IMAGES);he.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),he.pixelStorei(I.UNPACK_SKIP_PIXELS,Ue),he.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),he.pixelStorei(I.UNPACK_SKIP_IMAGES,Je);let is=_.isDataArrayTexture||_.isData3DTexture,ys=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let mt=Ve.get(_),Yt=Ve.get(L),Yn=Ve.get(mt.__renderTarget),Tt=Ve.get(Yt.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,Yn.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ht=0;Ht<Ee;Ht++)is&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.get(_).__webglTexture,k,Je+Ht),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,Se,bt+Ht)),I.blitFramebuffer(Ue,Oe,Ue+Ne,Oe+Me,Le,Ke,Le+Ne,Ke+Me,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Ve.has(_)){let mt=Ve.get(_),Yt=Ve.get(L);he.bindFramebuffer(I.READ_FRAMEBUFFER,F),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let Yn=0;Yn<Ee;Yn++)is?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,mt.__webglTexture,k,Je+Yn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,k),ys?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,Se,bt+Yn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,Se),k!==0?I.blitFramebuffer(Ue,Oe,Ue+Ne,Oe+Me,Le,Ke,Le+Ne,Ke+Me,I.COLOR_BUFFER_BIT,I.NEAREST):ys?I.copyTexSubImage3D(Be,Se,Le,Ke,bt+Yn,Ue,Oe,Ne,Me):I.copyTexSubImage2D(Be,Se,Le,Ke,Ue,Oe,Ne,Me);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ys?_.isDataTexture||_.isData3DTexture?I.texSubImage3D(Be,Se,Le,Ke,bt,Ne,Me,Ee,xt,sn,dt.data):L.isCompressedArrayTexture?I.compressedTexSubImage3D(Be,Se,Le,Ke,bt,dt.width,dt.height,Ee,xt,dt.data):I.texSubImage3D(Be,Se,Le,Ke,bt,Ne,Me,Ee,xt,sn,dt):_.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Se,Le,Ke,Ne,Me,xt,sn,dt.data):_.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Se,Le,Ke,dt.width,dt.height,xt,dt.data):I.texSubImage2D(I.TEXTURE_2D,Se,Le,Ke,Ne,Me,xt,sn,dt);he.pixelStorei(I.UNPACK_ROW_LENGTH,un),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t),he.pixelStorei(I.UNPACK_SKIP_PIXELS,_s),he.pixelStorei(I.UNPACK_SKIP_ROWS,rn),he.pixelStorei(I.UNPACK_SKIP_IMAGES,$a),Se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&I.generateMipmap(Be),he.unbindTexture()},this.initRenderTarget=function(_){Ve.get(_).__webglFramebuffer===void 0&&We.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?We.setTextureCube(_,0):_.isData3DTexture?We.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?We.setTexture2DArray(_,0):We.setTexture2D(_,0),he.unbindTexture()},this.resetState=function(){Z=0,H=0,ee=null,he.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Xi=Math.min(innerWidth,innerHeight)<620,Jt=Xi?45056:90112,o2=Math.PI*2,Vn=6,bi=`
vec3 iron(float t){t=clamp(t,0.,1.)*5.;
 vec3 c=mix(vec3(.0012,.0008,.006),vec3(.030,.006,.150),clamp(t,0.,1.));
 c=mix(c,vec3(.270,.010,.290),clamp(t-1.,0.,1.));c=mix(c,vec3(.840,.085,.075),clamp(t-2.,0.,1.));
 c=mix(c,vec3(1.,.430,.030),clamp(t-3.,0.,1.));return mix(c,vec3(1.,.930,.720),clamp(t-4.,0.,1.));}
`,ni=`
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
`,ju=`
uniform float uSolid;
float solidAt(vec3 p){float b=0.;if(uBt<2.6){float d=length(p-uBurst);b=exp(-pow((d-uBt*6.5)/(.7+uBt*.5),2.))*exp(-uBt*1.1)*1.7;}
 return uSolid*1.62-(vn(p*1.1)*.22+clamp(p.y/6.,0.,1.)*.30+clamp(p.x/12.+.5,0.,1.)*.66)-b;}
`;var Zt={bpm:68,bar:3.5294117647058822,arr:[0,4,8,12,16,20,24,28,32,36,40,44],end:180,kick:[[7.059,.5],[8.824,.6],[10.588,.55],[11.471,.5],[12.353,.65],[12.794,.6],[13.235,.8],[14.118,1],[15.662,1],[16.324,1],[17.647,1],[19.191,1],[19.853,1],[21.176,1],[22.721,1],[23.382,1],[24.485,.6],[24.706,1],[26.25,1],[26.912,1],[28.235,1],[29.779,1],[30.441,1],[31.765,1],[33.309,1],[33.971,1],[35.294,1],[36.838,1],[37.5,1],[38.603,.6],[38.824,1],[40.368,1],[41.029,1],[42.353,1],[44.559,1],[45.882,1],[48.088,1],[49.412,1],[51.618,1],[52.941,1],[55.147,1],[56.471,1],[58.676,1],[60,1],[62.206,1],[63.529,1],[65.735,1],[67.059,1],[69.265,1],[70.588,1],[72.132,1],[72.794,1],[74.118,1],[75.662,1],[76.324,1],[77.647,1],[79.191,1],[79.853,1],[80.956,.6],[81.176,1],[83.382,1],[84.706,1],[86.25,1],[86.912,1],[88.235,1],[89.779,1],[90.441,1],[91.765,1],[93.309,1],[93.971,1],[95.074,.6],[95.294,1],[97.5,1],[112.941,1],[114.485,1],[115.147,1],[116.471,1],[118.015,1],[118.676,1],[120,1],[121.544,1],[122.206,1],[123.529,1],[125.074,1],[125.735,1],[127.059,1],[129.265,1],[130.588,1],[132.794,1],[134.118,1],[135.662,1],[136.324,1],[137.647,1],[139.853,1],[141.176,1],[143.382,1],[144.706,1],[146.912,1],[148.235,1],[149.779,1],[150.441,1],[151.765,1],[153.971,1],[155.294,1],[156.838,1],[157.5,1],[158.824,1],[160.368,1],[161.029,1],[162.353,1],[163.897,1],[164.559,1],[165.662,.6],[165.882,1],[167.426,1],[168.088,1],[169.412,1]],snare:[[15,1],[16.765,1],[18.529,1],[20.294,1],[20.846,.25],[22.059,1],[23.824,1],[25.588,1],[27.353,1],[29.118,1],[30.882,1],[32.647,1],[34.412,1],[34.963,.25],[36.176,1],[37.941,1],[39.706,1],[41.471,1],[43.235,1],[45,1],[46.765,1],[48.529,1],[50.294,1],[52.059,1],[53.824,1],[55.588,1],[57.353,1],[59.118,1],[60.882,1],[62.647,1],[64.412,1],[66.176,1],[67.941,1],[69.706,1],[71.471,1],[73.235,1],[75,1],[76.765,1],[77.316,.25],[78.529,1],[80.294,1],[82.059,1],[83.824,1],[85.588,1],[87.353,1],[89.118,1],[90.882,1],[91.434,.25],[92.647,1],[94.412,1],[96.176,1],[113.824,1],[115.588,1],[117.353,1],[119.118,1],[119.669,.25],[120.882,1],[122.647,1],[124.412,1],[126.176,1],[127.941,1],[129.706,1],[131.471,1],[133.235,1],[133.787,.25],[135,1],[136.765,1],[138.529,1],[140.294,1],[142.059,1],[143.824,1],[145.588,1],[147.353,1],[147.904,.25],[149.118,1],[150.882,1],[152.647,1],[154.412,1],[156.176,1],[157.941,1],[159.706,1],[161.471,1],[162.022,.25],[163.235,1],[165,1],[166.765,1],[169.412,.8]],hat:[14.1176,14.5588,15.4412,15.8824,16.3235,17.2059,17.6471,18.0882,18.9706,19.1176,19.2647,19.4118,19.8529,20.7353,21.1765,21.6176,22.5,22.9412,23.3824,24.2647,24.7059,25.1471,26.0294,26.4706,26.9118,28.2353,28.6765,29.5588,30,30.4412,31.3235,31.7647,32.2059,33.0882,33.2353,33.3824,33.5294,33.9706,34.8529,35.2941,35.7353,36.6176,37.0588,37.5,38.3824,38.8235,39.2647,40.1471,40.5882,41.0294,42.7941,43.6765,44.5588,45.4412,46.3235,47.2059,47.3529,47.5,48.0882,48.9706,49.8529,50.7353,51.6176,52.5,53.3824,54.2647,55.1471,56.9118,57.7941,58.6765,59.5588,60.4412,61.3235,61.4706,61.6176,62.2059,63.0882,63.9706,64.8529,65.7353,66.6176,67.5,68.3824,69.2647,70.5882,71.0294,71.9118,72.3529,72.7941,73.6765,74.1176,74.5588,75.4412,75.5882,75.7353,75.8824,76.3235,77.2059,77.6471,78.0882,78.9706,79.4118,79.8529,80.7353,81.1765,81.6176,82.5,82.9412,83.3824,84.7059,85.1471,86.0294,86.4706,86.9118,87.7941,88.2353,88.6765,89.5588,89.7059,89.8529,90,90.4412,91.3235,91.7647,92.2059,93.0882,93.5294,93.9706,94.8529,95.2941,95.7353,96.6176,97.0588,97.5,113.3824,114.2647,115.1471,116.0294,116.9118,117.7941,117.9412,118.0882,118.6765,119.5588,120.4412,121.3235,122.2059,123.0882,123.9706,124.8529,125.7353,127.5,128.3824,129.2647,130.1471,131.0294,131.9118,132.0588,132.2059,132.7941,133.6765,134.5588,135.4412,136.3235,137.2059,138.0882,138.9706,139.8529,141.6176,142.5,143.3824,144.2647,145.1471,146.0294,146.1765,146.3235,146.9118,147.7941,148.6765,149.5588,150.4412,151.3235,152.2059,153.0882,153.9706,155.2941,155.7353,156.6176,157.0588,157.5,158.3824,158.8235,159.2647,160.1471,160.2941,160.4412,160.5882,161.0294,161.9118,162.3529,162.7941,163.6765,164.1176,164.5588,165.4412,165.8824,166.3235,167.2059,167.6471,168.0882],section:[.0585,.0694,.084,.1504,.3545,.3324,.3263,.3264,.3367,.326,.3196,.321,.3231,.3068,.2997,.2947,.3212,.3075,.3004,.296,.3318,.3199,.3136,.3001,.3374,.3222,.3172,.3017,.2343,.1588,.2179,.2159,.3433,.3276,.3254,.3267,.3328,.3195,.3163,.3152,.3427,.3301,.3262,.3285,.3797,.3601,.3596,.3565,.3112,.1484,.0297]};var Pd={muzigal:[[[[[-.1928,-.1609],[-.1845,-.2228],[-.1716,-.2807],[-.1534,-.334],[-.1331,-.3754],[-.1081,-.4127],[-.0782,-.4456],[-.0434,-.4743],[-.0019,-.5],[-.1271,-.5],[-.1544,-.4734],[-.1797,-.4364],[-.1979,-.3932],[-.2105,-.3383],[-.2105,-.1629],[-.2022,-.102],[-.1968,-.102]]],[[[-.1726,-.102],[.1279,-.4416],[.1795,-.5],[.0628,-.5],[.0221,-.4758],[-.0089,-.4536],[-.0375,-.4294],[-.0636,-.403],[-.0871,-.3743],[-.1082,-.3434],[-.1268,-.3104],[-.1432,-.2754],[-.1574,-.2385],[-.1721,-.1921],[-.1928,-.102]]],[[[-.3515,.5],[-.2365,.5],[-.2365,-.5],[-.3515,-.5]]],[[[-.2085,-.1],[-.2085,-.0596],[-.2085,.5],[-.1772,.473],[-.1307,.4258],[-.0961,.3854],[-.067,.3449],[-.0441,.3045],[-.0304,.2708],[-.0217,.2371],[-.0185,.2034],[-.0217,.1629],[-.0327,.1225],[-.051,.082],[-.0761,.0416],[-.1016,.0079],[-.137,-.0326],[-.1772,-.073]]],[[[-.1477,-.0596],[-.0959,-.0191],[-.0577,.0146],[-.0186,.0551],[.0076,.0888],[.0274,.1225],[.0404,.1562],[.0462,.1899],[.0456,.2169],[.0384,.2506],[.024,.2843],[.0028,.318],[-.0246,.3517],[-.0577,.3854],[-.1041,.4258],[-.1665,.473],[-.2085,.5],[-.1467,.473],[-.055,.4258],[.0132,.3854],[.0707,.3449],[.1093,.3112],[.1384,.2775],[.1575,.2438],[.1639,.2236],[.1661,.2101],[.1665,.1966],[.1639,.1764],[.1575,.1562],[.1473,.136],[.1221,.1022],[.0791,.0618],[.0236,.0213],[-.043,-.0191],[-.1328,-.0663],[-.2085,-.1]]],[[[-.1037,-.0596],[-.0143,-.0191],[.0516,.0146],[.1191,.0551],[.1643,.0888],[.1985,.1225],[.2134,.1427],[.2209,.1562],[.2285,.1764],[.231,.1899],[.23,.2169],[.2264,.2303],[.2174,.2506],[.1926,.2843],[.1561,.318],[.1088,.3517],[.0516,.3854],[-.0284,.4258],[-.136,.473],[-.2085,.5],[-.1163,.473],[.0207,.4258],[.1226,.3854],[.2084,.3449],[.266,.3112],[.3095,.2775],[.3285,.2573],[.338,.2438],[.3476,.2236],[.3508,.2101],[.3515,.1966],[.3476,.1764],[.338,.1562],[.3228,.136],[.3095,.1225],[.2852,.1022],[.2556,.082],[.221,.0618],[.1381,.0213],[.0387,-.0191],[-.0955,-.0663],[-.2085,-.1],[-.1701,-.0865]]]]],vayuvega:[[[[[-.625,.5],[-.35,.5],[-.119,-.06],[.35,.5],[.625,.5],[-.2125,-.5]]]],[[[[-.2615,.5],[-.1115,.5],[-.0379,.3215],[.1116,.5],[.2616,.5],[-.0889,.0815]]]]],kanti:[[[[[.0904,-.0386],[.1259,-.0696],[.1684,-.1135],[.2091,-.1626],[.2563,-.2274],[.302,-.2984],[.3387,-.3624],[.374,-.4308],[.4061,-.5],[.1189,-.5],[.0721,-.3915],[.031,-.3069],[-.0051,-.2412],[-.0951,-.0877],[-.0083,-.0542],[.0646,-.0193]]],[[[-.7024,-.5],[-.6622,-.3315],[-.6265,-.1997],[-.5872,-.0682],[-.5508,.0443],[-.5116,.1565],[-.4695,.2682],[-.4246,.3796],[-.3729,.5],[-.1706,.5],[-.2554,.2355],[-.3292,-.0229],[-.389,-.2612],[-.4401,-.5]]],[[[-.2847,-.075],[-.2298,.0058],[-.2029,.0364],[-.0765,.1467],[-.0051,.2026],[.1139,.2871],[.2122,.36],[.3902,.5],[.7024,.5],[.5173,.3455],[.333,.2007],[.2311,.1251],[.147,.0656],[.1055,.0385],[.0637,.0142],[.0078,-.0141],[-.0616,-.0436],[-.1296,-.0675],[-.171,-.0766],[-.2281,-.0793]]]]],noolu:[[[[[.1527,-.2031],[.123,-.254],[.0942,-.295],[.057,-.3392],[.0224,-.3735],[-.0206,-.4091],[-.0594,-.4353],[-.0995,-.4573],[-.1475,-.4774],[-.1962,-.4913],[-.238,-.498],[-.2862,-.4999],[-.3267,-.4962],[-.366,-.4878],[-.4036,-.4746],[-.4393,-.4569],[-.478,-.4307],[-.513,-.3989],[-.5398,-.3674],[-.5669,-.3262],[-.5863,-.2875],[-.602,-.246],[-.6154,-.1947],[-.6233,-.1408],[-.6257,-.0931],[-.624,-.0445],[-.6168,.0128],[-.6063,.0617],[-.5919,.11],[-.5737,.1573],[-.5479,.2105],[-.5221,.254],[-.4882,.3015],[-.4616,.3331],[-.4333,.3625],[-.4034,.3894],[-.3721,.4137],[-.3397,.4353],[-.3064,.4539],[-.2723,.4696],[-.2308,.4841],[-.196,.4927],[-.1542,.4987],[-.1197,.5],[-.0858,.4979],[-.0526,.4926],[-.0204,.4839],[.0106,.472],[.042,.4558],[.0025,.4287],[-.0289,.4418],[-.0634,.4514],[-.0992,.4566],[-.1298,.4575],[-.1609,.4555],[-.1985,.4489],[-.2361,.4381],[-.2734,.423],[-.3099,.4039],[-.3396,.385],[-.3683,.3634],[-.4013,.3344],[-.4273,.3078],[-.4518,.2791],[-.4746,.2485],[-.4995,.2097],[-.5215,.1688],[-.5404,.1263],[-.5561,.0826],[-.5665,.0455],[-.5757,7e-4],[-.5814,-.0442],[-.5833,-.0886],[-.5821,-.125],[-.5773,-.1675],[-.5689,-.2085],[-.5591,-.2411],[-.5442,-.278],[-.526,-.3123],[-.5047,-.3436],[-.4804,-.3716],[-.4534,-.396],[-.4291,-.4134],[-.4031,-.428],[-.3703,-.4418],[-.3416,-.4501],[-.312,-.4553],[-.2816,-.4575],[-.2507,-.4567],[-.2195,-.4527],[-.1881,-.4458],[-.1506,-.4335],[-.1196,-.4201],[-.0892,-.4039],[-.0537,-.3809],[-.0252,-.3589],[.0022,-.3344],[.0282,-.3078],[.071,-.2548],[.0924,-.2229],[.1117,-.1895],[.129,-.1548],[.1441,-.1191],[.1569,-.0826],[.1674,-.0455],[.1766,-7e-4],[.1822,.0442],[.1842,.0886],[.1825,.1322],[.177,.1745],[.168,.2151],[.1554,.2537],[.142,.2846],[.1789,.3053],[.2028,.246],[.2177,.1871],[.2254,.125],[.2259,.0607],[.2176,-.0128],[.2028,-.0779],[.181,-.1417]]],[[[.5479,-.2105],[.5221,-.254],[.4933,-.295],[.4616,-.3331],[.4274,-.3681],[.391,-.3995],[.3528,-.427],[.3131,-.4505],[.2723,-.4696],[.2308,-.4841],[.189,-.4941],[.1473,-.4992],[.1061,-.4996],[.0658,-.4951],[.0268,-.4859],[-.0106,-.472],[-.042,-.4558],[-.0025,-.4287],[.0233,-.4398],[.0459,-.4471],[.0752,-.4536],[.0992,-.4566],[.1484,-.4567],[.2048,-.4474],[.2486,-.4335],[.2978,-.4107],[.3454,-.3809],[.3905,-.3445],[.4323,-.3022],[.4702,-.2548],[.5072,-.1963],[.5345,-.1406],[.5584,-.0752],[.5731,-.0156],[.5814,.0442],[.5829,.1105],[.5784,.1606],[.5689,.2085],[.5569,.2474],[.5385,.2898],[.5157,.3283],[.4888,.3626],[.4627,.3882],[.4291,.4134],[.3978,.4306],[.3589,.4455],[.318,.4545],[.2755,.4576],[.232,.4547],[.1881,.4458],[.1443,.4311],[.1013,.4107],[.0654,.3889],[.0252,.3589],[-.0075,.3293],[-.0431,.2908],[-.071,.2548],[-.1004,.2097],[-.1258,.1618],[-.1441,.1191],[-.1614,.0678],[-.1753,.0082],[-.1822,-.0442],[-.1842,-.0959],[-.1811,-.1464],[-.173,-.195],[-.16,-.2411],[-.142,-.2846],[-.1789,-.3053],[-.1955,-.2671],[-.2072,-.2317],[-.2162,-.1947],[-.2225,-.1564],[-.2259,-.1171],[-.2264,-.0769],[-.2233,-.0281],[-.2176,.0128],[-.2092,.0536],[-.1954,.102],[-.181,.1417],[-.1641,.1804],[-.1447,.2179],[-.123,.254],[-.0992,.2883],[-.0734,.3207],[-.0457,.351],[-.0104,.3842],[.027,.4137],[.0594,.4353],[.0928,.4539],[.1337,.4723],[.1683,.4841],[.2101,.4941],[.2449,.4987],[.2862,.4999],[.32,.4971],[.3595,.4895],[.3975,.4771],[.4276,.4633],[.4563,.4464],[.4884,.4222],[.513,.3989],[.5398,.3674],[.5596,.3385],[.5802,.3007],[.5946,.2671],[.6084,.2244],[.6168,.1871],[.6233,.1408],[.6257,.0931],[.6245,.0526],[.6194,.0036],[.612,-.0373],[.5995,-.086],[.5862,-.1259],[.5703,-.165]]],[[[-.0498,.3843],[-.0834,.3497],[-.1242,.3544],[-.1647,.3509],[-.2106,.3382],[-.2517,.319],[-.2872,.2962],[-.3213,.2683],[-.3571,.2314],[-.3861,.1944],[-.4149,.1488],[-.439,.1],[-.4579,.049],[-.4701,.0028],[-.4782,-.0492],[-.4803,-.1002],[-.4763,-.149],[-.4664,-.1946],[-.4565,-.2227],[-.4441,-.2486],[-.4294,-.2722],[-.4125,-.2931],[-.3935,-.3112],[-.3727,-.3263],[-.3463,-.34],[-.3221,-.3481],[-.2968,-.3529],[-.2705,-.3544],[-.2435,-.3524],[-.2115,-.3457],[-.1839,-.3364],[-.1565,-.3239],[-.1295,-.3083],[-.0989,-.2863],[-.0737,-.2644],[-.0497,-.24],[-.0096,-.1895],[.0243,-.1328],[.0511,-.0719],[.0639,-.0317],[.0722,.003],[.0778,.0377],[.081,.0778],[.0805,.1168],[.0772,.149],[.0712,.1798],[.0612,.2128],[.093,.2461],[.107,.2081],[.1166,.1682],[.1221,.126],[.1233,.0822],[.1204,.0373],[.1118,-.0145],[.1,-.0598],[.0842,-.1042],[.0678,-.1412],[.0487,-.1769],[.0273,-.2108],[-5e-4,-.2478],[-.0264,-.277],[-.054,-.3035],[-.0829,-.3271],[-.113,-.3475],[-.1439,-.3646],[-.1754,-.3781],[-.2071,-.3881],[-.2387,-.3943],[-.2699,-.3967],[-.3005,-.3952],[-.3301,-.39],[-.3584,-.381],[-.3852,-.3683],[-.4102,-.3521],[-.4332,-.3325],[-.4539,-.3097],[-.4722,-.284],[-.4879,-.2554],[-.5008,-.2245],[-.5107,-.1913],[-.5177,-.1563],[-.5216,-.1199],[-.5225,-.0822],[-.5202,-.0438],[-.5148,-.0049],[-.508,.0275],[-.4971,.0662],[-.4834,.1042],[-.4669,.1412],[-.4478,.1769],[-.4264,.2108],[-.4028,.2427],[-.3772,.2723],[-.3499,.2993],[-.3211,.3234],[-.2912,.3443],[-.2604,.362],[-.229,.3761],[-.1974,.3867],[-.1605,.3943],[-.119,.3966],[-.0837,.3931]]],[[[.0498,-.3843],[.0834,-.3497],[.1242,-.3544],[.1647,-.3509],[.206,-.3399],[.2517,-.319],[.2916,-.293],[.3254,-.2644],[.3571,-.2314],[.3861,-.1944],[.4149,-.1488],[.439,-.1],[.4579,-.049],[.4701,-.0028],[.4782,.0492],[.4803,.1002],[.4763,.149],[.4664,.1946],[.4546,.2271],[.4418,.2527],[.4267,.2758],[.4095,.2963],[.3868,.3166],[.3654,.3307],[.3423,.3416],[.318,.3492],[.2924,.3534],[.266,.3543],[.2389,.3517],[.2115,.3457],[.1839,.3364],[.1565,.3239],[.1251,.3054],[.0989,.2863],[.0536,.2443],[.013,.1944],[-.0066,.1644],[-.0243,.1328],[-.0511,.0719],[-.0639,.0317],[-.0722,-.003],[-.0778,-.0377],[-.081,-.0778],[-.0805,-.1168],[-.0772,-.149],[-.0712,-.1798],[-.0612,-.2128],[-.093,-.2461],[-.107,-.2081],[-.1166,-.1682],[-.1221,-.126],[-.1233,-.0822],[-.1204,-.0373],[-.1132,.0081],[-.1019,.0533],[-.0842,.1042],[-.0678,.1412],[-.0487,.1769],[-.0235,.2163],[5e-4,.2478],[.0264,.277],[.054,.3035],[.0829,.3271],[.113,.3475],[.1439,.3646],[.1754,.3781],[.2071,.3881],[.2387,.3943],[.2699,.3967],[.3005,.3952],[.3301,.39],[.3584,.381],[.3852,.3683],[.4102,.3521],[.4332,.3325],[.4539,.3097],[.4722,.284],[.4879,.2554],[.5008,.2245],[.5107,.1913],[.5177,.1563],[.5216,.1199],[.5225,.0822],[.5202,.0438],[.5159,.0114],[.508,-.0275],[.4971,-.0662],[.4834,-.1042],[.4669,-.1412],[.4478,-.1769],[.4264,-.2108],[.4028,-.2427],[.3772,-.2723],[.3499,-.2993],[.3211,-.3234],[.2912,-.3443],[.2604,-.362],[.2238,-.3781],[.1921,-.3881],[.1605,-.3943],[.1241,-.3967],[.0837,-.3931]]],[[[-.0085,.4202],[-.0396,.3938],[-.0605,.4006],[-.0859,.406],[-.1335,.4089],[-.1824,.4029],[-.2098,.3958],[-.2372,.3861],[-.2857,.3621],[-.3272,.3342],[-.3713,.2959],[-.4075,.2566],[-.4438,.207],[-.4749,.153],[-.5,.0957],[-.5186,.0363],[-.5303,-.0239],[-.5348,-.0835],[-.5321,-.1414],[-.5222,-.1961],[-.5096,-.2359],[-.4956,-.2675],[-.4788,-.2965],[-.4557,-.3268],[-.4333,-.3493],[-.4086,-.3685],[-.3772,-.3864],[-.3485,-.3977],[-.3183,-.4051],[-.287,-.4087],[-.2495,-.4079],[-.2167,-.4029],[-.1783,-.3923],[-.1456,-.379],[-.1135,-.3621],[-.0821,-.3417],[-.0519,-.318],[-.0231,-.2913],[.004,-.2617],[.0291,-.2297],[.0521,-.1954],[.0726,-.1592],[.0905,-.1215],[.1056,-.0826],[.1195,-.0363],[.1292,.0105],[.1341,.0505],[.1357,.0966],[.133,.1414],[.1271,.1783],[.1164,.2192],[.1026,.2547],[.1317,.2776],[.1489,.2355],[.1627,.1842],[.1697,.1366],[.1718,.0802],[.1675,.0223],[.1569,-.0359],[.1427,-.0864],[.1209,-.1427],[.101,-.1833],[.0781,-.2222],[.0526,-.259],[.0246,-.2932],[-.0055,-.3246],[-.0374,-.3529],[-.071,-.3778],[-.1057,-.3991],[-.1414,-.4165],[-.1777,-.4299],[-.2141,-.4392],[-.2504,-.4442],[-.2862,-.445],[-.3212,-.4415],[-.355,-.4337],[-.3873,-.4218],[-.4178,-.4057],[-.4463,-.3858],[-.4723,-.3622],[-.4957,-.335],[-.5162,-.3047],[-.5337,-.2714],[-.548,-.2355],[-.5589,-.1973],[-.5664,-.1573],[-.5703,-.1157],[-.5707,-.073],[-.5675,-.0296],[-.5607,.0141],[-.5505,.0577],[-.5369,.1007],[-.52,.1427],[-.5001,.1833],[-.4772,.2222],[-.4517,.259],[-.4238,.2932],[-.3937,.3246],[-.3562,.3573],[-.3224,.3817],[-.2875,.4023],[-.2517,.4191],[-.2093,.4335],[-.1729,.4414],[-.1307,.4452],[-.1011,.4443],[-.0665,.4394],[-.0386,.432]]],[[[.0085,-.4202],[.0396,-.3938],[.0605,-.4006],[.0859,-.406],[.1335,-.4089],[.1824,-.4029],[.2098,-.3958],[.2372,-.3861],[.2857,-.3621],[.3272,-.3342],[.3666,-.3005],[.4075,-.2566],[.4438,-.207],[.4749,-.153],[.5,-.0957],[.5186,-.0363],[.5303,.0239],[.5348,.0835],[.5321,.1414],[.5222,.1961],[.5117,.2304],[.4956,.2675],[.4788,.2965],[.4592,.3227],[.4372,.3458],[.4128,.3656],[.3819,.3841],[.3534,.3961],[.3183,.4051],[.287,.4087],[.2549,.4083],[.2167,.4029],[.1838,.3941],[.1511,.3815],[.1135,.3621],[.0821,.3417],[.0519,.318],[.0231,.2913],[-.004,.2617],[-.0291,.2297],[-.0521,.1954],[-.0726,.1592],[-.0905,.1215],[-.1056,.0826],[-.1195,.0363],[-.1292,-.0105],[-.1346,-.0571],[-.1357,-.0966],[-.1336,-.1351],[-.1271,-.1783],[-.1164,-.2192],[-.1026,-.2547],[-.1317,-.2776],[-.1489,-.2355],[-.1627,-.1842],[-.1697,-.1366],[-.1718,-.0802],[-.1675,-.0223],[-.1569,.0359],[-.1403,.0935],[-.1209,.1427],[-.101,.1833],[-.0781,.2222],[-.0526,.259],[-.0246,.2932],[.0055,.3246],[.0374,.3529],[.071,.3778],[.1057,.3991],[.1414,.4165],[.1777,.4299],[.2141,.4392],[.2504,.4442],[.2862,.445],[.3212,.4415],[.355,.4337],[.3873,.4218],[.4178,.4057],[.4463,.3858],[.4723,.3622],[.4957,.335],[.5162,.3047],[.5337,.2714],[.548,.2355],[.5589,.1973],[.5664,.1573],[.5703,.1157],[.5707,.073],[.5675,.0296],[.5607,-.0141],[.5505,-.0577],[.5369,-.1007],[.52,-.1427],[.5001,-.1833],[.4772,-.2222],[.4472,-.2649],[.4189,-.2987],[.3885,-.3296],[.3562,-.3573],[.3224,-.3817],[.2875,-.4023],[.2457,-.4215],[.2093,-.4335],[.1668,-.4423],[.1307,-.4452],[.1011,-.4443],[.0665,-.4394],[.0386,-.432]]]]]};var Qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gn=(i,e,t)=>i+(e-i)*t,Ca=Math.PI/180,Yi=(i,e,t)=>(t=Qt((t-i)/(e-i)),t*t*(3-2*t)),nc={type:1e3/1360,poster1:900/1260,poster2:900/1260,photo:4/3,build:1200/940,word:1500/520,chip:400/600,home:1.6},Ra={muzigal:{mat:0,pat:1,chips:5,small:1200/520,flut:1,rad:.05,sets:[["#ffb21a","#9a7bf0","#ff4a2e","#fff1dc","#4a1056"],["#9a7bf0","#2b0b3a","#ffb21a","#fff1dc","#2b0b3a"],["#ff4a2e","#ffb21a","#2b0b3a","#fff1dc","#fff1dc"],["#2b0b3a","#9a7bf0","#ff4a2e","#ffb21a","#ffb21a"]],wide:{field:[-2,3.6,5.5,-1.5,-1.3,4.9],mark:[-2.05,3.75,2.7,.7],type:[-5.75,3.35,3,-4,-.5],word:[2.75,5.3,4.4,2,.1],build:[6.2,5.05,2.6,4,-.6],poster1:[4.75,2.55,2.4,3.5,.35],poster2:[6.75,2.2,2.2,7,0],photo:[1.75,2.55,4.2,-2,.55],small:[3.55,.3,2.3,-6,1.1],home:[-5.55,1.05,2.3,3,.5],chips:i=>[-3.75+i*.93,1.12,.9,-1.2,.95]},tall:{field:[-.6,9.1,9.6,-2,-1.3,6.2],mark:[-.6,9.3,3.4,.8],type:[-3.2,3.9,4,-4,-.4],word:[1.9,5.65,6.4,2,.4],build:[3.6,12.2,4.2,4,-.5],poster1:[3.4,1.7,3.5,4,.3],poster2:[.4,.9,3.2,-3,.1],photo:[2.2,8.6,5.6,3,.2],small:[-3,.2,4,-7,1],home:[-3.3,12.4,4.4,-3,.2],chips:i=>[-3.9+i*1.75,6.95,1.65,-1,.9]}},vayuvega:{mat:1,pat:2,chips:4,small:1200/760,flut:.7,rad:.012,sets:[["#ff3b2f","#0d0b0a","#0d0b0a","#ede6da","#0d0b0a"],["#0d0b0a","#ff3b2f","#4a403a","#ede6da","#ff3b2f"],["#ede6da","#0d0b0a","#ff3b2f","#0d0b0a","#ff3b2f"],["#0d0b0a","#ede6da","#ff3b2f","#4a403a","#ff3b2f"]],wide:{field:[2,3.5,6.3,0,-1.3,4.9],mark:[2.1,3.5,3,.9],type:[-5.4,3.6,3,0,-.3],poster1:[-2.95,3.5,2.7,-2,.3],poster2:[6.15,3.55,2.75,2,-.2],photo:[-1.05,1.55,3.6,1.5,.7],word:[4.55,.62,4,0,.8],build:[-.55,5.25,2.7,-2,-.3],small:[6.6,5.6,2.2,3,.3],home:[-4.35,1.05,2.3,0,.8],chips:i=>[1.55+i*.95+.9,5.85-i*.2,.9,-9,.5]},tall:{field:[.4,8.9,10,0,-1.3,7],mark:[.4,9.2,4.2,.9],type:[-3.4,3.7,4.1,0,-.3],poster1:[.9,3.2,3.9,2,.2],poster2:[4.4,3.9,3.6,3,-.1],photo:[-2.3,12.6,5.2,-2,.1],word:[1.6,6,6.8,0,.7],build:[3.6,12.4,4.4,3,0],small:[-3.7,6.4,3.3,-2,.4],home:[2.9,.6,4.4,0,.6],chips:i=>[-4.2+i*1.55,.35,1.45,-9,.5]}},kanti:{mat:2,pat:3,chips:6,small:520/1020,flut:.55,rad:.09,sets:[["#f2a100","#17120a","#17120a","#e6e3dc","#f3f0e8"],["#b4101c","#e6e3dc","#e6e3dc","#101114","#e6e3dc"],["#0f5a3c","#e6e3dc","#17120a","#f2a100","#f2a100"],["#e6e3dc","#101114","#4d6f8f","#b4101c","#b4101c"]],wide:{field:[3,3.5,6.4,1.5,-1.3,4.8],mark:[3.05,3.65,2.5,.9],photo:[-.95,3.95,4.6,-2,.2],type:[6.3,3.1,2.7,5,.2],poster1:[-5.2,3.5,2.75,-4,.15],poster2:[-3.2,4.1,2.45,-2,-.05],word:[4.6,.72,3.8,1.5,.8],build:[.55,5.85,2.3,3,-.5],small:[5,5.2,.92,13,.7],home:[-4.75,1.15,2.3,-3,.8],chips:i=>{let e=(-46+i*18.4)*Ca;return[-.85+Math.sin(e)*2.5,-.55+Math.cos(e)*2.3,.98,-e/Ca,.9+i*.02]}},tall:{field:[.3,9.2,10,1,-1.3,6.6],mark:[.3,9.4,3.6,.9],photo:[-1.3,5.2,6.6,-2,.2],type:[3.8,4.4,3.7,5,0],poster1:[-3.6,1.5,3.5,-4,.1],poster2:[-.4,1.4,3.3,1,-.1],word:[1.6,7,6.4,1.5,.6],build:[-3.3,12.6,4.2,-3,-.2],small:[4.7,7.6,1.4,12,.8],home:[3.2,.3,4,2,.5],chips:i=>{let e=(-50+i*20)*Ca;return[2.6+Math.sin(e)*3.2,9.8+Math.cos(e)*3,1.5,-e/Ca,.4+i*.02]}}},noolu:{mat:3,pat:4,chips:5,small:1200/620,flut:1.35,rad:.03,line:1,sets:[["#b1c3c7","#15233a","#b81f2f","#f3f6f7","#b81f2f"],["#15233a","#f3f6f7","#b81f2f","#e0a03a","#e0a03a"],["#b81f2f","#f3f6f7","#e0a03a","#15233a","#f3f6f7"],["#e0a03a","#15233a","#b81f2f","#f3f6f7","#f3f6f7"]],wide:{field:[-.2,3.2,5.5,0,-1.3,4.7],mark:[-.2,3.35,2.3,.9],poster2:[-5.75,3.35,2.8,-2,-.1],type:[-3.55,3,2.65,2.5,.3],photo:[4,3.45,4.1,-2,.2],poster1:[6.5,2.9,2.5,3,-.2],word:[2.3,.78,4,1,.7],build:[2.55,5.45,2.4,-4,-.3],small:[5.5,.72,2.3,-4,.8],home:[-5.35,1,2.3,3,.6],chips:i=>[-3+i*1.12,4.78+.055*Math.pow(i-2.4,2),1,(i-2.4)*-2.2,.7]},tall:{field:[0,8.6,9.8,0,-1.3,6.6],mark:[0,8.9,3.3,.9],poster2:[-3.6,3.4,3.8,-3,0],type:[3.7,3.7,3.7,3,0],photo:[.7,5.4,5.8,-2,.2],poster1:[.2,1.4,3.3,1,.1],word:[-1.2,6.9,5.4,1,.5],build:[3.7,6.9,3.6,4,.3],small:[-3.4,.4,3.8,-5,.6],home:[3.4,.2,4,2,.5],chips:i=>[-4+i*2,12.5+.1*Math.pow(i-2,2),1.8,(i-2)*-2.4,.7]}}},ic=["plan","sign","field","type","word","build","poster1","poster2","photo","small","home","chip0","chip1","chip2","chip3","chip4","chip5"],F1={plan:[0,2.5],sign:[0,3],field:[3,0],photo:[3,0],word:[3,1],type:[3,1],poster1:[3,1.75],chip0:[3,1.75],chip1:[3,1.9],chip2:[3,2.05],poster2:[3,2.5],chip3:[3,2.5],chip4:[3,2.65],chip5:[3,2.8],build:[3,3],small:[3,3],home:[3,3.45],flips:[1,1.75,3]},O1={plan:[0,.9],sign:[0,1.15],field:[3,0],photo:[3,.1],word:[3,.35],type:[3,.3],poster1:[3,.45],chip0:[3,.5],chip1:[3,.57],chip2:[3,.64],chip3:[3,.71],chip4:[3,.78],chip5:[3,.85],poster2:[3,.6],build:[3,.7],small:[3,.95],home:[3,1.1],flips:[.7]},B1={muzigal:{c:["#5d1768","#ffb21a","#9a7bf0","#ff4a2e","#fff1dc"],t:["#fff1dc","#2b0b3a","#2b0b3a","#fff1dc","#5d1768"],say:["#ff4a2e","#fff1dc","#ffb21a"]},vayuvega:{c:["#0d0b0a","#ff3b2f","#ede6da","#4a403a"],t:["#ede6da","#0d0b0a","#0d0b0a","#ede6da"],say:["#ede6da","#0d0b0a","#ff3b2f"]},kanti:{c:["#f2a100","#4d6f8f","#b4101c","#0f5a3c","#e6e3dc","#101114"],t:["#17120a","#f3f0e8","#f3f0e8","#f3f0e8","#17120a","#f3f0e8"],say:["#e6e3dc","#b4101c","#ffffff"]},noolu:{c:["#15233a","#b81f2f","#b1c3c7","#e0a03a","#f3f6f7"],t:["#f3f6f7","#f3f6f7","#15233a","#15233a","#15233a"],say:["#b1c3c7","#15233a","#f3f6f7"]}},z1=(i,e)=>i<0?Math.pow(Qt(1+i/e),2.4):1+.055*Math.exp(-i*5.5)*Math.sin(i*15),Id=`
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
`,Ld=`
float strip(vec3 r,vec3 d,float w,float l){vec3 u=normalize(cross(d,vec3(0.,1.,0.)));float a=dot(r,u),b=r.y-d.y;return smoothstep(w,w*.2,abs(a))*smoothstep(l,l*.5,abs(b))*step(0.,dot(r,d));}
/* the lights in the room, as a shiny thing sees them */
vec3 room(vec3 R){return strip(R,normalize(vec3(-.62,.40,.66)),.17,.75)*vec3(1.,.97,.92)*1.5+strip(R,normalize(vec3(.30,.75,.58)),.10,.5)*vec3(1.,.95,.9)*1.1+strip(R,normalize(vec3(.88,.12,.38)),.10,.9)*vec3(1.,.48,.12)*1.1+strip(R,normalize(vec3(-.95,.0,.25)),.12,.9)*vec3(.55,.22,1.)*.9+smoothstep(-.4,1.,R.y)*vec3(.10,.095,.12);}
`,k1=`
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
 gl_FragColor=vec4(o,a*al);}`;function Dd(i,e){let t=new Bi,n=new _n(1,1,40,28),s={},r=new fr(new Uint8Array([20,12,26,255]),1,1);r.needsUpdate=!0;let a=`
uniform vec2 uSz;uniform float uCurl,uFl,uSeed,uOut,uBill;uniform float uTime;uniform vec3 uKick;varying vec2 vQ;varying vec3 vN,vW;varying float vS;
${ni}${wi}
const float M=.55;
vec3 cloth(vec2 q){ // bent round an upright roll by the wind, then flapping from the edge that is held
 float s=q.x+uSz.x*.5,k=uCurl;float x=abs(k)>1e-3?sin(k*s)/k:s,z=abs(k)>1e-3?(1.-cos(k*s))/k:0.;x-=uSz.x*.5;
 float a=uFl*(.012+.018*uSz.x)*(.35+.65*smoothstep(0.,uSz.x,s));float ph=q.x*1.15-uTime*2.1+uSeed;
 z+=a*(sin(ph+q.y*.55)+.45*sin(ph*1.9+q.y*1.3+1.7))*(1.+uKick.x*1.2)+uBill*(1.-pow(abs(q.x/uSz.x*2.),2.))*(1.-pow(abs(q.y/uSz.y*2.),2.));return vec3(x,q.y+a*.25*sin(ph*.8),z);}
void main(){vec2 q=position.xy*(uSz+2.*M);const float e=.05;vec3 p=cloth(q),dx=cloth(q+vec2(e,0.))-p,dy=cloth(q+vec2(0.,e))-p;vN=normalize(mat3(modelMatrix)*normalize(cross(dx,dy)));
 vec4 w=modelMatrix*vec4(p,1.);float h;vec3 v=shove(w.xyz,h);w.z-=length(v)*.34*step(.001,uFl);vS=h;vW=w.xyz;vQ=q;gl_Position=projectionMatrix*viewMatrix*w;}`,o=`
uniform sampler2D uTex;uniform vec4 uCrop;uniform float uFilm,uMat,uDim,uHeat,uRad,uFade,uReveal,uFeather,uSeed,uOut,uTime,uHasT,uFlat;uniform vec2 uSz;uniform vec3 uKick;varying vec2 vQ;varying vec3 vN,vW;varying float vS;
${bi}${ni}${wi}${Id}${Ld}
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
 float a=max(ins,sh*(1.-ins));gl_FragColor=vec4((col*ins+iron(.46)*glow*(1.-ins))*uFade,a*uFade);}`.replaceAll("M_",".55"),l={blending:Gi,blendSrc:Wi,blendDst:In,blendSrcAlpha:Us,blendDstAlpha:In,transparent:!0,depthTest:!1,depthWrite:!1,side:Pn,extensions:{derivatives:!0}},c=()=>Array.from({length:4},()=>new tt),u=new Nt({vertexShader:a,fragmentShader:o,...l});ic.forEach((ae,O)=>{let X=u.clone();X.uniforms={uSz:{value:new me(1,1)},uCurl:{value:0},uFl:{value:0},uBill:{value:0},uSeed:{value:O*2.7},uOut:{value:0},uTex:{value:r},uHasT:{value:0},uCrop:{value:new ht(1,1,0,0)},uFilm:{value:0},uMat:{value:0},uHeat:{value:0},uRad:{value:.05},uFade:{value:1},uReveal:{value:99},uFeather:{value:0},uFlat:{value:1},uDim:{value:0},uCa:{value:c()},uCb:{value:c()},uPat:{value:0},uWipe:{value:99},uHits:{value:0},uWo:{value:new me},...i};let ne=new Ft(n,X);ne.frustumCulled=!1,ne.visible=!1,t.add(ne),s[ae]={o:ne,u:X.uniforms,r:Math.sin(O*91.7)*.5+.5,r2:Math.sin(O*37.3+2)*.5+.5,name:ae}});let f=ae=>Array.from({length:ae},()=>new tt),h={uAct:{value:0},uLand:{value:99},uOut:{value:0},uN:{value:5},uTall:{value:0},uTyAr:{value:2.5},uTyPx:{value:1120},uPix:{value:.01},uV:{value:new ht(0,2.5,14,8)},uEdge:{value:new U(.27,.9,0)},uPt:{value:new U},uBd:{value:new Float32Array(7)},uCol:{value:f(6)},uTx:{value:f(6)},uSay:{value:f(3)},uLab:{value:r},uTy:{value:r},uCa:{value:c()},uCb:{value:c()},uPat:{value:1},uWipe:{value:99},uHits:{value:0},uWo:{value:new me},...i},d=new Ft(new _n(1,1),new Nt({uniforms:h,vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:bi+ni+Id.replace("uniform vec3 uCa","uniform float uTime;uniform vec3 uKick;uniform vec3 uCa")+k1,...l}));d.frustumCulled=!1,d.visible=!1,d.renderOrder=1.9,d.position.z=-1.3,t.add(d);let m=new Nt({uniforms:{uM1:{value:new tt},uM2:{value:new tt},uMat:{value:0},uHeat:{value:0},uFade:{value:1},...i},vertexShader:"attribute float part;varying vec3 vN,vW,vL;varying float vP;void main(){vP=part;vL=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform vec3 uM1,uM2,uKick;uniform float uMat,uHeat,uFade,uTime;varying vec3 vN,vW,vL;varying float vP;${bi}${ni}${wi}${Ld}
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);if(dot(N,V)<0.)N=-N;vec3 c=vP>.5?uM2:uM1;float gl=.10,face=abs(N.z);vec3 n=N;
 if(uMat<.5)gl=.20;else if(uMat<1.5)gl=.16;else if(uMat<2.5){gl=.55;n=normalize(N+(vec3(vn(vec3(vL.xy*140.,1.)),vn(vec3(vL.xy*140.,7.)),0.)-.5)*.018);}
 else if(uMat<3.5){float tw=sin((vL.x+vL.y*.6)*150.);n=normalize(N+vec3(.35,.25,0.)*tw*.55);gl=.03;}else{n=normalize(N+vec3(0.,(vn(vec3(vL.x*6.,vL.y*220.,2.))-.5)*.30,0.));gl=.50;}
 float k=max(dot(n,normalize(vec3(-.45,.55,.70))),0.),b=max(dot(n,normalize(vec3(-.9,-.1,.2))),0.),w=max(dot(n,normalize(vec3(.92,.15,.2))),0.);
 vec3 R=reflect(-V,n);float fr=pow(1.-max(dot(n,V),0.),4.);float side=1.-smoothstep(.80,.97,abs(N.z));vec3 col=c*(.30+.66*k)+c*vec3(.55,.3,1.)*b*.4+c*vec3(1.,.6,.3)*w*.55+min(room(R),vec3(1.1))*(gl*mix(.16,.75,side)+fr*.25)*(uMat>1.5&&uMat<2.5||uMat>3.5?.4+c:vec3(1.));col*=mix(1.,.80,side*step(.25,dot(c,vec3(.33))));
 float h=clamp(uHeat+uKick.x*.10+smoothstep(.06,.5,warmth(vW))*.6,0.,1.);col=mix(col,iron(.45+.5*h)*(.5+1.3*h),smoothstep(.05,.9,h));gl_FragColor=vec4(col*uFade,uFade);}`,blending:Vi,side:Pn}),M={},v=.17;for(let ae in Ra){let O=[],X=[],ne=[];Pd[ae].forEach((we,ze)=>we.forEach(Ce=>{let De=ue=>ue.map(([ce,Re])=>new me(ce,Re)),Pe=new mr(De(Ce[0]));Ce.slice(1).forEach(ue=>Pe.holes.push(new Ps(De(ue))));let J=new da(Pe,{depth:v,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelOffset:-.01,bevelSegments:3,curveSegments:1});J.translate(0,0,-v/2),O.push(J.attributes.position.array),X.push(J.attributes.normal.array),ne.push(new Float32Array(J.attributes.position.count).fill(ze))}));let j=we=>{let ze=new Float32Array(we.reduce((De,Pe)=>De+Pe.length,0)),Ce=0;for(let De of we)ze.set(De,Ce),Ce+=De.length;return ze},ie=new fn;ie.setAttribute("position",new Vt(j(O),3)),ie.setAttribute("normal",new Vt(j(X),3)),ie.setAttribute("part",new Vt(j(ne),1)),M[ae]=ie}let g=new Ft(M.muzigal,m);g.frustumCulled=!1,g.visible=!1,g.renderOrder=3.4;let T=new _i;T.add(g);let E={uP:{value:new tt("#b81f2f")},uGo:{value:0},uFade:{value:1},...i},b=new Ft(new _n(1,1,260,1),new Nt({uniforms:E,vertexShader:"uniform float uTime;uniform vec3 uKick;varying vec2 vU;void main(){vU=uv;float x=(uv.x-.5)*26.;float y=5.90-.62*(1.-pow(x/11.,2.)*.55)+.05*sin(x*1.1-uTime*1.6)+uKick.x*.09*sin(x*3.4-uTime*9.);vec3 p=vec3(x,y+(uv.y-.5)*.085,.74);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform vec3 uP;uniform float uGo,uFade;varying vec2 vU;void main(){if(vU.x>uGo)discard;float a=smoothstep(0.,.25,vU.y)*smoothstep(1.,.75,vU.y);float t=.62+.5*abs(sin((vU.x*620.+vU.y*2.6)));gl_FragColor=vec4(uP*t*a,a)*uFade;}",...l}));b.frustumCulled=!1,b.visible=!1,b.renderOrder=2.95,t.add(b);let P={},y={key:null,show:0,glow:new tt(0,0,0),mk:new ht(0,0,0,1),pick:-1,big:null,over:-1,act:-1},p=new tt,S=[1,1,1,1,1,1],D={},A=-1.3,N=9,q=0,R=0,F=ae=>ae.short?[.235,.895,.4]:ae.w/ae.h<.8?[.372,.905,0]:[Math.max(.285,222/ae.H),.895,0];function V(ae){let[O,X,ne]=F(ae),j=ae.w/ae.h<.8;return{b:ae.y+(Math.max(0,O)-.5)*ae.h,t:ae.y+(X-.5)*ae.h,x:ae.x+ne*ae.w/2,w:ae.w*(1-ne),tall:j,get cy(){return(this.b+this.t)/2},get h(){return this.t-this.b}}}function Z(ae,O){let X=V(O),ne=X.tall?Ra[ae].tall:Ra[ae].wide,j=ne.mark,ie=H(ne,X,{x:j[0],y:j[1],w:j[2],h:j[2],r:0,z:j[3]});return X.tall?[[0,X.cy+.5,.9,Math.min(6.2,X.h*.42)],[0,X.cy+.3,1.2,X.h*.3],[X.w*1.5,X.cy,.9,4],[ie.x,ie.y,ie.z,ie.h]]:[[X.x-X.w*.17,X.cy,.9,X.h*.69],[X.x,X.cy+X.h*.1,1.2,X.h*.5],[X.w*1.2,X.cy,.9,3],[ie.x,ie.y,ie.z,ie.h]]}function H(ae,O,X){return O.tall?{...X,x:O.x+X.x*.96,y:O.b+O.h*.125+X.y*O.h*.87/13.6,w:X.w*.9,h:X.h*.9}:{...X,x:O.x+X.x*O.w/14.6,y:O.cy+(X.y-3.02)*O.h/6.5,w:X.w*O.h/6.15,h:X.h*O.h/6.15}}let ee=(ae,O,X,ne)=>{if(X==="plan")return ne.tall?null:{x:ne.x+ne.w*.275,y:ne.cy+ne.h*.06,w:ne.h*.92,h:ne.h*.92/nc.build,r:-.045,z:.25};if(X==="sign")return ne.tall?{x:ne.x+.3,y:ne.b+ne.h*.115,w:ne.w*.72,h:ne.w*.72/nc.word,r:.03,z:.6}:{x:ne.x+ne.w*.155,y:ne.b+ne.h*.2,w:ne.h*.78,h:ne.h*.78/nc.word,r:.035,z:.75};let j=X.startsWith("chip")?O.chips(+X[4]):O[X];if(!j||!j[2])return null;let ie=X==="field"?j[5]:j[2]/(X==="small"?ae.small:nc[X.startsWith("chip")?"chip":X]);return H(O,ne,{x:j[0],y:j[1],w:j[2],h:ie,r:j[3]*-Ca,z:j[4]})};function G({key:ae,act:O,sl:X,from:ne,back:j,on:ie,dir:we,ride:ze,time:Ce,dt:De,view:Pe,media:J,look:ue,ray:ce,live:Re}){let re=Ra[ae],Ie=V(Pe),be=Ie.tall,Ze=be?re.tall:re.wide,Qe=ze?F1:O1,He=P[ae]||{},I=B1[ae];y.key!==ae&&(y.key=ae,g.geometry=M[ae],y.pick=-1,y.big=null,ic.map(lt=>[lt,ee(re,Ze,lt,Ie)]).filter(lt=>lt[1]).sort((lt,gn)=>lt[1].z-gn[1].z).forEach(([lt],gn)=>{s[lt].ro=lt==="field"?2:2.1+gn*.05}));let ot=Math.round(O),$e=Math.max(j,ie);ot!==y.act&&(y.act=ot,y.pick=-1,y.big=null),N=Re?0:N+De;let pt=je=>{let lt=(je-ce.origin.z)/ce.direction.z;return[ce.origin.x+ce.direction.x*lt,ce.origin.y+ce.direction.y*lt]},he=(Pe.d-A)/Pe.d,gt=Pe.w*he,Ve=Pe.h*he,We=Pe.x*he,w=Pe.cy+(Pe.y-Pe.cy)*he,x=N>1.6||ze,z=h.uPt.value,oe=x?[We+(Ie.x-Pe.x)+Math.sin(Ce*(ze?1.8:.62))*Ie.w*.4,w+(Ie.cy-Pe.y)*he+Math.sin(Ce*(ze?2.4:.87)+1)*Ie.h*.26]:pt(A),te=1-Math.exp(-De*(x?3:14));z.x+=(oe[0]-z.x)*te,z.y+=(oe[1]-z.y)*te,z.z+=((x?.72:1)-z.z)*te;let fe=X[0],ge=0,K=0;for(let je of Qe.flips)fe>=je&&(ge++,K=je);if(!ze&&fe>9){let je=Math.floor((fe-9)/6);ge+=je+1,K=9+je*6}let $=re.sets.length,ve=re.sets[ge%$],Fe=re.sets[(ge+$-1)%$],C=fe-K,Y=F(Pe),Q=h,de=Qt(j*1.55);if(d.visible=O<2.999&&de<.999,d.visible){d.position.set(We,w,A),d.scale.set(gt*1.25,Ve*1.25,1),Q.uV.value.set(We,w,gt,Ve),Q.uEdge.value.set(...Y),Q.uTall.value=be?1:0,Q.uPix.value=Ve/Pe.px*.85,Q.uAct.value=O,Q.uOut.value=de,Q.uPat.value=re.pat;let je=Z(ae,Pe)[Math.min(3,Math.round(O))];Q.uWo.value.set(je[0]*he,je[1]),Q.uLand.value=ne<1.5?.2+Math.pow(Qt(ne/(ze?.55:.8)),.8)*(Math.hypot(gt,Ve)*.75+2):99,ve.slice(0,4).forEach((rt,wt)=>Q.uCb.value[wt].set(rt)),Fe.slice(0,4).forEach((rt,wt)=>Q.uCa.value[wt].set(rt)),Q.uWipe.value=ge&&C<1.2?Math.pow(Qt(C/.5),.75)*(Math.hypot(gt,Ve)*.75+2):99,Q.uHits.value=ge-(ge?Math.exp(-C*5):0);let lt=I.c.length;Q.uN.value=lt,I.c.forEach((rt,wt)=>{Q.uCol.value[wt].set(rt),Q.uTx.value[wt].set(I.t[wt])}),I.say.forEach((rt,wt)=>Q.uSay.value[wt].set(rt));let gn=be?(w+(Y[1]-.5)*Ve-z.y)/((Y[1]-Y[0])*Ve):((z.x-We)/gt+.5-Y[2])/(1-Y[2]),Dt=Q.uBd.value,ct=0;for(let rt=1;rt<lt;rt++)gn>Dt[rt]&&(ct=rt);if(ze){let rt=[0,1,1.75,2.5,3,3.5];ct=0,rt.forEach((wt,ts)=>{X[1]>=wt&&ts<lt&&(ct=ts)})}y.over=ct;let $t=0;for(let rt=0;rt<lt;rt++){let wt=y.pick>=0?y.pick===rt?1:1e-4:ct===rt?ze?3.4:2.5:1;S[rt]+=(wt-S[rt])*(1-Math.exp(-De*(ze?13:7))),$t+=S[rt]}let Xn=0;for(let rt=0;rt<7;rt++)Dt[rt]=rt>=lt?1:Xn/$t,rt<lt&&(Xn+=S[rt]);Q.uLab.value=He.names||r;let tn=be?He.sayT:He.sayW;Q.uTy.value=tn||r,Q.uTyAr.value=be?640/760:1120/440,Q.uTyPx.value=be?640:1120}let _e=Z(ae,Pe),ye=Math.min(2,Math.floor(O)),Ge=O-ye,le=Yi(.05,.95,Ge),nt=_e[ye],ke=_e[ye+1],xe=[0,1,2,3].map(je=>Gn(nt[je],ke[je],le));if(ye===2&&(xe=_e[3].slice(),xe[0]-=(1-le)*Ie.w*1.3),ye===1&&(xe=_e[1].slice(),xe[0]+=Math.pow(Ge,1.6)*Ie.w*1.5),y.mk.set(...xe),g.visible=$e<.16&&!(ye===2&&Ge<.02)&&O!==2,g.visible){let je=0;for(let tn of[0,...Qe.flips])fe>=tn&&O<.6&&(je+=tn?1-Math.pow(1-Qt((fe-tn)/.85),3):0);if(!ze&&fe>9&&O<.6&&(je+=Math.floor((fe-9)/6)+1-Math.pow(1-Qt(C/1.4),3)),ze&&ot===1){let tn=0,rt=0;for(let wt of[0,1,1.75,2.5,3])X[1]>=wt&&(tn++,rt=wt);je+=tn*.5-.5*Math.pow(1-Qt((X[1]-rt)/.8),3)}let lt=1+.16*Math.exp(-Math.max(0,ne)*3.2)*Math.cos(ne*9)+i.uKick.value.x*.05,gn=Qt(z.x-xe[0],-5,5)/5;g.position.set(xe[0],xe[1],xe[2]),g.scale.setScalar(xe[3]*lt),g.rotation.set(Qt((xe[1]-z.y)/6,-.5,.5)*.5,je*Math.PI*2+gn*(ot===0?1.15:.5)*Yi(.3,1.4,ne),0);let Dt=m.uniforms,ct=ot===1?I.t[y.pick>=0?y.pick:y.over]:ve[4],$t=ot===1?ct:ae==="vayuvega"?ve[0]==="#ede6da"?"#0d0b0a":"#ede6da":ve[4];Dt.uMat.value=re.mat;let Xn=1-Math.exp(-De*10);ot===1?(Dt.uM1.value.lerp(p.set(ct),Xn),Dt.uM2.value.lerp(p.set($t),Xn)):(Dt.uM1.value.set(ct),Dt.uM2.value.set($t)),Dt.uHeat.value=Math.max(1.1*Math.exp(-Math.max(ne,0)*2.6),$e*6,ye===2?(1-Ge)*.8:0),Dt.uFade.value=1-Yi(.1,.16,$e)}let it=null,Pt=-1,wn=y.big?1:0;y.dim=(y.dim||0)+(wn-(y.dim||0))*(1-Math.exp(-De*7));for(let je of ic){let lt=s[je],gn=ee(re,Ze,je,Ie),Dt=lt.o,ct=lt.u;if(!gn){Dt.visible=!1;continue}let[$t,Xn]=Qe[je],tn=je==="field",rt=je==="home",wt=je.startsWith("chip");if(wt&&+je[4]>=re.chips){Dt.visible=!1;continue}let ts=ze?.62:.8,ns=X[$t]-Xn,Li=$t?Math.max(3-O,ie):Math.max(O,j);if(ns<-ts||Li>.999){Dt.visible=!1,D[je]=0;continue}let Za=z1(ns,ts),nn=1-Za,{x:vn,y:Tn,z:Fn,w:ci,h:ui}=gn,_=gn.r,L=0,W=0;re.own?(wt||je==="small"?Tn-=nn*7:je==="poster1"||je==="home"||je==="plan"?vn+=nn*12:je==="poster2"||je==="sign"?Tn+=nn*9:vn-=nn*12,Fn+=nn*1.5):(vn+=nn*(-7-5*lt.r),Tn+=nn*((lt.r2-.5)*7),Fn+=nn*(6+3*lt.r),_+=nn*(lt.r-.5)*2.6,L=-nn*1.1,W=nn*(lt.r2-.5)*1.4);let B=rt&&we>0&&ie>0?0:Qt(Li*2.1-Qt((gn.x+7)/14)*.75-lt.r*.2);if(B*=B,vn+=B*19,Tn+=B*(lt.r2-.25)*8,Fn+=B*5,_+=B*(lt.r-.5)*3,L+=B*1.3,ot===3&&$t===3&&!tn&&Re&&!y.big&&Li<.02&&ns>.3){let[Oe,Je]=pt(Fn),Le=Math.cos(-_),Ke=Math.sin(-_),bt=Oe-vn,dt=Je-Tn;Math.abs(bt*Le-dt*Ke)<ci/2&&Math.abs(bt*Ke+dt*Le)<ui/2&&lt.ro>Pt&&(Pt=lt.ro,it=je)}let k=D[je]||(D[je]={a:0,b:0}),Se=1-Math.exp(-De*9);if(k.a+=((y.lifted===je&&!y.big?1:0)-k.a)*Se,k.b+=((y.big===je?1:0)-k.b)*(1-Math.exp(-De*7)),k.a>.001&&(Fn+=k.a*.9,_*=1-k.a*.8,ci*=1+k.a*.07,ui*=1+k.a*.07),k.b>.001){let Je=(Pe.d-2.4)/Pe.d,Le=Math.min(Ie.w*.88/ci,Ie.h*.94/ui)*Je,Ke=k.b;vn=Gn(vn,Ie.x*Je,Ke),Tn=Gn(Tn,Pe.cy+(Ie.cy-Pe.cy)*Je,Ke),Fn=Gn(Fn,2.4,Ke),ci*=Gn(1,Le,Ke),ui*=Gn(1,Le,Ke),_*=1-Ke}Dt.renderOrder=k.b>.02?3.3:lt.ro;let Ne=re.rad,Me=0,Ee=re.flut*(1+(1-Qt(Za))*2+B*3)*(1-k.b*.8),Ue=0;if(rt&&we>0&&ie>0&&(Ue=Yi(0,.86,ie),vn=Gn(vn,0,Ue),Tn=Gn(Tn,2.86,Ue),Fn=Gn(Fn,1.4,Ue),ci=Gn(ci,9.12,Ue),ui=Gn(ui,5.7,Ue),_*=1-Ue,Ne=Gn(Ne,.42,Ue),Me=.08*Ue,Ee*=1-Ue),Dt.visible=!(B>.995),!!Dt.visible)if(Dt.position.set(vn,Tn,Fn),Dt.rotation.set(W,L,_),ct.uSz.value.set(ci,ui),ct.uCurl.value=re.own?0:-(nn*1.05+B*.5)/Math.max(.8,ci*.32)*(nn<0?.5:1),ct.uFl.value=Ee*(tn?.4:1),ct.uBill.value=re.own?0:-i.uKick.value.x*.1,ct.uOut.value=B,ct.uMat.value=rt?0:tn&&re.mat===2?2:je==="photo"?0:re.mat,ct.uRad.value=Ne,ct.uFeather.value=Me,ct.uFlat.value=1-Ue,ct.uHeat.value=Math.max(ns<0?1:Math.exp(-ns*(ze?2.4:2)),Qt(B*1.6))*(rt?1-Ue:1),ct.uFade.value=1-Yi(.75,1,B),ct.uDim.value=y.dim*(1-k.b)*.72,tn){let Oe=Math.max(0,X[3]),Je=[0,1,2.5].filter(dt=>Oe>=dt).length+1,Le=re.sets[Je%$],Ke=re.sets[(Je+$-1)%$],bt=Oe-[0,0,1,2.5][Je];ct.uPat.value=re.pat,Le.slice(0,4).forEach((dt,xt)=>ct.uCb.value[xt].set(dt)),Ke.slice(0,4).forEach((dt,xt)=>ct.uCa.value[xt].set(dt)),ct.uWo.value.set(vn,Tn),ct.uReveal.value=99,ct.uWipe.value=ze&&Je>1&&bt<1.2?Math.pow(Qt(bt/.5),.75)*8:99,ct.uHits.value=Je}else if(rt){let Oe=e[J];ct.uTex.value=Oe.tex||r,ct.uFilm.value=Oe.tex&&Oe.tex===Oe.vt?1:0,ct.uCrop.value.copy(Oe.crop),ct.uHasT.value=0}else{let Oe=wt?He.chips:He[je==="plan"?"build":je==="sign"?"word":je];ct.uTex.value=Oe||r,ct.uHasT.value=Oe?1:0,wt&&ct.uCrop.value.set(1/re.chips,1,+je[4]/re.chips,0)}}return y.lifted=it,(y.big||y.dim>.3)&&(g.visible=g.visible&&y.dim<.3),b.visible=!!re.line&&!be&&O>2.5&&ie<.7,b.visible&&(E.uGo.value=Qt((X[3]+.6)/1.2)*1.01,E.uFade.value=(1-Yi(.1,.6,ie))*(1-y.dim*.7)*Yi(2.6,3,O)),y.glow.set(ve[0]).multiplyScalar((1-Qt($e*1.25))*(O>2?.9:.35)*(.1+.1*i.uKick.value.x)*Yi(0,.5,ne)),y.show=1-Yi(.1,.16,$e),t.visible=!0,y}function se(ae){let O=j=>{let ie=(j-ae.origin.z)/ae.direction.z;return[ae.origin.x+ae.direction.x*ie,ae.origin.y+ae.direction.y*ie]};if(y.act===1){let[j,ie]=O(A),we=h.uV.value,ze=h.uEdge.value,Ce=[(j-we.x)/we.z+.5,(ie-we.y)/we.w+.5];if(Ce[1]<ze.x||Ce[1]>ze.y)return"";h.uPt.value.x=j,h.uPt.value.y=ie;let De=h.uTall.value?(ze.y-Ce[1])/(ze.y-ze.x):(Ce[0]-ze.z)/(1-ze.z),Pe=h.uBd.value,J=0;for(let ue=1;ue<h.uN.value;ue++)De>Pe[ue]&&(J=ue);return y.pick=y.pick>=0?-1:J,"colour"}if(y.act!==3)return"";if(y.big)return y.big=null,"piece";let X=null,ne=0;for(let j of ic){let ie=s[j],we=ie.o;if(!we.visible||j==="field"||j==="home"||j==="plan"||j==="sign")continue;let[ze,Ce]=O(we.position.z),De=Math.cos(-we.rotation.z),Pe=Math.sin(-we.rotation.z),J=ze-we.position.x,ue=Ce-we.position.y,ce=ie.u.uSz.value;Math.abs(J*De-ue*Pe)<ce.x/2&&Math.abs(J*Pe+ue*De)<ce.y/2&&ie.ro>ne&&(ne=ie.ro,X=j)}return X&&(y.big=X),X?"piece":""}let pe=()=>{t.visible=g.visible=d.visible=!1,y.show=0,y.key=null,y.act=-1,y.big=null,y.pick=-1,y.dim=0,y.glow.setRGB(0,0,0)};pe();function Te(ae,O,X){let ne=M[ae],j=ne.attributes.position.array,ie=ne.attributes.normal.array,we=ne.attributes.part.array,ze=j.length/9,Ce=new Float64Array(ze),De=0;for(let Ie=0;Ie<ze;Ie++){let be=Ie*9,Ze=j[be+3]-j[be],Qe=j[be+4]-j[be+1],He=j[be+5]-j[be+2],I=j[be+6]-j[be],ot=j[be+7]-j[be+1],$e=j[be+8]-j[be+2];De+=Math.hypot(Qe*$e-He*ot,He*I-Ze*$e,Ze*ot-Qe*I),Ce[Ie]=De}let Pe=Ra[ae].sets[0],J=new tt(Pe[4]).convertLinearToSRGB(),ue=new tt(ae==="vayuvega"?"#ede6da":Pe[4]).convertLinearToSRGB(),ce=[],Re=7,re=()=>(Re=Re*16807%2147483647)/2147483647;for(let Ie=0;Ie<O;Ie++){let be=re()*De,Ze=0,Qe=ze-1;for(;Ze<Qe;){let gt=Ze+Qe>>1;Ce[gt]<be?Ze=gt+1:Qe=gt}let He=Ze*9,I=re(),ot=re();I+ot>1&&(I=1-I,ot=1-ot);let $e=j[He]+I*(j[He+3]-j[He])+ot*(j[He+6]-j[He]),pt=j[He+1]+I*(j[He+4]-j[He+1])+ot*(j[He+7]-j[He+1]),he=j[He+2]+I*(j[He+5]-j[He+2])+ot*(j[He+8]-j[He+2]);ce.push([$e,pt,he,ie[He],ie[He+1],ie[He+2],we[Ze*3]?ue:J,Math.floor((pt+.8)*24)*64+($e+1)*20+re()*90])}return ce.sort((Ie,be)=>Ie[7]-be[7]),ce}return{root:t,solo:T,mark:g,update:G,hide:pe,points:Te,spots:Z,tap:se,S:y,tex:P}}var Pa=matchMedia("(hover:none)").matches;function Nd({to:i,count:e,steps:t}){let n=D=>document.getElementById(D),s=n("tour"),r=n("tour-h"),a=n("tour-p"),o=n("tour-n"),l=n("tour-ok"),c=n("tour-x"),u=document.body,f=()=>u.style.setProperty("--th",s.offsetHeight+"px"),h=[{light:"next",on:"step",h:"Press Next to start.",p:Pa?"Each press takes you one step on. Swiping up does the same.":"Each press takes you one step on. Scrolling and the arrow keys do the same."},{at:1,on:"gust",h:Pa?"Touch the drums, then tap.":"Move over the drums, then click.",p:Pa?"Wherever you touch, you see their heat, like a thermal camera. A tap sends a gust of wind through it.":"Wherever you point, you see their heat, like a thermal camera. A click sends a gust of wind through it."},{at:1,light:"trail",on:"trail",h:`Every project goes in ${t} steps.`,p:"First the business, then a brand made for it, and last the website. Press any step to go straight there."},{at:3,on:"colour",h:Pa?"Touch a colour.":"Point at a colour.",p:Pa?"It opens up. Tap it and it fills the screen. Tap again to go back.":"It opens up. Click it and it fills the screen. Click again to go back."},{light:"play",on:"play",h:"Rather just watch?",p:"Press Play and it travels by itself, with music. To see this tour again, press Help at the top."}],d=-1,m=0,M=0,v=D=>{document.querySelectorAll(".lit").forEach(A=>A.classList.remove("lit")),D&&n(D).classList.add("lit")};function g(D){clearTimeout(m),m=0,d=D,M=0;let A=h[D];document.body.classList.add("touring"),s.hidden=!1,s.classList.remove("did"),r.textContent=A.h,a.textContent=A.p,o.textContent=`${D+1} of ${h.length}`,l.textContent=D===h.length-1?"Look around":D===0?"Start":"Got it",c.textContent=D?"Close the tour":"Skip the tour",v(A.light),A.at!==void 0&&i(A.at),D&&document.body.classList.remove("hello"),f()}function T(){clearTimeout(m),m=0,d=-1,s.hidden=!0,v(),u.classList.remove("touring","hello");try{sessionStorage.setItem("gali-tour","1")}catch{}}let E=()=>d>=0;function b(){d===0&&(i(1),u.classList.add("moved")),d+1<h.length?g(d+1):T()}function P(D){if(d<0){if(!u.classList.contains("hello"))return!1;d=0}return clearTimeout(m),m=0,D>0?b():d>1?g(d-1):d===1&&(i(0),g(0),u.classList.add("hello")),!0}function y(D,A=1){if(!(d<0||m||h[d].on!==D)&&(M+=A,!(M<1))){if(s.classList.add("did"),D==="play"){m=setTimeout(T,900);return}m=setTimeout(()=>g(d+1),D==="step"?250:D==="colour"?2600:1500)}}l.addEventListener("click",b),n("tour-x").addEventListener("click",T),addEventListener("keydown",D=>{D.key==="Escape"&&E()&&T()});let p=()=>{i(0),u.classList.add("hello"),g(0),r.focus({preventScroll:!0})};function S(){let D=!1;try{D=!!sessionStorage.getItem("gali-tour")}catch{D=!1}if(D||location.hash.length>1)return;let A=h[0];u.classList.add("hello"),s.hidden=!1,r.textContent=A.h,a.textContent=A.p,l.textContent="Start",c.textContent="Skip the tour",f(),m=setTimeout(()=>{m=0,u.classList.contains("hello")&&d<0&&g(0)},1500)}return addEventListener("resize",()=>{(d>=0||u.classList.contains("hello"))&&f()}),document.fonts?.ready.then(()=>{s.hidden||f()}),document.querySelectorAll("[data-tour]").forEach(D=>D.addEventListener("click",p)),{did:y,on:E,start:p,close:T,show:g,nudge:P,greet:S}}var Nn=Uint8Array,Ar=Uint16Array,H1=Int32Array,Ud=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fd=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),V1=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Od=function(i,e){for(var t=new Ar(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new H1(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Bd=Od(Ud,2),zd=Bd.b,G1=Bd.r;zd[28]=258,G1[258]=28;var kd=Od(Fd,0),W1=kd.b,m2=kd.r,nh=new Ar(32768);for(yt=0;yt<32768;++yt)Zi=(yt&43690)>>1|(yt&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,nh[yt]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,yt,Ia=(function(i,e,t){for(var n=i.length,s=0,r=new Ar(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ar(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ar(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[nh[f]>>l]=c}else for(o=new Ar(n),s=0;s<n;++s)i[s]&&(o[s]=nh[a[i[s]-1]++]>>15-i[s]);return o}),La=new Nn(288);for(yt=0;yt<144;++yt)La[yt]=8;var yt;for(yt=144;yt<256;++yt)La[yt]=9;var yt;for(yt=256;yt<280;++yt)La[yt]=7;var yt;for(yt=280;yt<288;++yt)La[yt]=8;var yt,Hd=new Nn(32);for(yt=0;yt<32;++yt)Hd[yt]=5;var yt;var q1=Ia(La,9,1);var X1=Ia(Hd,5,1),eh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ii=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},th=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Y1=function(i){return(i+7)/8|0},Z1=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Nn(i.subarray(e,t))};var $1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],si=function(i,e,t){var n=new Error(e||$1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,si),!t)throw n;return n},K1=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,m=e.d,M=e.m,v=e.n;if(!s||u&&!d)return o?new Nn(0):t.subarray(0,e.b||0);o&&(t=new Nn(s*3));var g=function(Ce){var De=t.length;if(Ce>De){var Pe=new Nn(Math.max(De*2,Ce));Pe.set(t),t=Pe}};do{if(!d){u=ii(i,f,1);var T=ii(i,f+1,3);if(f+=3,T)if(T==1)d=q1,m=X1,M=9,v=5;else if(T==2){var y=ii(i,f,31)+257,p=ii(i,f+10,15)+4,S=y+ii(i,f+5,31)+1;f+=14;for(var D=new Nn(S),A=new Nn(19),N=0;N<p;++N)A[V1[N]]=ii(i,f+N*3,7);f+=p*3;for(var q=eh(A),R=(1<<q)-1,F=Ia(A,q,1),N=0;N<S;){var V=F[ii(i,f,R)];f+=V&15;var E=V>>4;if(E<16)D[N++]=E;else{var Z=0,H=0;for(E==16?(H=3+ii(i,f,3),f+=2,Z=D[N-1]):E==17?(H=3+ii(i,f,7),f+=3):E==18&&(H=11+ii(i,f,127),f+=7);H--;)D[N++]=Z}}var ee=D.subarray(0,y),G=D.subarray(y);M=eh(ee),v=eh(G),d=Ia(ee,M,1),m=Ia(G,v,1)}else si(1);else{var E=Y1(f)+4,b=i[E-4]|i[E-3]<<8,P=E+b;if(P>s){l&&si(0);break}c&&g(h+b),t.set(i.subarray(E,Math.min(P,E+t.length-h)),h),e.b=h+=b,e.p=f=P*8,e.f=u;continue}if(f>a){l&&si(0);break}}c&&g(h+131072);for(var se=(1<<M)-1,pe=(1<<v)-1,Te=f;;Te=f){var Z=d[th(i,f)&se],ae=Z>>4;if(f+=Z&15,f>a){l&&si(0);break}if(Z||si(2),ae<256)t[h++]=ae;else if(ae==256){Te=f,d=null;break}else{var O=ae-254;if(ae>264){var N=ae-257,X=Ud[N];O=ii(i,f,(1<<X)-1)+zd[N],f+=X}var ne=m[th(i,f)&pe],j=ne>>4;ne||si(3),f+=ne&15;var G=W1[j];if(j>3){var X=Fd[j];G+=th(i,f)&(1<<X)-1,f+=X}if(f>a){l&&si(0);break}c&&g(h+131072);var ie=h+O;if(h<G){var we=r-G,ze=Math.min(G,ie);for(we+h<0&&si(3);h<ze;++h)t[h]=n[we+h]}for(;h<ie;++h)t[h]=t[h-G]}}e.l=d,e.p=Te,e.b=h,e.f=u,d&&(u=1,e.m=M,e.d=m,e.n=v)}while(!u&&(c||h<t.length));return h!=t.length&&o?Z1(t,0,h):t.subarray(0,h)};var J1=new Nn(0);var Q1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&si(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},j1=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Vd(i,e){var t=Q1(i),n=i.length-t-8,s=j1(i);return(n<0||s>n*1032)&&si(6,"invalid gzip data"),K1(i.subarray(t,-8),{i:2},e&&e.out||new Nn(s),e&&e.dictionary)}var e_=typeof TextDecoder<"u"&&new TextDecoder,t_=0;try{e_.decode(J1,{stream:!0}),t_=1}catch{}var en=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),zs=(i,e,t)=>i+(e-i)*t,ri=(i,e,t)=>(t=en((t-i)/(e-i)),t*t*(3-2*t)),ai=matchMedia("(prefers-reduced-motion:reduce)").matches,cc=Xi,n_=[["muzigal","drums"],["vayuvega","sun"],["kanti","car"],["noolu","sofa"]],i_=["logo","colours","lettering","use"],uc=[{id:"top",kind:"slab",src:"gali",word:0,rad:.031},...n_.flatMap(([i,e],t)=>[{id:i,key:i,kind:"bin",src:e,word:t+1},...i_.map((n,s)=>({id:`${i}-${n}`,key:i,kind:"brand",act:s,word:t+1})),{id:`${i}-site`,key:i,kind:"screen",word:t+1,media:i}]),{id:"contact",kind:"sea",word:6,rad:.036}],s_={top:0,muzigal:1,"muzigal-site":2,vayuvega:3,"vayuvega-site":4,kanti:5,"kanti-site":6,noolu:7,"noolu-site":8,none:9,"none-site":10},r_=uc.map((i,e)=>e===uc.length-2?10:i.kind==="brand"?11:s_[i.id]);{let i=36*Zt.bar,e=44*Zt.bar,t=n=>n>=e?n-(e-i):n;for(let n of["kick","snare"])Zt[n]=Zt[n].filter(([s])=>s<i-.01||s>=e-.01).map(([s,r])=>[t(s),r]);Zt.end-=e-i}{let i=4;Zt.arr=uc.map(e=>{if(e.id==="top")return 0;if(e.kind==="sea")return i;let t=e.kind==="brand"?i+2+e.act:e.kind==="screen"?i+6:i;return e.kind==="screen"&&(i+=8),t})}var ji={obj:{p:[0,2.4,13.6],t:[0,2.5,0],f:34},screen:{p:[0,2.2,17.3],t:[0,1.95,1.4],f:34},top:{p:[0,2.05,13.6],t:[0,1.42,0],f:36},sea:{p:[0,2.7,12.6],t:[0,2.9,0],f:38},machine:{p:[0,4.3,14.4],t:[0,2.85,0],f:34}},ih=i=>i.id==="top"?ji.top:i.id==="none"?ji.machine:i.kind==="screen"?ji.screen:i.kind==="sea"?ji.sea:ji.obj,Ot={w:9.12,h:5.7,y:2.86,z:1.4},xc=-5.6,hc=document.getElementById("stage"),kt;try{kt=new jl({canvas:hc,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1})}catch(i){throw document.body.classList.add("flat","ready"),i}kt.autoClear=!1;kt.toneMapping=zn;kt.outputColorSpace=Rs;var zr=new _i,b2=new _i,Ut=new hn(34,1,.1,120),Ur={type:Dn,format:yn,minFilter:Rt,magFilter:Rt,depthBuffer:!1},xs=new zt(8,8,{...Ur,depthBuffer:!0,samples:0}),Ba=6,Ir=[],Lr=[];for(let i=0;i<Ba;i++)Ir.push(new zt(8,8,Ur)),Lr.push(new zt(8,8,Ur));var a_=(()=>{let e=new Uint8Array(131072),t=1;for(let s=0;s<e.length;s++){t=Math.imul(t^t>>>15,2246822519)+1831565813|0;let r=Math.imul(t^t>>>13,3266489917);e[s]=(r^r>>>16)&255}let n=new lr(e,32,32,32);return n.format=yn,n.minFilter=n.magFilter=Rt,n.wrapS=n.wrapT=n.wrapR=sr,n.unpackAlignment=1,n.needsUpdate=!0,n})(),vt={uNz:{value:a_},uHot:{value:0},uTime:{value:0},uGust:{value:0},uKick:{value:new U},uMir:{value:0},uRayO:{value:Array.from({length:Vn},()=>new U(0,0,50))},uRayD:{value:Array.from({length:Vn},()=>new U(0,0,-1))},uRayS:{value:new Float32Array(Vn)},uReach:{value:.85},uBurst:{value:new U},uBt:{value:9},uSolid:{value:0}},Ct={uT:{value:0},uStyle:{value:0},uAk:{value:0},uBk:{value:0},uTexA:{value:null},uTexB:{value:null},uCropA:{value:new ht(1,1,0,0)},uCropB:{value:new ht(1,1,0,0)},uRadA:{value:.02},uRadB:{value:.02},uPx:{value:1},uSolidB:{value:0},uSea:{value:0},uHeat:{value:0},uScr:{value:0},uIn:{value:1},uFa:{value:0},uFb:{value:0},uMkA:{value:new ht(0,0,0,1)},uMkB:{value:new ht(0,0,0,1)},...vt},o_=`
uniform float uTime,uT,uAk,uBk,uRadA,uRadB,uSolidB;uniform int uStyle;uniform vec4 uMkA,uMkB;
attribute vec3 bpos;attribute vec4 anor,bnor;attribute vec4 acol,bcol;
${ni}${wi}${ju}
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
`.replaceAll("TAU_","6.2831853"),l_=new Nt({uniforms:Ct,vertexShader:`
${o_}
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
}`}),fc=new fn;fc.boundingSphere=new ki(new U,1e4);var _c=new ta(fc,l_);_c.frustumCulled=!1;_c.renderOrder=4;zr.add(_c);var sh=i=>Math.round(en(i/12,-1,1)*32767);function xh(i){let e=new Int16Array(Jt*3),t=new Int8Array(Jt*4),n=new Uint8Array(Jt*4);for(let s=0;s<Jt;s++){let r=i(s);e[s*3]=sh(r[0]),e[s*3+1]=sh(r[1]),e[s*3+2]=sh(r[2]),t[s*4]=r[3]*127,t[s*4+1]=r[4]*127,t[s*4+2]=r[5]*127,n.set([r[6],r[7],r[8],255],s*4)}return hp(e,t,n)}var hp=(i,e,t)=>({p:new Vt(i,3,!0),n:new Vt(e,4,!0),c:new Vt(t,4,!0)});async function c_(i){let e=await fetch(`a/${i}.webp`);if(!e.ok)throw new Error(i);return(await e.arrayBuffer()).slice(4096)}async function rh(i){let e=Vd(new Uint8Array(await c_(i+(Xi?"-sm-pak":"-pak")))),t=new Int16Array(Jt*3),n=new Int8Array(Jt*4),s=new Uint8Array(Jt*4).fill(255),r=new Int8Array(e.buffer,e.byteOffset,e.length);for(let a=0;a<3;a++){let o=0,l=0,c=0,u=a*Jt,f=(3+a)*Jt,h=(6+a)*Jt,d=(9+a)*Jt;for(let m=0;m<Jt;m++){let M=e[u+m]|e[f+m]<<8;o+=M>>>1^-(M&1),t[m*3+a]=o<<3,l+=r[h+m],n[m*4+a]=l*4.09,c+=r[d+m],s[m*4+a]=c<<2|c>>4}}return hp(t,n,s)}function Gd(i,e){let t=0,n=0;for(let s=1;s<e;s*=2){let r=1&i/2,a=1&(i^r);a||(r&&(t=s-1-t,n=s-1-n),[t,n]=[n,t]),t+=s*r,n+=s*a,i=Math.floor(i/4)}return[t,n]}var Dr=Xi?268:380,za=Xi?168:237;function u_(){let i=[];for(let n=0;n<512*512&&i.length<Jt;n++){let[s,r]=Gd(n,512);if(s<Dr&&r<za&&i.push(s,r),i.length>=Jt*2)break}let t=[];for(let n=0;n<512*512;n++){let[s,r]=Gd(n,512);s<Dr&&r<za&&t.push([s,r])}return xh(n=>{let[s,r]=t[n%t.length];return[((s+.5)/Dr-.5)*Ot.w,Ot.y+((r+.5)/za-.5)*Ot.h,Ot.z,0,0,1,255,255,255]})}var h_=()=>{let i=Xi?294:416,e=Xi?153:216;return xh(t=>{let n=t%i,s=Math.floor(t/i),r=Math.sin(t*12.9898)*43758.5453,a=r-Math.floor(r);return[(n/i-.5)*23.6+a*.05,.52,(s/e-.5)*12.2+3,0,1,0,10,6,20]})},fp=`
uniform float uTime,uWind;uniform vec3 uKick;uniform float uPlume;
float fb(vec3 p){return vn(p)*.55+vn(p*2.03+7.)*.28+vn(p*4.1-3.)*.17;}
/* hot air drifting right, as a thermal camera sees it */
float haze(vec2 w){vec2 q=vec2(w.x*.17-uWind,w.y*.36);float a=fb(vec3(q,uTime*.05));float b=fb(vec3(q*1.7+vec2(a*1.6,a*.7),uTime*.08+4.));
 float band=exp(-pow((w.y-2.6-sin(w.x*.21+uTime*.15)*.8)/3.3,2.));float core=exp(-dot(w-vec2(.0,2.5),w-vec2(.0,2.5))*.030);
 return smoothstep(.36,.86,b)*band*(.16+.50*core*uPlume)*(1.+uKick.x*.45);}
`,dp=`
/* edges are never ruler straight: warm air bends them a little, all the time */
vec2 bend(vec2 w){return vec2(vn(vec3(w.x*.45,w.y*.62,uTime*.20))-.5,vn(vec3(w.x*.50+7.,w.y*.45,uTime*.17+3.))-.5)*.15;}
/* d is the distance to the edge in texels, positive inside */
float ink(float d,float k){return smoothstep(-15.*k,13.*k,d);}
`,f_=`float gali(vec2 q){const float k=10.4/12.2;vec2 u=vec2(q.x*k/16.+.5,(q.y-1.827)*k/3.5+.5);vec2 o=max(vec2(0.),max(-u,u-1.));float far=length(o*vec2(2048.,448.));u=clamp(u,vec2(.001,.006),vec2(.999,.994));return (texture2D(uWords,vec2(u.x,1.-(1.-u.y)/7.)).r*255.-128.)/1.6/k-far;}
float there(float x){return smoothstep(.45,1.,(uIn*1.75-(x+6.2)/12.4*.62-.30)/.79)*(1.-smoothstep(.02,.16,uT));}
vec3 heatOf(vec2 q,float d){float f=vn(vec3(q.x*.55-uTime*.35,q.y*.7+uTime*.12,uTime*.16))*.65+vn(vec3(q.x*1.6-uTime*.7,q.y*1.5,uTime*.3))*.35;float T=.37+.31*smoothstep(-6.,50.,d)+(f-.42)*.80+uKick.x*.20;T=clamp(max(T,.36+.27*smoothstep(-4.,22.,d)),.36,.98);return iron(T)*(.50+.62*T);}
`,Ga=new vr().load("a/type.webp");Ga.colorSpace=Hn;Ga.generateMipmaps=!1;Ga.minFilter=Ga.magFilter=Rt;var pp=new zt(128,80,{...Ur,generateMipmaps:!0,minFilter:ei}),Ki={uTex:{value:null},uCrop:{value:new ht(1,1,0,0)},uShow:{value:0},uFilm:{value:0}},bn={uWords:{value:Ga},uA:{value:0},uB:{value:1},uM:{value:0},uAmp:{value:1},uLift:{value:5.35},uWide:{value:16},uWind:{value:0},uPlume:{value:1},uSpill:{value:pp.texture},uRes:{value:new me(1,1)},...Ki,uIn:Ct.uIn,uT:Ct.uT,uName:{value:0},uGl:{value:new tt(0,0,0)},...vt},sc=3,mp=[[30,0]];for(let i=0;i<=28;i++){let e=Math.PI/2*i/28;mp.push([xc+sc-Math.sin(e)*sc,sc-Math.cos(e)*sc])}mp.push([xc,40]);var d_=(i,e,t,n,s,r=0)=>{let a=new Ft(new _n(i,e));return a.position.set(t,n,s),a.rotation.x=r,a.frustumCulled=!1,a},gp=d_(160,90,0,15,xc),vp="varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}";gp.material=new Nt({uniforms:bn,depthWrite:!1,extensions:{derivatives:!0},vertexShader:vp,fragmentShader:`varying vec3 vW;uniform sampler2D uWords,uSpill;uniform float uShow;uniform vec3 uGl;uniform float uA,uB,uM,uAmp,uLift,uWide,uGust;${bi}${ni}${wi}${fp}${dp}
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
 c*=mix(.30,1.,smoothstep(-8.,1.5,vW.y));gl_FragColor=vec4(c,1.);}`});var xp=new _i,_h=new zt(8,8,Ur);xp.add(gp);var Xa=new Ft(new _n(22,11),new Nt({uniforms:{uWords:bn.uWords,uIn:Ct.uIn,uT:Ct.uT,...vt},transparent:!0,depthWrite:!1,depthTest:!1,blending:Gi,blendSrc:Wi,blendDst:In,vertexShader:vp,fragmentShader:`varying vec3 vW;uniform sampler2D uWords;uniform float uIn,uT,uTime;uniform vec3 uKick;${bi}${ni}${wi}${dp}${f_}
void main(){vec2 w=vW.xy;float lee=smoothstep(-1.5,6.4,w.x);vec2 q=w+bend(w);float d=gali(q);
 // downwind the edge is already going
 d-=lee*lee*max(0.,vn(vec3(w.x*1.1-uTime*.8,w.y*2.3,uTime*.3))-.45)*20.;
 float a=ink(d,1.15)*there(w.x),wm=warmth(vW);vec3 c=heatOf(q,d)+iron(.8)*wm*.18;
 float drag=max(gali(q-vec2(.5+.4*lee,.04)),d);vec3 glow=iron(.42)*exp(min(drag,0.)*.030)*.34*there(w.x);
 gl_FragColor=vec4(c*a+glow*(1.-a),a);}`}));Xa.position.set(0,2.2,.74);Xa.frustumCulled=!1;Xa.renderOrder=3;zr.add(Xa);var Ti={uWind:bn.uWind,uPlume:bn.uPlume,uRes:bn.uRes,uGlow:{value:null},uMv:{value:null},uMc:{value:new me},uHasMv:{value:0},uP0:{value:null},uP1:{value:null},uPm:{value:0},uTh:{value:null},uHasTh:{value:0},...vt},Ai=new Ft(new _n(1,1),new Nt({uniforms:Ti,transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,blending:Gi,blendSrc:Wi,blendDst:In,vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uP0,uP1,uTh,uMv,uGlow;uniform vec2 uMc,uRes;uniform float uPm,uHasTh,uHasMv;varying vec2 vU;varying vec3 vW;${bi}${ni}${wi}${ju}${fp}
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
 float edge=smoothstep(.36,.02,s);if(edge>.001){float t=uHasTh>.5?texture2D(uTh,vU-d*uPm).r:dot(c.rgb,vec3(.35,.5,.15));t=.20+t*.62+edge*.16;col=mix(col,iron(t)*(.3+1.1*t)*c.a*c.a,edge*.9);}gl_FragColor=vec4(col,c.a);}`}));Ai.frustumCulled=!1;Ai.renderOrder=3;Ai.visible=!1;zr.add(Ai);var Wn={muzigal:{img:"a/muzigal.webp",ar:2},vayuvega:{vid:"a/vayuvega.mp4",img:"a/vayuvega.webp",ar:1.6},kanti:{vid:"a/kanti.mp4",img:"a/kanti.webp",ar:1.6},noolu:{vid:"a/noolu.mp4",img:"a/noolu.webp",ar:1.6}},Wd=i=>{let e=Ot.w/Ot.h;return i>e?new ht(e/i,1,(1-e/i)/2,0):new ht(1,i/e,0,1-i/e)};for(let i in Wn){let e=Wn[i];if(e.tex=new vr().load(e.img,t=>{e.crop.copy(Wd(t.image.width/t.image.height))}),e.tex.colorSpace=Kt,e.crop=Wd(e.ar),e.still=e.tex,e.vid&&!ai){let t=document.createElement("video");Object.assign(t,{src:e.vid,muted:!0,loop:!0,playsInline:!0,preload:"none",crossOrigin:"anonymous"}),e.el=t,t.addEventListener("playing",()=>{if(e.vt||(e.vt=new na(t),e.vt.colorSpace=Kt),e.tex===e.vt)return;let n=()=>{e.vt.needsUpdate=!0,e.tex=e.vt};t.requestVideoFrameCallback?t.requestVideoFrameCallback(()=>requestAnimationFrame(n)):setTimeout(n,120)})}}var Wa=new Ft(new _n(Ot.w,Ot.h),new Nt({uniforms:{...Ki,...vt},transparent:!0,depthWrite:!1,blending:Gi,blendSrc:Wi,blendDst:In,blendSrcAlpha:Us,blendDstAlpha:In,vertexShader:"varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D uTex;uniform vec4 uCrop;uniform float uShow,uFilm;varying vec2 vU;varying vec3 vW;${bi}${ni}${wi}
void main(){vec2 cell=(floor(vU*vec2(${Dr}.,${za}.))+.5)/vec2(${Dr}.,${za}.);float m=uShow*1.5-(length(cell-.5)*.75+h13(vec3(cell*91.,1.))*.35);if(m<0.)discard;
vec3 c=texture2D(uTex,vU*uCrop.xy+uCrop.zw).rgb;c=mix(c,pow(c,vec3(2.2)),uFilm);float edge=smoothstep(.10,0.,m);c+=iron(.7)*edge*2.;vec2 h=vec2(${(Ot.w/2).toFixed(3)},${(Ot.h/2).toFixed(3)}),b=abs(vU-.5)*h*2.-h+.42;float sd=length(max(b,0.))+min(max(b.x,b.y),0.)-.42;float k=smoothstep(0.,-.16,sd);gl_FragColor=vec4(c*k,k);}`}));Wa.position.set(0,Ot.y,Ot.z+.06);Wa.renderOrder=5;zr.add(Wa);var yh=new Ft(new fn().setAttribute("position",new Vt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)));yh.frustumCulled=!1;var _p=new _i;_p.add(yh);var p_=new Ds,m_="varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",kr=(i,e)=>new Nt({vertexShader:m_,fragmentShader:"varying vec2 u;"+i,uniforms:e,depthTest:!1,depthWrite:!1}),rc=kr(`uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);
 vec3 a=texture2D(t,u+px*vec2(-1.,-1.)).rgb,b=texture2D(t,u+px*vec2(1.,-1.)).rgb,d=texture2D(t,u+px*vec2(-1.,1.)).rgb,e=texture2D(t,u+px*vec2(1.,1.)).rgb,m=texture2D(t,u).rgb;
 if(first>.5){a/=1.+max(a.r,max(a.g,a.b));b/=1.+max(b.r,max(b.g,b.b));d/=1.+max(d.r,max(d.g,d.b));e/=1.+max(e.r,max(e.g,e.b));m/=1.+max(m.r,max(m.g,m.b));c=(a+b+d+e)*.125+m*.5;float l=max(c.r,max(c.g,c.b));c*=smoothstep(.50,.80,l)*1.7;}else c=(a+b+d+e)*.125+m*.5;gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new me},first:{value:0}}),Da=kr("uniform sampler2D t,s;uniform vec2 px;uniform float k;void main(){vec3 c=(texture2D(t,u+px*vec2(-1.,0.)).rgb+texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb+texture2D(t,u+px*vec2(0.,-1.)).rgb)*2.+texture2D(t,u+px*vec2(-1.,-1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,1.)).rgb;gl_FragColor=vec4(texture2D(s,u).rgb+c/12.*k,1.);}",{t:{value:null},s:{value:null},px:{value:new me},k:{value:1}}),Bs=kr(`uniform sampler2D t,b;uniform float pz,jx;uniform float time,spl,bl,ar;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 x){x*=1.02;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 d=(u-.5)*vec2(1.,1./ar);float q=dot(d,d);vec2 o=d*(spl*.005+q*.003);vec2 v=.5+(u-.5)*(1.-pz)+vec2(jx,0.);vec4 mid=texture2D(t,v);float flat_=1.-mid.a;vec2 o2=o*mid.a+(u-.5)*pz*.16;vec3 c=vec3(texture2D(t,v+o2).r,mid.g,texture2D(t,v-o2).b);vec3 g=texture2D(b,v).rgb*bl;vec3 keep=c+g*.35;c+=g;c*=1.-smoothstep(.10,.55,q)*.55;
 c=mix(film(c*.80),keep,flat_);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+fract(time)*91.)-.5)*.028;gl_FragColor=vec4(c,1.);}`,{t:{value:xs.texture},b:{value:Lr[0].texture},time:{value:0},spl:{value:0},bl:{value:.95},ar:{value:1},pz:{value:0},jx:{value:0}}),ac=kr("uniform sampler2D t;uniform vec4 cr;uniform float film;void main(){vec3 c=vec3(0.);for(int i=0;i<16;i++){vec2 o=(vec2(float(i%4),float(i/4))-1.5)/4./vec2(128.,80.);c+=texture2D(t,(u+o)*cr.xy+cr.zw).rgb;}c/=16.;gl_FragColor=vec4(mix(c,pow(c,vec3(2.2)),film),1.);}",{t:{value:null},cr:{value:new ht(1,1,0,0)},film:{value:0}}),g_=kr("uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}",{t:{value:_h.texture}}),Mh=new zt(8,8,{...Ur,depthBuffer:!0,samples:4}),yp=kr("uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}",{t:{value:Mh.texture}});Object.assign(yp,{transparent:!0,blending:Gi,blendSrc:Wi,blendDst:In,blendSrcAlpha:Us,blendDstAlpha:In});var Rr=(i,e)=>{yh.material=i,kt.setRenderTarget(e),kt.render(_p,p_)},st=uc,v_=u_(),Fr=!1,dc=-1;st.forEach(i=>{i.kind==="screen"&&(i.data=v_,i.rad=Ot.w/Dr*.56),i.kind==="sea"&&(i.data=h_()),i.kind==="bin"&&(i.rad=.019)});var pn=Dd(vt,Wn);zr.add(pn.root);st.forEach(i=>{if(i.kind!=="brand")return;if(i.act){i.data=st[st.indexOf(i)-i.act].data,i.rad=.017;return}let e=pn.points(i.key,Jt);i.data=xh(t=>{let n=e[t];return[n[0],n[1],n[2],n[3],n[4],n[5],n[6].r*255,n[6].g*255,n[6].b*255]}),i.rad=.017});Xi&&st.forEach(i=>{i.kind!=="screen"&&(i.rad*=1.34)});var Sh={drums:[-9,-6,-3,0,3,6,9],sun:[-9,-6,-3,0,3,6,9],car:[-9,-6,-3,0,3,6,9],sofa:[-9,-6,-3,0,3,6,9],machine:[-9,-6,-3,0,3,6,9]},x_=["sofa","sun","car","machine","drums"],pc=(i,e=!0)=>new Promise(t=>{new xr().setOptions({imageOrientation:"flipY",premultiplyAlpha:"premultiply"}).load(i,n=>{let s=new Gt(n);s.flipY=!1,s.premultiplyAlpha=!0,s.generateMipmaps=e,s.minFilter=e?ei:Rt,s.needsUpdate=!0,t(s)},void 0,()=>t(null))}),mc=()=>new Promise(i=>{let e=performance.now(),t=()=>Mt||performance.now()-yc<260&&performance.now()-e<2500?setTimeout(t,90):setTimeout(i,40);t()}),Or=i=>(i&&kt.initTexture(i),i);async function qd(i){let e=(Sh[i.src]||[0]).length;i.pl={a:[],t:null,m:null};let t=(e-1)/2,[n,s]=await Promise.all([pc(`p/${i.src}/${t}.webp`),x_.includes(i.src)?pc(`p/${i.src}/t.webp`):null]);await mc(),i.pl.a[t]=Or(n),i.pl.t=Or(s),i.ready=!!n}var Xd=(i,e)=>new Promise(t=>{new xr().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none"}).load(i,n=>{let s=new Gt(n);s.flipY=!1,s.colorSpace=e?Hn:Kt,s.generateMipmaps=e!=="field",s.minFilter=e==="field"?Rt:ei,s.anisotropy=4,s.needsUpdate=!0,t(s)},void 0,()=>t(null))});async function Mp(i){if(i.art)return i.art;let e=pn.tex[i.key]={};return i.art=(async()=>{for(let[t,n,s]of[["build","build"],["word","word"],["names","names","plain"],...innerWidth/innerHeight<.8?[["sayT","say-t","field"],["sayW","say-w","field"]]:[["sayW","say-w","field"],["sayT","say-t","field"]]]){let r=await Xd(`b/${i.key}/${s||!cc?"":"s/"}${n}.webp`,s);await mc(),e[t]=Or(r)}for(let t of["chips","type","photo","poster1","poster2","small"]){let n=await Xd(`b/${i.key}/${cc?"s/":""}${t}.webp`);await mc(),e[t]=Or(n)}})()}var Yd=new Set;async function Sp(i){if(Yd.has(i))return;Yd.add(i);let e=(Sh[i.src]||[0]).length,t=(e-1)/2;if(!i.ready||e<2||cc||ai)return;let n=Or(await pc(`p/${i.src}/m.webp`,!1));for(let s of Array.from({length:e},(r,a)=>a).filter(r=>r!==t).sort((r,a)=>Math.abs(r-t)-Math.abs(a-t))){let r=await pc(`p/${i.src}/${s}.webp`);await mc(),i.pl.a[s]=Or(r)}i.pl.m=n}var __=(async()=>{st[0].data=await rh("gali"),k_(),st[1].data=await rh("drums"),dc=-1;let i=st.filter(t=>t.kind==="bin");await qd(i[0]);let e=st.filter(t=>t.kind==="brand"&&!t.act);(async()=>{for(let t=[...e];t.length;)t.sort((n,s)=>Math.abs(st.indexOf(n)-qe)-Math.abs(st.indexOf(s)-qe)),await Mp(t.shift())})(),await Promise.all(i.map(qd));for(let t of i)t.data||(t.data=await rh(t.src),dc=-1);(async()=>{for(let t=[...i];t.length;){if(t.sort((n,s)=>Math.abs(st.indexOf(n)-qe)-Math.abs(st.indexOf(s)-qe)),Math.abs(st.indexOf(t[0])-qe)>1.6){await new Promise(n=>setTimeout(n,400));continue}await Sp(t.shift())}})()})(),jt=new ma,mn=new me(0,0),ka=new me(0,0),ah=new me,Na=new me,gc=0,Ci=!1,yc=0;addEventListener("pointermove",i=>{if(!i.clientX&&!i.clientY)return;let e=i.clientX/innerWidth*2-1,t=1-i.clientY/innerHeight*2;gc=Math.min(1,gc+Math.hypot(e-mn.x,t-mn.y)*3.2),mn.set(e,t),Ci=!0,yc=performance.now(),i.target.closest("a,button,#tour")||Pi.did("point",.035)},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>{Ci=!1});for(let i of["pointerup","pointercancel"])addEventListener(i,e=>{e.pointerType!=="mouse"&&(Ci=!1)},{passive:!0});addEventListener("pointerdown",i=>{if(i.target.closest("a,button,#tour"))return;Pi.did("gust"),mn.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),jt.setFromCamera(mn,Ut);let e=(.8-jt.ray.origin.z)/jt.ray.direction.z;vt.uBurst.value.copy(jt.ray.origin).addScaledVector(jt.ray.direction,e),vt.uBurst.value.y=Math.max(.2,vt.uBurst.value.y),vt.uBt.value=0});addEventListener("click",i=>{if(i.target.closest("a,button,#tour")||Mt||Xt<0)return;mn.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),jt.setFromCamera(mn,Ut);let e=pn.tap(jt.ray);e&&Pi.did(e)});function y_(i){vt.uBt.value+=i;let e=vt.uRayO.value,t=vt.uRayD.value,n=vt.uRayS.value,s=o=>1-Math.exp(-i*o),r=n[0]<.02;if(r?ah.copy(mn):ah.lerp(mn,s(26)),jt.setFromCamera(ah,Ut),r)for(let o=0;o<Vn;o++)e[o].copy(jt.ray.origin),t[o].copy(jt.ray.direction);e[0].copy(jt.ray.origin),t[0].lerp(jt.ray.direction,s(34)).normalize(),n[0]+=((Ci?Math.max(.42,en(gc)):0)-n[0])*s(Ci?5:2.6);for(let o=1;o<Vn;o++)e[o].lerp(e[o-1],s(12.5)),t[o].lerp(t[o-1],s(12.5)).normalize(),n[o]+=(n[o-1]*.87-n[o])*s(9);gc*=Math.exp(-i*4.5);let a=vt.uBt.value<2.6?1:0;for(let o=0;o<Vn;o++)a+=n[o];vt.uHot.value=a}var Sn=new Audio;Sn.src="a/beat.mp3";Sn.preload="none";Sn.loop=!1;var uh=document.getElementById("play"),li=!1,oi=!1,Ya=i=>{if(li=i,uh.setAttribute("aria-pressed",i),uh.querySelector("b").textContent=i?"Pause":"Play",document.body.classList.toggle("playing",i),i){Pi.did("play"),oi=!0,Mt=null,(Sn.ended||Sn.currentTime>Zt.end-1)&&(Sn.currentTime=0);let e=Math.round(qe),t=Zt.arr[e]*Zt.bar,n=(Zt.arr[e+1]||99)*Zt.bar-1.2;(Sn.currentTime<t-.05||Sn.currentTime>n)&&(Sn.currentTime=t),Ei.k.i=Ei.s.i=0,Ha=Sn.currentTime,hh=performance.now(),Sn.play().catch(()=>Ya(!1))}else Sn.pause(),bs=Math.max(bs,6),oi&&(oi=!1,Ii(Math.round(qe)));Mc()};uh.addEventListener("click",()=>Ya(!li));Sn.addEventListener("ended",()=>Ya(!1));var M_=Zt.bar/4,bp=.018,Zd=i=>({list:i,i:0,age:9,amp:0}),Ei={k:Zd(Zt.kick.map(([i,e])=>[i+.005,e])),s:Zd(Zt.snare.map(([i,e])=>[i+.03,e]))},Ha=0,hh=0,qa=-1,es=0,fh=0;function S_(i){if(!li)return;let e=Sn.currentTime,t=Ha+(i-hh)/1e3;hh=i,Ha=Math.abs(e-t)>.09?e:t+(e-t)*.06,qa=(Ha+bp)/M_}function $d(i,e,t){for(i.age+=t,i.i&&i.list[i.i-1]&&i.list[i.i-1][0]>e+.3&&(i.i=0);i.i<i.list.length&&i.list[i.i][0]<=e;){let n=e-i.list[i.i][0];n<.12&&(i.age=n,i.amp=i.list[i.i][1]),i.i++}return i.amp*Math.exp(-i.age*6.5)}function b_(i,e){S_(e);let t=0,n=0;if(li){let s=Ha+bp;t=$d(Ei.k,s,i),n=$d(Ei.s,s,i)}else Ei.k.age+=i,t=Ei.k.amp*Math.exp(-Ei.k.age*6.5);vt.uKick.value.set(t,Ei.k.age,Ei.k.amp),es*=Math.exp(-i*7.5),fh=n}var w_={bin:1.5,brand:1.25,screen:1,sea:2.5},T_=i=>zs(1-Math.pow(1-i,1.8),Math.pow(i,1.8),i);function E_(){let i=Zt.arr,e=0;for(;e<i.length-1&&qa>=i[e+1]*4;)e++;if(e===i.length-1)return e;let t=e?w_[st[e+1].kind]:3,n=en((qa-(i[e+1]*4-t))/t);return e+(n>=1?1:T_(n))}var Xt=-1,ks=-9,bh=1,Ji=[-9,-9,-9,-9],Mn={x:0,y:2.5,cy:2.5,w:14,h:8.3,d:13.6,px:900,short:!1};function A_(i){let e=Math.round(qe),t=st[e],n=t.kind==="brand",s=li&&oi,r=n?e-t.act:-1;if(Xt>=0&&(qe<Xt-.985||qe>Xt+3.985||n&&r!==Xt)&&(Xt=-1,ks=-9),Xt<0&&n&&(s?qa>=Zt.arr[e]*4:Math.abs(qe-e)<.02)&&(Xt=r,ks=0,Ji.fill(-9),Ji[t.act]=0,es=Math.max(es,.8)),!(Xt<0)){ks<0&&(ks=0),ks+=i/.5,bh=qe>=Xt+1.5?1:-1;for(let a=0;a<4;a++){let o=Math.abs(qe-Xt-a);s?Ji[a]=qa-Zt.arr[Xt+a]*4:o>.75?Ji[a]=-9:Ji[a]>-9?Ji[a]+=i/.5:o<.5&&(Ji[a]=-.8)}}}var Va=0,qe=0,Un=1,cn=1,Kd=0,Br=0,Cr=i=>new U(...i),$i=new U,oc=new U,Jd=new U,R_=new U(0,1,0);function C_(i){if(dc===i)return;let e=st[i].data,t=(st[i+1]||st[i]).data||e;if(e){dc=i;for(let[n,s]of[["position",e.p],["bpos",t.p],["anor",e.n],["bnor",t.n],["acol",e.c],["bcol",t.c]])fc.setAttribute(n,s);fc.setDrawRange(0,Jt)}}var P_=st.findIndex(i=>i.id==="kanti"),I_={drums:.74,sun:.7,car:.9,sofa:.72,machine:.74},Qd=i=>i.kind==="screen"?1:i.kind==="sea"?2:i.kind==="slab"?3:0;function dh(i,e){if(window.__light)return;let t=Math.min(st.length-2,Math.floor(qe)),n=qe-t,s=st[t],r=st[t+1];C_(t);let a=en((n-.14)/.72),o=Math.min(1.6,Math.abs(Br)*1.4);vt.uTime.value=i,vt.uGust.value=o,Kd+=e*(.055+o*.35),bn.uWind.value=Kd,Ct.uT.value=a,Ct.uIn.value=ai?1:Math.min(1,Va),Ct.uStyle.value=r_[t],Ct.uAk.value=Qd(s),Ct.uBk.value=Qd(r),Ct.uRadA.value=s.rad,Ct.uRadB.value=r.rad,Ct.uMkA.value.set(0,0,0,1),Ct.uMkB.value.set(0,0,0,1),Xa.visible=t===0&&a<.2;let l=R=>Wn[R].tex===Wn[R].vt?1:0;s.media&&(Ct.uFa.value=l(s.media),Ct.uTexA.value=Wn[s.media].tex,Ct.uCropA.value.copy(Wn[s.media].crop)),r.media&&(Ct.uFb.value=l(r.media),Ct.uTexB.value=Wn[r.media].tex,Ct.uCropB.value.copy(Wn[r.media].crop));let c=n<.5?s:r,u=Math.min(n,1-n),f=Un/cn,h=ih(s),d=ih(r),m=ri(.06,.94,n),M=Math.sin(Math.PI*m),v=R=>R===ji.screen?Math.max(1,(f<.8?.97:1.52)/f):R===ji.top?Math.max(1,1.74/f):Math.max(1,Math.pow(1.45/f,f<.8&&R===ji.obj?.96:.92)),g=s.kind==="brand"&&r.kind==="brand"?0:t%2?-1:1;$i.lerpVectors(Cr(h.p),Cr(d.p),m),oc.lerpVectors(Cr(h.t),Cr(d.t),m);let T=R=>f<.8&&R.kind==="bin"?I_[R.src]:1,E=zs(v(h)*T(s),v(d)*T(r),m),b=ka.x*-.14;$i.sub(oc).multiplyScalar(E*(1+(g?.1:0)*M)*(1-vt.uKick.value.x*.006)).applyAxisAngle(R_,g*M*(ai?0:.42)+b),$i.y+=(g?M:0)*(t%3===0?1.5:-.5)+ka.y*-.22,$i.add(oc),$i.y=Math.max($i.y,.5);{let R=ji.obj,F=Math.hypot(R.p[0]-R.t[0],R.p[1]-R.t[1],R.p[2]-R.t[2])*v(R),V=2*F*Math.tan(R.f*Math.PI/360);Mn.h=V,Mn.w=V*f,Mn.d=F,Mn.short=cn<520&&f>1.3,Mn.x=Mn.short?-Mn.w*Math.min(.18,(f-1.3)*.3):0,Mn.cy=R.t[1],Mn.y=R.t[1]-(f<.8?V*.1:0),Mn.px=hc.height,Mn.H=cn}s.kind==="brand"&&Ct.uMkA.value.set(...pn.spots(s.key,Mn)[s.act]),r.kind==="brand"&&Ct.uMkB.value.set(...pn.spots(r.key,Mn)[r.act]);let P=Xt>=0?pn.update({key:st[Xt].key,act:en(qe-Xt,0,3),sl:Ji,from:ks,back:Math.max(0,Xt-qe),on:Math.max(0,qe-Xt-3),dir:bh,ride:li&&oi,time:i,dt:e,view:Mn,media:st[Xt+4].media,look:ka,ray:jt.ray,live:Ci&&performance.now()-yc<4e3}):(pn.hide(),pn.S);if(Ut.position.copy($i),Ut.up.set(g*M*(ai?0:.07),1,0),Ut.lookAt(oc),Ut.fov=zs(h.f,d.f,m)+(g?M:0)*5,f<.8)Ut.setViewOffset(Un,cn,Un*.055*(1-ri(.25,.75,Math.abs(qe-P_))),cn*(.1-.03*ri(st.length-2,st.length-1,qe)),Un,cn);else if(cn<520&&f>1.3)Ut.setViewOffset(Un,cn,-Un*Math.min(.18,(f-1.3)*.3)*ri(.2,.8,qe),0,Un,cn);else{let R=F=>F.kind==="bin"&&F.id!=="none"?.034:0;Ut.setViewOffset(Un,cn,0,cn*zs(R(s),R(r),m),Un,cn)}Ut.updateProjectionMatrix(),Ut.updateMatrixWorld();for(let R of st)R.ready&&(R.in=Math.min(1,(R.in||0)+(R===c?e/.8:1)));let y=c.pl,p=c.ready&&u<.2?(1-ri(.045,.185,u))*ri(0,1,c.in||0):0;if(vt.uSolid.value=p,Ai.visible=p>.001,Ai.visible){let R=ih(c),F=Sh[c.src]||[0],V=(F.length-1)/2;c.turn=y.m?Math.min(1,(c.turn||0)+e/1.4):0;let Z=F.length<2?0:V+(en((b*180/Math.PI-F[0])/(F[F.length-1]-F[0]))*(F.length-1)-V)*ri(0,1,c.turn),H=Math.floor(Z),ee=Math.min(F.length-1,H+1),G=Z-H;y.m||(H=ee=V,G=0),Ti.uP0.value=y.a[H],Ti.uP1.value=y.a[ee],Ti.uPm.value=G,Ti.uGlow.value=Lr[1].texture,Ti.uMv.value=y.m,Ti.uHasMv.value=y.m&&ee>H?1:0,Ti.uMc.value.set(H%4,Math.floor(H/4)),Ti.uTh.value=y.t,Ti.uHasTh.value=y.t?1:0;let se=Cr(R.p),pe=Cr(R.t),Te=se.distanceTo(pe),ae=2*Te*Math.tan(R.f*Math.PI/360);Jd.copy($i).sub(pe).normalize(),Ai.position.copy(pe),Ai.scale.set(ae*16/9,ae,1),Ai.up.copy(Ut.up),Ai.lookAt(Jd.add(pe))}Wa.visible=!!c.media&&u<.2;let S=Wa.visible?1-ri(.05,.185,u):0;if(Ki.uShow.value=S,Ct.uScr.value=Math.max(ri(.6,1,S),P.show),bn.uGl.value.copy(P.glow),c.media){let R=Wn[c.media];Ki.uTex.value=R.tex,Ki.uFilm.value=l(c.media),Ki.uCrop.value.copy(R.crop)}for(let R in Wn){let F=Wn[R];if(!F.el)continue;let V=s.media===R||r.media===R;V&&F.el.paused&&Fr&&F.el.play().catch(()=>{}),!V&&!F.el.paused&&F.el.pause()}let D=s.word===r.word;bn.uA.value=s.word,bn.uB.value=r.word,bn.uM.value=D?0:ri(.14,.9,n);let A=R=>R.kind==="slab"||R.kind==="screen"||R.kind==="brand"?0:1;bn.uAmp.value=zs(A(s),A(r),ri(.1,.9,n)),bn.uPlume.value=zs(s.kind==="screen"||s.kind==="brand"?.6:1,r.kind==="screen"||r.kind==="brand"?.6:1,m),bn.uWide.value=Math.min(16,2*($i.z-xc)*Math.tan(Ut.fov*Math.PI/360)*f*(f<.8?.86:1)),Ct.uPx.value=xs.height/Math.tan(Ut.fov*Math.PI/360),S>.01&&(ac.uniforms.t.value=Ki.uTex.value,ac.uniforms.cr.value.copy(Ki.uCrop.value),ac.uniforms.film.value=Ki.uFilm.value,Rr(ac,pp)),_c.visible=!((p>.999||S>.999||P.show>.999)&&vt.uBt.value>2.6),kt.setRenderTarget(_h),kt.render(xp,Ut),kt.setRenderTarget(xs),kt.clear(),Rr(g_,xs),kt.setRenderTarget(xs),kt.render(zr,Ut),pn.mark.visible&&(kt.setRenderTarget(Mh),kt.setClearColor(0,0),kt.clear(),kt.render(pn.solo,Ut),Rr(yp,xs));for(let R=0;R<Ba;R++){let F=R?Ir[R-1]:xs;rc.uniforms.t.value=F.texture,rc.uniforms.px.value.set(1/F.width,1/F.height),rc.uniforms.first.value=R?0:1,Rr(rc,Ir[R])}let N=Ir[Ba-1];for(let R=Ba-2;R>=0;R--)Da.uniforms.t.value=N.texture,Da.uniforms.s.value=Ir[R].texture,Da.uniforms.px.value.set(1/N.width,1/N.height),Da.uniforms.k.value=.92,Rr(Da,Lr[R]),N=Lr[R];Bs.uniforms.time.value=i,Bs.uniforms.spl.value=Math.min(1,o*.8)+vt.uKick.value.x*.25,Bs.uniforms.ar.value=f;let q=ai?0:vt.uKick.value.x;Bs.uniforms.pz.value=ai?0:q*.016+es*.05,Bs.uniforms.jx.value=ai?0:fh*.0035*Math.sin(Ei.s.age*90),Bs.uniforms.spl.value+=fh*.8+es*.8,Rr(Bs,null)}var Qi=1;function Nr(){Un=innerWidth,cn=innerHeight;let i=Math.min(devicePixelRatio||1,cc?1.6:1.5,Math.max(.9,Math.sqrt(175e4/(Un*cn))))*Qi;kt.setPixelRatio(i),kt.setSize(Un,cn,!1);let e=hc.width,t=hc.height;xs.setSize(e,t),_h.setSize(e>>1,t>>1),Mh.setSize(e,t),bn.uRes.value.set(e,t);for(let n=0;n<Ba;n++){let s=2<<n;Ir[n].setSize(Math.max(1,e/s|0),Math.max(1,t/s|0)),Lr[n].setSize(Math.max(1,e/s|0),Math.max(1,t/s|0))}Ut.aspect=Un/cn}var wp=[...document.querySelectorAll(".beat")],L_=wp.map(i=>({el:i,l:[...i.querySelectorAll(".w")],b:[...i.querySelectorAll(".say h1,.say h2,.say p")],v:-9})),Ri=[],jd=0,ep=-1,oh=0,Ua=-60,lc=0,tp=1,np=0,lh=0,ip=0,sp=!0,Tp=()=>{Ri=wp.map(i=>i.offsetTop)},rp=()=>{let i=scrollY,e=0;for(;e<Ri.length-2&&i>=Ri[e+1];)e++;return en(e+(i-Ri[e])/(Ri[e+1]-Ri[e]),0,st.length-1)};function Ep(){L_.forEach((t,n)=>{let s=qe-n,r=Math.abs(s)<.3;if(r!==t.on&&(t.on=r,t.el.classList.toggle("on",r),r||t.el.classList.remove("live")),!r||s===t.v)return;t.v=s,t.el.classList.toggle("live",Math.abs(s)<.12);let a=t.l.length;t.l.forEach((o,l)=>{let c=l/Math.max(1,a-1),u=1-en((s+.28-c*.1)/.15),f=en((s-.1-c*.07)/.13),h=-u*u*u+f*f*f;o.style.setProperty("--x",h.toFixed(4))}),t.b.forEach(o=>{let l=o.querySelector(".w");l&&o.style.setProperty("--x",l.style.getPropertyValue("--x"))})});let i=Math.round(qe),e=st[i].word;if(e!==ep){ep=e,document.querySelectorAll("nav [data-w]").forEach(s=>s.toggleAttribute("aria-current",+s.dataset.w===e));let t=document.querySelector("nav [aria-current]"),n=t&&t.parentNode;n&&n.scrollWidth>n.clientWidth&&n.scrollTo({left:t.offsetLeft-n.offsetLeft-n.clientWidth*.3,behavior:ai?"auto":"smooth"})}}var D_=i=>i.kind==="brand"?["Logo","Colours","Lettering","In use"][i.act]:i.kind==="bin"?"Business":"Website",Ap=document.getElementById("back"),Rp=document.getElementById("next"),N_=document.getElementById("whereto"),ap=document.getElementById("trail"),U_=i=>i.kind==="sea"?"say hello":i.kind==="bin"?i.id[0].toUpperCase()+i.id.slice(1):i.kind==="brand"?["its logo","its colours","its lettering","all in use"][i.act]:"its website",op=-1,lp="";function Mc(){let i=oi?Math.round(qe):qn;if(i===op)return;op=i;let e=st[i],t=st[i+1];Ap.disabled=!i,Rp.querySelector("b").textContent=t?"Next:":"Start again",N_.textContent=t?U_(t):"";let n=e.key||"";n!==lp&&(lp=n,ap.replaceChildren(...n?st.map((s,r)=>[s,r]).filter(([s])=>s.key===n).map(([s,r])=>{let a=document.createElement("button");return a.type="button",a.textContent=D_(s),a.dataset.k=r,a.addEventListener("click",()=>{Pi.did("trail"),Ii(r)}),a}):[]));for(let s of ap.children)s.toggleAttribute("aria-current",+s.dataset.k===i)}var wh=i=>{Mt&&Mt.t/Mt.T<.2||(li&&Ya(!1),document.body.classList.add("moved"),!Pi.nudge(i)&&Ii(qn+i))};Ap.addEventListener("click",()=>wh(-1));Rp.addEventListener("click",()=>{if(qn===Sc&&!Mt){Ii(0);return}wh(1)});var Pi=Nd({to:i=>{li&&Ya(!1),Ii(i)},steps:"six"}),Sc=st.length-1,Fa=.4,cp=i=>i*i*i-i*i*i*i/2,F_=i=>i<Fa?2*Fa*cp(i/Fa):1-2*(1-Fa)*cp((1-i)/(1-Fa)),Cp=0,qn=0,Mt=null,up=0,Hs=0,ch=0,ph=0,Pp=0,Ip=0,Pr=!0,mh=0,Oa=0,Th=!1,O_=i=>{let e=Math.min(Sc-1,Math.floor(i));return Ri[e]+(Ri[e+1]-Ri[e])*(i-e)},vc=i=>{scrollTo({top:O_(i),behavior:"instant"}),mh=scrollY};function Ii(i){if(i=en(i,0,Sc),i===qn&&!Mt&&Math.abs(qe-i)<.001&&Math.abs(scrollY-Ri[i])<2)return;oi=!1;let e=Math.abs(i-qe);qn=i,Oa=0,Mt={a:qe,b:i,t:0,T:ai?1:e<1.02?(st[Math.round(qe)].act!==void 0&&st[i].act!==void 0?820:1e3)*Math.max(.55,e):en(760+e*130,1050,1800),v:ai?0:Cp},Mc()}var gh=(i,e)=>{document.body.classList.add("moved"),Pi.nudge(e)||Ii(i)};function B_(i,e){let t=Math.abs(i),n=e-up,s=n>170,r=ch&&Math.sign(i)!==ch&&t>3,a=t*16/en(n,14,170),o=a>Hs*1.7+9;(s||r)&&(Hs=0);let l=s||r||o;return ph=l?t:ph+t,Hs=Hs?Hs*.7+(s?t:a)*.3:s?t*.2:a,ch=Math.sign(i),up=e,{isNew:l,flip:r}}addEventListener("wheel",i=>{if(!Fr||i.ctrlKey||Math.abs(i.deltaX)>Math.abs(i.deltaY)||!i.deltaY)return;i.preventDefault();let e=i.timeStamp,t=i.deltaY*(i.deltaMode===1?32:i.deltaMode===2?innerHeight:1),n=Math.sign(t),{isNew:s,flip:r}=B_(t,e);if(s&&(Pr=!0),Mt){(r&&Pr||s&&Mt.t/Mt.T>.38)&&gh(qn+n,n),Pr=!1;return}(Pr&&ph>3||!Pr&&e-Pp>380&&Hs>Ip*.8&&Math.abs(t)>=4)&&(Pr=!1,gh((oi?Math.round(qe):qn)+n,n))},{passive:!1});var Lp=0,vh=!0;addEventListener("touchstart",i=>{Lp=i.touches[0].clientY,vh=i.touches.length>1,Th=!0},{passive:!0});addEventListener("touchmove",i=>{if(vh||Mt&&Mt.t/Mt.T<.3||!Fr)return;let e=Lp-i.touches[0].clientY;Math.abs(e)<26||(vh=!0,gh((oi?Math.round(qe):qn)+Math.sign(e),Math.sign(e)))},{passive:!0});for(let i of["touchend","touchcancel"])addEventListener(i,()=>{Th=!1},{passive:!0});addEventListener("keydown",i=>{if(!Fr||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.target.closest("button,a"),t=i.key,n=t==="ArrowDown"||t==="ArrowRight"||t==="PageDown"||t===" "&&!e&&!i.shiftKey?1:t==="ArrowUp"||t==="ArrowLeft"||t==="PageUp"||t===" "&&!e&&i.shiftKey?-1:0;t==="Home"||t==="End"?(i.preventDefault(),Ii(t==="Home"?0:Sc)):n&&(i.preventDefault(),wh(n))});function Dp(i){if(requestAnimationFrame(Dp),window.__hold)return;let e=i-jd,t=en(e,1,50),n=t/1e3;jd=i;let s=qe;if(b_(n,i),Va<1&&(Va=qe>.3?1:Va+n/1.6),li&&oi){let r=E_(),a=qe;qe=Math.abs(r-qe)>.7?qe+(r-qe)*(1-Math.exp(-n*14)):r,qe%1===0&&a%1!==0&&(es=1),qn=Math.round(qe),Mc(),vc(qe)}else if(Mt){Mt.t+=t;let r=en(Mt.t/Mt.T);{let a=Mt.b-Mt.a,o=en(Mt.v*Mt.T,-2.6*Math.abs(a),2.6*Math.abs(a));qe=Math.abs(o)>.05?Mt.a+a*r*r*(3-2*r)+o*r*(1-r)*(1-r):zs(Mt.a,Mt.b,F_(r))}r>=1&&(qe=Mt.b,Mt=null,es=Math.max(es,.45),Pp=performance.now(),Ip=Hs),vc(qe)}else Math.abs(scrollY-mh)>1.5?(mh=scrollY,Oa=i):Oa&&i-Oa>170&&!Th&&Ii(Math.round(rp())),Oa&&!Mt&&(qe+=(rp()-qe)*(1-Math.exp(-n*9)));if(Cp=(qe-s)/t,Br+=((qe-s)/n-Br)*(1-Math.exp(-n*9)),Na.x+=((Ci?mn.x:0)-Na.x)*(1-Math.exp(-n*9)),Na.y+=((Ci?mn.y:0)-Na.y)*(1-Math.exp(-n*9)),ka.lerp(Na,1-Math.exp(-n*13)),y_(n),A_(n),dh(i/1e3,n),Ep(),np<2&&e<400&&++Ua>0&&(oh+=e,Ua===(sp?12:36))){sp=!1;let r=oh/Ua;oh=Ua=0,lc?(r>lc*.88&&(Qi=tp,np++,Ua=-240,Nr()),lc=0):Qi<1&&r<17?++lh===6&&ip<2&&(ip++,lh=0,Qi=1,Nr()):r>21&&Qi>.5&&(lh=0,lc=r,tp=Qi,Qi=Math.max(.5,Qi*en(Math.sqrt(15/r),.55,.84)),Nr())}}var z_=()=>{Nr(),Tp(),Mt||vc(qe)};function k_(){Fr||(Fr=!0,history.scrollRestoration="manual",document.body.classList.add("ready"),Nr(),Tp(),qn=Math.max(0,st.findIndex(i=>"#"+i.id===location.hash)),qe=qn,vc(qe),Mc(),Pi.greet(),requestAnimationFrame(Dp))}addEventListener("resize",z_);document.querySelectorAll("[data-go]").forEach(i=>i.addEventListener("click",e=>{let t=st.findIndex(n=>n.id===i.dataset.go);t<0||(e.preventDefault(),(Pi.on()||document.body.classList.contains("hello"))&&Pi.close(),Ii(t))}));window.__shot=async(i,e=3,t,n,s=1)=>{window.__hold=!0,Va=s,await __;for(let a of st)a.in=1,a.kind==="bin"&&Math.abs(st.indexOf(a)-i)<.3&&await Sp(a);qe=i,Br=0;let r=window.__s===void 0?-1:st.findIndex((a,o)=>a.act===0&&i>o-.985&&i<o+3.985);if(Xt=r,r>=0){await Mp(st[r]),ks=window.__from??9;for(let a=0;a<4;a++)Ji[a]=Math.abs(i-r-a)<.75?window.__s:-9;bh=i>=r+1.5?1:-1,window.__ride&&(li=oi=!0)}es=window.__punch||0,Nr(),ka.set(window.__lx||0,0),vt.uKick.value.set(n?.8:0,n?.18:9,n?1:0),Ut.updateMatrixWorld(),t?(Ci=!0,yc=performance.now(),mn.set(t[0],t[1])):Ci=!1;for(let a=0;a<(r>=0?14:1);a++)jt.setFromCamera(mn,Ut),dh(e+a*.05,.05);if(t)for(let a=0;a<6;a++)mn.set(t[0]-a*.05,t[1]-a*.01),jt.setFromCamera(mn,Ut),vt.uRayO.value[a].copy(jt.ray.origin),vt.uRayD.value[a].copy(jt.ray.direction),vt.uRayS.value[a]=1-a*.14;else vt.uRayS.value.fill(0);return t&&t[2]!==void 0?(vt.uBurst.value.set(0,2,.8),vt.uBt.value=t[2]):vt.uBt.value=9,Math.abs(i%1-.5)<.4&&(Br=.5),dh(e,.016),Ep(),kt.info.render.triangles};window.__info=()=>({P:qe,step:qn,moving:!!Mt,vel:Br,quality:Qi,playing:li,scene:[pn.S.act,pn.S.pick,pn.S.big,pn.S.lifted]});window.__go=Ii;
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
